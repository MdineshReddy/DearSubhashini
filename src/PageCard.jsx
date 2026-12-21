import React from "react";
import { useOutletContext } from "react-router-dom";

/*
  The parchment card every page sits in: title, content, footer and the
  "Mischief Managed" lock button. `lock` comes from the layout's gate.
*/
export default function PageCard({ title, afterContent, signoff = false, children }) {
  const { lock } = useOutletContext();

  return (
    <div className="letter is-visible">
      <div aria-hidden="true" className="footprints">
        ✣ ✣ ✣
      </div>
      <h1>{title}</h1>
      <div className="letter-pane active">{children}</div>
      {afterContent}
      {signoff && (
        <div className="always">
          “After all this time?”
          <br />
          “Always!!!”
        </div>
      )}
      <div className="footer">✦ ✦ ✦</div>
      <button className="map-close" type="button" onClick={lock}>
        Mischief Managed
      </button>
    </div>
  );
}
