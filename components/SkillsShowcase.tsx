"use client";

import { useState } from "react";
import GravityPit from "./GravityPit";
import { SKILL_GROUPS, VOICE_SKILLS } from "../lib/skills";

const ALL_SKILLS = [...new Set(Object.values(SKILL_GROUPS).flat())];
const CATEGORIES = ["All tools", ...Object.keys(SKILL_GROUPS), "Voice AI"] as const;

export default function SkillsShowcase() {
  const [category, setCategory] = useState<string>("All tools");
  const pills = category === "All tools" ? ALL_SKILLS : SKILL_GROUPS[category as keyof typeof SKILL_GROUPS] ?? [];
  return (
    <div className="skills-showcase">
      <div className="skill-filters" role="group" aria-label="Filter technologies">
        {CATEGORIES.map((name) => <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>{name}{name === "Voice AI" && <span className="skill-new-mark" aria-hidden="true" />}</button>)}
      </div>
      {category === "Voice AI" ? (
        <div className="voice-panel">
          <header><div><span className="mono voice-eyebrow">Exploring / Next project</span><h3>Giving intelligence a voice.</h3></div><svg viewBox="0 0 80 40" width="80" height="40" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 17v6m10-12v18m10-24v30m10-19v8m10-17v26m10-22v18m10-15v12m10-9v6" /></svg></header>
          <div className="voice-skills-grid">{VOICE_SKILLS.map((skill) => <article key={skill.short}><span className="voice-skill-symbol mono">{skill.short}</span><div><h4>{skill.name}</h4><p>{skill.detail}</p></div></article>)}</div>
          <p className="voice-footnote">Current learning interests. A dedicated voice AI project is coming next.</p>
        </div>
      ) : <GravityPit key={category} pills={pills} />}
      <p className="skill-caption">{category === "Voice AI" ? "Speech, language, and real-time interaction." : "Original technology logos · Drag a chip to explore the stack."}</p>
    </div>
  );
}
