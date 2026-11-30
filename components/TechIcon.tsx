import Image from "next/image";
import { TECH_ICONS } from "../lib/skills";

export default function TechIcon({ name }: { name: string }) {
  const icon = TECH_ICONS[name];
  if (icon) return <Image className="tech-brand-icon" src={`/assets/tech/${icon}.svg`} alt="" width={18} height={18} aria-hidden="true" draggable={false} />;
  // SQL and concepts such as CI/CD have no single official brand logo.
  return <svg className="tech-concept-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={name === "SQL" ? "M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0" : "M8 4H5v16h3M16 4h3v16h-3M13 8l-2 8"} />{name === "SQL" && <ellipse cx="12" cy="6" rx="8" ry="3" />}</svg>;
}
