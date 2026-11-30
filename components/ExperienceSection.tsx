import Image from "next/image";
import { EXPERIENCE } from "../lib/data";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="experience-section"
      data-scroll-landing="experience"
      data-scroll-spy="experience"
      data-scroll-landing-clearance="none"
      data-scroll-spy-clearance="none"
      aria-labelledby="experience-heading"
    >
      <div className="container experience-layout">
        <header className="experience-intro">
          <span className="ed-eyebrow">02 / Experience</span>
          <h2 id="experience-heading" className="ed-heading ed-heading--md">
            Building,<br /><em>in the real world.</em>
          </h2>
          <p>From collaborative problem-solving to the next chapter in applied AI.</p>
          <span className="experience-note mono">Research meets engineering.</span>
        </header>
        <ol className="experience-timeline">
          {EXPERIENCE.map((item) => (
            <li key={item.id} className={`experience-entry experience-entry--${item.id}`}>
              <div className="experience-entry-top">
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="experience-logo" aria-label={`${item.organization} website`}>
                  <Image src={item.logo} alt={`${item.organization} logo`} width={112} height={72} />
                </a>
                <div className="experience-date">
                  <span className={`experience-status experience-status--${item.status.toLowerCase()}`}>{item.status}</span>
                  <span className="mono">{item.period}</span>
                </div>
              </div>
              <h3>{item.role}</h3>
              <p className="experience-company">{item.organization}</p>
              <p className="experience-description">{item.description}</p>
              <p className="experience-highlight">{item.highlight}</p>
              <ul className="experience-tags" aria-label={`${item.organization} focus areas`}>
                {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
