import React from "react";
import { NavLink } from "react-router-dom";

// Add a page to the nav by adding one entry here (and a <Route> in main.jsx).
const LINKS = [
  { to: "/to-s", label: "To Miss. S" },
  { to: "/to-d", label: "To Mr.D" },
  { to: "/to-us", label: "To Us" },
  { to: "/journey", label: "Journey so far" },
];

export default function TopNav() {
  return (
    <nav className="top-nav" aria-label="Main">
      <div className="letter-tabs">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            className={({ isActive }) => `letter-tab${isActive ? " active" : ""}`}
            to={link.to}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
