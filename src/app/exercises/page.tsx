"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { DEPARTMENTS, EXERCISES, exercisesFor } from "@/data/exercises";
import type { Department } from "@/data/exercises";
import Accordion, { AccordionSection } from "@/components/Accordion";
import { DEPT_ACCENTS } from "@/lib/theme";

type Filter = Department | "All";

export default function ExercisesPage() {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("All");
  const list = exercisesFor(filter);

  // Department groups present in the filtered list, in DEPARTMENTS
  // order. Each group becomes one accordion section; the search/filter
  // controls above stay outside the accordion and always visible.
  const groups = DEPARTMENTS.map((d) => ({
    department: d,
    items: list.filter((ex) => ex.department === d),
  })).filter((g) => g.items.length > 0);
  const firstGroupId =
    groups.length > 0 ? `dept-${groups[0].department.toLowerCase()}` : null;

  function startWithTimer(exerciseId: string) {
    const ex = EXERCISES.find((e) => e.id === exerciseId);
    if (!ex) return;
    const params = new URLSearchParams({
      exercise: ex.title,
      department: ex.department,
      minutes: String(ex.minutes),
    });
    router.push(`/timer?${params.toString()}`);
  }

  return (
    <section className="section" data-page="exercises">
      <div className="page-head">
        <span className="eyebrow">Practice Library</span>
        <h1>Exercise Library</h1>
        <span className="accent-bar" aria-hidden="true"></span>
        <p>
          {EXERCISES.length} exercises across {DEPARTMENTS.length}{" "}
          departments. Tap a department to filter. Every exercise runs with
          the built-in timer: 1. Pick a time 2. Press Start 3. It saves by
          itself.
        </p>
      </div>
      <div className="filters" role="group" aria-label="Filter by department">
        {(["All", ...DEPARTMENTS] as Filter[]).map((d) => (
          <button
            key={d}
            type="button"
            className="fbtn"
            aria-pressed={filter === d}
            onClick={() => setFilter(d)}
            style={
              d !== "All"
                ? ({
                    "--dept": DEPT_ACCENTS[d as Department].color,
                    "--dept-soft": DEPT_ACCENTS[d as Department].soft,
                    minHeight: 44,
                  } as CSSProperties)
                : ({ minHeight: 44 } as CSSProperties)
            }
          >
            {d}
            {d !== "All" ? ` (${exercisesFor(d).length})` : ""}
          </button>
        ))}
      </div>
      <p className="sub" aria-live="polite">
        Showing {list.length} exercise{list.length === 1 ? "" : "s"}.
      </p>
      {/* key={filter} resets the accordion when the filter changes, so
          the first department group of the new list starts open. */}
      <Accordion page="exercises" key={filter} defaultOpen={firstGroupId}>
        {groups.map((g) => (
          <AccordionSection
            key={g.department}
            id={`dept-${g.department.toLowerCase()}`}
            title={g.department}
            sub={`${g.items.length} exercise${g.items.length === 1 ? "" : "s"}`}
          >
            <div className="grid">
              {g.items.map((ex) => (
                <article
                  key={ex.id}
                  className="card card-accent"
                  style={
                    {
                      "--card-accent": DEPT_ACCENTS[ex.department].color,
                      "--card-soft": DEPT_ACCENTS[ex.department].soft,
                    } as CSSProperties
                  }
                >
                  <span
                    className="chip"
                    style={
                      {
                        "--dept": DEPT_ACCENTS[ex.department].color,
                        "--dept-soft": DEPT_ACCENTS[ex.department].soft,
                      } as CSSProperties
                    }
                  >
                    {ex.department}
                  </span>
                  <h3>{ex.title}</h3>
                  <p>{ex.description}</p>
                  <div className="meta">
                    <span>{ex.minutes} min</span>
                    <span>{ex.level}</span>
                  </div>
                  <div className="rowbtns">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => startWithTimer(ex.id)}
                    >
                      Start with timer
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </AccordionSection>
        ))}
      </Accordion>
    </section>
  );
}
