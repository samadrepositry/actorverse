// ACTORVERSE — Photographic Brain
// A 30-day, step-by-step memory training program for actors: learn lines
// much faster with the methods actors actually use — chunking, active
// recall, visualisation, method of loci, first-letter cues, blocking-linked
// memory and spaced review. All writing is original, in the app's easy
// style. No promises of instant or "photographic" recall anywhere: the
// honest claim is daily practice that makes lines stick much faster.
// Tasks are shaped as Exercise objects so the existing timer logging
// (exercise_title) and the plan timetable's done-mark (isDayDone) work
// unchanged. Three tasks reuse existing Mind exercises by exact title
// ("Two-Minute Reset", "Focus Drill", "Visualisation").

import type { Exercise } from "./exercises";

export interface PBTask extends Exercise {
  /** Easy numbered steps for this task — shown on the day card. */
  steps: string[];
}

export interface PBDay {
  day: number;
  title: string;
  focus: string;
  tip: string;
  tasks: PBTask[];
}

export interface PBWeek {
  week: number;
  title: string;
  goal: string;
  days: PBDay[];
}

export const PB_PROGRAM_TITLE = "Photographic Memory";
export const PB_PROGRAM_DAYS = 30;

export const PB_PROGRAM_INTRO =
  "New actors often take days to learn lines that senior actors pick up in hours. The difference is not talent — it is method. This 30-day program trains the methods actors actually use: small chunks, testing yourself instead of re-reading, pictures and memory palaces, lines tied to movement and cues, and review timed so lines stay. Ten to fifteen minutes a day. No magic, no promise of instant recall — just a system that makes lines stick much faster.";

export const PB_WEEKS: PBWeek[] = [
  {
    week: 1,
    title: "Week 1 — Break It Down",
    goal: "By the end of this week you will be able to learn 8 lines cold and recall them the next day.",
    days: [
      {
        day: 1,
        title: "First 4 Lines, By Heart",
        focus: "Learn your first chunk of 4 lines — small pieces stick.",
        tip: "Four lines is enough. Small pieces stick; whole pages slide off.",
        tasks: [
          {
            id: "pb-d1-t1",
            department: "Mind",
            title: "Two-Minute Reset",
            description:
              "Box breathing and a body scan to clear nerves before you walk in.",
            minutes: 2,
            level: "Beginner",
            steps: [
              "Sit tall, feet on the floor.",
              "Breathe in for 4, out for 4, three times.",
              "Say to yourself: “I am going to learn 4 lines.”",
            ],
          },
          {
            id: "pb-d1-t2",
            department: "Mind",
            title: "Chunking: First 4 Lines",
            description:
              "Learn 4 lines by reading them aloud, covering them, and saying them from memory.",
            minutes: 10,
            level: "Beginner",
            steps: [
              "Pick any 4 lines from a script or monologue.",
              "Read them aloud twice, slowly.",
              "Cover the page and say them from memory.",
              "Check the page, fix only the wrong words, and say them again.",
            ],
          },
        ],
      },
      {
        day: 2,
        title: "Say It, Don't Stare At It",
        focus: "Active recall: covering the line and saying it beats re-reading it.",
        tip: "Looking is not learning. The moment you try to remember is the moment it sticks.",
        tasks: [
          {
            id: "pb-d2-t1",
            department: "Mind",
            title: "Active Recall: Cover and Say",
            description:
              "Read one line, cover it, and say it from memory — the trying is the learning.",
            minutes: 10,
            level: "Beginner",
            steps: [
              "Read one line aloud.",
              "Cover it with your hand.",
              "Say it from memory.",
              "Uncover, check, and move to the next line.",
            ],
          },
        ],
      },
      {
        day: 3,
        title: "Focus Before You Memorise",
        focus: "A focused minute first makes the next 8 minutes count double.",
        tip: "One minute of real focus is worth ten minutes of staring.",
        tasks: [
          {
            id: "pb-d3-t1",
            department: "Mind",
            title: "Focus Drill",
            description:
              "Stare at one point for a minute and bring your mind back every time it wanders.",
            minutes: 5,
            level: "Beginner",
            steps: [
              "Pick one point on the wall.",
              "Look at it for one full minute.",
              "Every time your mind wanders, bring it back gently — no scolding.",
              "Take one slow breath and begin.",
            ],
          },
          {
            id: "pb-d3-t2",
            department: "Mind",
            title: "Chunking: Next 4 Lines",
            description:
              "Learn the next 4 lines the same way as Day 1 — read, cover, say, check.",
            minutes: 8,
            level: "Beginner",
            steps: [
              "Take the next 4 lines after yesterday's chunk.",
              "Read them aloud twice.",
              "Cover the page and say them from memory.",
              "Fix only the wrong words, then say them once more.",
            ],
          },
        ],
      },
      {
        day: 4,
        title: "Chain the Chunks",
        focus: "Join chunk 1 and chunk 2 into one smooth run of 8 lines.",
        tip: "Chains break at the joins. Practise the last line of one chunk into the first line of the next.",
        tasks: [
          {
            id: "pb-d4-t1",
            department: "Mind",
            title: "Chunk Chain: Lines 1–8",
            description:
              "Say lines 1–4, then 5–8, then all 8 together — the joins are the practice.",
            minutes: 12,
            level: "Beginner",
            steps: [
              "Say lines 1–4 from memory.",
              "Say lines 5–8 from memory.",
              "Say all 8 together, slowly.",
              "If one line slips, re-learn only that line, then run all 8 again.",
            ],
          },
        ],
      },
      {
        day: 5,
        title: "Test Yourself Cold",
        focus: "A cold test shows the truth — then you fix only what failed.",
        tip: "A cold test shows the truth. The lines you miss are the only ones you need to work on.",
        tasks: [
          {
            id: "pb-d5-t1",
            department: "Mind",
            title: "Cold Recall Test",
            description:
              "Put the script away and say all 8 lines from memory before checking anything.",
            minutes: 10,
            level: "Beginner",
            steps: [
              "Put the script away.",
              "Say all 8 lines from memory, out loud.",
              "Write down the ones you missed.",
              "Re-learn only the missed ones, then test again.",
            ],
          },
        ],
      },
      {
        day: 6,
        title: "Teach the Line",
        focus: "Explaining the lines in your own words locks in the meaning.",
        tip: "If you can explain it, you own it. Meaning is the strongest glue for memory.",
        tasks: [
          {
            id: "pb-d6-t1",
            department: "Mind",
            title: "Teach-Back: Explain Your Lines",
            description:
              "Explain your lines to an imaginary friend, then say the exact lines.",
            minutes: 10,
            level: "Beginner",
            steps: [
              "Pretend a friend asked what your lines mean.",
              "Explain them in your own words.",
              "Now say the exact lines.",
              "Repeat for any line that felt shaky.",
            ],
          },
        ],
      },
      {
        day: 7,
        title: "Week 1 Review",
        focus: "Review is testing, then fixing only what failed.",
        tip: "Two weeks of small daily work beats one big cramming night. That is the whole secret.",
        tasks: [
          {
            id: "pb-d7-t1",
            department: "Mind",
            title: "Review: All Week 1 Lines",
            description:
              "Test all 8 lines cold, then repair only the weakest two.",
            minutes: 15,
            level: "Beginner",
            steps: [
              "Say lines 1–8 from memory.",
              "Test the whole set cold once more.",
              "Note the 2 weakest lines.",
              "Those 2 lines are tomorrow's warm-up.",
            ],
          },
        ],
      },
    ],
  },
  {
    week: 2,
    title: "Week 2 — See It in Your Mind",
    goal: "By the end of this week you will be able to place a short scene in a memory palace and walk through it in your head.",
    days: [
      {
        day: 8,
        title: "Picture the Words",
        focus: "Turn each line into a picture — your brain keeps pictures far longer than words.",
        tip: "Your brain keeps pictures far longer than words. Give every line a picture.",
        tasks: [
          {
            id: "pb-d8-t1",
            department: "Mind",
            title: "Picture the Line",
            description:
              "Turn the main word of each line into a big, bright, moving picture in your mind.",
            minutes: 10,
            level: "Intermediate",
            steps: [
              "Take one line.",
              "Turn its main word into a picture in your mind.",
              "Make the picture big, bright and moving.",
              "Say the line while seeing the picture.",
            ],
          },
        ],
      },
      {
        day: 9,
        title: "See It Before You Say It",
        focus: "Run the scene in your mind first — then say it out loud.",
        tip: "See it first, say it second. The mind rehearses what the eyes have already seen.",
        tasks: [
          {
            id: "pb-d9-t1",
            department: "Mind",
            title: "Visualisation",
            description:
              "See yourself walking into the audition and doing well, moment by moment.",
            minutes: 8,
            level: "Intermediate",
            steps: [
              "Close your eyes.",
              "See yourself saying the lines, in the room, in costume.",
              "Run the scene from start to finish in your mind.",
              "Open your eyes and say the lines out loud.",
            ],
          },
        ],
      },
      {
        day: 10,
        title: "Build Your First Palace",
        focus: "Your home is a memory palace you already know — learn its route.",
        tip: "Your home is a memory palace you already know. Use the route, don't build a new one.",
        tasks: [
          {
            id: "pb-d10-t1",
            department: "Mind",
            title: "Loci: Ten Places at Home",
            description:
              "Pick 10 places in your home in walking order — the method of loci starts here.",
            minutes: 12,
            level: "Intermediate",
            steps: [
              "Pick 10 places in your home, in the order you walk past them.",
              "Walk the route in your mind, naming each place.",
              "Walk it again, backwards.",
              "Write the 10 places down in order.",
            ],
          },
        ],
      },
      {
        day: 11,
        title: "Put Lines in the Palace",
        focus: "One chunk of lines at each stop of your route.",
        tip: "One chunk per stop. If a stop is empty, the chunk was never placed — put it there again, bigger.",
        tasks: [
          {
            id: "pb-d11-t1",
            department: "Mind",
            title: "Loci: Lines on the Route",
            description:
              "Place each chunk of lines at one stop of your home route, then walk it and collect them.",
            minutes: 12,
            level: "Intermediate",
            steps: [
              "Take 4 chunks of lines.",
              "Put chunk 1 at place 1, chunk 2 at place 2, and so on.",
              "Walk the route in your mind and pick each chunk up.",
              "Say the chunks out loud at each stop.",
            ],
          },
        ],
      },
      {
        day: 12,
        title: "Walk It Backwards",
        focus: "Backwards proves you really know it — forwards only is half-known.",
        tip: "If you can walk it backwards, you really know it. Forwards only is half-known.",
        tasks: [
          {
            id: "pb-d12-t1",
            department: "Mind",
            title: "Loci Walk: Forwards and Back",
            description:
              "Walk your memory palace forwards, backwards, and from the middle.",
            minutes: 12,
            level: "Intermediate",
            steps: [
              "Walk your palace forwards, saying the lines.",
              "Walk it backwards, saying the lines.",
              "Start from the middle stop and walk to the end.",
              "Fix any stop that went blank.",
            ],
          },
        ],
      },
      {
        day: 13,
        title: "The Funny Picture Trick",
        focus: "Silly pictures stay. Make the weak line's picture strange on purpose.",
        tip: "Boring pictures fade. Silly pictures stay. Make it strange on purpose.",
        tasks: [
          {
            id: "pb-d13-t1",
            department: "Mind",
            title: "Exaggerate the Image",
            description:
              "Give your weakest line a silly, huge, loud picture — then test it cold.",
            minutes: 10,
            level: "Intermediate",
            steps: [
              "Take your weakest line.",
              "Make its picture silly, huge, loud, or moving.",
              "Say the line while seeing the silly picture.",
              "Test it cold after 5 minutes.",
            ],
          },
        ],
      },
      {
        day: 14,
        title: "Week 2 Review",
        focus: "Walk the palace, then test the Week 1 lines cold.",
        tip: "Review is not repeating. Review is testing, then fixing only what failed.",
        tasks: [
          {
            id: "pb-d14-t1",
            department: "Mind",
            title: "Review: Palace Walk + Week 1 Lines",
            description:
              "Walk the palace with the lines, then say the Week 1 lines cold.",
            minutes: 15,
            level: "Intermediate",
            steps: [
              "Walk the palace and say the lines.",
              "Say the Week 1 lines cold.",
              "Fix the weakest 2 lines with a new picture.",
              "Write down which palace stops are solid and which need work.",
            ],
          },
        ],
      },
    ],
  },
  {
    week: 3,
    title: "Week 3 — Lines That Stick on Stage",
    goal: "By the end of this week you will be able to learn a short scene with its blocking and cue lines, and recall it under pressure.",
    days: [
      {
        day: 15,
        title: "First Letters Only",
        focus: "First letters pull the word out without giving it away.",
        tip: "First letters are training wheels. They pull the word out without giving it away.",
        tasks: [
          {
            id: "pb-d15-t1",
            department: "Mind",
            title: "First-Letter Cues",
            description:
              "Write only the first letter of each word, read the line from the letters, then drop them.",
            minutes: 10,
            level: "Intermediate",
            steps: [
              "Write only the first letter of each word of your lines.",
              "Read the line using just the letters.",
              "Cover the letters and say the line.",
              "Repeat until the letters are not needed.",
            ],
          },
        ],
      },
      {
        day: 16,
        title: "Move With the Line",
        focus: "Give each line a place on the floor — your feet remember what your mouth forgets.",
        tip: "Your feet remember what your mouth forgets. Put the lines where your body can find them.",
        tasks: [
          {
            id: "pb-d16-t1",
            department: "Mind",
            title: "Blocking Memory: Lines on Your Feet",
            description:
              "Tie each line to a place on the floor, then walk the lines.",
            minutes: 12,
            level: "Intermediate",
            steps: [
              "Give each line a place on the floor.",
              "Walk to the place as you say the line.",
              "Repeat the walk three times.",
              "Stand still and say the lines — the floor map stays in your head.",
            ],
          },
        ],
      },
      {
        day: 17,
        title: "Say It While You Move",
        focus: "Lines learned standing still often vanish when you move — learn them moving.",
        tip: "Lines learned standing still often vanish when you move. Learn them moving from the start.",
        tasks: [
          {
            id: "pb-d17-t1",
            department: "Mind",
            title: "Speak and Move",
            description:
              "Walk your blocking while saying each line at its place, then add the cue lines.",
            minutes: 12,
            level: "Intermediate",
            steps: [
              "Walk your blocking slowly, saying each line at its place.",
              "Walk it faster.",
              "Add the other person's cue lines — say them too, or imagine them.",
              "Run it once without stopping.",
            ],
          },
        ],
      },
      {
        day: 18,
        title: "Cue Lines First",
        focus: "Learn what comes before your line — the cue pulls your line out.",
        tip: "Actors forget lines because they forget what comes before them. Learn the cue, and the line follows.",
        tasks: [
          {
            id: "pb-d18-t1",
            department: "Mind",
            title: "Cue-Line Drill",
            description:
              "Learn the last 3 words before each of your lines, then answer the cue.",
            minutes: 10,
            level: "Intermediate",
            steps: [
              "Learn the last 3 words before each of your lines.",
              "Have someone say the cue — or say it yourself — then answer with your line.",
              "Mix up the order.",
              "Test: cue only, no peeking.",
            ],
          },
        ],
      },
      {
        day: 19,
        title: "Record and Listen",
        focus: "Your own voice is the best tape — listen while moving, then run it alone.",
        tip: "Your own voice is the best tape. Listening while moving doubles the memory.",
        tasks: [
          {
            id: "pb-d19-t1",
            department: "Mind",
            title: "Listen-Back Drill",
            description:
              "Record your lines with gaps for the other person, listen on the move, then run it alone.",
            minutes: 12,
            level: "Intermediate",
            steps: [
              "Record yourself saying the lines, with gaps where the other person speaks.",
              "Listen while walking around.",
              "Say your lines in the gaps.",
              "Turn the recording off and run the scene alone.",
            ],
          },
        ],
      },
      {
        day: 20,
        title: "Speed Round",
        focus: "Speed shows the gaps — slow down only for the lines that slipped.",
        tip: "Speed shows the gaps. Slow down only for the lines that slipped.",
        tasks: [
          {
            id: "pb-d20-t1",
            department: "Mind",
            title: "Fast Recall: 10 Lines in 5 Minutes",
            description:
              "A timed recall round: 10 lines from memory as fast as you can, clearly.",
            minutes: 10,
            level: "Intermediate",
            steps: [
              "Set the timer for 5 minutes.",
              "Say 10 lines from memory as fast as you can, clearly.",
              "Note the ones that slipped.",
              "Fix them and run the round once more.",
            ],
          },
        ],
      },
      {
        day: 21,
        title: "Week 3 Review",
        focus: "A full scene — lines, blocking, cues — is the real test.",
        tip: "A scene is the real test. Lines alone are only half the job.",
        tasks: [
          {
            id: "pb-d21-t1",
            department: "Mind",
            title: "Review: A Full Scene",
            description:
              "Run a full short scene from memory, repair the stumbles, run it clean once more.",
            minutes: 15,
            level: "Intermediate",
            steps: [
              "Run a full short scene — lines, blocking, cues — from memory.",
              "Note every stumble.",
              "Repair the stumbles with a picture or a movement.",
              "Run the scene once more, clean.",
            ],
          },
        ],
      },
    ],
  },
  {
    week: 4,
    title: "Week 4 — Fast, Long, and Reliable",
    goal: "By the end of this week you will have a daily review system that keeps a long script in your head — and a way to learn new lines much faster than before.",
    days: [
      {
        day: 22,
        title: "The 24-Hour Rule",
        focus: "Review within 24 hours or the line fades.",
        tip: "Review within 24 hours or the line fades. One day later is the cheapest review you will ever do.",
        tasks: [
          {
            id: "pb-d22-t1",
            department: "Mind",
            title: "Spaced Review: Yesterday's Lines",
            description:
              "Before learning anything new, say yesterday's lines from memory.",
            minutes: 10,
            level: "Advanced",
            steps: [
              "Before learning anything new, say yesterday's lines from memory.",
              "Fix what slipped.",
              "Only then learn today's new chunk.",
              "Write down today's date next to the lines you reviewed.",
            ],
          },
        ],
      },
      {
        day: 23,
        title: "Long Script, Small Days",
        focus: "A big script is only scary when you look at all of it — map it into daily jobs.",
        tip: "A big script is only scary when you look at all of it. A map turns it into small daily jobs.",
        tasks: [
          {
            id: "pb-d23-t1",
            department: "Mind",
            title: "Long Script Plan: Map the Pages",
            description:
              "Split a long script into daily chunks of 4–8 lines and mark review days.",
            minutes: 12,
            level: "Advanced",
            steps: [
              "Take a long script.",
              "Split it into daily chunks of 4–8 lines.",
              "Write the map: Day 1 = lines 1–8, Day 2 = lines 9–16, and so on.",
              "Mark review days every 3rd day.",
            ],
          },
        ],
      },
      {
        day: 24,
        title: "Two Scenes a Day",
        focus: "Testing scene A after scene B proves both are really there.",
        tip: "Two scenes fight each other in your head. Testing A after B proves they are both really there.",
        tasks: [
          {
            id: "pb-d24-t1",
            department: "Mind",
            title: "Double Scene Recall",
            description:
              "Learn two scenes with two different methods, then say both back to back.",
            minutes: 15,
            level: "Advanced",
            steps: [
              "Learn scene A with chunking.",
              "Learn scene B with your palace.",
              "Say both scenes back to back.",
              "Test scene A again after scene B — that is the real test.",
            ],
          },
        ],
      },
      {
        day: 25,
        title: "Distraction Proof",
        focus: "If your lines survive noise and interruption, they will survive the stage.",
        tip: "If your lines survive noise and interruption, they will survive the stage.",
        tasks: [
          {
            id: "pb-d25-t1",
            department: "Mind",
            title: "Noisy Recall",
            description:
              "Say your lines from memory with music or TV on low — and after one interruption.",
            minutes: 12,
            level: "Advanced",
            steps: [
              "Put music or TV on low.",
              "Say your lines from memory.",
              "Have someone interrupt you once — then pick the line up again.",
              "Run it once more in silence and feel the difference.",
            ],
          },
        ],
      },
      {
        day: 26,
        title: "Sleep on It",
        focus: "A night's sleep after review is worth an hour of cramming.",
        tip: "Sleep files memories away. A night's sleep after review is worth an hour of cramming.",
        tasks: [
          {
            id: "pb-d26-t1",
            department: "Mind",
            title: "Evening Review, Morning Test",
            description:
              "Review the lines tonight, sleep, and test them cold first thing in the morning.",
            minutes: 10,
            level: "Advanced",
            steps: [
              "Tonight: review the lines once, slowly, then sleep.",
              "In the morning: test them cold before anything else.",
              "Fix the ones that slipped.",
              "Note how many survived the night.",
            ],
          },
        ],
      },
      {
        day: 27,
        title: "The Whole Play, Out Loud",
        focus: "Never stop mid-scene to fix a line — finish, mark it, repair it after.",
        tip: "Never stop mid-scene to fix a line. Finish, mark it, repair it after. That is how the stage works.",
        tasks: [
          {
            id: "pb-d27-t1",
            department: "Mind",
            title: "Full Read-Through from Memory",
            description:
              "Run your longest scene from memory, out loud, with blocking — past the mistakes.",
            minutes: 15,
            level: "Advanced",
            steps: [
              "Run your longest scene from memory, out loud, with blocking.",
              "Keep going past mistakes — don't stop.",
              "Mark the mistakes after the run.",
              "Repair only the marked lines.",
            ],
          },
        ],
      },
      {
        day: 28,
        title: "Fix the Weak Spots",
        focus: "Three weak lines repaired make the whole scene stronger.",
        tip: "Three weak lines are better than thirty shaky ones. Repair the weak ones and the whole scene gets stronger.",
        tasks: [
          {
            id: "pb-d28-t1",
            department: "Mind",
            title: "Weak-Line Repair",
            description:
              "Find the 3 lines that keep slipping and give each a picture and a movement.",
            minutes: 12,
            level: "Advanced",
            steps: [
              "List the 3 lines that keep slipping.",
              "Give each one a picture AND a movement.",
              "Say each one 5 times with its picture and movement.",
              "Test all three cold after 10 minutes.",
            ],
          },
        ],
      },
      {
        day: 29,
        title: "Dress Rehearsal Memory",
        focus: "Lines + blocking + movement, all together, at full speed.",
        tip: "The last rehearsal is the test that matters. If it works here, it works on stage.",
        tasks: [
          {
            id: "pb-d29-t1",
            department: "Mind",
            title: "Rehearsal Recall",
            description:
              "A full run of lines, blocking and cues from memory, at full speed.",
            minutes: 15,
            level: "Advanced",
            steps: [
              "Lines + blocking + movement, all together, from memory.",
              "Add the cue lines.",
              "Run it at full speed.",
              "One clean run to finish.",
            ],
          },
        ],
      },
      {
        day: 30,
        title: "Your Memory System",
        focus: "You built a system that works like a photographic memory — and systems last.",
        tip: "You did not get a photographic memory. You built a system that works like one — and systems last.",
        tasks: [
          {
            id: "pb-d30-t1",
            department: "Mind",
            title: "Build Your Own Review Plan",
            description:
              "Write your weekly routine, pick your palace and cue system, and run one final full recall.",
            minutes: 15,
            level: "Advanced",
            steps: [
              "Write your weekly routine: learn on Day 1, review on Day 2, test on Day 3.",
              "Pick your palace and your cue system.",
              "Run one final full recall of your best scene.",
              "Write down what worked best for you — that is your system now.",
            ],
          },
        ],
      },
    ],
  },
];

/** Every day of the program, flat, in order. */
export const PB_DAYS: PBDay[] = PB_WEEKS.flatMap((w) => w.days);

/** Every task in the program, flat, in order. */
export const PB_TASKS: PBTask[] = PB_DAYS.flatMap((d) => d.tasks);

/** Titles of every program task — used to recognise program sessions. */
export const PB_TASK_TITLES: ReadonlySet<string> = new Set(
  PB_TASKS.map((t) => t.title),
);

/** Find a program day by its number (1–30). */
export function pbDay(dayNumber: number): PBDay | undefined {
  return PB_DAYS.find((d) => d.day === dayNumber);
}

