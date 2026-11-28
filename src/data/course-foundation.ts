// ACTORVERSE — Acting Foundation: 3-month course, Term 1 (weeks 1–13)
// Beginner, ~25 min/day, 5 days/week (Mon–Fri). Foundations first:
// relaxation, concentration, given circumstances, objectives, imagination,
// voice, body, then a first taste of Meisner, Hagen and sense memory,
// ending with camera basics and a first monologue.
//
// The methods named here are classic techniques taught at the world's
// top acting schools, explained in our own words. Nothing here claims
// affiliation with, endorsement by, or curriculum from any real school,
// and nothing promises a certificate or a job.

import type { WeekSpec } from "@/lib/planTimetable";

export const FOUNDATION_ARC: WeekSpec[] = [
  {
    theme: "Letting Tension Go",
    outcome:
      "let tension go on command and arrive in your body calm and ready.",
    theory:
      "Theory: Stanislavski's relaxation — a tense actor cannot listen or feel, so let the body go before you act.",
    levels: ["Beginner"],
    days: [
      { purpose: "Tense each muscle group, then let it go completely.", keywords: ["tension", "release"], department: "Body" },
      { purpose: "Release the neck and shoulders before you act.", keywords: ["neck", "shoulder"], department: "Body" },
      { purpose: "Reset in two minutes — breathe out the tension.", keywords: ["reset", "breathing"], department: "Mind" },
      { purpose: "Roll the spine down and come back up loose.", keywords: ["spine", "roll"], department: "Body" },
      { purpose: "Arrive in your body — grounded, calm, ready.", keywords: ["grounding", "breath"], department: "Body" },
    ],
  },
  {
    theme: "The Circle of Attention",
    outcome:
      "hold your attention on one small circle and bring it back when it wanders.",
    theory:
      "Theory: Stanislavski's circle of attention — shrink the world to one small circle and hold it, and the audience will follow you.",
    levels: ["Beginner"],
    days: [
      { purpose: "Stare at one point and bring your mind back when it wanders.", keywords: ["focus"], department: "Mind" },
      { purpose: "Listen to a partner for a minute without planning your reply.", keywords: ["listening"], department: "Mind" },
      { purpose: "Set one clear intention before you begin.", keywords: ["intention"], department: "Mind" },
      { purpose: "See the scene in your mind before you play it.", keywords: ["visualisation"], department: "Mind" },
      { purpose: "Breathe out the nerves and stay in the moment.", keywords: ["nerves", "moment"], department: "Mind" },
    ],
  },
  {
    theme: "Who, Where, When",
    outcome:
      "build a character from who they are, where they are, and what just happened.",
    theory:
      "Theory: Stanislavski's given circumstances — who you are, where you are, and what has just happened before the scene starts.",
    levels: ["Beginner"],
    days: [
      { purpose: "Ask 'what if' five times about your character.", keywords: ["what if"], department: "Imagination" },
      { purpose: "Rebuild a real place in the empty room, door by door.", keywords: ["place", "room"], department: "Imagination" },
      { purpose: "Enter a room that is not there and touch five objects.", keywords: ["invisible", "room"], department: "Imagination" },
      { purpose: "Talk to someone in an empty chair until they feel real.", keywords: ["chair"], department: "Imagination" },
      { purpose: "Carry a secret into the room and let it change you.", keywords: ["secret"], department: "Imagination" },
    ],
  },
  {
    theme: "What Do You Want?",
    outcome:
      "name what your character wants and play one clear action to get it.",
    theory:
      "Theory: objectives and actions — every character wants something, and everything they do is an action to get it.",
    levels: ["Beginner"],
    days: [
      { purpose: "Ask 'what if' until you find what your character wants.", keywords: ["what if"], department: "Imagination" },
      { purpose: "Set one clear intention and play to win it.", keywords: ["intention"], department: "Mind" },
      { purpose: "Find where your character carries their weight.", keywords: ["character", "centre"], department: "Movement" },
      { purpose: "Walk the room as someone who wants something badly.", keywords: ["walk"], department: "Movement" },
      { purpose: "See yourself winning the scene, moment by moment.", keywords: ["visualisation", "moment"], department: "Mind" },
    ],
  },
  {
    theme: "Seeing the Room",
    outcome:
      "see a room that is not there and live in it believably.",
    theory:
      "Theory: imagination — the actor's job is to see what is not there and believe it so fully that the audience believes it too.",
    levels: ["Beginner"],
    days: [
      { purpose: "One stick becomes ten objects — believe each one fully.", keywords: ["object"], department: "Imagination" },
      { purpose: "Open an invisible box and show us what is inside.", keywords: ["box"], department: "Imagination" },
      { purpose: "Feel winter cold or summer heat until your body believes it.", keywords: ["season"], department: "Imagination" },
      { purpose: "Introduce an invisible friend and keep them alive.", keywords: ["friend"], department: "Imagination" },
      { purpose: "Find the wall, the door and the window in thin air.", keywords: ["wall"], department: "Imagination" },
    ],
  },
  {
    theme: "Belly Breathing",
    outcome:
      "breathe from the belly and speak a full sentence on one steady breath.",
    theory:
      "Theory: breath is the base of voice work — a low, supported breath carries the line without strain.",
    levels: ["Beginner"],
    days: [
      { purpose: "Breathe low into the belly and speak on one breath.", keywords: ["breath", "support"], department: "Voice" },
      { purpose: "Hold a note steady — breath control under pressure.", keywords: ["sustained", "note"], department: "Voice" },
      { purpose: "Loosen the lips and connect breath to sound.", keywords: ["trill"], department: "Voice" },
      { purpose: "Breathe the way your character breathes.", keywords: ["breathing"], department: "Emotion" },
      { purpose: "Put it together: breathe, warm up, read aloud.", keywords: ["breath", "read"], department: "Voice" },
    ],
  },
  {
    theme: "Freeing Your Voice",
    outcome:
      "warm your voice up safely and speak every word clearly.",
    theory:
      "Theory: Linklater-style voice work — free the natural voice by releasing tension, not by pushing harder.",
    levels: ["Beginner"],
    days: [
      { purpose: "Slide your voice up and down on a soft sound.", keywords: ["siren"], department: "Voice" },
      { purpose: "Stretch the jaw, lips and tongue, then speak crisp.", keywords: ["articulation", "tongue"], department: "Voice" },
      { purpose: "Five classic twisters, slow to fast, without losing clarity.", keywords: ["tongue", "twister"], department: "Voice" },
      { purpose: "Over-articulate the consonants until they land cleanly.", keywords: ["diction", "consonant"], department: "Voice" },
      { purpose: "Gentle hums and easy slides to bring the voice home.", keywords: ["hum", "warm"], department: "Voice" },
    ],
  },
  {
    theme: "Standing Tall, Moving Free",
    outcome:
      "stand tall without effort and move freely without tension.",
    theory:
      "Theory: Alexander-style ease — stand tall without effort, and let the body move freely instead of holding itself stiff.",
    levels: ["Beginner"],
    days: [
      { purpose: "Stand tall, soften the knees, find your stillness.", keywords: ["stance", "neutral"], department: "Body" },
      { purpose: "Sit, stand and walk with a long spine.", keywords: ["posture"], department: "Body" },
      { purpose: "Imagine a string pulling you up from the crown.", keywords: ["puppet"], department: "Body" },
      { purpose: "Feet grounded, breath low, shoulders down.", keywords: ["grounding", "breath"], department: "Body" },
      { purpose: "A gentle head-to-toe stretch to open the body.", keywords: ["stretch", "warm"], department: "Body" },
    ],
  },
  {
    theme: "Listen and Answer",
    outcome:
      "listen for real and answer truthfully, moment to moment.",
    theory:
      "Theory: Meisner's listening work — act truthfully moment to moment, and let the other person change you.",
    levels: ["Beginner"],
    days: [
      { purpose: "Listen until your face answers before your words do.", keywords: ["listening", "feeling"], department: "Emotion" },
      { purpose: "Listen to a partner without planning your reply.", keywords: ["listening"], department: "Mind" },
      { purpose: "Live one honest moment — no words, all feeling.", keywords: ["silent", "scene"], department: "Emotion" },
      { purpose: "Mirror a partner exactly, then lead without words.", keywords: ["mirror"], department: "Body" },
      { purpose: "Remember a moment you did well and hold that feeling.", keywords: ["moment"], department: "Mind" },
    ],
  },
  {
    theme: "The Nine Questions",
    outcome:
      "answer the nine questions for any character and play from them.",
    theory:
      "Theory: Uta Hagen's nine questions — who am I, where am I, what do I want, and what stands in my way.",
    levels: ["Beginner"],
    days: [
      { purpose: "What would you do if this really happened to you?", keywords: ["what if"], department: "Imagination" },
      { purpose: "Rebuild your childhood home in the empty room.", keywords: ["place"], department: "Imagination" },
      { purpose: "Read a letter that changes everything.", keywords: ["letter"], department: "Imagination" },
      { purpose: "Set one clear intention for today's scene.", keywords: ["intention"], department: "Mind" },
      { purpose: "See yourself walking in and doing well, moment by moment.", keywords: ["visualisation"], department: "Mind" },
    ],
  },
  {
    theme: "A Cup of Tea",
    outcome:
      "use a safe everyday sense memory to bring a feeling alive.",
    theory:
      "Theory: Strasberg-style sense memory — rebuild a safe, everyday memory through the senses, and let the feeling arrive on its own; never force a painful memory.",
    levels: ["Beginner"],
    days: [
      { purpose: "Rebuild a real memory through the five senses.", keywords: ["sense", "tea"], department: "Emotion" },
      { purpose: "Remember a rainy day in detail until the feeling returns.", keywords: ["memory", "rain"], department: "Emotion" },
      { purpose: "Hold an object that matters and speak about it.", keywords: ["personal", "object"], department: "Emotion" },
      { purpose: "Let a small happy memory fill your posture and face.", keywords: ["joy"], department: "Emotion" },
      { purpose: "Write one memory, then perform the feeling it brings back.", keywords: ["recall", "journal"], department: "Emotion" },
    ],
  },
  {
    theme: "Facing the Lens",
    outcome:
      "face the lens calmly and record a clean one-minute self-tape.",
    theory:
      "Theory: camera basics — the lens is your scene partner, so be still, be honest, and let it come to you.",
    levels: ["Beginner", "Intermediate"],
    days: [
      { purpose: "Speak to the lens like a trusted friend.", keywords: ["lens", "friend"], department: "Camera" },
      { purpose: "Set up one window light and check your face is clear.", keywords: ["lighting"], department: "Camera" },
      { purpose: "Record a test take and check headroom and background.", keywords: ["framing", "background"], department: "Camera" },
      { purpose: "Keep your voice natural at close range.", keywords: ["camera-ready", "voice"], department: "Camera" },
      { purpose: "One full minute to camera: introduce yourself.", keywords: ["lens", "camera-ready"], department: "Camera" },
    ],
  },
  {
    theme: "Your First Monologue",
    outcome:
      "choose, rehearse and perform a monologue — and record your best take.",
    theory:
      "Theory: your first monologue — choose a piece that fits you, rehearse it simply, and perform it for real.",
    levels: ["Beginner", "Intermediate"],
    days: [
      { purpose: "Pick a monologue that fits you, not one that impresses.", keywords: ["monologue"], department: "Audition" },
      { purpose: "A five-minute voice and body warm-up before you start.", keywords: ["warm-up"], department: "Audition" },
      { purpose: "Walk in, greet the room, and start — win it fast.", keywords: ["first"], department: "Audition" },
      { purpose: "Say your name like you belong in the room.", keywords: ["slate"], department: "Audition" },
      { purpose: "Record your monologue, watch it back, keep your best.", keywords: ["mock", "take"], department: "Audition" },
    ],
  },
];
