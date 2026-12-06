/**
 * Global site config. Every link the site points to lives here.
 * Leave a value as "" to hide the thing that uses it.
 */
export const site = {
  name: "Stanford BIOME",
  shortName: "BIOME",
  headline: "Student-run biotech at Stanford",
  description:
    "Stanford BIOME is a student-run organization at Stanford. We run a student incubator program that gives biotech and healthtech teams a lab to build beyond a pitch deck, alongside fireside chats, panels, and recruiting events that put bioengineering students in the room with industry leaders, founders, and researchers.",

  /** "Join Us Today" button. Drop the application link in here. */
  joinUrl: "#",

  /** Shown in the footer and used by the "Host an event" buttons. */
  contactEmail: "biome_exec@lists.stanford.edu",

  socials: {
    linkedin: "",
    instagram: "",
    x: "",
  },

  /**
   * "Subscribe" links shown under the calendar (from Google Calendar settings
   * > Integrate calendar). `google` = the public URL, `ics` = the iCal address
   * (works for Apple Calendar and Outlook).
   */
  calendarSubscribe: { google: "", ics: "" },

  nav: [
    { label: "About", href: "/about" },
    { label: "Tracks", href: "/tracks" },
    { label: "Events", href: "/events" },
    { label: "Team", href: "/team" },
    { label: "For Startups", href: "/startups" },
  ],
} as const;

/** mailto link for founders and teams who want to host an event. */
export const hostMailto = site.contactEmail
  ? `mailto:${site.contactEmail}?subject=${encodeURIComponent("Hosting an event with Stanford BIOME")}`
  : "";
