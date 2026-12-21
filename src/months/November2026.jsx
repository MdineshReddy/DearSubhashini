import React from "react";
import MonthPage from "./MonthPage.jsx";
import { D, S } from "./helpers.js";

// To add a moment: copy an entry, set day/weekday, a short title and the quotes.
// Keep entries in date order (oldest first).
const EVENTS = [
  {
    day: "06",
    weekday: "Fri",
    title: "Why me?",
    quotes: [
      S("11:46 am", "Anduke I want to know them again to understand what made you choose me"),
      D("11:52 am", "I know it’s not a simple decision to make. Literally life changing. Just cause I am sure doesn't mean you have to be. I will put in my efforts. Rest is in your hands and God."),
    ],
  },
  {
    day: "06",
    weekday: "Fri",
    title: "Home to those who have forgotten where home is",
    quotes: [
      S("10:05 pm", "Any time heavy anpiste you can call me. You can have me as a last resort or a first resort whatever you feel like ani"),
      D("10:16 pm", "I know nuvvu chesthavu nenu cheppaka poyana"),
      D("10:23 pm", "Become so full of love that your presence feels like home to those who have forgotten where home is."),
    ],
  },
  {
    day: "08",
    weekday: "Sun",
    title: "The big topics, covered",
    quotes: [
      S("11:31 pm", "Finance management, expectations on children, expectations from inlaws for both of us, any personal insecurities or inhibitions. Topics ivi. I guess ivi kakunda more or less anni cover chesam"),
      D("11:32 pm", "How should we do this. In text, call or cafe zinho?"),
      D("11:35 pm", "In person aa better anukuntunna"),
    ],
  },
  {
    day: "09",
    weekday: "Mon",
    title: "Meeting her parents",
    quotes: [
      D("9:25 pm", "As always I had a great time talking with you 😁. And your father is very nice and your mother is the sweetest 😊"),
      S("9:29 pm", "Ma amma happy. Pettinavatilo nv first ah sesame seeds laddu tinnanduku😂 Akkada 20 points to gryffindor"),
    ],
  },
  {
    day: "10",
    weekday: "Tue",
    title: "Making space to listen",
    quotes: [
      D("7:13 pm", "I want you to know that I will always be there to listen to you. I am not sure if I can fully help you. But atleast I can listen to you."),
      S("7:33 pm", "Without feeling vulnerable- I don’t think this happens endukante - we feel vulnerable when parts of us which lot of ppl don’t know are coming out"),
      D("7:36 pm", "I’ll never take advantage of people's vulnerability. I know this has to be shown and not said. I will be better at showing it."),
    ],
  },
  {
    day: "15",
    weekday: "Sun",
    title: "A Sunday with the parents",
    quotes: [
      D("6:16 pm", "Nervous in the beginning. Basic ga nenu yekkuva mandi unte vine type matlade type kadu. But your mom is the MVP for the first half. Asalu 🫡 to her"),
      D("10:43 pm", "Convey my farewell to your parents. Tell your mother I'll miss her 😢"),
      S("11:15 pm", "Ma nanna ki cheppa. Nikkuda thanks cheppadanta kani nv dooram undatam valla vinipinchaledu ani"),
    ],
  },
  {
    day: "16",
    weekday: "Mon",
    title: "The letter on the website",
    quotes: [
      S("11:24 pm", "Your own words????"),
      S("11:26 pm", "Tooo gooodd. I must admit. You have good poetic sense 👏"),
      S("11:32 pm", "Yeppp bagundiii❤️✨ Ilanti description lo nannu nen first time chuskuntunna"),
      D("11:34 pm", "Nee eyes choosthante aa nuvvu naku nachavu scene aa gurthosthandi rasetappudu"),
    ],
  },
  {
    day: "17",
    weekday: "Tue",
    title: "How do you handle rejection?",
    quotes: [
      S("7:54 pm", "It can be a yes or no kada. If that’s yes no worries. If that’s a no how do you handle it. How do you handle rejection?"),
      D("7:57 pm", "In this one instance I didn't think of the alternative. I decided to worry about that bridge when I'll come to it."),
      S("8:00 pm", "So you cut off your ties with the outcome and decided to put in your 100%?"),
      D("8:01 pm", "More like 3000%"),
    ],
  },
  {
    day: "19",
    weekday: "Thu",
    title: "Ten minutes of your time",
    quotes: [
      D("8:21 pm", "I need 10 min of your time. I need to tell you what kept me awake yesterday. Madyanam chepdam anukunna. But dairyam saripoledu"),
      S("8:24 pm", "Tinesi cheyana? Call"),
      D("8:24 pm", "Haa sure 😊"),
    ],
  },
  {
    day: "20",
    weekday: "Fri",
    title: "After the call",
    quotes: [
      S("4:37 am", "Gudmrngg D 🌆 I hope you are sleeping well post the conversation"),
      D("6:47 am", "Slept well. Just woke up once to check your message 😂 and went right back to sleep. Thank you 😊"),
    ],
  },
  {
    day: "21",
    weekday: "Sat",
    title: "One month since we met",
    quotes: [
      D("12:05 am", "Also happy one month anniversary of meeting you. You know there are years where nothing happens and there are weeks where so much happens. I am grateful for the four memorable weeks you have given me (so far)."),
      S("12:11 am", "Grateful for meeting you as well✨"),
    ],
  },
  {
    day: "24",
    weekday: "Tue",
    title: "Until your name feels like a prayer",
    quotes: [
      S("5:00 pm", "If you want to feel guilty. Feel it for my name😂😂 Subha badulu suba pettinanduku after knowing me for over a month"),
      D("5:01 pm", "I will keep saying it until your name feels like a prayer 🙏"),
    ],
  },
  {
    day: "24",
    weekday: "Tue",
    title: "Reading her letter",
    quotes: [
      D("10:57 pm", "I read the letter ✨. I will try to be everything that you wrote down."),
      D("11:01 pm", "Nenu inni rojulu strict diet ani excuses chesthaninna kada. Ee letter naku motivation"),
      S("11:04 pm", "If it motivates you to become that. Then I’d b happy to see"),
    ],
  },
  {
    day: "25",
    weekday: "Wed",
    title: "Best day, and the first “I love you”",
    quotes: [
      D("12:03 am", "You made me feel so loved. I will not forget that. My best day since so long. You made it possible"),
      S("12:06 am", "That book is a report of who you have been to me in the past few days. I just observed and kept them in one place"),
      S("12:07 am", "You will feel the most fortunate you have ever been, with me. Itna toh I can promise"),
      D("12:09 am", "I love you subha 💖. Should have said in person. But I will keep telling that in text until it feels normal to say to you in-person."),
      S("12:11 am", "I wish one day I can resonate with this and reciprocate 🤞"),
      D("12:12 am", "We got all the time in the world"),
    ],
  },
  {
    day: "25",
    weekday: "Wed",
    title: "Planning like a team",
    quotes: [
      S("12:38 pm", "Monthly 1.5,1.5L salary ni. Ela use cheste better ani. Max house expenses ki entha pattochu, investments ki mandatory ga entha pakkana pettali. Oka draft version chestava?"),
      D("12:43 pm", "Marriage budget plan kuda cheyyali but naku yem traditions/events untayo telidu. Adi weekend kalsi plan cheddam"),
    ],
  },
  {
    day: "26",
    weekday: "Thu",
    title: "Finding a temple together",
    quotes: [
      S("6:08 pm", "Can you find a temple that’s near and small so that 27 rounds feel like 5-10 rounds"),
      S("6:14 pm", "Endukante nen kuda chstunnaga. If that’s for marriage then obviously you should b there kabatti"),
      D("6:33 pm", "Message when free. Choostha temples"),
    ],
  },
  {
    day: "30",
    weekday: "Mon",
    title: "Seven heavens, seven hells",
    quotes: [
      D("10:16 pm", "If you wish for something and it's meant for you. It will cross seven heavens just to end up in your hands. If you wish for something and you don't get it. I will cross seven hells and snatch it for you."),
      D("10:23 pm", "Adi yevado telugu lo rasinnadu. Nenu english lo marchi raskunna oka ammayi kosam"),
      S("10:50 pm", "Finances chesav. Temple chusav. Inkem ivvaleda nen??"),
      D("11:25 pm", "Haaayiga bajjo nanna 😴. Manchi rathri 🌃. Premisthunna ninnu 💕"),
    ],
  },
];

export default function November2026() {
  return (
    <MonthPage
      title="November 2026"
      subtitle="6 – 30 Nov. Parents, letters, a first “I love you”, and plans for a future together."
      events={EVENTS}
    />
  );
}