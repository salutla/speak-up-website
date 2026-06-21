import type { Dictionary } from "./fr";

/** English dictionary — same structure as French. */
export const dictionary: Dictionary = {
  meta: {
    title: "SpeakUp Camp — Online Language Camp for Kids in Morocco | July 2026",
    description:
      "Intensive French and English online camp for children aged 8–16 in Morocco. 12 live sessions in July 2026, small groups, AI workshop and certificate. Early bird pricing.",
    keywords: [
      "summer English camp Morocco",
      "online French lessons kids Casablanca",
      "July language camp online Morocco",
      "language camp children Morocco",
      "learn English child Rabat",
    ],
    ogAlt: "SpeakUp Camp — online language camp for children, July 2026",
  },
  site: {
    brand: "SpeakUp Camp",
    tagline: "Intensive Language Camp — July 2026",
    trackFr: "Camp Prends la Parole",
    trackEn: "SpeakUp Camp",
    trackSubtitle: "Camp Prends la Parole · SpeakUp Camp",
    timezoneLabel: "Morocco · GMT+1",
    limitedSeats: "limited spots",
  },
  nav: {
    programme: "Program",
    coach: "The Coach",
    reviews: "Reviews",
    pricing: "Pricing",
    faq: "FAQ",
    reserve: "Book now",
  },
  hero: {
    badge: "limited spots",
    title: "Your child finds their voice. For real. In 1 month.",
    subtitleBefore: "An intensive online language camp for children aged",
    ageRange: "8 to 16",
    subtitleAfter:
      ". In one month, your child breaks through the communication barrier, speaks French or English with confidence, and leaves with a real project built with artificial intelligence.",
    ctaPrimary: "Book my child's spot now",
    ctaSecondary: "Discover the program",
    earlyBirdLine: "Early bird: {price} {currency} until {deadline} · First class {firstSession}",
  },
  countdown: {
    label: "Launch offer",
    until: "until {deadline}",
    seatsLeft: "{total} spots left ({fr} French · {en} English)",
    days: "days",
    hours: "h",
    minutes: "min",
    seconds: "sec",
    expired: "Early bird offer ended — spots still available",
    loading: "Loading…",
  },
  stats: [
    { value: "10", label: "max children per group" },
    { value: "12", label: "live sessions in July" },
    { value: "100%", label: "online, from anywhere" },
    { value: "8–16", label: "years, all levels" },
  ],
  problem: {
    eyebrow: "The problem",
    title: "Summer passes… and languages fade away",
    subtitle:
      "Every year, it's the same story. July arrives, school stops, and by September your child has forgotten everything. Or worse: they still hesitate, blush, and refuse to speak.",
    items: [
      {
        icon: "😶",
        title: "Fear of speaking",
        desc: "Classes aren't enough to break the block. The child knows the rules but won't speak.",
      },
      {
        icon: "🔄",
        title: "Summer erases progress",
        desc: "Without regular practice, skills fade fast. The next school year starts from zero.",
      },
      {
        icon: "😴",
        title: "Boring methods",
        desc: "Traditional classes don't engage. Children lose interest after 10 minutes.",
      },
      {
        icon: "🤖",
        title: "AI is here, they're not ready",
        desc: "Language and technology go hand in hand today. Not preparing them means leaving them behind.",
      },
    ],
  },
  solution: {
    eyebrow: "The solution",
    title: "A summer camp that truly changes things",
    subtitle:
      "Not just another online course. A lively, action-based method designed to get your child speaking from the very first session.",
    points: [
      "Live, interactive sessions — no pre-recorded videos",
      "Learning by doing: speak, create, and play in the language",
      "Groups of 10 children max for truly personalized follow-up",
      "A full week dedicated to creating with AI",
      "Weekly progress report sent to parents",
      "SpeakUp Camp certificate of achievement at the end of the month",
    ],
    cta: "Book my child's spot",
  },
  tracks: {
    eyebrow: "Choose a language",
    title: "Two camps, one mission: get your child speaking",
    subtitle: "You choose the language. The program, method, and coaching are the same.",
    seatsLeft: "{count} spots left",
    book: "Book →",
    whatsappIntro:
      "I'd like to enroll my child in {trackName} ({lang}). Are there still spots available?",
    items: [
      {
        flag: "🇫🇷",
        name: "Camp Prends la Parole",
        langKey: "fr",
        langLabel: "French",
        desc: "For children learning French or who want more fluency, confidence, and ease in the language of Molière.",
      },
      {
        flag: "🇬🇧",
        name: "SpeakUp Camp",
        langKey: "en",
        langLabel: "English",
        desc: "For children who want to speak English with ease, without hesitation, and understand the modern English-speaking world.",
      },
    ],
  },
  forWho: {
    eyebrow: "Who is it for?",
    title: "This camp is made for your child",
    subtitle:
      "No advanced level required. Designed for ages 8–16. If your child fits one of these profiles, they're in exactly the right place.",
    items: [
      {
        icon: "🌱",
        title: "Just starting the language",
        desc: "Little or no experience in French or English? That's the ideal starting point for this camp.",
      },
      {
        icon: "🤐",
        title: "Understands but won't speak",
        desc: "They know words and follow in class, but freeze when it's time to talk. Fear of mistakes holds them back.",
      },
      {
        icon: "🚀",
        title: "Wants fast results",
        desc: "Your child wants to progress quickly and feel the difference in one month. They're ready to commit.",
      },
      {
        icon: "✨",
        title: "Curious and creative",
        desc: "They love creating, discovering, and experimenting. The AI module and final project will excite them.",
      },
    ],
  },
  program: {
    eyebrow: "The program",
    title: "4 weeks. 1 transformation.",
    subtitle:
      "Each week has a clear goal. We move forward together, step by step, until the grand final presentation in July.",
    items: [
      {
        week: "Week 1",
        icon: "🔓",
        title: "Unlock",
        desc: "Break the fear of speaking: essential vocabulary, role-play, basic confidence. Enter the language stress-free.",
      },
      {
        week: "Week 2",
        icon: "🏗️",
        title: "Build",
        desc: "Living grammar through stories, simple debates, and mini-challenges. Structure that supports speech.",
      },
      {
        week: "Week 3",
        icon: "🤖",
        title: "Create with AI",
        desc: "Each child builds their own interactive project in the language using AI tools. Double learning: language and technology.",
      },
      {
        week: "Week 4",
        icon: "🏆",
        title: "Perform",
        desc: "Final presentation, real conversation simulation, certificate ceremony. The child proves their transformation.",
      },
    ],
  },
  included: {
    eyebrow: "What's included",
    title: "Everything your child receives",
    badgeIncluded: "Included",
    badgeBonus: "Exclusive bonus",
    items: [
      {
        icon: "🎥",
        title: "12 live interactive sessions",
        desc: "Monday, Wednesday, Friday, 9:30–11:00 AM (Morocco time, GMT+1). On Google Meet, live.",
      },
      {
        icon: "📊",
        title: "Weekly parent report",
        desc: "Every week, you receive a detailed progress report for your child.",
      },
      {
        icon: "💬",
        title: "Private parents WhatsApp group",
        desc: "Resources, tips, and ongoing support between sessions.",
      },
      {
        icon: "🎓",
        title: "Personalized certificate",
        desc: "At the end of the month, each child receives a SpeakUp Camp certificate with their name.",
      },
      {
        icon: "🔁",
        title: "Session replays",
        desc: "If your child misses a session, the replay is available so they don't miss anything.",
      },
      {
        icon: "🤖",
        title: "AI workshop included",
        desc: "A full week creating with artificial intelligence. A rare skill few children have today.",
        badge: "bonus",
      },
    ],
  },
  coach: {
    eyebrow: "Your coach",
    name: "Fadwa Naboulssi",
    role: "Communication expert · French & English teacher · coach · AI specialist",
    credentials: [
      "🎓 Master in Business",
      "🌍 Bilingual FR/EN",
      "🤖 AI Educator",
      "🎤 Communication coach",
      "📱 Digital marketing",
      "✍️ Branding",
    ],
    bio: "I'm not a traditional teacher. My career was built in the business world, in Morocco and internationally, in coaching, communication, marketing, and soft skills. Because I deeply believe in childhood and every child's potential, I wanted to put all of that at their service. I teach your children something school doesn't: the courage to express themselves in the world as it is today.",
    videoPlaceholder: "« Meet Fadwa » intro video — coming soon",
    photoAlt: "Photo of Fadwa Naboulssi",
  },
  testimonials: {
    eyebrow: "What people say",
    title: "What parents say",
    verified: "Verified review",
    credentialLabel: "Professional recommendation",
    items: [
      {
        name: "Nadia R.",
        role: "Yasmine's mom",
        childAge: "11 years old",
        city: "Casablanca",
        track: "🇬🇧 English",
        quote:
          "In 3 weeks, my daughter started watching cartoons in English on her own. She didn't want to stop. Fadwa has a way of teaching that truly inspires.",
      },
      {
        name: "Karim T.",
        role: "Adam's dad",
        childAge: "13 years old",
        city: "Rabat",
        track: "🇫🇷 French",
        quote:
          "My son was very shy when speaking. After one month, he presented an entire project in French in front of the whole family. We couldn't believe it. Fadwa leaves no child behind.",
      },
    ],
    credential: {
      name: "Fatima L.",
      role: "Fellow educator",
      city: "Agadir",
      quote:
        "A rare energy, modern pedagogy, and the ability to explain things clearly and enthusiastically. Professional and human at the same time.",
    },
  },
  guarantee: {
    headline: "Zero risk for you",
    promise:
      "If at the end of the month you don't see visible, measurable progress in your child's speaking, we'll give you a second full month, free of charge.",
    condition:
      "One simple, fair condition: your child must have attended the camp sessions. That's our commitment, because we believe in our method.",
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Join the adventure",
    launchBadge: "Launch price · early bird",
    validUntil: "Valid until {deadline} · then {regular} {currency}",
    anchor:
      "💡 Much less than one month of private lessons ({anchor}) — for 12 supervised live sessions.",
    rows: [
      {
        icon: "🏦",
        text: "Payment by bank transfer (CIH, Attijariwafa Bank, BMCE…) or CashPlus.",
      },
      {
        icon: "🔁",
        text: "Installments available: {installment} (deposit + balance), on request.",
      },
      { icon: "🧾", text: "Invoice / receipt provided on request." },
      {
        icon: "💬",
        text: "Quick confirmation via WhatsApp. First class: {firstSession}.",
      },
      {
        icon: "↩️",
        text: "Full refund available until {cancellationDeadline}.",
      },
    ],
    cta: "Enroll now",
    footnote:
      "Max 10 children per group · limited spots · French or English · {timezone}",
  },
  leadForm: {
    title: "Book in 30 seconds",
    subtitle:
      "Fill in a few details: we'll prepare your WhatsApp message and confirm availability.",
    childName: "Child's first name",
    childNamePlaceholder: "Yasmine",
    age: "Age (8–16)",
    agePlaceholder: "11",
    city: "City",
    cityPlaceholder: "Casablanca",
    preferredLang: "Preferred language",
    langFr: "🇫🇷 French",
    langEn: "🇬🇧 English",
    submit: "Continue on WhatsApp",
    privacyNote: "No data is stored here — the message opens directly in your WhatsApp.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "We answer everything",
    items: [
      {
        q: "What level is required to enroll?",
        a: "All levels are welcome, including beginners. The camp adapts to the group. The goal isn't an academic level — it's confidence in speaking.",
      },
      {
        q: "What age is the camp for?",
        a: "The camp is designed for children aged 8 to 16. Tools and activities, including the AI workshop, are adapted to this age range. No technical skills required.",
      },
      {
        q: "What are the schedule and timezone?",
        a: "Sessions are on Monday, Wednesday, and Friday, 9:30–11:00 AM Morocco time (GMT+1). They fall during the Moroccan school holidays in July.",
      },
      {
        q: "What does my child need to participate?",
        a: "A stable internet connection, a computer or tablet, and a microphone/headset. Sessions are on Google Meet.",
      },
      {
        q: "Can my child do both languages?",
        a: "Yes, if spots are available in both cohorts. Contact us on WhatsApp to check availability.",
      },
      {
        q: "We live abroad (MRE), can we participate?",
        a: "Absolutely. The camp is 100% online and open to Moroccan families worldwide. Just check that the schedule (GMT+1) works with your timezone.",
      },
      {
        q: "What if my child misses a session?",
        a: "A replay of each session is available. Your child can watch at their own pace and catch up before the next session.",
      },
      {
        q: "How do I pay, and can I get an invoice?",
        a: "Payment by bank transfer (CIH, Attijariwafa Bank, BMCE…) or CashPlus. Installments (2 × 500 DH) available on request. Invoice/receipt provided on request. Confirmation via WhatsApp.",
      },
      {
        q: "What is the cancellation policy?",
        a: "You can cancel and receive a full refund until July 2 (before the first session). After the camp starts, our progress guarantee applies.",
      },
      {
        q: "How does the guarantee work?",
        a: "If at the end of the month you don't see visible progress in your child's speaking, we offer a second full month free. Only condition: your child must have attended the camp sessions.",
      },
    ],
  },
  finalCta: {
    title: "Your child deserves this summer",
    subtitle:
      "{seats} spots left. All of {month}. A transformation that lasts a lifetime. Don't miss this chance.",
    ctaPrimary: "Book a spot now",
    ctaSecondary: "Ask a question",
    footnote: "Questions? Direct WhatsApp ({phone}), reply within 24 hours.",
  },
  footer: {
    rights: "All rights reserved.",
    privacy: "Privacy policy & parental consent",
    whatsapp: "WhatsApp",
  },
  floating: {
    ariaLabel: "Contact us on WhatsApp",
    stickyCta: "Book my spot",
    until: "until {deadline}",
  },
  cta: {
    default: "Book my spot",
  },
  dates: {
    earlyBirdLabel: "June 25",
    firstSession: "Wednesday, July 2",
    cancellationDeadline: "July 2",
    month: "July 2026",
  },
  whatsapp: {
    register:
      "Hello {brand}! I'd like to enroll my child in the {month} camp. Could you share details and confirm availability?",
    question: "Hello {brand}! I have a question about the language camp.",
    leadIntro: "I'd like to enroll my child in the camp:",
    leadName: "First name",
    leadAge: "Age",
    leadCity: "City",
    leadLang: "Preferred language",
    leadConfirm: "Please confirm availability and next steps.",
    langFr: "French (Camp Prends la Parole)",
    langEn: "English (SpeakUp Camp)",
    langUndefined: "to be confirmed",
    greeting: "Hello {brand}!",
  },
  privacy: {
    metaTitle: "Privacy & parental consent — {brand}",
    metaDescription:
      "Privacy policy, child safety, and parental consent for the SpeakUp Camp online language camp.",
    back: "← Back to home",
    title: "Privacy policy & parental consent",
    updated: "Last updated: June 2026.",
    intro: "{brand} — online language camp for children (ages 8–16).",
    sections: [
      {
        title: "Who we are",
        body: "{brand} offers a 100% online intensive language camp led by Fadwa Naboulssi. Sessions are live on Google Meet. For any data-related questions, contact us on WhatsApp or at {phone}.",
      },
      {
        title: "Data we collect",
        body: "When enrolling, we only collect necessary information: child's first name, age, city, chosen language, and parent contact (WhatsApp number). No payment data is stored on this site: payments are made by bank transfer or CashPlus, off-platform.",
      },
      {
        title: "Parental consent",
        body: "Participation by a minor requires explicit consent from a parent or legal guardian. By enrolling your child, you confirm you are their legal representative and authorize their participation in live sessions and use of educational tools (Google Meet, child-appropriate AI tools).",
      },
      {
        title: "Live sessions, replays, and recordings",
        body: "Sessions may be recorded to provide replays to enrolled families. Recordings are for internal educational use within the group and are not published publicly without your written consent.",
      },
      {
        title: "Parents WhatsApp group",
        body: "A private WhatsApp group is reserved for parents to share resources and follow-up. Children are not included and no child's personal phone number is exposed. Mutual respect and confidentiality are the rule.",
      },
      {
        title: "Third-party tools",
        body: "We use Google Meet (video), WhatsApp (communication), and educational AI tools selected for a young audience. Each service has its own privacy policy.",
      },
      {
        title: "Your rights",
        body: "You may request access, correction, or deletion of data concerning your child at any time by contacting us on WhatsApp or at {phone}.",
      },
    ],
    disclaimer:
      "This document is provided for informational purposes and will be adapted to applicable regulations (including Moroccan Law 09-08 on personal data protection).",
  },
};
