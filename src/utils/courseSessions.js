const { Appointment } = require('../models/Appointment');
const { SiteContent } = require('../models/SiteContent');

const clinicTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const clinicDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
});

function isCourse(program) {
  return program && (program.kind ? program.kind === 'course' : /\bcourse\b/i.test([program.badge, program.format].join(' ')));
}

async function findPublishedProgram(id, title) {
  const query = id ? { 'programs.id': id } : { 'programs.title': title };
  const content = await SiteContent.findOne({ slug: 'main', ...query }, { 'programs.$': 1 }).lean();
  return content?.programs?.[0];
}

function sessionTimeLabel(time) {
  const [hours, minutes] = time.split(':');
  const hour = Number(hours);
  return String(hour % 12 || 12).padStart(2, '0') + ':' + minutes + (hour >= 12 ? ' PM' : ' AM');
}

async function findNextGroupSession(program, upcoming = getUpcomingGroupSessions(program.groupSessions)) {
  if (!upcoming.length) return null;
  const reservations = await Appointment.find({
    'groupSession.programId': program.id,
    'groupSession.sessionId': { $in: upcoming.map((session) => session.id) },
    status: { $ne: 'Cancelled' },
  }).select('groupSession +activeSlotKey').lean();
  for (const session of upcoming) {
    const occupied = reservations.filter(({ groupSession }) => groupSession.sessionId === session.id);
    if (occupied.length < session.capacity) {
      return { ...session, timeSlot: sessionTimeLabel(session.time), remaining: session.capacity - occupied.length, occupied };
    }
  }
  return null;
}

function getUpcomingGroupSessions(sessions) {
  const now = new Date();
  const current = clinicDate.format(now) + 'T' + clinicTime.format(now);
  const timeKey = ({ date, time }) => date + 'T' + time;
  return sessions.filter((session) => timeKey(session) >= current)
    .sort((left, right) => timeKey(left).localeCompare(timeKey(right)));
}

function* availableSeatKeys(programId, session) {
  const occupied = new Set(session.occupied.map((reservation) => reservation.activeSlotKey));
  const prefix = ['group', programId, session.id, ''].join('|');
  for (let seat = 1; seat <= session.capacity; seat += 1) {
    const key = prefix + seat;
    if (!occupied.has(key)) yield key;
  }
}

async function assertGroupSchedulesRetained(programs) {
  const content = await SiteContent.findOne({ slug: 'main' }).select('programs.id programs.groupSessions').lean();
  const next = new Map(programs.map((program) => [program.id, isCourse(program) ? program.groupSessions : undefined]));
  for (const program of content?.programs || []) {
    const edited = next.get(program.id);
    const changed = (program.groupSessions || []).filter((session) => {
      const match = edited?.find(({ id }) => id === session.id);
      return !match || match.date !== session.date || match.time !== session.time || Number(match.capacity) < session.capacity;
    });
    if (changed.length && await Appointment.exists({
      'groupSession.programId': program.id,
      'groupSession.sessionId': { $in: changed.map(({ id }) => id) },
      status: { $ne: 'Cancelled' },
    })) {
      throw Object.assign(new Error('A group session with bookings cannot be removed, moved, or reduced in size.'), { statusCode: 409 });
    }
  }
}

module.exports = { isCourse, findPublishedProgram, findNextGroupSession, getUpcomingGroupSessions, availableSeatKeys, sessionTimeLabel, assertGroupSchedulesRetained };
