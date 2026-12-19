const mongoose = require('mongoose');

const aboutEntrySchema = new mongoose.Schema(
  {
    id: String,
    label: String,
    title: String,
    summary: String,
    details: String,
    bullets: [String],
    image: String,
    imageAlt: String,
    buttonLabel: String,
    videoUrl: String,
    bookingService: String,
  },
  { _id: false }
);

const siteContentSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      default: 'main',
      unique: true,
    },
    siteSettings: {
      copy: { type: Map, of: String },
      hiddenSections: [String],
      homeOrder: [String],
      pages: [{
        id: String,
        slug: String,
        title: String,
        description: String,
        body: String,
        image: String,
        imageAlt: String,
        blocks: [{
          _id: false,
          id: String,
          type: { type: String, enum: ['text', 'image', 'video', 'button'] },
          heading: String,
          text: String,
          url: String,
          alt: String,
        }],
      }],
    },
    announcement: {
      enabled: { type: Boolean, default: true },
      text: { type: String, default: '' },
      ctaLabel: { type: String, default: '' },
      ctaHref: { type: String, default: '#programs' },
    },
    header: {
      brandName: { type: String, default: 'Vinay Maisuriya' },
      brandSubtitle: { type: String, default: 'Performance & Life Architect' },
      monogram: { type: String, default: 'VM' },
      logo: { type: String, trim: true },
      logoOnly: { type: Boolean, default: false },
      brandMark: { type: String, enum: ['auto', 'logo', 'monogram'], default: 'auto' },
      ctaLabel: { type: String, default: 'Book Session' },
      navLinks: [
        {
          id: String,
          label: String,
          href: String,
        },
      ],
    },
    hero: {
      badge: { type: String, default: '' },
      headline: { type: String, default: '' },
      subheadline: { type: String, default: '' },
      primaryCta: { type: String, default: '' },
      secondaryCta: { type: String, default: '' },
      mediaType: { type: String, default: 'image' },
      backgroundImage: { type: String, default: '' },
      backgroundVideo: { type: String, default: '' },
      introVideoUrl: { type: String, default: '' },
      videoCtaLabel: { type: String, default: 'Watch Keynote' },
      stats: [
        {
          id: String,
          value: String,
          label: String,
        },
      ],
    },
    awards: [
      {
        id: String,
        title: String,
        subtitle: String,
        year: String,
      },
    ],
    statement: {
      eyebrow: { type: String, default: '' },
      headline: { type: String, default: '' },
      subtext: { type: String, default: '' },
    },
    about: {
      eyebrow: { type: String, default: '' },
      title: { type: String, default: '' },
      paragraphs: [String],
      ctaLabel: { type: String, default: '' },
      image: { type: String, default: '' },
      bioModalTitle: { type: String, default: '' },
      bioModalHighlights: [String],
    },
    credentials: {
      eyebrow: { type: String, default: '' },
      title: { type: String, default: '' },
      image: { type: String, default: '' },
      items: [String],
      socialHeading: { type: String, default: '' },
      socialLinks: [
        {
          id: String,
          platform: String,
          url: String,
        },
      ],
    },
    aboutPageIntro: {
      type: new mongoose.Schema({
        eyebrow: String,
        title: String,
        subtitle: String,
        image: String,
        imageAlt: String,
        exploreLabel: String,
      }, { _id: false }),
      default: null,
    },
    aboutPagePractice: {
      type: new mongoose.Schema({
        practiceTitle: String,
        practiceText: String,
        practiceImage: String,
        practiceImageAlt: String,
      }, { _id: false }),
      default: null,
    },
    aboutPageStories: { type: [aboutEntrySchema], default: null },
    aboutPageStats: {
      type: [
        new mongoose.Schema(
          {
            id: String,
            value: String,
            label: String,
          },
          { _id: false }
        ),
      ],
      default: null,
    },
    aboutPagePhilosophy: {
      type: new mongoose.Schema(
        {
          eyebrow: String,
          title: String,
          text: String,
        },
        { _id: false }
      ),
      default: null,
    },
    aboutPageMedia: {
      type: new mongoose.Schema({
        title: String,
        items: [aboutEntrySchema],
      }, { _id: false }),
      default: null,
    },
    aboutPageQuote: {
      type: new mongoose.Schema(
        {
          quote: String,
          author: String,
          role: String,
          image: String,
        },
        { _id: false }
      ),
      default: null,
    },
    aboutPageEvents: {
      type: new mongoose.Schema(
        {
          title: String,
          subtitle: String,
          items: [
            new mongoose.Schema(
              {
                id: String,
                title: String,
                caption: String,
                image: String,
              },
              { _id: false }
            ),
          ],
        },
        { _id: false }
      ),
      default: null,
    },
    aboutPageClosing: {
      type: new mongoose.Schema({
        title: String,
        text: String,
        bookingLabel: String,
        contactLabel: String,
      }, { _id: false }),
      default: null,
    },
    book: {
      eyebrow: { type: String, default: '' },
      title: { type: String, default: '' },
      subtitle: { type: String, default: '' },
      description: { type: String, default: '' },
      ctaLabel: { type: String, default: '' },
      image: { type: String, default: '' },
      previewHighlights: [String],
      orderLink: { type: String, default: '' },
    },
    programsSection: {
      eyebrow: { type: String, default: '' },
      title: { type: String, default: '' },
      subtitle: { type: String, default: '' },
      cardCtaLabel: { type: String, default: 'Explore Program' },
      featuredProgramId: { type: String, default: 'course-reverse-diabetes' },
    },
    programs: [
      {
        id: String,
        slug: String,
        badge: String,
        title: String,
        summary: String,
        description: String,
        overview: String,
        duration: String,
        price: String,
        priceInPaise: {
          type: Number,
          validate: {
            validator: (value) => value === null || (Number.isSafeInteger(value) && (value === 0 || value >= 100)),
            message: 'Course selling price must be zero or at least ₹1.',
          },
        },
        groupSessions: {
          type: [new mongoose.Schema({
            id: { type: String, required: true, match: /^[a-zA-Z0-9-]+$/ },
            date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
            time: { type: String, required: true, match: /^([01]\d|2[0-3]):[0-5]\d$/ },
            capacity: {
              type: Number, required: true, min: 1, max: 10000,
              validate: Number.isSafeInteger,
            },
          }, { _id: false })],
          default: undefined,
          validate: {
            validator: (sessions) => sessions == null || (
              new Set(sessions.map((session) => session.id)).size === sessions.length &&
              new Set(sessions.map(({ date, time }) => date + 'T' + time)).size === sessions.length
            ),
            message: 'Group sessions must have distinct dates and times.',
          },
        },
        format: String,
        image: String,
        imageAlt: String,
        includedTitle: String,
        useCustomDetails: Boolean,
        kind: { type: String, enum: ['consultation', 'course'] },
        bookingLabel: String,
        askLabel: String,
        inquiryLabel: String,
        inquiryUrl: String,
        closingHeading: String,
        closingText: String,
        highlights: [String],
        topics: [
          {
            title: String,
            description: String,
          },
        ],
        processSteps: [
          {
            title: String,
            description: String,
          },
        ],
        preparation: [String],
        faqs: [
          {
            question: String,
            answer: String,
          },
        ],
      },
    ],
    testimonialsSection: {
      eyebrow: { type: String, default: '' },
      title: { type: String, default: '' },
      subtitle: { type: String, default: '' },
    },
    testimonials: [
      {
        id: String,
        author: String,
        role: String,
        rating: { type: Number, default: 5 },
        quote: String,
      },
    ],
    podcastsSection: {
      eyebrow: { type: String, default: '' },
      title: { type: String, default: '' },
      subtitle: { type: String, default: '' },
      youtubeUrl: { type: String, default: '' },
    },
    podcasts: [
      {
        id: String,
        tag: String,
        title: String,
        showName: String,
        duration: String,
        thumbnail: String,
        videoUrl: String,
        summary: String,
      },
    ],
    contactSection: {
      eyebrow: { type: String, default: '' },
      title: { type: String, default: '' },
      subtitle: { type: String, default: '' },
      image: { type: String, default: '' },
      submitLabel: { type: String, default: 'Submit Request' },
      bookingButtonLabel: { type: String, default: 'Schedule Live 1-on-1 Call' },
      namePlaceholder: { type: String, default: 'Your Full Name' },
      phonePlaceholder: { type: String, default: 'Phone Number' },
      emailPlaceholder: { type: String, default: 'Email Address' },
      interestPlaceholder: { type: String, default: 'Select Program / Interest' },
      messagePlaceholder: { type: String, default: 'Tell Vinay about your goals...' },
      successTitle: { type: String, default: 'Message Received' },
      successMessage: {
        type: String,
        default: 'Thank you for reaching out. Our team will connect with you shortly.',
      },
    },
    formOptions: {
      meetingModes: [String],
      durations: [String],
      timeSlots: [String],
      interestOptions: [String],
    },
    footer: {
      brandName: { type: String, default: 'Vinay Maisuriya' },
      tagline: { type: String, default: '' },
      copyrightText: { type: String, default: '' },
      adminPortalLabel: { type: String, default: 'SuperAdmin Portal' },
      policies: [
        {
          id: String,
          title: String,
          content: String,
        },
      ],
    },
  },
  { timestamps: true }
);

const SiteContent = mongoose.model('SiteContent', siteContentSchema);

module.exports = { SiteContent };
