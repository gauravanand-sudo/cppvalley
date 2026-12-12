"use client";

import { useState } from "react";

const trading = [
  "Jane Street", "Citadel Securities", "Hudson River Trading", "Optiver",
  "Jump Trading", "Tower Research Capital", "IMC Trading", "Quadeye",
  "Graviton Research Capital", "Da Vinci", "DRW", "XTX Markets",
  "Millennium", "D. E. Shaw", "AlphaGrep", "Quantbox", "Maven Securities",
  "Five Rings", "SIG", "Flow Traders", "NK Securities Research", "WorldQuant",
];
const systems = [
  "NVIDIA", "Bloomberg", "Google", "Apple", "AMD", "Microsoft",
  "Adobe", "Qualcomm", "Databricks", "Meta", "Snowflake", "Intel",
  "Amazon", "Arm", "Autodesk", "Cloudflare", "Broadcom", "MathWorks",
];

export function CareerTargets() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="targets" aria-labelledby="target-title" data-paused={paused}>
      <div className="targets-title">
        <h2 id="target-title">Career targets in trading &amp; high-performance C++</h2>
        <button type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? "Resume scrolling company names" : "Pause scrolling company names"}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M4 2L14 8L4 14Z" : "M3 2h3.5v12H3zM9.5 2H13v12H9.5z"}/>
          </svg>
        </button>
      </div>
      <div className="targets-window">
        {[trading, systems].map((names, row) => (
          <div className="targets-track" key={row}>
            {[0, 1].map(copy => (
              <ul key={copy} aria-hidden={copy === 1} aria-label={row ? "Systems engineering" : "Trading and investment"}>
                {names.map(name => <li key={name}>{name}</li>)}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
