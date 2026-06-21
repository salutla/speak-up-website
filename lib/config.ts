/**
 * Non-translatable site constants (numbers, URLs, placeholders).
 * All UI copy lives in messages/{fr,en,ar}.ts
 */

export const siteConfig = {
  // TODO_REPLACE: real custom domain once purchased (e.g. https://speakupcamp.ma)
  url: "https://speakupcamp.ma",

  whatsappNumber: "212688837484",
  phoneDisplay: "+212 688-837484",
  phoneHref: "tel:+212688837484",

  // TODO_REPLACE: real social profiles.
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/in/",
  },
} as const;

export const pricing = {
  currency: "DH",
  earlyBird: 1000,
  regular: 1500,
  privateLessonsAnchor: "2 000 – 4 000 DH / mois",
  installment: "2 × 500 DH",
} as const;

export const dates = {
  earlyBirdDeadline: "2026-06-25T23:59:59+01:00",
} as const;

export const seats = {
  fr: 4,
  en: 3,
} as const;

export const coachAssets = {
  name: "Fadwa Naboulssi",
  // TODO_REPLACE: replace with Fadwa's own intro video YouTube URL once recorded.
  videoUrl: "https://www.youtube.com/embed/d0yGdNEWdn0",
  photo: "/coach.png",
} as const;

export const testimonialAssets = {
  photo: "/avatar-placeholder.svg",
} as const;
