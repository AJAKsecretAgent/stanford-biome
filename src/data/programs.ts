/**
 * Tracks. BIOME runs two, plus a speaker series:
 *   01  Shark Tank      (the student incubator program)
 *   02  Workshop Track  (lab and translational skills)
 *   +   Speaker Series  (starts winter quarter)
 * Copy here is a first draft: edit freely.
 */

export const sharkTank = {
  kicker: "Track 01 · Student incubator",
  blurb:
    "Shark Tank is BIOME's student incubator program. A cohort of student teams develops a biotech idea over the course of the track, then pitches it live to a guest panel.",
  /** e.g. "Spring 2027". Leave "" to show "Dates to be announced". */
  date: "",
  /** Leave "" until applications open; the button then points to the signup form. */
  applyUrl: "",
  points: [
    "A cohort of teams, working against shared milestones",
    "Mentorship from founders, researchers, and people working in industry",
    "Pitch coaching before the final presentation",
    "A final pitch night in front of a guest panel",
  ],
};

/** The four phases of Shark Tank. */
export const trackPhases = [
  {
    step: "01",
    title: "Source",
    body: "Find a problem worth building on. Clinical need, a platform insight, or research that deserves to leave the lab.",
  },
  {
    step: "02",
    title: "Validate",
    body: "Pressure-test it. Talk to clinicians, patients, and buyers. Map the science risk and the path to de-risk it.",
  },
  {
    step: "03",
    title: "Build",
    body: "Generate the first proof. Prototype, run the key experiment, and shape the story around real data.",
  },
  {
    step: "04",
    title: "Pitch",
    body: "Present the problem, the evidence, and the plan to the panel.",
  },
];

export const workshopTrack = {
  kicker: "Track 02",
  blurb:
    "Hands-on workshops in the lab and translational skills behind a biotech project: how to generate convincing data at the bench, and how to carry a result toward patients and a product.",
  /** e.g. "Winter 2027". Leave "" to show "Dates to be announced". */
  date: "",
  /** Sign-up link. Leave "" to point the button at the mailing list. */
  signupUrl: "",
  points: [
    "Essential lab skills, taught hands-on",
    "Translational know-how: from a result to a product path",
    "Built to complement Shark Tank, and open to anyone who wants the skills",
  ],
  /** Example topics (draft). Empty the list to hide the chips. */
  topics: [
    "Core bench techniques",
    "Experiment design",
    "Prototyping",
    "IP and tech transfer",
    "Regulatory pathways",
    "Clinical translation",
  ],
};

/** Speaker Series: runs alongside the two tracks. */
export const speakerSeries = {
  kicker: "Speaker Series",
  starts: "Starts winter quarter",
  blurb:
    "Fireside chats and panels with founders, industry leaders, and researchers, in rooms small enough for students to ask their own questions.",
};

/** The three ways students take part in BIOME. */
export const pillars = [
  {
    title: "Build",
    body: "Shark Tank is our student incubator program. Teams take an idea from a problem worth solving to a first proof, then pitch it at the end of the cohort.",
    href: "/tracks#shark-tank",
    cta: "Shark Tank",
  },
  {
    title: "Learn",
    body: "The Workshop Track teaches hands-on lab technique and the translational skills that move a result toward a product.",
    href: "/tracks#workshop",
    cta: "Workshop Track",
  },
  {
    title: "Meet",
    body: "Fireside chats, panels, and recruiting events give students direct time with the founders, industry leaders, and researchers working in biotech.",
    href: "/events",
    cta: "Events",
  },
];

/**
 * FAQ. DRAFT ANSWERS: these describe club policy, so check each one
 * before launch. Delete an entry to remove it; empty the list to hide the section.
 */
export const faq = [
  {
    q: "Who can join BIOME?",
    a: "Any Stanford student, undergraduate or graduate, from any department.",
  },
  {
    q: "Which track is right for me?",
    a: "If you have a team or an idea you want to develop, Shark Tank. If you want to build lab and translational skills, the Workshop Track. The two are designed to work together.",
  },
  {
    q: "Do I need a startup idea?",
    a: "No. The Workshop Track needs no idea at all, and the first phase of Shark Tank is about sourcing a problem worth building on.",
  },
  {
    q: "Do I need a biology background?",
    a: "No. Biotech needs engineers, computer scientists, clinicians, and operators as much as bench scientists, and our members come from across Stanford.",
  },
  {
    q: "What is the time commitment?",
    a: "It depends on the track. The Workshop Track is lighter and the Speaker Series is drop-in. Shark Tank is a serious commitment for the length of the cohort.",
  },
  {
    q: "When does the next track start?",
    a: "Dates are announced to the mailing list first. Add your email at the bottom of any page.",
  },
  {
    q: "I am a founder or work at a biotech company. How can we get involved?",
    a: "We host fireside chats, recruiting sessions, and small-group discussions with Stanford bioengineering students. The For Startups page has the details and how to reach us.",
  },
];

/**
 * People who have spoken at or mentored BIOME. Empty by default: the
 * "In the room" section appears once you add real names.
 *   { name: "Jane Doe", affiliation: "Founder, Company" }
 */
export const speakers: { name: string; affiliation: string }[] = [];
