"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

export type AccordionSectionProps = {
  id: string;
  title: string;
  sub?: string;
  /** data-page value for the section (drives the accent colour).
   *  Defaults to "dashboard"; the parent <Accordion> injects its page. */
  page?: string;
  children: ReactNode;
  open?: boolean;
  onToggle?: () => void;
};

/** One collapsible section. The open state and toggle are injected
 *  by the parent <Accordion> — use it only as its child. */
export function AccordionSection({
  id,
  title,
  sub,
  page = "dashboard",
  children,
  open,
  onToggle,
}: AccordionSectionProps) {
  return (
    <section className="section accordion-item" data-page={page}>
      <h2 className="accordion-head">
        <button
          type="button"
          className="accordion-btn"
          aria-expanded={!!open}
          aria-controls={`section-${id}`}
          onClick={onToggle}
        >
          <span className="accordion-title">{title}</span>
          <span className="accordion-chevron" aria-hidden="true">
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
        id={`section-${id}`}
        className={`accordion-body${open ? " open" : ""}`}
        aria-hidden={!open}
      >
        <div className="accordion-inner">
          {sub ? <p className="sub">{sub}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Accordion wrapper for the sections below a page header.
 *  Tapping a section opens it and closes the others; tapping the open
 *  section closes it again. `page` sets the data-page accent for all
 *  its sections (defaults to "dashboard"). */
export default function Accordion({
  defaultOpen,
  page = "dashboard",
  children,
}: {
  defaultOpen: string | null;
  page?: string;
  children: ReactNode;
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpen);

  return (
    <div className="accordion">
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        const el = child as ReactElement<AccordionSectionProps>;
        const id = el.props.id;
        const isOpen = openId === id;
        return cloneElement(el, {
          open: isOpen,
          page,
          onToggle: () => setOpenId(isOpen ? null : id),
        });
      })}
    </div>
  );
}
