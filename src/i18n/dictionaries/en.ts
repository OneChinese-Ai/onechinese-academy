import type { Dictionary } from "./th";

const en: Dictionary = {
  meta: {
    title: "OneChinese — Learn Chinese with Confidence",
    description:
      "OneChinese Academy is a complete Chinese learning platform, from your first words to HSK 6. Learn anywhere, anytime.",
  },
  nav: {
    home: "Home",
    courses: "Courses",
    pricing: "Pricing",
    about: "About",
    cta: "Start for free",
    language: "Language",
    menu: "Menu",
  },
  draftNotice: "This website is under construction — courses, prices and contact details are placeholders",
  home: {
    hero: {
      badge: "Learn Chinese online",
      title: "Really speak Chinese. Start with OneChinese.",
      subtitle:
        "Step-by-step lessons from pinyin to HSK 6. Practise listening, speaking, reading and writing with exercises that adapt to your level.",
      primaryCta: "Start for free",
      secondaryCta: "Browse courses",
    },
    features: {
      title: "Why OneChinese",
      items: [
        {
          title: "Built on the HSK standard",
          desc: "Content is organised by HSK levels 1–6, so you always know where you are and what comes next.",
        },
        {
          title: "Pronunciation with native speakers",
          desc: "Listen to real voices and practise Chinese tones until you speak with confidence.",
        },
        {
          title: "Learn anywhere, anytime",
          desc: "Works on phone and computer, with your progress synced automatically.",
        },
        {
          title: "Clear explanations",
          desc: "Grammar and vocabulary explained simply, designed for real learners.",
        },
      ],
    },
    steps: {
      title: "Get started in 3 easy steps",
      items: [
        { title: "Sign up", desc: "Create a free account in seconds" },
        { title: "Take a placement test", desc: "A short test finds the right starting point for you" },
        { title: "Learn a little every day", desc: "15 minutes a day is enough to see real progress" },
      ],
    },
    ctaBanner: {
      title: "Ready to start learning Chinese?",
      subtitle: "Try the first lesson for free — no credit card required",
      button: "Start for free",
    },
  },
  courses: {
    title: "Courses",
    subtitle: "Choose the level that fits you, from complete beginner to advanced",
    lessons: "lessons",
    words: "words",
    levels: {
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced",
    },
    items: [
      { code: "HSK 1", name: "Chinese Basics", desc: "Pinyin, tones and essential everyday sentences" },
      { code: "HSK 2", name: "Everyday Communication", desc: "Introduce yourself, go shopping, ask for directions and hold simple conversations" },
      { code: "HSK 3", name: "Intermediate Chinese", desc: "Tell stories, share opinions and read short texts" },
      { code: "HSK 4", name: "Fluent Conversation", desc: "Talk naturally with native speakers on a wide range of topics" },
      { code: "HSK 5", name: "Advanced Chinese", desc: "Read the news, watch shows and write essays" },
      { code: "HSK 6", name: "Mastery", desc: "Use Chinese confidently for work and study" },
    ],
  },
  pricing: {
    title: "Pricing & Plans",
    subtitle: "Pick the plan that fits your goals. Cancel anytime.",
    popular: "Most popular",
    periods: {
      free: "forever",
      month: "/ month",
      year: "/ year",
    },
    plans: {
      free: {
        name: "Free",
        desc: "Try before you decide",
        features: ["Selected HSK 1 lessons", "Placement test", "Pinyin and tone practice"],
        cta: "Start free",
      },
      monthly: {
        name: "Monthly",
        desc: "Every course, maximum flexibility",
        features: ["All courses HSK 1–6", "Unlimited exercises", "Pronunciation practice with feedback", "Progress tracking"],
        cta: "Go monthly",
      },
      yearly: {
        name: "Yearly",
        desc: "Best value for committed learners",
        features: ["Everything in Monthly", "Save compared to monthly", "HSK mock exams", "Certificate on completion"],
        cta: "Go yearly",
      },
    },
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "I have no Chinese at all. Can I still join?",
        a: "Absolutely. HSK 1 starts with pinyin and tones and is designed for complete beginners.",
      },
      {
        q: "Can I cancel my subscription?",
        a: "Yes, cancel anytime. You keep access until the end of your current billing period.",
      },
      {
        q: "Which payment methods do you accept?",
        a: "Credit/debit cards and PromptPay.",
      },
    ],
  },
  about: {
    title: "About us",
    intro:
      "OneChinese Academy was founded to make learning Chinese simple and enjoyable for everyone. We combine proven teaching methods with technology so you can learn at your own pace.",
    missionTitle: "Our mission",
    mission: "Help every learner communicate in Chinese with confidence and open new doors in study and work.",
    valuesTitle: "What we believe in",
    values: [
      { title: "Clarity", desc: "Everything explained clearly and ready to use in real life" },
      { title: "Consistency", desc: "A little every day beats cramming once" },
      { title: "Learner first", desc: "We listen to feedback and keep improving our lessons" },
    ],
    contactTitle: "Contact us",
    contactSubtitle: "Questions or feedback? Reach our team through any channel.",
    email: "Email",
    line: "LINE",
    facebook: "Facebook",
  },
  footer: {
    tagline: "Learn Chinese with confidence",
    rights: "All rights reserved",
  },
};

export default en;
