import React from "react";
import MonthPage from "./MonthPage.jsx";
import { D, S } from "./helpers.js";

// To add a moment: copy an entry, set day/weekday, a short title and the quotes.
// Keep entries in date order (oldest first).
const EVENTS = [
  {
    day: "22",
    weekday: "Thu",
    title: "The first hello",
    quotes: [
      D("6:27 pm", "Hi Shubhashini. This is Dinesh. Got your number from your father."),
      S("10:12 pm", "Hi Dinesh. How are you doing"),
    ],
  },
  {
    day: "22",
    weekday: "Thu",
    title: "A grandfather, a birthday and a Google search",
    quotes: [
      S("10:21 pm", "He was born on 100th birth anniversary of subhash chandrabose so🤷‍♀️"),
      D("10:22 pm", "I googled subash Chandra Bose Birthday 😂"),
    ],
  },
  {
    day: "23",
    weekday: "Fri",
    title: "A busy weekend, and the first plan to meet",
    quotes: [
      D("6:48 pm", "Nenu ee Sunday vosthanu. Okavela next week madyalo kudirthe kaluddama?"),
      D("8:28 pm", "All the best for the games tomorrow 😊. Hope you do great!"),
    ],
  },
  {
    day: "25",
    weekday: "Sun",
    title: "Picking a place to meet",
    quotes: [
      S("11:10 pm", "Cafe zinho and nothing before coffee ani two cafes unnai"),
      S("11:12 pm", "Yeah done. Time okkati inka aaroju decide avdam"),
      D("11:13 pm", "Haa sure 😊"),
    ],
  },
  {
    day: "25",
    weekday: "Sun",
    title: "Admitting the nerves",
    quotes: [
      D("11:15 pm", "Meeru antha calm, collected unde sariki. Neninka nervous ayna"),
      S("11:18 pm", "Let me consider this as a friendly meet. Kotha person tho ela convo chestamo ala. I prepared my brain before we met"),
    ],
  },
  {
    day: "27",
    weekday: "Tue",
    title: "The Tuesday meet-up",
    quotes: [
      D("12:47 pm", "6 pm, cafe zinho"),
      S("6:01 pm", "Nen nothing before coffee lo unna. Zinho pakkane"),
      D("8:54 pm", "I had a good time speaking with you and getting to know you ☺️"),
      S("8:57 pm", "Thaanks… nice talking to you too"),
    ],
  },
  {
    day: "27",
    weekday: "Tue",
    title: "Sharing the load",
    quotes: [
      D("9:53 pm", "Since we both are working. What is your opinion on shared responsibilities?"),
      S("10:15 pm", "Yess okari mide burden padakunda equal efforts pettatam important"),
      S("10:17 pm", "Naku light music pettukuni ilanti things cheyatam manchiga anpistundi. To not feel it like work"),
    ],
  },
  {
    day: "28",
    weekday: "Wed",
    title: "Harry Potter at midnight",
    quotes: [
      D("11:25 pm", "Nenu prisoner of azkaban favourite anna kada. Okati aa movie atmosphere chaala baguntundi"),
      S("11:34 pm", "You have lilly’s eyes"),
      D("11:35 pm", "After all this time?"),
      S("11:35 pm", "Always!"),
    ],
  },
  {
    day: "30",
    weekday: "Fri",
    title: "The pick-up plan that became a comedy",
    quotes: [
      S("10:19 pm", "Thanks for keeping a check on that. It means a lot and I really appreciate it ✨"),
      D("10:34 pm", "Next time early morning jogging ki velletappudu kukka biscuits teskellali ani"),
      S("11:03 pm", "So impromptu and free flow. I liked it. Just a thought to share!"),
      D("11:04 pm", "Nenu funny anukunta. But you are actually funny 🤣"),
    ],
  },
  {
    day: "30",
    weekday: "Fri",
    title: "Keeping it easy",
    quotes: [
      S("11:06 pm", "I don’t want you to take that risk or I feel it as trouble. Rep nen auto lo direct ga vellipothanle. I know you will understand"),
      D("11:07 pm", "Message chestharuga reach ayyaka?"),
      S("11:07 pm", "100 percent"),
    ],
  },
  {
    day: "31",
    weekday: "Sat",
    title: "Up at 5 am, just to say good luck",
    quotes: [
      D("5:38 am", "All the best for the game today ☺️. Let me know how it goes"),
      S("5:39 am", "Yess and thaankss. For both the wishes and for showing up this early"),
    ],
  },
  {
    day: "31",
    weekday: "Sat",
    title: "Match day",
    quotes: [
      S("9:39 am", "Nen 4 runs kotta 6 lo. 3 balls gaallo lepi out ayyaa😁"),
      D("11:36 am", "They won the game but you won hearts antava"),
    ],
  },
  {
    day: "31",
    weekday: "Sat",
    title: "Monday is fixed",
    quotes: [
      S("8:45 pm", "We can have lunch as well if that works for you?"),
      D("8:52 pm", "Haa aythe Monday evening 6 ki yummy bee fix?"),
      S("8:59 pm", "Yep. Sharpp"),
    ],
  },
  {
    day: "31",
    weekday: "Sat",
    title: "The last joke of the month",
    quotes: [
      S("9:24 pm", "Ee joke artamavvaledu ante samajam nannu accept chestunda👀"),
      D("9:25 pm", "Monday explain chestha"),
    ],
  },
];

export default function October2026() {
  return (
    <MonthPage
      title="October 2026"
      subtitle="22 – 31 Oct. Ten days from the first message to a Monday evening plan."
      events={EVENTS}
    />
  );
}
