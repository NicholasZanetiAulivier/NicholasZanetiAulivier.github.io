import type { ReactNode } from "react";
import "./Section.css";

export interface SectionProps {
  title: string;
  description?: string;
  /** "formal" = light band, "tools" = dark band. Also used as the element id for scrolling. */
  variant: "formal" | "tools";
  children: ReactNode;
}

export default function Section({ title, description, variant, children }: SectionProps) {
  const headingId = `section-${variant}-title`;

  return (
    <section
      id={variant}
      className={`section section--${variant}`}
      aria-labelledby={headingId}
    >
      <div className="section__inner">
        <header className="section__header">
          <h2 id={headingId} className="section__title">{title}</h2>
          {description && <p className="section__description">{description}</p>}
        </header>
        <div className="section__grid">{children}</div>
      </div>
    </section>
  );
}
