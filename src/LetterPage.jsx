import React, { useState } from "react";
import MissContent from "./MissContent.jsx";
import MrContent from "./MrContent.jsx";
import UsContent from "./UsContent.jsx";
import PoemContent from "./PoemContent.jsx";
import PageCard from "./PageCard.jsx";

const TITLES = { s: "To Miss. S", d: "To Mr. D", us: "To Us" };
const CONTENT = { s: MissContent, d: MrContent, us: UsContent };

export default function LetterPage({ kind }) {
  const [poemOpen, setPoemOpen] = useState(false);
  const Content = CONTENT[kind];

  const poemLauncher = kind === "s" && (
    <div className="poetry-launch-wrap">
      <button
        className="poetry-open-button"
        id="openPoemButton"
        type="button"
        onClick={() => setPoemOpen(true)}
      >
        <span aria-hidden="true">☾</span> A little poem for you{" "}
        <span aria-hidden="true">✦</span>
      </button>
    </div>
  );

  return (
    <>
      <PageCard title={TITLES[kind]} signoff afterContent={poemLauncher}>
        <Content />
      </PageCard>
      {kind === "s" && poemOpen && (
        <PoemContent onClose={() => setPoemOpen(false)} />
      )}
    </>
  );
}
