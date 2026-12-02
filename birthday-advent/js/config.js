/* ------------------------------------------------------------------
 * Birthday Advent — configuration
 * Edit the values below to personalise the calendar. No build step:
 * save the file and refresh the page.
 * ------------------------------------------------------------------ */
window.ADVENT_CONFIG = {
  /* Who the calendar is for, and who it is from.
     These replace {name} and {from} anywhere in messages.js. */
  partnerName: "my love",
  fromName: "Jiayi",

  /* The birthday. Door 13 opens on this date; door 1 opens 12 days before.
     Leave `year` as null to always count down to the next upcoming birthday,
     or set it (e.g. 2026) to pin one specific year. */
  birthday: { month: 12, day: 13, year: null },

  /* After the birthday, keep the calendar fully open for this many days
     before it starts counting down to next year's birthday. */
  celebrateForDays: 30,

  /* Page copy. {name} works here too. */
  pageTitle: "Counting Down to Your Birthday",
  eyebrow: "A Christmas romance in thirteen doors",
  lede: "A little gingerbread village with one door to open every day until {name}’s birthday.",
  houseTitle: "Advent of Love",
  houseSubtitle: "13 little doors",
  hangingSign: "13 Days of Love",
  defaultSignoff: "With all my love, {from}",

  /* Unlock every door regardless of the date (handy while you write).
     You can also add ?preview to the URL instead of changing this. */
  previewAllDoors: false,

  /* localStorage key used to remember which doors were opened. */
  storageKey: "gingerbread-advent-opened",
};
