// ACTORVERSE — Advanced Actor: 1-year course, Terms 3–4 (weeks 27–52)
// The 26 NEW weeks that follow the Foundation and Professional arcs.
// Term 3 goes deeper into classic technique — Chekhov, Practical
// Aesthetics, Viewpoints, Fitzmaurice, Alexander, Suzuki and Grotowski,
// dialect and classical text — then a mid-year scene. Term 4 turns to
// the camera, audition season, a monologue cycle, scene study and a
// final performance. Each week: theme, outcome, one line of original
// theory, explicit levels, and exactly 5 days (Mon–Fri) with purpose +
// keywords that match real exercises + the department to pick them from.
// No affiliation with, or endorsement by, any real school is claimed:
// the methods here are classic techniques taught at the world's top
// acting schools, explained in our own words.
import type { WeekSpec } from "@/lib/planTimetable";

export const ADVANCED_ARC: WeekSpec[] = [
  // ---------------------------------------------------------------
  // TERM 3 — Deeper technique (weeks 1–13 of this file)
  // ---------------------------------------------------------------
  {
    theme: "The Psychological Gesture",
    outcome:
      "find one strong gesture that holds your whole character and play it through a scene.",
    theory:
      "Chekhov's psychological gesture says the whole character can live in one movement — find the gesture and the feeling follows.",
    levels: ["Intermediate", "Advanced"],
    days: [
      { purpose: "Find one strong gesture that holds your whole character.", keywords: ["gesture"], department: "Body" },
      { purpose: "Let the gesture grow from your feet to your hands.", keywords: ["character", "walk"], department: "Body" },
      { purpose: "Mirror the gesture and make each move earn its place.", keywords: ["mirror"], department: "Body" },
      { purpose: "Imagine the gesture as a secret your character keeps.", keywords: ["secret"], department: "Imagination" },
      { purpose: "Put the gesture into a short scene and keep it all the way through.", keywords: ["silent", "scene"], department: "Emotion" },
    ],
  },
  {
    theme: "Playing the Atmosphere",
    outcome:
      "feel the air of the room and let it change how you move, speak and listen.",
    theory:
      "Chekhov's atmosphere says every room has a feeling in the air — breathe it in and it will play you before you play it.",
    levels: ["Intermediate", "Advanced"],
    days: [
      { purpose: "Feel the air of the room before you speak a word.", keywords: ["weather"], department: "Imagination" },
      { purpose: "Let the room's mood change how you walk and stand.", keywords: ["walk"], department: "Body" },
      { purpose: "Build an invisible room and live in it.", keywords: ["invisible", "room"], department: "Imagination" },
      { purpose: "Play the same line in a warm room and a cold one.", keywords: ["season"], department: "Imagination" },
      { purpose: "Hold the atmosphere through a whole short scene.", keywords: ["place", "memory"], department: "Imagination" },
    ],
  },
  {
    theme: "Archetypes: King, Servant, Fool",
    outcome:
      "play four classic archetypes — king, servant, fool and lover — and switch between them cleanly.",
    theory:
      "Chekhov's archetypes say the king, the servant, the fool and the lover live inside every character — borrow one and the body knows what to do.",
    levels: ["Intermediate", "Advanced"],
    days: [
      { purpose: "Play the king — tall, slow, sure of the room.", keywords: ["king"], department: "Imagination" },
      { purpose: "Play the servant — quick, low, always watching.", keywords: ["character", "walk"], department: "Body" },
      { purpose: "Play the fool — light, playful, free of fear.", keywords: ["free"], department: "Movement" },
      { purpose: "Play the lover — open, warm, listening with the whole body.", keywords: ["listening"], department: "Emotion" },
      { purpose: "Switch between all four in one short scene.", keywords: ["switch"], department: "Emotion" },
    ],
  },
  {
    theme: "Practical Aesthetics: The Action",
    outcome:
      "name what your character literally wants and play one clear, doable action to get it.",
    theory:
      "Practical Aesthetics says forget the mood and play the action — pick something you can actually do, and add an 'as if' to make it real.",
    levels: ["Intermediate", "Advanced"],
    days: [
      { purpose: "Name what your character literally wants in the scene.", keywords: ["intention"], department: "Mind" },
      { purpose: "Choose one clear action you can actually do.", keywords: ["focus"], department: "Mind" },
      { purpose: "Find the 'as if' that makes the action real to you.", keywords: ["what"], department: "Imagination" },
      { purpose: "Play the action, not the feeling — let the feeling follow.", keywords: ["substitution"], department: "Emotion" },
      { purpose: "Run the whole scene on actions alone, no acting the mood.", keywords: ["before"], department: "Emotion" },
    ],
  },
  {
    theme: "Want, Action, Obstacle",
    outcome:
      "break a scene into wants, actions and obstacles and play it start to finish.",
    theory:
      "Practical Aesthetics in a scene is simple: your character wants something, does something to get it, and something stands in the way.",
    levels: ["Intermediate", "Advanced"],
    days: [
      { purpose: "Break the scene into wants — what does each person want?", keywords: ["sides"], department: "Audition" },
      { purpose: "Find the obstacle that stands in the way.", keywords: ["tension", "release"], department: "Body" },
      { purpose: "Play the scene with actions only, no explaining.", keywords: ["silent", "scene"], department: "Emotion" },
      { purpose: "Listen for the other person's want and answer it.", keywords: ["listening", "feeling"], department: "Emotion" },
      { purpose: "Sit in the scene and fight for what you want from the chair.", keywords: ["chair"], department: "Body" },
    ],
  },
  {
    theme: "Composing With Viewpoints",
    outcome:
      "build a short scene from space and tempo alone, using stillness as well as movement.",
    theory:
      "Viewpoints composition says a scene can be built from space and time — where bodies are and how fast they move — before a single line is spoken.",
    levels: ["Intermediate", "Advanced"],
    days: [
      { purpose: "Move through space and notice where your body wants to go.", keywords: ["weight", "shift"], department: "Movement" },
      { purpose: "Play with tempo — fast, slow, and a sudden stop.", keywords: ["rhythm", "walk"], department: "Movement" },
      { purpose: "Build a short movement piece from space alone.", keywords: ["crowd"], department: "Movement" },
      { purpose: "Shape the scene with stillness as well as movement.", keywords: ["slow", "fall"], department: "Movement" },
      { purpose: "Compose a full short scene from space and tempo.", keywords: ["balance", "beam"], department: "Movement" },
    ],
  },
  {
    theme: "Fitzmaurice: Freeing the Voice",
    outcome:
      "free your voice with breath and tremor work so it sounds easy, even on a big feeling.",
    theory:
      "Fitzmaurice voice work says the voice frees when the breath is free — shake out the tension and let the sound come out on its own.",
    levels: ["Advanced"],
    days: [
      { purpose: "Breathe low and let the breath do the work.", keywords: ["breath", "support"], department: "Voice" },
      { purpose: "Hum and let the voice wobble, then settle.", keywords: ["hum"], department: "Voice" },
      { purpose: "Find the buzz of resonance in your chest and face.", keywords: ["resonance", "hum"], department: "Voice" },
      { purpose: "Hold a note steady while your body stays soft.", keywords: ["sustained", "note"], department: "Voice" },
      { purpose: "Speak a full page with a free, easy voice.", keywords: ["whisper", "voice"], department: "Voice" },
    ],
  },
  {
    theme: "Alexander: Ease in Movement",
    outcome:
      "move with a free neck and back, standing tall without effort.",
    theory:
      "The Alexander technique says ease starts at the top — let the head lead, the neck stay free, and the back will follow.",
    levels: ["Advanced"],
    days: [
      { purpose: "Notice where you hold tension and let it go.", keywords: ["neck", "shoulder"], department: "Body" },
      { purpose: "Let your head lead and your spine follow.", keywords: ["spine", "roll"], department: "Body" },
      { purpose: "Stand tall without effort — length, not stiffness.", keywords: ["posture"], department: "Body" },
      { purpose: "Move across the room with ease, not effort.", keywords: ["stretch", "reach"], department: "Movement" },
      { purpose: "Play a short scene with a free neck and back.", keywords: ["stance", "neutral"], department: "Body" },
    ],
  },
  {
    theme: "Suzuki and Grotowski Body",
    outcome:
      "use stomps and stillness to build a strong, disciplined body that holds the stage.",
    theory:
      "Suzuki and Grotowski training says the body learns through discipline — stomps that ground you and stillness that holds the room.",
    levels: ["Advanced"],
    days: [
      { purpose: "Stomp the floor and feel your centre drop.", keywords: ["march"], department: "Movement" },
      { purpose: "Hold stillness — stand and let the audience come to you.", keywords: ["balance", "beam"], department: "Movement" },
      { purpose: "Fall slowly and control every inch of the way down.", keywords: ["slow", "fall"], department: "Movement" },
      { purpose: "Play exhaustion honestly, with no acting.", keywords: ["tired", "body"], department: "Movement" },
      { purpose: "Put stomps and stillness together in one short piece.", keywords: ["grounding"], department: "Body" },
    ],
  },
  {
    theme: "Dialect: Ear Training",
    outcome:
      "hear a new accent clearly and hold it through a short scene.",
    theory:
      "Dialect work starts with the ear, not the mouth — hear the music of an accent first and the sounds will follow.",
    levels: ["Advanced"],
    days: [
      { purpose: "Listen first — hear the music of the accent.", keywords: ["listening", "ear"], department: "Dialect" },
      { purpose: "Train your ear with pairs of sounds.", keywords: ["ear", "training"], department: "Dialect" },
      { purpose: "Map the vowels that give the accent away.", keywords: ["vowel", "mapping"], department: "Dialect" },
      { purpose: "Drill the consonants that change between accents.", keywords: ["consonant", "shifts"], department: "Dialect" },
      { purpose: "Hold the accent through a short conversation.", keywords: ["conversation"], department: "Dialect" },
    ],
  },
  {
    theme: "Working a Classical Speech",
    outcome:
      "work a classical speech so its argument is clear — verse, antithesis and all.",
    theory:
      "A classical speech is an argument, not a poem — find what the speaker is trying to win and every line gets a job to do.",
    levels: ["Advanced"],
    days: [
      { purpose: "Read the speech aloud and find its argument.", keywords: ["read", "aloud"], department: "Voice" },
      { purpose: "Find the antithesis — the turn where the thought changes.", keywords: ["pace"], department: "Voice" },
      { purpose: "Use pauses to let each point land.", keywords: ["pause"], department: "Voice" },
      { purpose: "Speak every word clean, even at speed.", keywords: ["diction", "consonant"], department: "Voice" },
      { purpose: "Perform the speech as an argument to win.", keywords: ["focus"], department: "Mind" },
    ],
  },
  {
    theme: "Shakespeare Monologue: Polish",
    outcome:
      "take a Shakespeare monologue from first read to a polished performance.",
    theory:
      "A Shakespeare monologue is built one thought at a time — follow each thought to the next and the verse will carry you.",
    levels: ["Advanced"],
    days: [
      { purpose: "Choose your lines and read them for sense first.", keywords: ["monologue", "choice"], department: "Audition" },
      { purpose: "Colour the lines with feeling, one thought at a time.", keywords: ["emotional", "colour"], department: "Voice" },
      { purpose: "Play the same line at three levels of feeling.", keywords: ["scale", "ten"], department: "Emotion" },
      { purpose: "Grow from a whisper to full voice without a break.", keywords: ["whisper", "voice"], department: "Voice" },
      { purpose: "Perform the monologue, first pass to polished take.", keywords: ["record"], department: "Voice" },
    ],
  },
  {
    theme: "Mid-Year Scene: Two People",
    outcome:
      "rehearse a two-person scene and record it, keeping feeling and focus all the way through.",
    theory:
      "A two-person scene is a conversation with a want inside it — rehearse the listening as much as the lines and the scene will hold.",
    levels: ["Advanced"],
    days: [
      { purpose: "Read the scene together and find what each person wants.", keywords: ["two-person", "frame"], department: "Camera" },
      { purpose: "Rehearse the scene on its feet, slowly.", keywords: ["mirror"], department: "Body" },
      { purpose: "Play the scene with no words, feeling only.", keywords: ["silent", "scene"], department: "Emotion" },
      { purpose: "Run the scene in one unbroken take.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Check your framing before the final recorded take.", keywords: ["framing"], department: "Camera" },
    ],
  },
  // ---------------------------------------------------------------
  // TERM 4 — Camera, auditions, monologues, scene study (weeks 14–26)
  // ---------------------------------------------------------------
  {
    theme: "Small Truth on Screen",
    outcome:
      "play a big feeling with the smallest movement and make it read on camera.",
    theory:
      "Screen acting says less is more — the camera sees everything, so a small true moment beats a big acted one.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play a huge feeling with the smallest movement.", keywords: ["small"], department: "Camera" },
      { purpose: "Hold stillness and let the camera come to you.", keywords: ["stillness"], department: "Camera" },
      { purpose: "Whisper a full beat for the close-up.", keywords: ["close-up", "whisper"], department: "Camera" },
      { purpose: "Keep your voice natural at close range.", keywords: ["camera-ready", "voice"], department: "Camera" },
      { purpose: "Record one small, true take and keep it.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Eyeline and Continuity",
    outcome:
      "hold the same eyeline and the same energy in every take.",
    theory:
      "Continuity is the actor's promise to the editor — same eyes, same hands, same energy, so every take can cut together.",
    levels: ["Advanced"],
    days: [
      { purpose: "Deliver one line to three different eyelines.", keywords: ["eyeline"], department: "Camera" },
      { purpose: "Repeat the same action so it matches every take.", keywords: ["continuity"], department: "Camera" },
      { purpose: "Hit your mark without looking down.", keywords: ["mark"], department: "Camera" },
      { purpose: "React to a voice off-camera while the lens stays on you.", keywords: ["reacting", "off-camera"], department: "Camera" },
      { purpose: "Glance at your reader and back to the lens cleanly.", keywords: ["eye", "reader"], department: "Camera" },
    ],
  },
  {
    theme: "Thinking in Close-Up",
    outcome:
      "let the camera read your thoughts in a close-up, with stillness and a steady eyeline.",
    theory:
      "The close-up is thinking made visible — if the thought is real, the camera will find it, so think first and the face will follow.",
    levels: ["Advanced"],
    days: [
      { purpose: "Think the thought and let the camera read it.", keywords: ["turn", "camera"], department: "Camera" },
      { purpose: "Deliver lines past the camera to an unseen reader.", keywords: ["over-the-shoulder"], department: "Camera" },
      { purpose: "Hold a close-up for thirty seconds of pure thought.", keywords: ["stillness"], department: "Camera" },
      { purpose: "See the scene in your mind before you play it.", keywords: ["visualisation"], department: "Mind" },
      { purpose: "Focus on one point and let the thought live there.", keywords: ["focus"], department: "Mind" },
    ],
  },
  {
    theme: "Audition Season Opens",
    outcome:
      "walk into an audition calm and ready — warm-up, slate, first lines and a full timed mock audition done.",
    theory:
      "Audition season rewards the actor who is ready on the day — warm up, win the first ten seconds, and treat every room like a fresh start.",
    levels: ["Advanced"],
    days: [
      { purpose: "Warm up voice and body before you go in.", keywords: ["warm-up"], department: "Audition" },
      { purpose: "Win the room in the first ten seconds.", keywords: ["first", "ten"], department: "Audition" },
      { purpose: "Slate like a pro — warm, short, human.", keywords: ["slate"], department: "Audition" },
      { purpose: "Stay calm in the waiting room.", keywords: ["waiting", "calm"], department: "Audition" },
      { purpose: "Run a full mock audition, timed, entry to exit.", keywords: ["mock"], department: "Audition" },
    ],
  },
  {
    theme: "Callbacks: Show Them More",
    outcome:
      "walk into a callback like a new meeting and show the panel a fresh, different choice.",
    theory:
      "A callback means they already like you — so stop trying to pass the test and show them one more thing you can do.",
    levels: ["Advanced"],
    days: [
      { purpose: "Treat the callback as a new meeting, not a test.", keywords: ["callback"], department: "Audition" },
      { purpose: "Give a genuinely different second take.", keywords: ["second", "take"], department: "Audition" },
      { purpose: "Read the room and adjust without losing yourself.", keywords: ["reading", "room"], department: "Audition" },
      { purpose: "Write down what worked after every audition.", keywords: ["journal"], department: "Audition" },
      { purpose: "Practise hearing no and walking out with your head high.", keywords: ["handling", "no"], department: "Audition" },
    ],
  },
  {
    theme: "Self-Tape Season",
    outcome:
      "frame, light, slate and send a clean self-tape on time.",
    theory:
      "A good self-tape is a clean room, a clear face and one honest take — the casting director should see the actor, not the setup.",
    levels: ["Advanced"],
    days: [
      { purpose: "Run the full self-tape checklist before you start.", keywords: ["self-tape", "checklist"], department: "Career" },
      { purpose: "Light your face with one window and one lamp.", keywords: ["lighting"], department: "Camera" },
      { purpose: "Check framing, headroom and background.", keywords: ["framing"], department: "Camera" },
      { purpose: "Record the slate, the scene and a second take.", keywords: ["self-tape"], department: "Audition" },
      { purpose: "Clear the background and send the tape you are proud of.", keywords: ["background"], department: "Camera" },
    ],
  },
  {
    theme: "Classical Monologue, Polished",
    outcome:
      "polish one classical monologue until it is ready for any room.",
    theory:
      "A polished classical monologue is a clear argument played one thought at a time — know what you want and the verse will do the rest.",
    levels: ["Advanced"],
    days: [
      { purpose: "Pick a classical piece that fits you.", keywords: ["monologue", "choice"], department: "Audition" },
      { purpose: "Read it clean and find the beats.", keywords: ["read", "aloud"], department: "Voice" },
      { purpose: "Play the minute before the piece starts.", keywords: ["before"], department: "Emotion" },
      { purpose: "Say your name like you belong in the room.", keywords: ["confident", "slate"], department: "Audition" },
      { purpose: "Perform the polished classical monologue.", keywords: ["pace"], department: "Voice" },
    ],
  },
  {
    theme: "Contemporary Monologue, Polished",
    outcome:
      "polish one modern monologue until it sounds like you on your best day.",
    theory:
      "A contemporary monologue works when it sounds like a real person talking — find the feeling under the words and let them come out plain.",
    levels: ["Advanced"],
    days: [
      { purpose: "Choose a modern piece that sounds like you.", keywords: ["monologue", "choice"], department: "Audition" },
      { purpose: "Colour one sentence five different ways.", keywords: ["emotional", "colour"], department: "Voice" },
      { purpose: "Switch feelings in a breath and keep them true.", keywords: ["switch"], department: "Emotion" },
      { purpose: "Play against the line and find the truth underneath.", keywords: ["opposite"], department: "Emotion" },
      { purpose: "Perform the polished contemporary piece.", keywords: ["confidence", "anchor"], department: "Mind" },
    ],
  },
  {
    theme: "Comedy Monologue: Timing",
    outcome:
      "play a comedy monologue with timing — the laugh, the pause and the recovery.",
    theory:
      "Comedy timing is trust in the pause — say the line, wait for the laugh, and never chase it.",
    levels: ["Advanced"],
    days: [
      { purpose: "Find the laugh in the line — then wait for it.", keywords: ["pause"], department: "Voice" },
      { purpose: "Control your pace so the joke lands.", keywords: ["pace"], department: "Voice" },
      { purpose: "Move from a laugh into tears and back.", keywords: ["laugh", "cry"], department: "Emotion" },
      { purpose: "Let the last take go and start clean.", keywords: ["letting"], department: "Mind" },
      { purpose: "Perform the comedy piece and hold the pause.", keywords: ["read", "aloud"], department: "Voice" },
    ],
  },
  {
    theme: "Status in the Scene",
    outcome:
      "play high and low status in a scene and swap them mid-scene without losing the story.",
    theory:
      "Status is who holds the room — high status takes space and time, low status gives it away, and a scene comes alive when it changes hands.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play high status — still, slow, taking space.", keywords: ["posture"], department: "Body" },
      { purpose: "Play low status — quick, small, always watching.", keywords: ["character", "centre"], department: "Movement" },
      { purpose: "Sit in the scene and let status live in the chair.", keywords: ["chair"], department: "Body" },
      { purpose: "Move through the room as the lowest person in it.", keywords: ["crowd"], department: "Movement" },
      { purpose: "Swap status mid-scene and feel the room change.", keywords: ["character", "walk"], department: "Body" },
    ],
  },
  {
    theme: "Subtext: What Is Really Said",
    outcome:
      "play what is really being said under the lines, with the words coming second.",
    theory:
      "Subtext is the truth under the words — people rarely say what they mean, so play the meaning and let the lines carry it.",
    levels: ["Advanced"],
    days: [
      { purpose: "Carry a secret into the scene and let it change you.", keywords: ["secret"], department: "Imagination" },
      { purpose: "Listen to the line and let your face answer first.", keywords: ["listening", "feeling"], department: "Emotion" },
      { purpose: "Apologise to someone who is not there, and mean it.", keywords: ["quiet", "apology"], department: "Emotion" },
      { purpose: "Hold a personal object and speak until the feeling arrives.", keywords: ["personal", "object"], department: "Emotion" },
      { purpose: "Play the whole scene on subtext, words second.", keywords: ["silent", "scene"], department: "Emotion" },
    ],
  },
  {
    theme: "Objectives Through the Scene",
    outcome:
      "hold one clear objective through a full scene, from first line to last.",
    theory:
      "An objective is the engine of a scene — one thing your character wants, fought for in every line, until the scene ends or the want changes.",
    levels: ["Advanced"],
    days: [
      { purpose: "Set one clear intention for the scene.", keywords: ["intention"], department: "Mind" },
      { purpose: "Replace the person in the scene with someone real.", keywords: ["substitution"], department: "Emotion" },
      { purpose: "Play the same line at three levels of feeling.", keywords: ["scale", "ten"], department: "Emotion" },
      { purpose: "Release tension and let the objective lead the body.", keywords: ["tension", "release"], department: "Body" },
      { purpose: "Compare today's scene with last month's work and keep the stronger choice.", keywords: ["growth"], department: "Mind" },
    ],
  },
  {
    theme: "The Final Scene",
    outcome:
      "perform and record a full two-person scene — your best take of the year.",
    theory:
      "The final scene is everything you have trained for in one room — a clear want, a free body, a true voice and a partner you really listen to.",
    levels: ["Advanced"],
    days: [
      { purpose: "Build your pre-show ritual — breath, stretch, one line.", keywords: ["ritual"], department: "Mind" },
      { purpose: "See yourself doing the scene well, moment by moment.", keywords: ["visualisation"], department: "Mind" },
      { purpose: "Rehearse the final scene with your partner, start to finish.", keywords: ["two-person", "frame"], department: "Camera" },
      { purpose: "Run it in one unbroken take, no cuts to save you.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Record the final scene and pick it for your showreel.", keywords: ["showreel"], department: "Career" },
    ],
  },
];
