import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import PasswordGate from "./PasswordGate.jsx";
import TopNav from "./TopNav.jsx";
import "./nav.css";

// Every page lives under this layout: one password gate, one top nav.
function Site({ lock }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="site">
      <TopNav />
      <Outlet context={{ lock }} />
    </div>
  );
}

export default function Layout() {
  return (
    <PasswordGate scope="site">{({ lock }) => <Site lock={lock} />}</PasswordGate>
  );
}
