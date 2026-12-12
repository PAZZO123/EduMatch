import React, { useMemo, useState } from "react";
import { WALK_SCHOOLS, WALK_STEPS } from "./content";
import { useReducedMotion } from "./hooks";

const RESULT_LABEL = {
  placed: "Seat given",
  full: "No seats left",
  below: "Below cutoff",
} as const;

/**
 * Interactive walkthrough of the six student example from the SRS. Students arrive in priority order and try
 * their choices in turn. The steps are the recorded results of the demo build, not a live calculation.
 */
export const SeatWalkthrough: React.FC = () => {
  const [step, setStep] = useState(0); // number of students already processed
  const reduced = useReducedMotion();
  const done = step === WALK_STEPS.length;
  const current = step > 0 ? WALK_STEPS[step - 1] : null;

  // Which student sits in which seat, after `step` students.
  const seats = useMemo(() => {
    const taken: Record<string, string[]> = { A: [], B: [], C: [] };
    WALK_STEPS.slice(0, step).forEach((s) => s.placedAt && taken[s.placedAt].push(s.id));
    return taken;
  }, [step]);

  const placed = WALK_STEPS.slice(0, step).filter((s) => s.placedAt).length;
  const waiting = WALK_STEPS.slice(0, step).filter((s) => !s.placedAt);

  return (
    <div className="lp-walk" role="group" aria-label="Six student placement example">
      <div className="lp-walk-head">
        <div>
          <span className="lp-kicker">Example</span>
          <p className="lp-walk-title">Six students, four seats</p>
        </div>
        <span className="lp-walk-tag">Synthetic data</span>
      </div>

      <div className="lp-walk-body">
        {/* Students in priority order */}
        <ol className="lp-walk-students" aria-label="Students in priority order">
          {WALK_STEPS.map((s, i) => {
            const state = i < step - 1 ? "past" : i === step - 1 ? "now" : "next";
            return (
              <li key={s.id} className={`lp-walk-student is-${state}`}>
                <span className="lp-walk-id">{s.id}</span>
                <span className="lp-walk-score">
                  <strong>{s.score}</strong>
                  <small>score</small>
                </span>
                <span className="lp-walk-choices">Wants {s.choices}</span>
                {i < step && (
                  <span className={`lp-walk-out ${s.placedAt ? "is-yes" : "is-no"}`}>
                    {s.placedAt ? `School ${s.placedAt}` : "No seat"}
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        {/* Schools and seats */}
        <div className="lp-walk-schools">
          {WALK_SCHOOLS.map((school) => {
            const tryNow = current?.tries.find((t) => t.school === school.id);
            return (
              <div
                key={school.id}
                className={`lp-walk-school${tryNow ? ` is-trying is-${tryNow.result}` : ""}`}
              >
                <div className="lp-walk-school-top">
                  <strong>School {school.id}</strong>
                  <span>Cutoff {school.needs}</span>
                </div>
                <div className="lp-walk-seats" aria-label={`${school.seats} seats`}>
                  {Array.from({ length: school.seats }).map((_, i) => {
                    const occupant = seats[school.id][i];
                    return (
                      <span
                        key={i}
                        className={`lp-seat${occupant ? " is-taken" : ""}${reduced ? " no-motion" : ""}`}
                      >
                        {occupant ?? ""}
                      </span>
                    );
                  })}
                </div>
                <span className="lp-walk-try" aria-hidden={!tryNow}>
                  {tryNow ? RESULT_LABEL[tryNow.result] : " "}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <p className="lp-walk-line" aria-live="polite">
        {done
          ? `${placed} of 6 students have a draft seat. ${waiting.map((w) => w.id).join(" and ")} wait for an officer.`
          : current
            ? current.line
            : "Students arrive from the highest score down. Each one tries their choices in order."}
      </p>

      <div className="lp-walk-controls">
        <button
          type="button"
          className="lp-btn lp-btn--primary lp-btn--sm"
          onClick={() => setStep((s) => (s >= WALK_STEPS.length ? 0 : s + 1))}
        >
          <span className="lp-btn-label">
            {done ? "Start again" : step === 0 ? "Place the first student" : "Place next student"}
          </span>
        </button>
        <span className="lp-walk-count">
          {step === 0 ? "Ready" : `Student ${step} of ${WALK_STEPS.length}`}
        </span>
      </div>
    </div>
  );
};
