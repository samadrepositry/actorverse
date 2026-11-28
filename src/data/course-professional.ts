// ACTORVERSE — Professional Actor: 6-month course, Term 2 (weeks 14–26)
// The 13 NEW weeks that follow the Acting Foundation arc. Filled in by
// the course author: 13 deliberate week specs. Each week: theme,
// outcome, one line of original theory, explicit levels, and exactly 5
// days (Mon–Fri) with purpose + keywords that match real exercises +
// the department to pick them from.
//
// Honesty note: the methods here (Meisner, Strasberg, Chekhov, Adler,
// Hagen, Viewpoints, Linklater, Rodenburg, Laban) are classic techniques
// taught at the world's top acting schools, explained here in our own
// plain words. This course is not affiliated with, endorsed by, or
// teaching the curriculum of any real school, and it promises no
// certificate or job — only honest daily practice.
import type { WeekSpec } from "@/lib/planTimetable";

export const PROFESSIONAL_ARC: WeekSpec[] = [
  {
    theme: "Meisner Repetition, Deepened",
    outcome:
      "repeat one simple line with a partner and really hear it — your answer comes from what they just did, not from a plan in your head.",
    theory:
      "Meisner's repetition is a classic exercise taught at the world's top acting schools: two actors repeat one simple line until they stop performing and start truly listening to each other.",
    levels: ["Intermediate"],
    days: [
      {
        purpose: "Listen fully — hear every word before you answer.",
        keywords: ["listen", "partner"],
        department: "Mind",
      },
      {
        purpose: "Answer the line, not the plan in your head.",
        keywords: ["listen", "reply"],
        department: "Mind",
      },
      {
        purpose: "Let your face answer first — react before you speak.",
        keywords: ["silent", "scene"],
        department: "Emotion",
      },
      {
        purpose: "Play the same line small, then bigger — feel the change.",
        keywords: ["scale", "ten"],
        department: "Emotion",
      },
      {
        purpose: "A full repetition round — listen, repeat, react, honestly.",
        keywords: ["listen", "partner"],
        department: "Mind",
      },
    ],
  },
  {
    theme: "Meisner Independent Activity",
    outcome:
      "do a real task truthfully while you act — fold, fix or make something for real, even when the scene gets hard.",
    theory:
      "Meisner's independent activity is a classic exercise taught at the world's top acting schools: a real task, done for real, gives your acting something true to hold on to under pressure.",
    levels: ["Intermediate"],
    days: [
      {
        purpose: "Pick a real task and do it for real while your partner watches.",
        keywords: ["chair", "scene"],
        department: "Body",
      },
      {
        purpose: "Hold an object that matters and let the task stay honest.",
        keywords: ["object"],
        department: "Emotion",
      },
      {
        purpose: "Keep the task going — don't drop it just to act the line.",
        keywords: ["character", "walk"],
        department: "Body",
      },
      {
        purpose: "Build a small ritual that keeps you on the task before the scene.",
        keywords: ["ritual"],
        department: "Mind",
      },
      {
        purpose: "Full run: a real task, a real partner, no pretending.",
        keywords: ["silent", "scene"],
        department: "Emotion",
      },
    ],
  },
  {
    theme: "Strasberg Sense Memory",
    outcome:
      "rebuild a real everyday sensation — hot tea, cold rain — with all five senses, until the feeling arrives on its own.",
    theory:
      "Strasberg's sense memory is a classic technique taught at the world's top acting schools: you rebuild a small, safe everyday sensation in detail, and the feeling it carried comes back with it.",
    levels: ["Intermediate"],
    days: [
      {
        purpose: "Rebuild a cup of tea with all five senses.",
        keywords: ["sense", "tea"],
        department: "Emotion",
      },
      {
        purpose: "Remember a rainy day in detail until the feeling returns.",
        keywords: ["memory", "rain"],
        department: "Emotion",
      },
      {
        purpose: "Hold a personal object and let the memory come to you.",
        keywords: ["object"],
        department: "Emotion",
      },
      {
        purpose: "Rebuild a place from your life, door by door.",
        keywords: ["place", "memory"],
        department: "Imagination",
      },
      {
        purpose: "Write one safe, happy memory, then play the feeling it brings.",
        keywords: ["journal", "recall"],
        department: "Emotion",
      },
    ],
  },
  {
    theme: "Affective Memory, Gently",
    outcome:
      "borrow a small, safe feeling from your own life for the scene — gently, at a low level, and let it go when the scene ends.",
    theory:
      "Affective memory is a classic technique taught at the world's top acting schools: you borrow a gentle, pleasant feeling from your own life for the scene — never a painful memory, and never forced.",
    levels: ["Intermediate"],
    days: [
      {
        purpose: "Borrow a feeling at a low level first — small and safe.",
        keywords: ["scale", "ten"],
        department: "Emotion",
      },
      {
        purpose: "Let a rainy-day memory lend its feeling to the scene.",
        keywords: ["memory", "rain"],
        department: "Emotion",
      },
      {
        purpose: "Play the minute before the scene, when the feeling is forming.",
        keywords: ["before"],
        department: "Emotion",
      },
      {
        purpose: "Name what your character fears, then breathe with it.",
        keywords: ["fear"],
        department: "Emotion",
      },
      {
        purpose: "Write the memory, play the feeling, then let it go.",
        keywords: ["journal", "recall"],
        department: "Emotion",
      },
    ],
  },
  {
    theme: "Chekhov Imagination",
    outcome:
      "build an imagined world around you — its atmosphere and one big gesture — and let it change how you move and speak.",
    theory:
      "Chekhov's imagination work is a classic technique taught at the world's top acting schools: instead of digging up your past, you imagine the world, the atmosphere and one big gesture — and the feeling follows.",
    levels: ["Intermediate"],
    days: [
      {
        purpose: "Enter a room that isn't there and touch five real objects.",
        keywords: ["invisible", "room"],
        department: "Imagination",
      },
      {
        purpose: "Let an imagined storm change how your body moves.",
        keywords: ["weather"],
        department: "Imagination",
      },
      {
        purpose: "Talk to someone in an empty chair until they feel real to you.",
        keywords: ["empty", "chair"],
        department: "Imagination",
      },
      {
        purpose: "Feel winter cold or summer heat on your skin until your body believes it.",
        keywords: ["season"],
        department: "Imagination",
      },
      {
        purpose: "Find one big, simple gesture that carries your character's whole feeling.",
        keywords: ["gesture"],
        department: "Body",
      },
    ],
  },
  {
    theme: "Adler: Imagine, Don't Remember",
    outcome:
      "build a character from research and imagination — what they do, where they live, what they want — instead of borrowing your own past.",
    theory:
      "Adler's way is a classic approach taught at the world's top acting schools: build the character from research and imagination — their life, their world, their choices — rather than from your own memories.",
    levels: ["Intermediate"],
    days: [
      {
        purpose: "See your character's whole day in your mind before you play them.",
        keywords: ["visualisation"],
        department: "Mind",
      },
      {
        purpose: "Introduce an invisible friend and keep them alive for a full minute.",
        keywords: ["imaginary", "friend"],
        department: "Imagination",
      },
      {
        purpose: "Read a letter that changes everything — feel the news land.",
        keywords: ["letter"],
        department: "Imagination",
      },
      {
        purpose: "Rebuild your character's home, door by door, in the empty room.",
        keywords: ["place", "memory"],
        department: "Imagination",
      },
      {
        purpose: "See the scene play out in your mind, moment by moment, before you act it.",
        keywords: ["visualisation"],
        department: "Mind",
      },
    ],
  },
  {
    theme: "Hagen Substitution",
    outcome:
      "borrow a real person from your life for your scene partner — see them, hear them, and play the scene to them.",
    theory:
      "Hagen's substitution is a classic technique taught at the world's top acting schools: you lend your scene partner the face of someone real from your life, so your lines have a real person to land on.",
    levels: ["Intermediate"],
    days: [
      {
        purpose: "Borrow someone real from your life for your scene partner.",
        keywords: ["substitution"],
        department: "Emotion",
      },
      {
        purpose: "Play the scene to the person you borrowed — keep them in mind.",
        keywords: ["substitution"],
        department: "Emotion",
      },
      {
        purpose: "Play the minute before — see your real person walk in.",
        keywords: ["before"],
        department: "Emotion",
      },
      {
        purpose: "Hold an object that reminds you of them while you play.",
        keywords: ["object"],
        department: "Emotion",
      },
      {
        purpose: "Full scene with your borrowed person — honest and specific.",
        keywords: ["substitution"],
        department: "Emotion",
      },
    ],
  },
  {
    theme: "Viewpoints: Space and Time",
    outcome:
      "move with an ensemble — notice the space, the tempo and the people around you, and answer with your body.",
    theory:
      "Viewpoints is a classic ensemble practice taught at the world's top acting schools: actors train their awareness of space, time and tempo, so a whole group can move together without a word.",
    levels: ["Intermediate"],
    days: [
      {
        purpose: "Walk to a steady beat, then let the beat change your mood.",
        keywords: ["rhythm", "walk"],
        department: "Movement",
      },
      {
        purpose: "Move through an imagined crowd without touching anyone.",
        keywords: ["crowd"],
        department: "Movement",
      },
      {
        purpose: "Mirror your partner's movement exactly, then lead without words.",
        keywords: ["mirror"],
        department: "Body",
      },
      {
        purpose: "Cross the room at half speed — feel every shift of weight.",
        keywords: ["slow", "walk"],
        department: "Body",
      },
      {
        purpose: "Learn a short movement sequence and repeat it exactly three times.",
        keywords: ["movement", "memory"],
        department: "Movement",
      },
    ],
  },
  {
    theme: "Linklater: Freeing the Voice",
    outcome:
      "free your voice from throat tension — breathe low, hum, and let sound come out easy and full.",
    theory:
      "Linklater's voice work is a classic technique taught at the world's top acting schools: free the breath and the sound first, and the voice stops fighting you — it simply comes out.",
    levels: ["Intermediate"],
    days: [
      {
        purpose: "Hum on one note and let the buzz move through your body.",
        keywords: ["resonance", "hum"],
        department: "Voice",
      },
      {
        purpose: "Send your voice to the back wall using breath, not force.",
        keywords: ["projection"],
        department: "Voice",
      },
      {
        purpose: "Say one line at five volumes, whisper to full, without shouting.",
        keywords: ["volume"],
        department: "Voice",
      },
      {
        purpose: "Add a pause after each key line and feel the room change.",
        keywords: ["pause"],
        department: "Voice",
      },
      {
        purpose: "Say one sentence with five feelings and let the voice follow the heart.",
        keywords: ["emotional", "colour"],
        department: "Voice",
      },
    ],
  },
  {
    theme: "Rodenburg Presence",
    outcome:
      "be heard and seen in a room — steady breath, open voice, and energy that reaches the people in front of you.",
    theory:
      "Rodenburg's presence work is a classic technique taught at the world's top acting schools: when your breath is low and your attention is out on the room, people hear you and see you — that is second circle energy.",
    levels: ["Intermediate"],
    days: [
      {
        purpose: "Fill the room with your voice without shouting or strain.",
        keywords: ["projection"],
        department: "Voice",
      },
      {
        purpose: "Remember a moment you did well and hold that feeling in your body.",
        keywords: ["confidence", "anchor"],
        department: "Mind",
      },
      {
        purpose: "Climb the volume ladder — whisper to full, steady and free.",
        keywords: ["volume"],
        department: "Voice",
      },
      {
        purpose: "Build a short ritual — breath, stretch, one line — and use it every time.",
        keywords: ["ritual"],
        department: "Mind",
      },
      {
        purpose: "Say one sentence with five feelings and let the whole room feel each one.",
        keywords: ["emotional", "colour"],
        department: "Voice",
      },
    ],
  },
  {
    theme: "Laban Movement Efforts",
    outcome:
      "change how you move with four simple choices — heavy or light, fast or slow, direct or free — and let the body tell the story.",
    theory:
      "Laban's efforts are a classic movement system taught at the world's top acting schools: every movement mixes weight, time, space and flow — change one, and the same walk becomes a different person.",
    levels: ["Intermediate"],
    days: [
      {
        purpose: "Study one animal's weight and rhythm, then let it shape a human character.",
        keywords: ["animal", "walk"],
        department: "Movement",
      },
      {
        purpose: "Alternate a heavy, tired body with a light, alert one on a single clap.",
        keywords: ["opposite"],
        department: "Body",
      },
      {
        purpose: "Lower yourself to the floor in slow motion, controlling every inch.",
        keywords: ["slow", "fall"],
        department: "Movement",
      },
      {
        purpose: "Tell a story using only your hands for one full minute.",
        keywords: ["hands"],
        department: "Movement",
      },
      {
        purpose: "Find where your character carries their weight — chest, hips, or head.",
        keywords: ["character", "centre"],
        department: "Movement",
      },
    ],
  },
  {
    theme: "Camera Technique and Self-Tape",
    outcome:
      "give a polished self-tape — clean eyeline, right framing, real stillness — that you would be proud to send.",
    theory:
      "Camera technique is a classic craft taught at the world's top acting schools: on camera, less is more — a still frame, an honest eyeline and one clean take beat a big performance every time.",
    levels: ["Intermediate", "Advanced"],
    days: [
      {
        purpose: "Deliver the same line to three eyelines — lens, just-left, and far off-screen.",
        keywords: ["eyeline"],
        department: "Camera",
      },
      {
        purpose: "Walk to your mark without looking down, and land exactly on your line.",
        keywords: ["mark"],
        department: "Camera",
      },
      {
        purpose: "Hold a close-up for thirty seconds and let the audience come to you.",
        keywords: ["stillness"],
        department: "Camera",
      },
      {
        purpose: "Play a huge feeling with the smallest possible movement for the camera.",
        keywords: ["small"],
        department: "Camera",
      },
      {
        purpose: "Record a full self-tape in one session — slate, scene, and a second take.",
        keywords: ["self-tape"],
        department: "Audition",
      },
    ],
  },
  {
    theme: "Cold Reading and Auditions",
    outcome:
      "read a new scene cold and perform it, slate cleanly, and deliver a polished monologue in a full mock audition.",
    theory:
      "Cold reading is a classic audition skill taught at the world's top acting schools: you get a new page, find its beats fast, and play it the first time — the slate and the monologue are simply the frame around it.",
    levels: ["Intermediate", "Advanced"],
    days: [
      {
        purpose: "Ninety seconds with a new script, then perform — mark beats as you read.",
        keywords: ["cold", "read"],
        department: "Audition",
      },
      {
        purpose: "Get a new scene, find the beats, and perform it cold in five minutes.",
        keywords: ["sides"],
        department: "Audition",
      },
      {
        purpose: "Slate cleanly, then run the scene — name, piece, and go.",
        keywords: ["slate"],
        department: "Audition",
      },
      {
        purpose: "Pick a monologue that fits you, not one that impresses the room.",
        keywords: ["monologue", "choice"],
        department: "Audition",
      },
      {
        purpose: "Full mock audition — entry to exit, with a friend as the panel.",
        keywords: ["mock"],
        department: "Audition",
      },
    ],
  },
];
