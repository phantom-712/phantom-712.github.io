"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ADDITIONAL_PROJECTS, type ArchiveProject } from "../lib/projectArchive";
import { getLenis } from "../lib/lenisInstance";
import { refreshScrollTargets } from "../lib/scrollTarget";

type Category = "College" | "School" | "All";

export default function ProjectArchive({ onPreview }: { onPreview: (project: ArchiveProject, index: number) => void }) {
  const [category, setCategory] = useState<Category>("College");
  const rootRef = useRef<HTMLElement>(null);
  const projects = ADDITIONAL_PROJECTS.filter((project) => category === "All" || project.category === category);

  useEffect(() => {
    if (!rootRef.current) return;
    let frame = 0;
    // Filters and details change the document height before the cinematic
    // chapters. Refresh their measurements after the new layout settles.
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        getLenis()?.resize();
        ScrollTrigger.refresh();
        refreshScrollTargets();
      });
    });
    observer.observe(rootRef.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <section ref={rootRef} className="project-archive" id="project-collection" aria-labelledby="collection-heading">
      <div className="container">
        <header className="archive-header">
          <div>
            <span className="ed-eyebrow">The collection</span>
            <h3 id="collection-heading">More things <em>I&apos;ve built.</em></h3>
          </div>
          <p>Research experiments, full-stack applications, and the school projects where it all started.</p>
        </header>
        <div className="archive-toolbar">
          <div className="archive-filters" role="group" aria-label="Filter project collection">
            {(["College", "School", "All"] as const).map((value) => {
              const count = ADDITIONAL_PROJECTS.filter((project) => value === "All" || project.category === value).length;
              return <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>{value === "All" ? "All projects" : `${value} projects`}<span>{count}</span></button>;
            })}
          </div>
          <p className="archive-result mono" role="status">{projects.length} projects in this collection</p>
        </div>
        <div className="archive-grid">
          {projects.map((project) => (
            <article className="archive-card" key={project.id}>
              <button className="archive-cover" type="button" aria-label={`Enlarge ${project.title} preview`} onClick={() => onPreview(project, 0)}>
                <Image src={project.images[0]} alt={project.imageAlts[0]} fill sizes="(max-width: 767px) 90vw, 46vw" />
                <span className="archive-cover-label">{project.images[0].endsWith(".svg") ? "Concept diagram" : project.id === "blender" ? "Original render" : "Original project output"}</span>
                <span className="archive-zoom" aria-hidden="true">+</span>
              </button>
              <div className="archive-body">
                <div className="archive-meta mono"><span>{project.category} project</span><span>{project.format}</span></div>
                <h4>{project.title}</h4>
                <p className="archive-subtitle">{project.subtitle}</p>
                <p className="archive-description">{project.description}</p>
                <p className="archive-metric">{project.metric}</p>
                <ul className="archive-tags" aria-label={`${project.title} focus areas`}>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                <details className="archive-details">
                  <summary>Inside the project<span aria-hidden="true">+</span></summary>
                  <ul>{project.proofPoints.map((point) => <li key={point}>{point}</li>)}</ul>
                  <p className="archive-tech">{project.tech}</p>
                  <p className="archive-preview-note">{project.previewNote}</p>
                  {project.images.length > 1 && <button className="archive-gallery" type="button" onClick={() => onPreview(project, 1)}>View more project outputs</button>}
                </details>
                <div className="archive-links">{project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={link.demo ? "archive-demo" : ""}>{link.label}{link.demo && <span className="archive-live-dot" aria-hidden="true" />}</a>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
