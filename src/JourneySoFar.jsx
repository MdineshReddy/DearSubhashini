import React from "react";
import { Link } from "react-router-dom";
import PageCard from "./PageCard.jsx";
import { MONTHS } from "./months/index.js";
import "./JourneySoFar.css";

// The month list comes from months/index.js, so there is nothing to edit here.
export default function JourneySoFar() {
  return (
    <PageCard title="Journey so far">
      <p className="map-subtitle">
        Dinesh and Subhashini, month by month. Pick a month to read the moments
        that mattered.
      </p>

      <ul className="journey-months">
        {MONTHS.map((m) => (
          <li key={m.slug}>
            <Link className="journey-month" to={`/journey/${m.slug}`}>
              <span className="journey-month-range">{m.range}</span>
              <span className="journey-month-name">
                {m.month} {m.year}
              </span>
              <span className="journey-month-summary">{m.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </PageCard>
  );
}
