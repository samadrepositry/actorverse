"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

export type HomeAccordionSectionProps = {
  id: string;
  title: string;
  sub?: string;
  children: ReactNode;
  open?: boolean;
  onToggle?: () => void;
};

/** One collapsible home section. The open state and toggle are injected
 *  by the parent <HomeAccordion> — use it only as its child. */
export function HomeAccordionSection({
  id,
  title,
  sub,
  children,
  open,
  onToggle,
}: HomeAccordionSectionProps) {
  return (
    <section className="section home-accordion-item" data-page="dashboard">
      <h2 className="home-accordion-head">
        <button
          type="button"
          className="home-accordion-btn"
          aria-expanded={!!open}
          aria-controls={`home-section-${id}`}
          onClick={onToggle}
        >
          <span className="home-accordion-title">{title}</span>
          <span className="home-accordion-chevron" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </button>
        <span className="accent-bar" aria-hidden="true" />
      </h2>
      <div
        id={`home-section-${id}`}
        className={`home-accordion-body${open ? " open" : ""}`}
        aria-hidden={!open}
      >
        <div className="home-accordion-inner">
          {sub ? <p className="sub">{sub}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Accordion wrapper for the home page sections below the hero.
 *  Tapping a section opens it and closes the others; tapping the open
 *  section closes it again. The hero is never part of this. */
export default function HomeAccordion({
  defaultOpen,
  children,
}: {
  defaultOpen: string | null;
  children: ReactNode;
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpen);

  return (
    <div className="home-accordion">
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        const el = child as ReactElement<HomeAccordionSectionProps>;
        const id = el.props.id;
        const isOpen = openId === id;
        return cloneElement(el, {
          open: isOpen,
          onToggle: () => setOpenId(isOpen ? null : id),
        });
      })}
    </div>
  );
}
