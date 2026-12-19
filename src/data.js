/* ==================================================================
   data.js — every piece of content on the site lives here.
   Edit this file; the components never need to change.
   ================================================================== */

export const PROFILE = {
  first: "Aarav",
  last: "Khandelwal",
  fullName: "Aarav Khandelwal",
  tagline: "STUDENT • ASPIRING INNOVATOR • CREATIVE THINKER",
  location: "",
  email: "",
  phone: "",
  bio: [
    "I am Aarav Khandelwal, a student interested in exploring new ideas, developing creative abilities and understanding how innovation can translate into meaningful outcomes. My interests span entrepreneurship, writing, music and sports, each offering a different way to learn, challenge myself and develop new perspectives.",
    "My interest in writing has encouraged me to engage with ideas and communicate them effectively. I achieved a High Merit rank in the Oxford IQ Academy Contest, earning a €2,000 scholarship. This experience strengthened my interest in writing and academic expression.",
    "Outside the classroom, I enjoy pursuing music and sports. I completed the Trinity Grade 1 Guitar examination with distinction, scoring 91/100, and continue to develop my abilities in basketball. I am also beginning to explore entrepreneurship and innovation, while looking for opportunities to participate in student leadership and contribute to my school community.",
    "I believe that personal growth comes from being open to new experiences, consistently developing skills and learning from challenges. As I work towards university, I hope to explore my interests further and create opportunities to apply what I learn beyond the classroom.",
  ],
  quote:
    "Exploring ideas, developing new skills, and turning curiosity into meaningful experiences.",
  socials: {
    github: "",
    scholar: "",
    linkedin: "",
    codeforces: "",
    fide: "",
    imo: "",
    wespa: "",
    twitter: "",
  },
  cv: "",
  photo: "",
  aboutPhoto: "",
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Leadership", to: "/work" },
  { label: "Featured Projects", to: "/projects" },
  { label: "Areas of Interest", to: "/publications" },
  { label: "Achievements", to: "/awards" },
  { label: "Beyond Academics", to: "/sports" },
];

/* ---- Experience (renders as "Work Experience" cards) — Leadership & Activities ---- */

export const EXPERIENCE = [
  {
    slug: "student-council",
    role: "Student Council Member",
    org: "Student Council",
    logo: "",
    location: "",
    dates: "",
    meta: "Current Level: Beginner ·",
    badge: "Student Leadership",
    desc: "Beginning to explore student leadership and school-level engagement through student council activities. Interested in developing communication, collaboration and organisational skills while contributing to the school community.",
    bullets: [
      "Developing communication, collaboration and organisational skills",
      "Contributing to the school community through student council activities",
    ],
    tags: ["Leadership", "Communication", "Collaboration", "Organisation"],
    featured: true,
  },
];

/* ---- Projects (Research & Projects) ---- */

export const PROJECTS = [
  {
    name: "Entrepreneurship & Innovation",
    org: "Independent Exploration",
    meta: "Current Level: Beginner",
    desc: "Exploring the fundamentals of entrepreneurship and innovation, with an interest in understanding how ideas evolve into practical solutions. Developing an initial understanding of problem-solving, creative thinking and the process of building new initiatives.",
    tags: ["Entrepreneurship", "Innovation", "Problem-Solving", "Creative Thinking"],
    featured: true,
  },
  {
    name: "Writing & Academic Expression: Oxford IQ Academy Contest",
    org: "Oxford IQ Academy",
    meta: "Essay Writing / Academic Competition",
    desc: "Participated in the Oxford IQ Academy Contest, achieving a High Merit rank and earning a €2,000 scholarship. This experience provided an opportunity to engage with academic writing, develop structured arguments and communicate ideas effectively.",
    tags: ["Writing", "Academic Expression", "Essay Writing", "Competition"],
    featured: true,
  },
  {
    name: "Research & Independent Projects",
    org: "Independent Exploration",
    meta: "To be developed",
    desc: "Section to be developed as Aarav undertakes research, independent projects and academic explorations.",
    tags: ["Research", "Independent Projects"],
    featured: false,
  },
];

/* ---- Achievements ---- */

export const AWARDS = [
  {
    icon: "✍️",
    title: "High Merit Rank — Oxford IQ Academy Contest",
    meta: "Essay Writing / Academic Competition",
    detail: "Achieved a High Merit rank in the Oxford IQ Academy Contest, earning a €2,000 scholarship.",
    link: "",
    featured: true,
  },
  {
    icon: "🎸",
    title: "Distinction (91/100) — Trinity College London, Grade 1 Guitar",
    meta: "Music / Instrumental Performance",
    detail: "Completed the Trinity College London Grade 1 Guitar examination with distinction, scoring 91/100.",
    link: "",
    featured: true,
  },
];

/* ---- Areas of Interest ---- */

export const ARTICLES = [
  {
    title: "Entrepreneurship",
    outlet: "Understanding how ideas evolve into practical solutions and the process of building new initiatives",
    link: "",
  },
  {
    title: "Innovation",
    outlet: "Problem-solving, creative thinking and how innovation can translate into meaningful outcomes",
    link: "",
  },
  {
    title: "Writing",
    outlet: "Academic writing, structured arguments and communicating ideas effectively",
    link: "",
  },
  {
    title: "Music",
    outlet: "Guitar as a way to develop instrumental skills, consistency and creative expression",
    link: "",
  },
  {
    title: "Sports",
    outlet: "Basketball — developing sporting ability, coordination and teamwork",
    link: "",
  },
];

/* ---- Volunteering & community service ----
   The source content did not include a volunteering / community section,
   so these are left empty. Fill in, then add the "Community & Mentorship"
   entry ({ label: "Community & Mentorship", to: "/volunteering" }) back to
   NAV and FOOTER_NAV. */

export const VOLUNTEER = {
  stats: [],
  orgs: [],
};

/* ---- Beyond Academics (renders on the /sports route) ---- */

export const SPORTS = [
  {
    icon: "🏀",
    name: "Basketball — Intermediate",
    desc: "Pursuing basketball as an extracurricular interest, developing sporting ability, coordination and teamwork through continued participation and practice.",
  },
  {
    icon: "🎸",
    name: "Guitar — Trinity College London, Grade 1 (Distinction, 91/100)",
    desc: "Completed the Trinity Grade 1 Guitar examination with distinction, scoring 91/100. Through musical practice, I continue to develop instrumental skills, consistency and creative expression.",
  },
];

/* ---- Skills ---- */

export const SKILLS = [
  {
    group: "Core Strengths",
    items: ["Writing", "Academic Expression", "Creative Thinking", "Problem-Solving", "Communication", "Collaboration", "Teamwork"],
  },
];

/* ---- Photo gallery (Home page) ----
   HOW TO ADD IMAGES
   1. Copy the image file into  public/images/
   2. Add a line below:  { src: "/images/<filename>", caption: "..." }
   The path works exactly like PROFILE.aboutPhoto ("/photo.png" = public/photo.png).
   Optional: alt (screen-reader text; defaults to the caption).
   Files that are missing are hidden automatically.

   The source content did not include any photos, so the gallery is empty.
   Example:  { src: "/images/guitar.jpg", caption: "" },

   The same { src, caption } objects can also be added as an  images: [ ... ]
   array on any item in EXPERIENCE (shown on its detail page), PROJECTS or
   SPORTS (shown as small thumbnails inside the card). */

export const GALLERY = [];

/* ---- Education ---- */

export const EDUCATION = [
  {
    school: "",
    location: "",
    level: "",
    dates: "Expected University Entry: Fall 2028",
    gpa: "",
    coursework: [],
  },
];

export const TEST_SCORES = [];

export const FOOTER_NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Leadership", to: "/work" },
  { label: "Featured Projects", to: "/projects" },
  { label: "Areas of Interest", to: "/publications" },
  { label: "Achievements", to: "/awards" },
  { label: "Beyond Academics", to: "/sports" },
];

export const FOOTER_PROFILES = [ ];
