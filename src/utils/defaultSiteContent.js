const { refreshDefaultPhotos } = require('./refreshDefaultPhotos');

const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/dr.vinaymaisuriya/';
const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@Vinay-Maisuriya';
const FITNESS_WELLNESS_BIO =
  'He also works as a fitness and wellness coach, offering guidance on nutrition, exercise, and everyday habits.';
const LEGACY_HOME_BIO =
  'Dr. Vinay Maisuriya is a classical homeopathy practitioner, Vedic astrologer, and meditation guide who helps individuals move past surface-level fixes toward lasting balance.';
const LEGACY_PRACTICE_BIO =
  'Dr. Vinay Maisuriya is a classical homeopathy practitioner, Vedic astrologer, and meditation guide committed to helping individuals find lasting clarity in health, life decisions, and inner calm.\n\nWith an unhurried, personal approach, he looks beyond surface symptoms to help people understand root patterns and build steady, practical habits.';

const DEFAULT_SITE_CONTENT = {
  slug: 'main',
  siteSettings: { copy: {}, hiddenSections: [], homeOrder: [], pages: [] },
  aboutPageIntro: {
    eyebrow: 'About the Doctor',
    title: 'Dr. Vinay Maisuriya',
    subtitle: 'Homeopathic Physician, Vedic Astrologer & Meditation Guide',
    image: '/uploads/defaults/portrait-studio.jpg',
    imageAlt: 'Dr. Vinay Maisuriya studio portrait',
    exploreLabel: 'Read His Story',
  },
  aboutPagePractice: {
    practiceTitle: 'Meet Dr. Vinay Maisuriya',
    practiceText: `${LEGACY_PRACTICE_BIO}\n\n${FITNESS_WELLNESS_BIO}`,
    practiceImage: '/uploads/defaults/portrait-lifestyle.jpg',
    practiceImageAlt: 'Portrait of Dr. Vinay Maisuriya',
  },
  aboutPageStories: [
    {
      id: 'dr-clinical-journey',
      label: 'Chapter 01 • Medical Foundation',
      title: 'A Root-Cause Approach to Classical Homeopathy',
      summary:
        'Trained in classical homeopathy, Dr. Vinay Maisuriya takes an unhurried, whole-person view—listening carefully to physical symptoms, medical history, sleep, and emotional patterns rather than rushing through surface labels.',
      details:
        'Over years of clinical practice, Dr. Vinay Maisuriya observed that lasting wellness rarely comes from suppressing isolated symptoms. Every consultation gives patients space to share their complete health story—covering constitution, triggers, past treatments, and daily habits—so remedies and lifestyle guidance are individualized.',
      bullets: [
        'Deep constitutional case-taking for chronic and recurring concerns',
        'Careful review of medical reports, lifestyle, and sleep cycles',
        'Gentle, individualized remedy guidance with clear follow-ups',
      ],
      image: '/uploads/defaults/portrait-lifestyle.jpg',
      imageAlt: 'Dr. Vinay Maisuriya seated in a calm consultation setting',
      buttonLabel: 'Read Clinical Approach',
      bookingService: 'Homeopathy',
    },
    {
      id: 'dr-patient-first',
      label: 'Chapter 02 • Patient-First Care',
      title: 'Building an Unhurried, Trust-Based Practice',
      summary:
        'From first-time consultations to long-term wellness guidance, Dr. Maisuriya designed his practice around clarity, empathy, and transparent expectations so every person understands their next step.',
      details:
        'Whether meeting in person or online across time zones, patients receive structured clarity: what is driving the imbalance, how to prepare, what to observe between sessions, and how daily routines reinforce healing.',
      bullets: [
        'Unhurried 45-minute one-on-one consultations',
        'Worldwide online appointments via Google Meet, Zoom, or Phone',
        'Clear, jargon-free explanation of care timelines and milestones',
      ],
      image: '/images/about-homeopathy.jpg',
      imageAlt: 'Homeopathic amber vials and notebook on a consultation desk',
      buttonLabel: 'Explore Practice Values',
      bookingService: 'Homeopathy',
    },
    {
      id: 'dr-astrology-insight',
      label: 'Chapter 03 • Vedic Wisdom',
      title: 'Integrating Jyotish Shastra for Life Direction & Timing',
      summary:
        'Alongside his clinical work, Dr. Maisuriya spent years studying Vedic astrology to help individuals navigate career shifts, relationships, and major life transitions with steadiness instead of fear.',
      details:
        'Rather than creating superstition or anxiety, Dr. Vinay Maisuriya approaches Janam Kundali and Dasha analysis as a reflective map of strengths, timing windows, and recurring patterns—empowering grounded, thoughtful decisions.',
      bullets: [
        'Birth chart, Ascendant, and active Dasha / transit interpretation',
        'Practical insights for career, business, family, and timing',
        'Calm, solution-oriented Q&A without fear-based claims',
      ],
      image: '/images/about-astrology.jpg',
      imageAlt: 'Hand-drawn astrology birth chart in an open notebook',
      buttonLabel: 'Explore Jyotish Philosophy',
      bookingService: 'Astrology',
    },
    {
      id: 'dr-meditation-teaching',
      label: 'Chapter 04 • Inner Stillness',
      title: 'Making Meditation Practical for Modern Schedules',
      summary:
        'Through personal guidance and workshops, Dr. Maisuriya helps professionals, parents, and beginners establish steady daily meditation habits without withdrawing from everyday responsibilities.',
      details:
        'Many people abandon meditation because they try rigid methods that clash with busy schedules. Dr. Vinay Maisuriya teaches approachable breathwork, posture, and awareness practices designed to fit into 10 to 20 minutes a day.',
      bullets: [
        'Beginner-friendly breathwork and awareness techniques',
        'Practical strategies for handling racing thoughts and stress',
        'Sustainable daily routines built around real workdays',
      ],
      image: '/images/about-meditation.jpg',
      imageAlt: 'Meditation cushion on a woven mat in a quiet sunlit room',
      buttonLabel: 'Read Meditation Approach',
      bookingService: 'Meditation',
    },
    {
      id: 'dr-talks-workshops',
      label: 'Chapter 05 • Public Education',
      title: 'Speaking, Workshops & Holistic Community Programs',
      summary:
        'Dr. Vinay Maisuriya regularly leads educational sessions and community discussions on preventive wellness, emotional resilience, and mindful living across diverse audiences.',
      details:
        'His talks translate complex concepts from holistic health and contemplative philosophy into everyday practices that families, entrepreneurs, and working professionals can apply immediately.',
      bullets: [
        'Interactive Q&A workshops on holistic health and stress recovery',
        'Guided group meditation and breathwork introductions',
        'Practical frameworks connecting physical vitality and mental clarity',
      ],
      image: '/uploads/defaults/hero-keynote.jpg',
      imageAlt: 'Dr. Vinay Maisuriya speaking at an educational session',
      buttonLabel: 'View Speaking Highlights',
    },
    {
      id: 'dr-digital-outreach',
      label: 'Chapter 06 • Digital Teachings',
      title: 'Sharing Knowledge Through YouTube & Direct Guidance',
      summary:
        'To make authentic guidance accessible beyond one-on-one appointments, Dr. Maisuriya shares educational talks and Q&A videos on YouTube covering homeopathy, astrology, and meditation.',
      details:
        'Viewers can explore his perspective, understand how consultations work, and learn practical everyday insights before ever booking a personal session.',
      bullets: [
        'Educational YouTube talks on homeopathy, astrology, and meditation',
        'Clear answers to common patient and seeker questions',
        'Accessible guidance for audiences across India and abroad',
      ],
      image: '/uploads/defaults/portrait-studio.jpg',
      imageAlt: 'Dr. Vinay Maisuriya portrait',
      buttonLabel: 'Learn More',
    },
  ],
  aboutPageStats: [
    { id: 'ab-stat-1', value: '12+ Years', label: 'Clinical & Holistic Practice' },
    { id: 'ab-stat-2', value: '10,000+', label: 'Consultations & Sessions Guided' },
    { id: 'ab-stat-3', value: '3 Pillars', label: 'Homeopathy • Astrology • Meditation' },
    { id: 'ab-stat-4', value: 'Worldwide', label: 'Online & In-Person Guidance' },
  ],
  aboutPagePhilosophy: {
    eyebrow: 'Core Philosophy',
    title: 'Healing Begins When We Listen to the Whole Person',
    text: 'True well-being is rarely found in quick fixes. By honoring physical constitution through homeopathy, life timing through Vedic insight, and mental steadiness through meditation, Dr. Vinay Maisuriya helps individuals move from confusion to calm, purposeful clarity.',
  },
  aboutPageMedia: {
    title: 'Awards, Recognition & Features',
    items: [
      {
        id: 'dr-media-1',
        label: 'Wellness Recognition',
        title: 'Leadership Excellence Award',
        summary:
          'Recognized for patient-centered holistic care and integrating classical homeopathy with preventive lifestyle guidance.',
        details:
          'Honored at the National Wellness Summit for dedication to unhurried constitutional care and community health education.',
        image: '/images/about-homeopathy.jpg',
        imageAlt: 'Consultation desk with homeopathic vials and notes',
        buttonLabel: 'Read Recognition',
      },
      {
        id: 'dr-media-2',
        label: 'Keynote & Talks',
        title: 'Featured Wellness Speaker',
        summary:
          'Invited to speak on stress resilience, daily mindfulness, and root-cause well-being for modern professionals and families.',
        details:
          'Shared practical frameworks bridging physical energy, emotional steadiness, and thoughtful decision-making.',
        image: '/uploads/defaults/hero-keynote.jpg',
        imageAlt: 'Dr. Vinay Maisuriya speaking on stage',
        buttonLabel: 'View Details',
      },
      {
        id: 'dr-media-3',
        label: 'Digital Community',
        title: 'YouTube Teachings & Reflections',
        summary:
          'Educational video series helping viewers understand homeopathic principles, Vedic chart cycles, and daily meditation.',
        details:
          'Designed to demystify holistic practices and answer real questions with clarity, warmth, and depth.',
        image: '/images/about-astrology.jpg',
        imageAlt: 'Open study notebook with hand-drawn chart',
        buttonLabel: 'Explore Talks',
      },
    ],
  },
  aboutPageQuote: {
    quote:
      'When you understand your body’s patterns, respect the season of life you are in, and quiet the noise of the mind—clarity becomes your natural state.',
    author: 'Dr. Vinay Maisuriya',
    role: 'Homeopathic Physician • Vedic Astrologer • Meditation Guide',
    image: '/uploads/defaults/portrait-studio.jpg',
  },
  aboutPageEvents: {
    title: 'Sessions, Workshops & Events',
    subtitle: 'Highlights from live talks, guided meditation circles, and holistic health consultations.',
    items: [
      {
        id: 'ev-1',
        title: 'Holistic Wellness & Stress Resilience Seminar',
        caption: 'Addressing root causes of burnout, sleep disruption, and constitutional balance.',
        image: '/uploads/defaults/hero-keynote.jpg',
      },
      {
        id: 'ev-2',
        title: 'Guided Mindfulness & Breathwork Workshop',
        caption: 'Practical 15-minute daily meditation tools for working professionals and beginners.',
        image: '/images/about-meditation.jpg',
      },
      {
        id: 'ev-3',
        title: 'Interactive Homeopathy & Lifestyle Q&A',
        caption: 'Helping individuals and families understand individualized constitutional care.',
        image: '/images/about-practice.jpg',
      },
    ],
  },
  aboutPageClosing: {
    title: 'Connect with Dr. Vinay Maisuriya',
    text: 'Choose a consultation topic and time, or send a message if you would like to ask a question first.',
    bookingLabel: 'Book a Consultation',
    contactLabel: 'Send an Inquiry',
  },
  announcement: {
    enabled: true,
    text: 'Contact Dr. Vinay Maisuriya for homeopathy, astrology, or meditation inquiries.',
    ctaLabel: 'Get in Touch',
    ctaHref: '#contact',
  },
  header: {
    brandName: 'Dr. Vinay Maisuriya',
    brandSubtitle: 'Homeopathy, Astrology & Meditation',
    monogram: 'VM',
    ctaLabel: 'Book 1-on-1 Call',
    navLinks: [
      { id: 'nav-home', label: 'Home', href: '#top' },
      { id: 'nav-about', label: 'About', href: '/about' },
      { id: 'nav-programs', label: 'Programs', href: '#programs' },
      { id: 'nav-learnings', label: 'Learnings', href: YOUTUBE_CHANNEL_URL },
      { id: 'nav-contact', label: 'Get In Touch', href: '#contact' },
    ],
  },
  hero: {
    badge: 'Health Care • Homeopathy • Meditation',
    headline: 'Dr. Vinay Maisuriya',
    subheadline:
      'Personalized constitutional homeopathy, grounded Vedic astrology insights, and practical meditation guidance—designed to restore physical vitality, life direction, and everyday calm.',
    primaryCta: 'Book a Consultation',
    secondaryCta: 'Explore Services',
    mediaType: 'image',
    backgroundImage: '/uploads/defaults/portrait-studio.jpg',
    backgroundVideo: '',
    introVideoUrl: '',
    videoCtaLabel: '',
    stats: [
      { id: 'st-1', value: '12+ Yrs', label: 'Clinical & Holistic Practice' },
      { id: 'st-2', value: '10,000+', label: 'Consultations Guided' },
      { id: 'st-3', value: '1-on-1', label: 'Online & In-Person Care' },
    ],
  },
  awards: [
    {
      id: 'award-1',
      title: 'Leadership Excellence Award',
      subtitle: 'National Wellness Summit',
      year: '2025',
    },
    {
      id: 'award-2',
      title: 'TEDx Featured Speaker',
      subtitle: 'Holistic Health & Clarity',
      year: '2024',
    },
    {
      id: 'award-3',
      title: 'Community Wellness Mentor',
      subtitle: 'Homeopathy & Mindfulness',
      year: '2025',
    },
  ],
  statement: {
    eyebrow: 'Integrated Philosophy',
    headline: 'Homeopathy, Astrology & Meditation',
    subtext:
      'Physical well-being, life timing, and mental stillness are deeply connected. Choose the area where you seek clarity and receive unhurried, personalized 1-on-1 guidance from Dr. Vinay Maisuriya.',
  },
  about: {
    eyebrow: 'About the Doctor',
    title: 'Meet Dr. Vinay Maisuriya',
    paragraphs: [
      `${LEGACY_HOME_BIO} ${FITNESS_WELLNESS_BIO}`,
      'In his clinical homeopathy work, he takes time to understand your complete constitution—physical history, sleep, stress triggers, and daily routine—before outlining an individualized care plan.',
      'Through Jyotish Shastra and practical meditation mentoring, he also supports clients navigating career transitions, personal decisions, and daily mental overwhelm with calm, grounded perspective.',
    ],
    ctaLabel: 'Read Bio Highlights',
    image: '/uploads/defaults/portrait-studio.jpg',
    bioModalTitle: 'About Dr. Vinay Maisuriya',
    bioModalHighlights: [
      'Classical constitutional homeopathy for acute & chronic concerns',
      'Grounded Janam Kundali & Dasha timing consultations',
      'Approachable 1-on-1 meditation guidance for busy schedules',
      'Available online worldwide and in-person by appointment',
    ],
  },
  credentials: {
    eyebrow: 'Consultations & Guidance',
    title: 'How You Can Work With Dr. Vinay Maisuriya',
    image: '/uploads/defaults/portrait-lifestyle.jpg',
    items: [
      'Unhurried 45-minute 1-on-1 consultations',
      'Constitutional homeopathy & root-cause review',
      'Vedic birth chart (Kundali) & Dasha analysis',
      'Tailored daily meditation & breathwork routines',
      'Clear preparation checklist & follow-up guidance',
      'Online via Meet / Zoom / Phone or In-Person',
    ],
    socialHeading: 'Connect Across Platforms',
    socialLinks: [
      { id: 'soc-yt', platform: 'YouTube', url: 'https://youtube.com' },
      { id: 'soc-ig', platform: 'Instagram', url: INSTAGRAM_PROFILE_URL },
      { id: 'soc-li', platform: 'LinkedIn', url: 'https://linkedin.com' },
      { id: 'soc-x', platform: 'X', url: 'https://x.com' },
    ],
  },
  book: {
    eyebrow: 'National Best-Seller',
    title: 'The Executive Edge: 29 Protocols to Stay Sharp, Strong & Unstoppable',
    subtitle: 'Practical daily operating systems for men who refuse to trade their health for ambition.',
    description:
      'Inside this actionable playbook, Vinay breaks down morning metabolic primers, focus blocks, travel nutrition, strength minimums, and deep-recovery habits engineered for packed schedules.',
    ctaLabel: 'Preview & Order Book',
    image: '/uploads/defaults/book-mockup.svg',
    previewHighlights: [
      'Chapter 1: The High-Energy Morning Blueprint (Under 20 Minutes)',
      'Chapter 4: Executive Nutrition Without Counting Every Calorie',
      'Chapter 7: Reversing Burnout & Rebuilding Deep Sleep',
      'Chapter 10: The 90-Day Discipline Scorecard',
    ],
    orderLink: '#contact',
  },
  programsSection: {
    featuredProgramId: 'course-reverse-diabetes',
    eyebrow: 'Services & Courses',
    title: 'Consultations, Courses & Meditation',
    subtitle: 'Select a consultation or course below to view full details on what is included, how it works, and how to get started.',
    cardCtaLabel: 'View Details',
  },
  programs: [
    {
      id: 'service-homeopathy',
      slug: 'homeopathy',
      badge: '1-on-1 Consultation',
      title: 'Homeopathy',
      summary: 'Speak with Dr. Vinay Maisuriya about a homeopathy consultation.',
      description:
        'A dedicated one-on-one homeopathy consultation focused on understanding your complete health picture—physical symptoms, lifestyle, stress triggers, and medical history—to guide an individualized, gentle path forward.',
      overview:
        'Homeopathic care looks beyond isolated symptoms to understand the root pattern behind what you are experiencing. During your consultation with Dr. Vinay Maisuriya, you have unhurried time to discuss acute or long-standing concerns, ask how homeopathic remedies work alongside your current routine, and receive a clear, structured care plan.',
      duration: '45 mins',
      format: 'Online / In-Person',
      price: '',
      image: '/images/about-homeopathy.jpg',
      imageAlt: 'Homeopathic amber vials and consultation notes on a desk',
      includedTitle: 'What Is Included in a Homeopathy Consultation',
      highlights: [
        'Comprehensive constitutional case-taking covering physical symptoms, sleep, digestion, energy, and stress patterns',
        'Review of your medical history, ongoing medications, and recent lab or clinical reports',
        'Individualized homeopathic remedy selection tailored to your specific constitution',
        'Clear dosage schedule, potency guidance, and safety instructions',
        'Practical lifestyle and daily habit recommendations to support recovery',
        'Guidance on expected timelines and when to schedule follow-up reviews',
      ],
      topics: [
        {
          title: 'Chronic & Recurring Concerns',
          description: 'Long-standing allergies, migraines, respiratory sensitivities, skin issues, and digestive imbalances.',
        },
        {
          title: 'Stress, Sleep & Energy',
          description: 'Addressing fatigue, burnout recovery, irregular sleep cycles, and stress-linked physical symptoms.',
        },
        {
          title: 'Immunity & Family Wellness',
          description: 'Gentle constitutional support for seasonal resilience and overall day-to-day vitality.',
        },
        {
          title: 'Integrative Guidance',
          description: 'Understanding how homeopathy fits thoughtfully alongside your existing medical care.',
        },
      ],
      processSteps: [
        {
          title: 'Share Your Case Background',
          description: 'Note your primary symptoms, duration, and any medical reports or current prescriptions before the session.',
        },
        {
          title: 'In-Depth 1-on-1 Evaluation',
          description: 'Dr. Vinay Maisuriya walks through your physical, mental, and lifestyle patterns to identify the root picture.',
        },
        {
          title: 'Personalized Remedy & Follow-Up Plan',
          description: 'Receive clear guidance on remedy usage, what changes to observe, and how follow-ups are structured.',
        },
      ],
      preparation: [
        'A brief list of your main health concerns and when they started',
        'Recent medical reports, test results, or prescriptions you are currently taking',
        'Observations on your sleep, appetite, energy levels, and what makes symptoms better or worse',
      ],
      faqs: [
        {
          question: 'Can I take homeopathy alongside existing conventional medicines?',
          answer: 'In most situations, yes. Share all current medications during your consultation so your guidance is coordinated safely and clearly.',
        },
        {
          question: 'What happens during the first consultation?',
          answer: 'The first session focuses on detailed case-taking so Dr. Vinay Maisuriya understands both your immediate symptoms and broader health history before outlining next steps.',
        },
        {
          question: 'Are online homeopathy consultations available?',
          answer: 'Yes. Consultations are available via Google Meet, Zoom, or Phone Call, as well as in-person by appointment.',
        },
      ],
    },
    {
      id: 'service-astrology',
      slug: 'astrology',
      badge: 'Personal Reading',
      title: 'Astrology',
      summary: 'Request a personal astrology consultation.',
      description:
        'A personalized Vedic astrology consultation examining your birth chart, current planetary periods, and upcoming transits to bring clarity to life decisions, timing, and personal direction.',
      overview:
        'An astrology consultation with Dr. Vinay Maisuriya is grounded, reflective, and practical. Rather than vague predictions, the session translates your Janam Kundali, Dasha cycles, and planetary transits into clear perspective on your strengths, recurring patterns, and favorable windows for key decisions.',
      duration: '45 mins',
      format: 'Google Meet / Zoom / Phone',
      price: '',
      image: '/images/about-astrology.jpg',
      imageAlt: 'Hand-drawn astrology birth chart in an open notebook',
      includedTitle: 'What Is Included in an Astrology Consultation',
      highlights: [
        'Complete Janam Kundali (birth chart) analysis including Ascendant, Moon sign, and key planetary yogas',
        'Review of your active Mahadasha, Antardasha, and significant upcoming transits',
        'Focused insights on career, business, finances, relationships, or life transitions',
        'Identification of core strengths, timing windows, and recurring life patterns',
        'Dedicated Q&A time for your specific personal or professional questions',
        'Practical, grounded alignment and mindset takeaways you can apply immediately',
      ],
      topics: [
        {
          title: 'Career, Business & Growth',
          description: 'Evaluating role changes, leadership transitions, entrepreneurial timing, and long-term direction.',
        },
        {
          title: 'Relationships & Compatibility',
          description: 'Understanding interpersonal dynamics, partnership harmony, and timing around marriage or family milestones.',
        },
        {
          title: 'Life Transitions & Timing',
          description: 'Navigating major planetary shifts, relocation decisions, and periods of uncertainty with clarity.',
        },
        {
          title: 'Self-Understanding & Purpose',
          description: 'Recognizing natural inclinations, strengths, and lessons reflected in your natal chart.',
        },
      ],
      processSteps: [
        {
          title: 'Submit Birth Details & Questions',
          description: 'Provide your date, exact time, and place of birth along with the 2–3 key areas you want to focus on.',
        },
        {
          title: 'Chart & Timing Walkthrough',
          description: 'Explore your natal chart, current Dasha period, and transits in clear, everyday language.',
        },
        {
          title: 'Q&A & Practical Takeaways',
          description: 'Discuss your specific questions and leave with structured clarity on timing and next steps.',
        },
      ],
      preparation: [
        'Date of birth, exact time of birth (as accurate as possible), and city/place of birth',
        'A clear list of 2 to 4 specific questions or life areas you wish to explore',
        'A notebook or quiet space to capture timing windows and key insights',
      ],
      faqs: [
        {
          question: 'What if I am not completely sure about my exact birth time?',
          answer: 'Share the closest estimated time you have and mention it in your booking notes so we can discuss what level of chart precision is possible.',
        },
        {
          question: 'How many topics can we cover in one session?',
          answer: 'Most sessions comfortably cover an overall chart & timing overview plus 2 to 4 focused questions in depth.',
        },
        {
          question: 'Is the consultation predictive or guidance-oriented?',
          answer: 'It combines traditional chart and Dasha timing analysis with practical, grounded guidance to help you make informed decisions.',
        },
      ],
    },
    {
      id: 'service-meditation',
      slug: 'meditation',
      badge: 'Guided Practice',
      title: 'Meditation',
      summary: 'Get guidance for starting or continuing a meditation practice.',
      description:
        'A personalized meditation guidance session designed to help you start smoothly, overcome restlessness or inconsistency, and build a calm, sustainable daily practice that fits your real schedule.',
      overview:
        'Many people struggle with meditation because they try rigid techniques that do not match their temperament or daily routine. With Dr. Vinay Maisuriya, you learn approachable breathwork, posture, and awareness practices tailored to your starting point—whether you are a complete beginner or looking to deepen an existing habit.',
      duration: '45 mins',
      format: 'Live Guided Session',
      price: '',
      image: '/images/about-meditation.jpg',
      imageAlt: 'Meditation cushion on a woven mat in a calm sunlit space',
      includedTitle: 'What Is Included in a Meditation Session',
      highlights: [
        'Assessment of your current routine, stress levels, and previous experience with meditation',
        'Live guided breathwork and awareness practice tailored to your comfort level',
        'Techniques for handling racing thoughts, restlessness, and mental fatigue',
        'A realistic 10-to-20 minute daily meditation routine designed around your schedule',
        'Posture, breathing, and environment setup tips for effortless consistency',
        'Recommendations for progressing your practice steadily over the coming weeks',
      ],
      topics: [
        {
          title: 'Starting From Scratch',
          description: 'Simple, structured foundational practices for beginners without overwhelm or complicated rules.',
        },
        {
          title: 'Stress Relief & Mental Clarity',
          description: 'Calming nervous-system overload, improving emotional balance, and resetting after demanding workdays.',
        },
        {
          title: 'Deepening Consistency',
          description: 'Overcoming common plateaus, irregular habits, and distractions when restarting a lapsed practice.',
        },
        {
          title: 'Focus & Presence in Daily Life',
          description: 'Carrying steadiness and mindful attention from your cushion into work, leadership, and relationships.',
        },
      ],
      processSteps: [
        {
          title: 'Understand Your Starting Point',
          description: 'Discuss your daily schedule, goals, and any challenges you have faced with meditation so far.',
        },
        {
          title: 'Guided Practice Together',
          description: 'Experience a calm, step-by-step guided session with real-time adjustments for breath and posture.',
        },
        {
          title: 'Build Your Daily Routine',
          description: 'Leave with a clear, practical daily structure you can maintain on busy weekdays and weekends alike.',
        },
      ],
      preparation: [
        'A quiet, comfortable spot where you can sit undisturbed for the duration of the session',
        'Comfortable clothing and a chair or cushion that supports an upright, relaxed posture',
        'No prior meditation experience is needed—just bring your questions and curiosity',
      ],
      faqs: [
        {
          question: 'I cannot stop my thoughts when I close my eyes. Can I still meditate?',
          answer: 'Yes. Meditation is not about forcing thoughts to stop; it is about learning how to relate to them calmly. We cover practical techniques specifically for busy minds.',
        },
        {
          question: 'How much time do I need each day to see benefits?',
          answer: 'Even 10 to 15 consistent minutes a day makes a meaningful difference. We tailor the routine to a duration you can realistically sustain.',
        },
        {
          question: 'Do I need to sit cross-legged on the floor?',
          answer: 'Not at all. Sitting comfortably in a supportive chair with an upright spine works wonderfully.',
        },
      ],
    },
    {
      id: "course-reverse-diabetes",
      slug: "type-2-diabetes",
      badge: "Doctor-Led Course",
      title: "Type 2 Diabetes Essentials",
      summary: "A 12-week course with Dr. Vinay Maisuriya on everyday meals, movement, and understanding your blood sugar readings.",
      description: "Build a routine that fits real life. Explore how meals, activity, sleep, and stress fit into type 2 diabetes care, and learn how to bring useful questions and tracking notes to your care team.",
      overview: "Designed for adults living with type 2 diabetes and caregivers who want to understand the day-to-day decisions involved in care. The course is educational. Take medicines as prescribed and discuss any treatment changes with your prescribing clinician.",
      duration: "12 Weeks",
      format: "Online Course + Guided Q&A",
      price: "",
      image: "/uploads/defaults/portrait-lifestyle.jpg",
      imageAlt: "Dr. Vinay Maisuriya",
      includedTitle: "What You’ll Learn",
      highlights: [
        "Blood sugar, insulin resistance, and the role of HbA1c",
        "Building balanced meals around familiar, home-cooked foods",
        "Making room for movement, rest, and stress management",
        "Keeping a glucose and habit log for follow-up visits",
        "Turning common diabetes myths into questions for your care team"
      ],
      topics: [
        {
          title: "Make sense of your readings",
          description: "Learn what HbA1c and home glucose readings measure, and which patterns are worth discussing at your next appointment."
        },
        {
          title: "Plan meals you can repeat",
          description: "Work through familiar meal examples, portions, and practical swaps for busy weekdays and family meals."
        },
        {
          title: "Fit movement into your day",
          description: "Explore ways to build activity into your schedule and how to discuss exercise safety with your care team."
        },
        {
          title: "Build a follow-up routine",
          description: "Organize questions about your readings, sleep, stress, and medicines so you can review them with your clinician."
        }
      ],
      processSteps: [
        {
          title: "Start with your current routine",
          description: "Note your usual meals, activity, and any readings you already collect as part of your care plan."
        },
        {
          title: "Work through the modules",
          description: "Use the meal, movement, and tracking examples to identify changes that fit your circumstances."
        },
        {
          title: "Bring your questions to Q&A",
          description: "Review course topics and prepare questions to take to your own diabetes care team."
        }
      ],
      preparation: [
        "Bring a notebook or a digital habit log",
        "Keep a recent HbA1c result or glucose log handy if you already have one",
        "Write down your top questions about meals, movement, or tracking"
      ],
      faqs: [
        {
          question: "Can I take the course if I use insulin or other diabetes medicines?",
          answer: "Yes. Follow your prescribed treatment plan and discuss changes to activity, meals, or medication with your clinician."
        },
        {
          question: "Are the meal examples useful for vegetarian or Indian home cooking?",
          answer: "Yes. The course uses familiar home-cooked meals to show how portions and food combinations can be adapted."
        },
        {
          question: "How do I ask about joining the course?",
          answer: "Use Book a Course Call to ask about availability, the schedule, and whether the course fits what you’re looking for."
        }
      ]
    },
  ],
  testimonialsSection: {
    eyebrow: 'Client Experiences',
    title: 'What Patients & Clients Are Saying',
    subtitle: 'Reflections from individuals and families who consulted Dr. Vinay Maisuriya across homeopathy, astrology, and meditation.',
  },
  testimonials: [
    {
      id: 'test-1',
      author: 'Rohan Malhotra',
      role: 'Founder & CEO • Homeopathy Consultation',
      rating: 5,
      quote:
        'Dr. Vinay Maisuriya listened to my entire health history without rushing. Within weeks of starting his constitutional homeopathy plan and sleep routine, my recurring fatigue and sinus issues improved remarkably.',
    },
    {
      id: 'test-2',
      author: 'Meera Deshmukh',
      role: 'Architect • Astrology Consultation',
      rating: 5,
      quote:
        'His astrology session was calm, clear, and completely free of fear-mongering. The way he explained my Dasha timing helped me navigate a major career transition with confidence.',
    },
    {
      id: 'test-3',
      author: 'Siddharth Joshi',
      role: 'Managing Partner • Meditation Guidance',
      rating: 5,
      quote:
        'I always struggled to stay consistent with meditation. Dr. Maisuriya gave me a simple 15-minute breathwork and awareness practice that actually fits my workday and keeps my mind steady.',
    },
    {
      id: 'test-4',
      author: 'Ananya Patel',
      role: 'Educator • Family Wellness',
      rating: 5,
      quote:
        'What sets Dr. Vinay Maisuriya apart is his patience and clarity. Whether discussing chronic allergies or stress balance, he explains everything thoughtfully and supports you step by step.',
    },
  ],
  podcastsSection: {
    eyebrow: 'YouTube Videos',
    title: 'Dr. Vinay Maisuriya on YouTube',
    subtitle: 'Watch video talks and insights on homeopathy, astrology, and meditation.',
    youtubeUrl: 'https://www.youtube.com',
  },
  podcasts: [
    {
      id: 'pod-1',
      tag: 'Homeopathy',
      title: 'Understanding Constitutional Homeopathy & Root-Cause Healing',
      showName: 'Dr. Vinay Maisuriya • YouTube',
      duration: '18 min',
      thumbnail: '/images/about-homeopathy.jpg',
      videoUrl: 'https://youtube.com',
      summary: 'How individualized homeopathic case-taking looks beyond surface symptoms to support lasting balance.',
    },
    {
      id: 'pod-2',
      tag: 'Astrology',
      title: 'Reading Your Birth Chart & Understanding Dasha Timing',
      showName: 'Dr. Vinay Maisuriya • YouTube',
      duration: '24 min',
      thumbnail: '/images/about-astrology.jpg',
      videoUrl: 'https://youtube.com',
      summary: 'A grounded introduction to planetary periods, life transitions, and practical chart interpretation.',
    },
    {
      id: 'pod-3',
      tag: 'Meditation',
      title: 'How to Build a Calm Daily Meditation Habit Without Overthinking',
      showName: 'Dr. Vinay Maisuriya • YouTube',
      duration: '15 min',
      thumbnail: '/images/about-meditation.jpg',
      videoUrl: 'https://youtube.com',
      summary: 'Simple breath and awareness practices to steady the mind even on busy schedules.',
    },
    {
      id: 'pod-4',
      tag: 'Holistic Wellness',
      title: 'Integrating Mind, Lifestyle & Clarity in Everyday Decisions',
      showName: 'Dr. Vinay Maisuriya • YouTube',
      duration: '21 min',
      thumbnail: '/uploads/defaults/portrait-studio.jpg',
      videoUrl: 'https://youtube.com',
      summary: 'Practical reflections from Dr. Vinay Maisuriya on cultivating physical vitality and inner stillness.',
    },
  ],
  contactSection: {
    eyebrow: 'Get In Touch',
    title: 'Contact Dr. Vinay Maisuriya',
    subtitle:
      'Send an inquiry or request a consultation for homeopathy, astrology, or meditation.',
    image: '/uploads/defaults/portrait-studio.jpg',
    submitLabel: 'Send Inquiry',
    bookingButtonLabel: 'Book a Consultation',
    namePlaceholder: 'Your Full Name',
    phonePlaceholder: 'Phone Number',
    emailPlaceholder: 'Email Address',
    interestPlaceholder: 'Choose an Inquiry Topic',
    messagePlaceholder: 'Share your current goal or question...',
    successTitle: 'Inquiry Received',
    successMessage: 'Thank you! Your message has been saved and our team will reach out shortly.',
  },
  formOptions: {
    meetingModes: ['Google Meet', 'Zoom', 'Phone Call', 'In-Person'],
    durations: ['30 mins', '45 mins', '60 mins', '90 mins'],
    timeSlots: [
      '09:00 AM',
      '09:30 AM',
      '10:00 AM',
      '10:30 AM',
      '11:00 AM',
      '11:30 AM',
      '12:00 PM',
      '02:00 PM',
      '02:30 PM',
      '03:00 PM',
      '03:30 PM',
      '04:00 PM',
      '04:30 PM',
      '05:00 PM',
      '06:00 PM',
    ],
    interestOptions: [
      'Homeopathy',
      'Astrology',
      'Meditation',
      'Type 2 Diabetes Essentials',
    ],
  },
  footer: {
    brandName: 'Dr. Vinay Maisuriya',
    tagline: 'Homeopathy, Astrology & Meditation',
    copyrightText: '© 2026 Vinay Maisuriya. All Rights Reserved.',
    adminPortalLabel: 'SuperAdmin Portal',
    policies: [
      {
        id: 'pol-privacy',
        title: 'Privacy Policy',
        content:
          'We respect your privacy. Contact details, appointment dates, and project inquiries submitted on this platform are used solely to coordinate your consultation or requested program with Vinay Maisuriya.',
      },
      {
        id: 'pol-terms',
        title: 'Terms & Conditions',
        content:
          'Coaching programs and workshops are educational and performance-focused. Please reschedule at least 12 hours in advance if you cannot attend a confirmed 1-on-1 slot.',
      },
      {
        id: 'pol-refund',
        title: 'Refund Policy',
        content:
          'Cohort enrollments and workshop bookings can be rescheduled or refunded according to the terms shared in your welcome confirmation.',
      },
    ],
  },
};

refreshDefaultPhotos(DEFAULT_SITE_CONTENT);

function hydrateProfileDetails(content) {
  refreshDefaultPhotos(content);
  const paragraphs = content.about?.paragraphs;
  const bioIndex = paragraphs?.indexOf(LEGACY_HOME_BIO) ?? -1;
  if (bioIndex >= 0) {
    paragraphs[bioIndex] = DEFAULT_SITE_CONTENT.about.paragraphs[0];
  }

  if (content.aboutPagePractice?.practiceText === LEGACY_PRACTICE_BIO) {
    content.aboutPagePractice.practiceText = DEFAULT_SITE_CONTENT.aboutPagePractice.practiceText;
  }

  for (const social of content.credentials?.socialLinks || []) {
    if (/^https?:\/\/(?:www\.)?instagram\.com\/?$/i.test(social.url?.trim())) {
      social.url = INSTAGRAM_PROFILE_URL;
    }
  }

  for (const link of content.header?.navLinks || []) {
    const isLearnings = link.id === 'nav-learnings' || link.label?.trim().toLowerCase() === 'learnings';
    if (isLearnings && /^\/?#(?:podcast|learnings)$/.test(link.href?.trim())) {
      link.href = YOUTUBE_CHANNEL_URL;
    }
  }
  return content;
}

module.exports = { DEFAULT_SITE_CONTENT, hydrateProfileDetails };
