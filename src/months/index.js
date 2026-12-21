import November2026 from "./November2026.jsx";
import October2026 from "./October2026.jsx";

/*
  The list of months. Newest first.
  To add a month:
    1. Copy months/October2026.jsx to e.g. months/December2026.jsx and
       replace the title, subtitle and EVENTS.
    2. Import it here and add an entry at the top of the list below.
  The Journey so far list and the routes in main.jsx update automatically.
*/
export const MONTHS = [
  {
    slug: "november-2026",
    month: "November",
    year: 2026,
    range: "1 – 30 Nov",
    summary: "Meeting the parents, a letter each, and the first “I love you”.",
    Component: November2026,
  },
  {
    slug: "october-2026",
    month: "October",
    year: 2026,
    range: "22 – 31 Oct",
    summary: "From the first hello to a Monday evening plan at Yummy Bee.",
    Component: October2026,
  },
];