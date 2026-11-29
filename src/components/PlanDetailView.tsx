// ACTORVERSE — Plan detail view (My Enrolled Courses)
// One enrolled plan, opened: its week-by-week timetable (Monday–
// Friday, specific exercises with Start-with-timer links), the week's
// theme and what the actor will be able to do by the end of each week
// and by the end of the plan. The current week comes from the real
// enrolment date; a day is marked done ONLY when a real practice
// session was saved for it. Nothing is faked.

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createClient, isSupabaseConfigured } from "@/lib/supabase";
import { PLANS } from "@/data/plans";
import {
  enrolPlan,
  listMyEnrollments,
  unenrol,
} from "@/lib/plans";
import type { EnrollmentRow } from "@/lib/plans";
import { listMySessions } from "@/lib/achievements";
import type { SessionRow } from "@/lib/achievements";
import {
  buildTimetable,
  builtinPlanInput,
  currentWeekFrom,
  dayKey,
  formatDayDate,
  formatEnrolledDate,
  isDayDone,
  resolvePlanInput,
  timerLink,
  weekDates,
} from "@/lib/planTimetable";
import type { PlanInput } from "@/lib/planTimetable";
import { showToast } from "@/components/Toast";
import Accordion, { AccordionSection } from "@/components/Accordion";

export default function PlanDetailView({
  planId,
  enrollmentId,
}: {
  planId: string;
  enrollmentId?: string;
}) {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [enrollments, setEnrollments] = useState<EnrollmentRow[]>([]);
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [messageOk, setMessageOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const loadedOnce = useRef(false);

  // Day-by-day coverage view (whole-plan timetable grid).
  const [coverageOpen, setCoverageOpen] = useState(false);
  const [openRequest, setOpenRequest] = useState<{
    id: string;
    nonce: number;
  } | null>(null);
  const jumpTimerRef = useRef<number | null>(null);

  // Lock the page scroll while the coverage view is open, and close
  // it with Escape. The timer is cleared on unmount.
  useEffect(() => {
    if (!coverageOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCoverageOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [coverageOpen]);

  useEffect(
    () => () => {
      if (jumpTimerRef.current !== null)
        window.clearTimeout(jumpTimerRef.current);
    },
    [],
  );

  const refresh = useCallback(async () => {
    setEnrollments(await listMyEnrollments());
    setSessions(await listMySessions());
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!isSupabaseConfigured()) {
        if (!cancelled) setSignedIn(false);
        return;
      }
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (cancelled) return;
        setSignedIn(Boolean(user));
        if (user && !loadedOnce.current) {
          loadedOnce.current = true;
          await refresh();
        }
      } catch {
        if (!cancelled) setSignedIn(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [refresh]);

  // Resolve the plan: a built-in plan by id, or a custom plan by its
  // enrolment row.
  let plan: PlanInput | null = null;
  let enrollment: EnrollmentRow | null = null;
  if (planId === "custom") {
    enrollment = enrollments.find((e) => e.id === enrollmentId) ?? null;
    if (enrollment) plan = resolvePlanInput(enrollment);
  } else {
    const found = PLANS.find((p) => p.id === planId);
    if (found) {
      plan = builtinPlanInput(found);
      enrollment =
        enrollments.find((e) => e.plan_id === planId) ?? null;
    }
  }

  if (!plan) {
    return (
      <section className="section" data-page="plans">
        <div className="page-head">
          <span className="eyebrow">Your training plan</span>
          <h1>Plan not found</h1>
          <span className="accent-bar" aria-hidden="true"></span>
          <p>This plan does not exist, or you are not enrolled in it.</p>
        </div>
        <div className="rowbtns">
          <Link href="/plans" className="btn btn-primary">
            Browse plans
          </Link>
          <Link href="/my-plans" className="btn btn-secondary">
            My enrolled courses
          </Link>
        </div>
      </section>
    );
  }

  const timetable = buildTimetable(plan);
  const currentWeek = enrollment
    ? currentWeekFrom(enrollment.created_at, plan.weeks)
    : 1;
  const anchorDate = enrollment
    ? enrollment.created_at
    : new Date().toISOString();
  const todayKey = dayKey(new Date());

  async function handleEnrol() {
    const found = PLANS.find((p) => p.id === planId);
    if (!found) return;
    setBusy(true);
    const result = await enrolPlan(found);
    setBusy(false);
    setMessageOk(result.ok);
    setMessage(result.message);
    if (result.ok) {
      showToast("Enrolled — free.");
      void refresh();
    }
  }

  async function handleLeave() {
    if (!enrollment) return;
    setBusy(true);
    const error = await unenrol(enrollment.id);
    setBusy(false);
    if (error) {
      setMessageOk(false);
      setMessage(error);
      return;
    }
    setMessageOk(true);
    setMessage("Left the plan.");
    showToast("Left the plan.");
    void refresh();
  }

  // Jump from the day-by-day view to one day on the page: close the
  // view, open that day's week section, then scroll to the day's row.
  function jumpToDay(weekNum: number, dayIndex: number) {
    setCoverageOpen(false);
    setOpenRequest({ id: `week-${weekNum}`, nonce: Date.now() });
    if (jumpTimerRef.current !== null)
      window.clearTimeout(jumpTimerRef.current);
    jumpTimerRef.current = window.setTimeout(() => {
      document
        .getElementById(`day-${weekNum}-${dayIndex}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 350);
  }

  return (
    <section className="section plan-detail" data-page="plans">
      <div className="page-head">
        <span className="eyebrow">Your training plan</span>
        <h1>{plan.title}</h1>
        <span className="accent-bar" aria-hidden="true"></span>
        <p>{plan.description}</p>
      </div>

      <div className="meta" style={{ marginBottom: 12 }}>
        <span>{plan.department}</span>
        <span>{plan.weeks} weeks</span>
        <span>{plan.level}</span>
        <span>{plan.minutesPerDay} min/day</span>
        <span>Free — Rs 0</span>
      </div>

      <div className="card card-gold" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>What this plan gives you</h3>
        <p style={{ marginBottom: 0 }}>
          By the end of this plan you will be able to {timetable.planOutcome}
        </p>
      </div>

      {enrollment ? (
        <p className="note">
          Enrolled ✓ since {formatEnrolledDate(enrollment.created_at)} — you
          are on <strong>Week {currentWeek} of {plan.weeks}</strong>.
        </p>
      ) : signedIn === false ? (
        <p className="note">
          Sign in to enrol in this plan. You can read the full timetable
          below without an account.
        </p>
      ) : (
        <div className="rowbtns" style={{ marginBottom: 16 }}>
          <button
            type="button"
            className="btn btn-gold"
            disabled={busy}
            onClick={() => void handleEnrol()}
          >
            {busy ? "Enrolling…" : "Enrol — free"}
          </button>
        </div>
      )}

      <div className="rowbtns" style={{ marginBottom: 16 }}>
        {timetable.weeks.map((w) => (
          <a
            key={w.week}
            href={`#section-week-${w.week}`}
            className="btn btn-line"
            style={
              enrollment !== null && w.week === currentWeek
                ? { borderColor: "var(--gold)", color: "var(--gold)" }
                : undefined
            }
          >
            Week {w.week}
            {enrollment !== null && w.week === currentWeek ? " · This week" : ""}
          </a>
        ))}
      </div>

      <Accordion
        page="plans"
        defaultOpen={`week-${currentWeek}`}
        openRequest={openRequest}
      >
        {timetable.weeks.map((week) => {
          const dates = weekDates(anchorDate, week.week - 1);
          const isCurrent = enrollment !== null && week.week === currentWeek;
          return (
            <AccordionSection
              key={week.week}
              id={`week-${week.week}`}
              title={`Week ${week.week} — ${week.theme}`}
              sub={`By the end of this week you will be able to ${week.outcome}`}
            >
              {isCurrent && <span className="chip">This week</span>}
              {week.theory && (
                <p
                  className="muted"
                  style={{ margin: "0 0 10px", fontSize: "0.95rem" }}
                >
                  {/* The theory text in the data already starts with
                      "Theory: " — strip a leading copy so the label
                      reads exactly once. Values without the prefix
                      are untouched. */}
                  Theory: {week.theory.replace(/^Theory:\s*/i, "")}
                </p>
              )}
              <ul className="session-list">
              {week.days.map((day, d) => {
                const date = dates[d];
                const done = isDayDone(date, day.exercises, sessions);
                return (
                  <li
                    key={day.dayIndex}
                    id={`day-${week.week}-${day.dayIndex}`}
                    style={{ display: "block" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 12,
                        alignItems: "baseline",
                        flexWrap: "wrap",
                      }}
                    >
                      <strong style={{ fontSize: "1.08rem" }}>
                        {day.label} · {formatDayDate(date)}
                      </strong>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <span className="muted">
                          {done ? "✓ Done" : `≈${day.totalMinutes} min`}
                        </span>
                        <button
                          type="button"
                          className="btn btn-line day-by-day-btn"
                          onClick={() => setCoverageOpen(true)}
                          aria-label={`Day-by-day timetable — open the full ${plan.weeks}-week view`}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            width="14"
                            height="14"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true"
                          >
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <path d="M16 2v4M8 2v4M3 10h18" />
                          </svg>
                          Day by day
                        </button>
                      </span>
                    </div>
                    <p
                      className="muted"
                      style={{ margin: "6px 0 10px", fontSize: "0.95rem" }}
                    >
                      Builds: {day.purpose}
                    </p>
                    <ul
                      className="day-exercises"
                      style={{
                        margin: 0,
                        paddingLeft: 18,
                        lineHeight: 2,
                        fontSize: "1rem",
                      }}
                    >
                      {day.exercises.map((ex) => (
                        <li key={ex.id}>
                          {ex.title}{" "}
                          <span className="muted">
                            ({ex.minutes} min · {ex.level})
                          </span>{" "}
                          <Link
                            href={timerLink(ex)}
                            className="btn btn-line"
                            style={{ marginLeft: 6, minHeight: 40, padding: "6px 14px" }}
                          >
                            Start with timer
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
              </ul>
            </AccordionSection>
          );
        })}
      </Accordion>

      <p className="note">
        ✓ marks come from your real saved sessions — finish a timer session
        to earn one. Days are Monday to Friday, 5 days a week.
      </p>

      {enrollment && (
        <div className="rowbtns">
          <button
            type="button"
            className="btn btn-orange"
            disabled={busy}
            onClick={() => void handleLeave()}
          >
            Leave plan
          </button>
          <Link href="/my-plans" className="btn btn-secondary">
            My enrolled courses
          </Link>
        </div>
      )}

      {message && (
        <p className={messageOk ? "success" : "error"} role="status">
          {message}
        </p>
      )}

      {/* Day-by-day coverage view: every week, every day. Tapping a
          day closes the view and jumps to that day's row. */}
      {coverageOpen && (
        <div
          className="modal-overlay"
          role="presentation"
          onClick={() => setCoverageOpen(false)}
        >
          <div
            className="modal coverage-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Day-by-day timetable — ${plan.title}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <h2 className="modal-title">Day by day — {plan.title}</h2>
              <button
                type="button"
                className="btn btn-line"
                style={{ minHeight: 36, padding: "4px 12px" }}
                onClick={() => setCoverageOpen(false)}
              >
                Close
              </button>
            </div>
            <div className="coverage-body">
              <p
                className="muted"
                style={{ margin: "0 0 12px", fontSize: "0.9rem" }}
              >
                Every week, every day. Tap a day to jump to it. ✓ comes
                from your real saved sessions.
              </p>
              {timetable.weeks.map((w) => {
                const wDates = weekDates(anchorDate, w.week - 1);
                return (
                  <div key={w.week} className="coverage-week">
                    <p className="coverage-week-title">
                      Week {w.week} — {w.theme}
                    </p>
                    <div className="coverage-days">
                      {w.days.map((day, d) => {
                        const date = wDates[d];
                        const done = isDayDone(
                          date,
                          day.exercises,
                          sessions,
                        );
                        const isToday = dayKey(date) === todayKey;
                        return (
                          <button
                            key={day.dayIndex}
                            type="button"
                            className={`coverage-day${done ? " done" : ""}${
                              isToday ? " today" : ""
                            }`}
                            onClick={() => jumpToDay(w.week, day.dayIndex)}
                            aria-label={`${day.label}, ${formatDayDate(date)}${
                              done ? ", done" : ""
                            }${isToday ? ", today" : ""}`}
                          >
                            <span>
                              {date.toLocaleDateString(undefined, {
                                weekday: "short",
                                day: "numeric",
                              })}
                            </span>
                            {(done || isToday) && (
                              <span className="coverage-day-tag">
                                {done ? "✓ Done" : "Today"}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
