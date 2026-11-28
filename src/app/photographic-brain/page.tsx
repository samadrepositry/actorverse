// ACTORVERSE — Photographic Brain
// A 30-day memory training program for actors: learn lines much faster
// with chunking, active recall, visualisation, method of loci, cue lines
// and spaced review. The record strip (Yesterday / Today / Tomorrow) is
// built ONLY from the user's real logged sessions: a day counts as done
// only when a session with one of that day's task titles was saved on
// that day's date (the plan timetable's isDayDone). No fake progress,
// no invented history — empty states say so plainly. No new table:
// sessions come from the existing sessions logging (timer).

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient, isSupabaseConfigured } from "@/lib/supabase";
import {
  listMySessions,
  type SessionRow,
} from "@/lib/achievements";
import { dayKey, isDayDone, timerLink } from "@/lib/planTimetable";
import {
  PB_DAYS,
  PB_PROGRAM_DAYS,
  PB_PROGRAM_INTRO,
  PB_PROGRAM_TITLE,
  PB_TASK_TITLES,
  PB_WEEKS,
  pbDay,
  type PBDay,
} from "@/data/photographicBrain";
import Accordion, { AccordionSection } from "@/components/Accordion";

const DAY_MS = 24 * 60 * 60 * 1000;

function startOfDay(d: Date): Date {
  const copy = new Date(d);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function addDays(d: Date, n: number): Date {
  return new Date(d.getTime() + n * DAY_MS);
}

function shortDate(d: Date): string {
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

/** Earliest date of a session that belongs to this program, or null. */
function programStart(sessions: SessionRow[]): Date | null {
  let earliest: number | null = null;
  for (const s of sessions) {
    if (!PB_TASK_TITLES.has(s.exercise_title)) continue;
    const t = new Date(s.created_at).getTime();
    if (earliest === null || t < earliest) earliest = t;
  }
  return earliest === null ? null : startOfDay(new Date(earliest));
}

export default function PhotographicBrainPage() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [sessions, setSessions] = useState<SessionRow[]>([]);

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
        if (user) {
          const rows = await listMySessions();
          if (!cancelled) setSessions(rows);
        }
      } catch {
        if (!cancelled) setSignedIn(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const today = startOfDay(new Date());
  const start = programStart(sessions) ?? today;
  const dayNumberFor = (d: Date): number =>
    Math.floor((startOfDay(d).getTime() - start.getTime()) / DAY_MS) + 1;
  const dateForDay = (n: number): Date => addDays(start, n - 1);

  const todayNumRaw = dayNumberFor(today);
  const finished = todayNumRaw > PB_PROGRAM_DAYS;
  const todayNum = Math.min(Math.max(todayNumRaw, 1), PB_PROGRAM_DAYS);
  const todayDay = pbDay(todayNum);
  const tomorrowDay =
    todayNum < PB_PROGRAM_DAYS ? pbDay(todayNum + 1) : undefined;
  const yesterdayDate = addDays(today, -1);
  const yesterdayNum = dayNumberFor(yesterdayDate);
  const yesterdayDay =
    yesterdayNum >= 1 && yesterdayNum <= PB_PROGRAM_DAYS
      ? pbDay(yesterdayNum)
      : undefined;
  const yesterdaySessions = sessions.filter(
    (s) =>
      dayKey(new Date(s.created_at)) === dayKey(yesterdayDate) &&
      PB_TASK_TITLES.has(s.exercise_title),
  );
  const yesterdayDone = yesterdayDay
    ? isDayDone(yesterdayDate, yesterdayDay.tasks, sessions)
    : false;
  const todayDone = todayDay
    ? isDayDone(today, todayDay.tasks, sessions)
    : false;

  const daysDone = PB_DAYS.filter((d) =>
    isDayDone(dateForDay(d.day), d.tasks, sessions),
  ).length;

  const dayCard = (d: PBDay) => {
    const date = dateForDay(d.day);
    const done = isDayDone(date, d.tasks, sessions);
    const isFuture = startOfDay(date).getTime() > today.getTime();
    return (
      <article
        key={d.day}
        className="card card-accent"
        style={{ marginBottom: 12 }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <h3 style={{ margin: 0 }}>
            Day {d.day} — {d.title}
          </h3>
          <span className="muted" style={{ fontSize: "0.85rem" }}>
            {shortDate(date)}
            {done ? (
              <strong style={{ color: "var(--gold)", marginLeft: 8 }}>
                ✓ Done
              </strong>
            ) : (
              <span style={{ marginLeft: 8 }}>
                {isFuture ? "Coming up" : "Not yet"}
              </span>
            )}
          </span>
        </div>
        <p className="sub" style={{ marginTop: 6 }}>
          {d.focus}
        </p>
        {d.tasks.map((task) => (
          <div key={task.id} style={{ marginTop: 12 }}>
            <p style={{ margin: "0 0 4px" }}>
              <strong>{task.title}</strong>{" "}
              <span className="muted">
                ({task.minutes} min · {task.level})
              </span>
            </p>
            <p className="sub" style={{ margin: "0 0 6px" }}>
              {task.description}
            </p>
            <ol style={{ margin: "0 0 8px", paddingLeft: 20 }}>
              {task.steps.map((step, i) => (
                <li key={i} style={{ marginBottom: 2 }}>
                  {step}
                </li>
              ))}
            </ol>
            <Link
              href={timerLink(task)}
              className="btn btn-line"
              style={{ minHeight: 40, padding: "6px 14px" }}
            >
              Start with timer
            </Link>
          </div>
        ))}
        <p style={{ marginTop: 12, marginBottom: 0 }}>
          <strong>Tip:</strong> {d.tip}
        </p>
      </article>
    );
  };

  const recordCell = (
    label: string,
    day: PBDay | undefined,
    date: Date,
    done: boolean | null,
    emptyText: string,
  ) => (
    <div className="card card-flat">
      <h3 style={{ marginTop: 0 }}>{label}</h3>
      {day ? (
        <>
          <p style={{ margin: "0 0 4px" }}>
            <strong>
              Day {day.day} — {day.title}
            </strong>
          </p>
          <p className="sub" style={{ margin: "0 0 6px" }}>
            {shortDate(date)} ·{" "}
            {day.tasks.map((t) => t.title).join(" · ")}
          </p>
          {done === null ? null : done ? (
            <p style={{ margin: 0 }}>
              <strong style={{ color: "var(--gold)" }}>✓ Done</strong>
            </p>
          ) : (
            <p className="muted" style={{ margin: 0 }}>
              Not done yet — tap “Start with timer” below and practise it.
            </p>
          )}
        </>
      ) : (
        <p className="sub" style={{ margin: 0 }}>
          {emptyText}
        </p>
      )}
    </div>
  );

  return (
    <section className="section" data-page="brain">
      <div className="page-head">
        <span className="eyebrow">Memory training</span>
        <h1>Photographic Brain</h1>
        <span className="accent-bar" aria-hidden="true"></span>
        <p>
          {PB_PROGRAM_TITLE}: a 30-day program to learn lines much faster.
        </p>
        <p className="sub">{PB_PROGRAM_INTRO}</p>
      </div>

      {signedIn === false && (
        <p className="note">
          You can read the whole program without an account. Sign in to save
          your practice sessions — your record below only appears from real
          saved sessions.
        </p>
      )}

      {/* Record strip — Yesterday / Today / Tomorrow, from real sessions only. */}
      <div className="card card-accent" style={{ marginBottom: 16 }}>
        <h2 style={{ marginTop: 0 }}>Your record</h2>
        <p className="sub" style={{ marginTop: 0 }}>
          Days done: {daysDone} / {PB_PROGRAM_DAYS} — counted only from
          practice sessions you actually saved. A day shows ✓ Done only when
          a session for that day&apos;s task was saved on that day.
        </p>
        {finished && (
          <p>
            <strong>You finished all 30 days.</strong> Run the program again
            from Day 1 whenever you like — your record will follow your new
            sessions.
          </p>
        )}
        <div className="grid" style={{ marginTop: 12 }}>
          {recordCell(
            "Yesterday",
            yesterdayDay,
            yesterdayDate,
            yesterdayDay ? yesterdayDone : null,
            yesterdaySessions.length > 0
              ? `You practised ${yesterdaySessions
                  .map((s) => s.exercise_title)
                  .join(", ")} — but not a program task for that day.`
              : "No practice logged yesterday yet.",
          )}
          {recordCell(
            "Today",
            todayDay,
            today,
            todayDone,
            "Day 1 starts today.",
          )}
          {recordCell(
            "Tomorrow",
            tomorrowDay,
            addDays(today, 1),
            null,
            "Program complete — start a new round from Day 1.",
          )}
        </div>
      </div>

      <Accordion page="brain" defaultOpen="week-1">
        {PB_WEEKS.map((week) => (
          <AccordionSection
            key={week.week}
            id={`week-${week.week}`}
            title={week.title}
            sub={week.goal}
          >
            {week.days.map(dayCard)}
          </AccordionSection>
        ))}
      </Accordion>

      <p className="note" style={{ marginTop: 16 }}>
        Honest note: there is no shortcut that puts a whole script in your
        head in seconds. What works is small daily practice with the right
        method — chunks, testing yourself, pictures, places, cues and
        review. Do the day&apos;s task, save the session with the timer, and
        your record above will show it.
      </p>
    </section>
  );
}
