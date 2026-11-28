"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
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
  /** Called once when the section header scrolls into view — the
   *  parent opens the section. Never called twice for one section,
   *  and never re-opens a section the user closed on purpose. */
  onAutoOpen?: () => void;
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
  onAutoOpen,
}: AccordionSectionProps) {
  const headRef = useRef<HTMLHeadingElement | null>(null);
  const autoOpenedRef = useRef(false);
  const onAutoOpenRef = useRef(onAutoOpen);
  onAutoOpenRef.current = onAutoOpen;

  // Auto-open on scroll: when this section's header scrolls into view
  // (~30% of the header visible), open it once, in place. The page is
  // never scrolled programmatically — the section just expands where
  // it is. A section the user tapped closed stays closed.
  useEffect(() => {
    const head = headRef.current;
    if (!head || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !autoOpenedRef.current) {
            autoOpenedRef.current = true;
            onAutoOpenRef.current?.();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(head);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section accordion-item" data-page={page}>
      <h2 className="accordion-head" ref={headRef}>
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
 *  Sections are independent: tapping one opens or closes just that
 *  section, and several (or all) can stay open at once. A section
 *  also opens by itself the first time its header scrolls into view,
 *  so scrolling through a page opens every section. `page` sets the
 *  data-page accent for all its sections (defaults to "dashboard"). */
export default function Accordion({
  defaultOpen,
  openRequest,
  page = "dashboard",
  children,
}: {
  defaultOpen: string | null;
  /** A parent can ask for one section to open (e.g. jumping to a day
   *  from the day-by-day view). The nonce makes each request distinct,
   *  so asking twice for the same section still works. */
  openRequest?: { id: string; nonce: number } | null;
  page?: string;
  children: ReactNode;
}) {
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(defaultOpen ? [defaultOpen] : [])
  );

  useEffect(() => {
    if (!openRequest) return;
    setOpenIds((prev) => {
      if (prev.has(openRequest.id)) return prev;
      const next = new Set(prev);
      next.add(openRequest.id);
      return next;
    });
  }, [openRequest]);

  return (
    <div className="accordion">
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        const el = child as ReactElement<AccordionSectionProps>;
        const id = el.props.id;
        const isOpen = openIds.has(id);
        return cloneElement(el, {
          open: isOpen,
          page,
          onToggle: () =>
            setOpenIds((prev) => {
              const next = new Set(prev);
              if (next.has(id)) next.delete(id);
              else next.add(id);
              return next;
            }),
          onAutoOpen: () =>
            setOpenIds((prev) => {
              if (prev.has(id)) return prev;
              const next = new Set(prev);
              next.add(id);
              return next;
            }),
        });
      })}
    </div>
  );
}
