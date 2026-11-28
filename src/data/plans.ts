// ACTORVERSE — Training plans (Phase 3)
// Seven ORIGINAL training plans written for this app. Every plan is free
// to enrol in: Free Mode is on, so enrolment costs Rs 0.

import type { Department, Level } from "./exercises";

export interface TrainingPlan {
  id: string;
  title: string;
  department: Department | "All departments";
  weeks: number;
  level: Level | "All levels";
  minutesPerDay: number;
  description: string;
  dailyFocus: string[];
}

export const PLANS: TrainingPlan[] = [
  {
    id: "voice-foundation",
    title: "Voice Foundation",
    department: "Voice",
    weeks: 4,
    level: "Beginner",
    minutesPerDay: 20,
    description:
      "Build a strong, clear voice from zero: breathing, warm-ups and simple speaking drills you can do every day.",
    dailyFocus: [
      "Deep breathing — 5 slow breaths, belly out",
      "Hum up and down the scale for 2 minutes",
      "Tongue twister, 5 times, slow then fast",
      "Read one page aloud, clear and slow",
      "Record yourself and listen back once",
    ],
  },
  {
    id: "body-movement",
    title: "Body & Movement",
    department: "Body",
    weeks: 4,
    level: "Beginner",
    minutesPerDay: 20,
    description:
      "Wake up your body for the stage: posture, balance and simple movement so every gesture looks natural.",
    dailyFocus: [
      "Stand tall — shoulders back, 2 minutes",
      "Slow walk across the room, every step counted",
      "Mirror drill: show happy, sad, angry with the body only",
      "Stretch arms, neck and back for 5 minutes",
      "Walk like a different person for 2 minutes",
    ],
  },
  {
    id: "camera-confidence",
    title: "Camera Confidence",
    department: "Camera",
    weeks: 3,
    level: "Beginner",
    minutesPerDay: 15,
    description:
      "Stop fearing the camera. Short daily takes until looking into the lens feels normal.",
    dailyFocus: [
      "One 1-minute take: introduce yourself to the camera",
      "Watch it back — note one thing to fix",
      "Close-up take: say one line with a smile",
      "Wide shot take: enter the frame and speak",
      "Re-record your best line of the day",
    ],
  },
  {
    id: "audition-ready",
    title: "Audition Ready",
    department: "Audition",
    weeks: 4,
    level: "Intermediate",
    minutesPerDay: 30,
    description:
      "Prepare like a working actor: pick a monologue, polish it, and practise the whole audition day from entry to exit.",
    dailyFocus: [
      "Read your audition monologue aloud twice",
      "Practise the first 30 seconds until it is smooth",
      "Record a full audition run and watch it back",
      "Practise answering one interview question",
      "Cold read: perform a new page on first sight",
    ],
  },
  {
    id: "emotion-imagination",
    title: "Emotion & Imagination",
    department: "Emotion",
    weeks: 4,
    level: "Intermediate",
    minutesPerDay: 25,
    description:
      "Feel it for real: memory, imagination and sense work that make emotions honest instead of acted.",
    dailyFocus: [
      "Remember one real moment of joy — live in it for 2 minutes",
      "Sense memory: hold an imaginary hot cup of tea",
      "Say one line happy, then sad, then angry",
      "Imagine the room where your scene happens",
      "Write two lines about what your character wants",
    ],
  },
  {
    id: "dialect-starter",
    title: "Dialect Starter",
    department: "Dialect",
    weeks: 3,
    level: "Beginner",
    minutesPerDay: 15,
    description:
      "Train your ear and mouth for new sounds: listen, copy and record until a new accent starts to feel natural.",
    dailyFocus: [
      "Listen to 2 minutes of the target accent",
      "Copy 5 short sentences, out loud",
      "Record yourself and compare with the original",
      "Say your own name and city in the accent",
      "Read one paragraph in the accent, slowly",
    ],
  },
  {
    id: "30-day-challenge",
    title: "30-Day Actor Challenge",
    department: "All departments",
    weeks: 4,
    level: "All levels",
    minutesPerDay: 30,
    description:
      "One month, every department. A new focus each day — voice, body, emotion, camera and more — until training is a habit.",
    dailyFocus: [
      "Day 1–5: voice and breathing",
      "Day 6–10: body and movement",
      "Day 11–15: emotion and imagination",
      "Day 16–20: camera and monologues",
      "Day 21–25: audition practice",
      "Day 26–30: your best takes, recorded and reviewed",
    ],
  },
  {
    id: "acting-foundation-3-months",
    title: "Acting Foundation",
    department: "All departments",
    weeks: 13,
    level: "Beginner",
    minutesPerDay: 25,
    description:
      "Three months, five days a week: the complete foundation of acting — voice, body, emotion, imagination and camera — built on the classic techniques taught at the world's top acting schools (Stanislavski, Meisner and more), explained in plain words with practical exercises every single day.",
    dailyFocus: [
      "Weeks 1–4: relax, breathe and imagine — the foundations",
      "Weeks 5–8: voice, body and truthful listening",
      "Weeks 9–11: emotion, imagination and your first scenes",
      "Week 12: camera basics and your first self-tape",
      "Week 13: your first monologue, performed and recorded",
    ],
  },
  {
    id: "professional-actor-6-months",
    title: "Professional Actor",
    department: "All departments",
    weeks: 26,
    level: "Intermediate",
    minutesPerDay: 30,
    description:
      "Six months from foundation to working actor: Meisner repetition, sense memory, Chekhov's imagination, voice and movement training, camera technique and cold reading — the methods taught at the world's top acting schools, with practical scene work every week.",
    dailyFocus: [
      "Months 1–3: the full Acting Foundation course",
      "Month 4: Meisner, sense memory and Chekhov",
      "Month 5: voice, Laban movement and camera",
      "Month 6: cold reading, auditions and scene cycles",
      "Finish with a polished monologue and a self-tape",
    ],
  },
  {
    id: "advanced-actor-1-year",
    title: "Advanced Actor",
    department: "All departments",
    weeks: 52,
    level: "Advanced",
    minutesPerDay: 40,
    description:
      "A full year of serious training: every major acting method in depth — Stanislavski, Meisner, Strasberg, Chekhov, Adler, Hagen, Viewpoints and Practical Aesthetics — plus classical text, dialect, screen acting and a full audition season.",
    dailyFocus: [
      "Months 1–6: the full Professional Actor course",
      "Months 7–9: Chekhov, Practical Aesthetics and Viewpoints",
      "Month 10: classical text and dialect",
      "Months 11–12: screen acting and audition season",
      "Finish the year with a full scene, performed and recorded",
    ],
  },
  {
    id: "master-actor-3-years",
    title: "Master Actor",
    department: "All departments",
    weeks: 156,
    level: "All levels",
    minutesPerDay: 45,
    description:
      "Three years, the complete journey from beginner to professional actor: classical theatre, contemporary scene study, voice and movement mastery, screen acting, audition seasons, repertory work and a final performance project — the techniques taught at the world's top acting schools, rebuilt as daily practice in one app.",
    dailyFocus: [
      "Year 1: the full Advanced Actor course",
      "Year 2: classical theatre, scene study and character work",
      "Year 3: screen acting, auditions, repertory and production",
      "Final term: your own full performance project",
      "Train every weekday for three years — voice, body, emotion, camera",
    ],
  },
];
