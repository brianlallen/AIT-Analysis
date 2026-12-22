import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  headingId?: string;
  title: string;
  caption?: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, headingId, title, caption, className, children }: SectionProps) {
  return (
    <section id={id} className={className}>
      <h2 id={headingId}>{title}</h2>
      {caption ? <p className="caption">{caption}</p> : null}
      {children}
    </section>
  );
}
