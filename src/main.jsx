import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout.jsx";
import LetterPage from "./LetterPage.jsx";
import JourneySoFar from "./JourneySoFar.jsx";
import { MONTHS } from "./months/index.js";
import "./base.css";
import "./app.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/to-s" replace />} />

        {/* Layout = password gate + top nav for every page below */}
        <Route element={<Layout />}>
          <Route path="/to-s" element={<LetterPage key="s" kind="s" />} />
          <Route path="/to-d" element={<LetterPage key="d" kind="d" />} />
          <Route path="/to-us" element={<LetterPage key="us" kind="us" />} />

          <Route path="/journey" element={<JourneySoFar />} />
          {MONTHS.map(({ slug, Component }) => (
            <Route
              key={slug}
              path={`/journey/${slug}`}
              element={<Component />}
            />
          ))}
        </Route>

        <Route path="*" element={<Navigate to="/to-s" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(<App />);
