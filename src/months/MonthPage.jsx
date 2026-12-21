import React from "react";
import { Link } from "react-router-dom";
import PageCard from "../PageCard.jsx";
import "./MonthPage.css";

const NAMES = { dinesh: "Dinesh", subhashini: "Subhashini" };

// Shared template for every month: a back link and a timeline of moments.
export default function MonthPage({ title, subtitle, events }) {
  return (
    <PageCard title={title}>
      <Link className="month-back" to="/journey">
        ← Journey so far
      </Link>
      {subtitle && <p className="map-subtitle">{subtitle}</p>}

      <ol className="tl">
        {events.map((e, i) => {
          const sameDayAsPrev = i > 0 && events[i - 1].day === e.day;
          return (
            <li className="tl-event" key={`${e.day}-${e.title}`}>
              <div className="tl-date" aria-hidden={sameDayAsPrev}>
                {!sameDayAsPrev && (
                  <>
                    <span className="tl-day">{e.day}</span>
                    <span className="tl-weekday">{e.weekday}</span>
                  </>
                )}
              </div>
              <span className="tl-rail" aria-hidden="true" />
              <div className="tl-body">
                <h2 className="tl-title">{e.title}</h2>
                <ul className="tl-quotes">
                  {e.quotes.map((q, j) => (
                    <li className={`tl-quote tl-quote-${q.who}`} key={j}>
                      <span className="tl-who">
                        {NAMES[q.who]}
                        <span className="tl-time">{q.t}</span>
                      </span>
                      <span className="tl-text">{q.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </PageCard>
  );
}
