export type CalendarEvent = {
  id: string;
  title: string;
  /** ISO date-time, or YYYY-MM-DD when allDay is true. */
  start: string;
  end?: string;
  allDay?: boolean;
  location?: string;
  description?: string;
  url?: string;
};

/**
 * Events come from Google Calendar (see .env.example). Until a calendar is
 * connected the list is empty and the site shows its "schedule coming soon"
 * state. To list events by hand in the meantime, add them here:
 *
 *   { id: "w1", title: "Fireside chat", start: "2027-01-20T18:00:00-08:00",
 *     end: "2027-01-20T19:00:00-08:00", location: "Shriram 104" }
 */
export const events: CalendarEvent[] = [];

/** Shown in the calendar while there is nothing scheduled. */
export const emptySchedule = {
  title: "Winter quarter fireside chats and events",
  note: "Schedule coming soon.",
};
