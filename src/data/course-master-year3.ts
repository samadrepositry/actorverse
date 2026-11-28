// ACTORVERSE — Master Actor: 3-year course, Year 3 (weeks 105–156)
// Terms 9–12: Screen Acting, Audition Season & Industry, Repertory &
// Production, Final Performance Project. The 52 NEW weeks that follow
// the Year 2 arc. Filled in by the course author: 52 deliberate week
// specs. Each week: theme, outcome, one line of original theory,
// explicit levels, and exactly 5 days (Mon–Fri) with purpose +
// keywords that match real exercises + the department to pick them
// from.
//
// Honesty: no affiliation with, endorsement by, or curriculum from any
// real school is claimed anywhere here. Methods are classic techniques
// taught at the world's top acting schools, explained in original
// words. Outcomes are skills, never jobs, castings or representation.
import type { WeekSpec } from "@/lib/planTimetable";

export const MASTER_YEAR3_ARC: WeekSpec[] = [
  // ---------------------------------------------------------------
  // TERM 9 — SCREEN ACTING (weeks 1–13)
  // ---------------------------------------------------------------
  {
    theme: "Thinking on Camera",
    outcome: "let the camera catch your thinking instead of your acting.",
    theory:
      "Stanislavski's given circumstances: before you play a line on camera, know where you are, who you are with, and what you want, because the camera sees the thinking, not the acting.",
    levels: ["Advanced"],
    days: [
      { purpose: "Speak to the lens like a trusted friend and let one real thought cross your face.", keywords: ["lens", "friend"], department: "Camera" },
      { purpose: "Hold a close-up for thirty seconds and let the audience come to you.", keywords: ["stillness"], department: "Camera" },
      { purpose: "Clear your head with box breathing before the take, so only the thought stays.", keywords: ["reset", "breathing"], department: "Mind" },
      { purpose: "Play a huge feeling with the smallest movement the camera can see.", keywords: ["small"], department: "Camera" },
      { purpose: "Play a whole emotional beat with no words at all, face and body only.", keywords: ["silent", "scene"], department: "Emotion" },
    ],
  },
  {
    theme: "The Close-Up Mind",
    outcome: "play a close-up with a still face and a busy mind.",
    theory:
      "A classic technique taught at the world's top acting schools: in a close-up, think the thought and let the face follow, never push the feeling toward the lens.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play a full emotional beat at whisper volume for an imagined close-up.", keywords: ["close-up", "whisper"], department: "Camera" },
      { purpose: "Start a line in a whisper and grow it to full voice without a break.", keywords: ["whisper", "voice"], department: "Voice" },
      { purpose: "Deliver the same line to three eyelines and keep the feeling true in each one.", keywords: ["eyeline"], department: "Camera" },
      { purpose: "Listen to a partner's line and let your face answer before your words do.", keywords: ["listening", "feeling"], department: "Emotion" },
      { purpose: "Play a two-minute scene in one unbroken take with no cuts to save you.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Eyeline and the Reader",
    outcome: "place your eyeline exactly where the scene needs it, take after take.",
    theory:
      "Meisner's repetition teaches that your eyes belong on your partner, not on yourself, because the eyeline is honest only when you are really listening.",
    levels: ["Advanced"],
    days: [
      { purpose: "Deliver the same line to three eyelines and keep the feeling true in each one.", keywords: ["eyeline"], department: "Camera" },
      { purpose: "Glance at your reader, then back to the lens, without losing the line.", keywords: ["eye", "reader"], department: "Camera" },
      { purpose: "Listen and react to a voice from off-screen while the camera stays on you.", keywords: ["reacting", "off-camera"], department: "Camera" },
      { purpose: "Deliver lines to a reader you cannot see, keeping your face open to camera.", keywords: ["over-the-shoulder"], department: "Camera" },
      { purpose: "Watch the panel's energy and adjust your pace without losing yourself.", keywords: ["reading", "room"], department: "Audition" },
    ],
  },
  {
    theme: "Continuity Across Takes",
    outcome: "repeat your actions, props and energy so every take matches.",
    theory:
      "Continuity is a classic screen craft: the camera remembers everything, so your hands, your props and your energy must be the same in every take.",
    levels: ["Advanced"],
    days: [
      { purpose: "Repeat the same action three times so it matches in every take.", keywords: ["continuity"], department: "Camera" },
      { purpose: "Walk to your mark without looking down, and land exactly on your line.", keywords: ["mark"], department: "Camera" },
      { purpose: "Learn a short movement sequence and repeat it exactly three times.", keywords: ["movement", "memory"], department: "Movement" },
      { purpose: "Play the scene in one long take, then repeat it the same way twice more.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Breathe out the last take and start the next one clean.", keywords: ["letting", "go"], department: "Mind" },
    ],
  },
  {
    theme: "The Long Take on Screen",
    outcome: "hold a two-minute scene in one unbroken take without losing the thread.",
    theory:
      "The long take is a classic technique taught at the world's top acting schools: when there is no cut to save you, the scene lives or dies on your concentration.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play a two-minute scene in one unbroken take with no cuts to save you.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Move across the room at half speed and notice every shift of weight.", keywords: ["slow", "walk"], department: "Body" },
      { purpose: "Read the same paragraph slow, normal and fast, keeping every word clear.", keywords: ["pace"], department: "Voice" },
      { purpose: "Hold a close-up for thirty seconds and let the audience come to you.", keywords: ["stillness"], department: "Camera" },
      { purpose: "Breathe the way your character breathes when they feel this way.", keywords: ["breathing", "emotion"], department: "Emotion" },
    ],
  },
  {
    theme: "Comedy on Camera",
    outcome: "land a joke on camera with timing and a straight face.",
    theory:
      "Comedy on camera is a classic technique taught at the world's top acting schools: the joke lands when you play it straight and let the audience do the laughing.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play a huge feeling with the smallest possible movement for the camera.", keywords: ["small"], department: "Camera" },
      { purpose: "Ask 'what if' five times about your character and follow each answer.", keywords: ["what", "if"], department: "Imagination" },
      { purpose: "Move from a real laugh into tears and back, letting the body lead.", keywords: ["laugh", "cry"], department: "Emotion" },
      { purpose: "Move however the music asks for two minutes, with no plan and no judgement.", keywords: ["free", "movement"], department: "Movement" },
      { purpose: "Practise turning into the lens on the exact word that matters.", keywords: ["turn", "camera"], department: "Camera" },
    ],
  },
  {
    theme: "Drama on Camera",
    outcome: "play a dramatic scene on camera without pushing the feeling.",
    theory:
      "A classic technique taught at the world's top acting schools: on camera, drama lives in the smallest true feeling, so play it half as big as you think it needs.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play loss through one small action, folding a shirt or making tea.", keywords: ["grief"], department: "Emotion" },
      { purpose: "Play anger cold and quiet, and let the stillness do the work.", keywords: ["anger"], department: "Emotion" },
      { purpose: "Say one sentence with five different feelings and let the voice follow the heart.", keywords: ["emotional", "colour"], department: "Voice" },
      { purpose: "Play a full emotional beat at whisper volume for an imagined close-up.", keywords: ["close-up", "whisper"], department: "Camera" },
      { purpose: "Tense each muscle group for five seconds, then let it go completely.", keywords: ["tension", "release"], department: "Body" },
    ],
  },
  {
    theme: "One Scene, Three Takes",
    outcome: "give three genuinely different takes of one scene and keep the best.",
    theory:
      "Stanislavski's magic if: the same scene played three times is three different days in the character's life, so ask what changed, and play that.",
    levels: ["Advanced"],
    days: [
      { purpose: "When they ask for another take, give them a genuinely different choice.", keywords: ["second", "take"], department: "Audition" },
      { purpose: "Repeat the same action three times so it matches in every take.", keywords: ["continuity"], department: "Camera" },
      { purpose: "Move between two opposite emotions on a clap, without preparation.", keywords: ["switch"], department: "Emotion" },
      { purpose: "Breathe out the last take and start the next one clean.", keywords: ["letting", "go"], department: "Mind" },
      { purpose: "Record the whole scene in one unbroken take and keep the best of the three.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Self-Tape Mastery",
    outcome: "set up your own self-tape, frame, light and sound, and record it cleanly.",
    theory:
      "A classic technique taught at the world's top acting schools: a good self-tape is not a performance for the camera, it is a clear window into the scene.",
    levels: ["Advanced"],
    days: [
      { purpose: "Set up one window light and one lamp, and check your face is clear.", keywords: ["lighting"], department: "Camera" },
      { purpose: "Record a test take and check headroom, eye line and background before the real one.", keywords: ["framing"], department: "Camera" },
      { purpose: "Check what is behind you on camera and remove anything that distracts.", keywords: ["background"], department: "Camera" },
      { purpose: "Run the full checklist of lights, sound, background and framing before every tape.", keywords: ["self-tape", "checklist"], department: "Career" },
      { purpose: "Keep your voice natural at close range, with no stage projection needed.", keywords: ["voice"], department: "Camera" },
    ],
  },
  {
    theme: "The Audition Tape",
    outcome: "record a full audition tape, slate and scene, that you would be proud to send.",
    theory:
      "A classic technique taught at the world's top acting schools: the audition tape is a promise, so slate like a person, then let the scene do the talking.",
    levels: ["Advanced"],
    days: [
      { purpose: "Record a full audition tape in one session: slate, scene, and a second take.", keywords: ["self-tape"], department: "Audition" },
      { purpose: "Slate warm, short and human, then keep the take with the best energy.", keywords: ["slate"], department: "Audition" },
      { purpose: "Practise the standard audition framing: chest up, eyes level, no fidgeting.", keywords: ["audition", "frame"], department: "Camera" },
      { purpose: "Run a full mock audition with a friend as the panel, then get honest feedback.", keywords: ["mock"], department: "Audition" },
      { purpose: "Look at your headshot and ask: does this look like me on a good day?", keywords: ["headshot"], department: "Career" },
    ],
  },
  {
    theme: "The Showreel Cut",
    outcome: "cut a short showreel from your best three takes that shows your range.",
    theory:
      "A classic technique taught at the world's top acting schools: a showreel is not your whole career, it is three honest minutes that make a casting director want more.",
    levels: ["Advanced"],
    days: [
      { purpose: "Pick your three best clips and cut a one-minute reel that shows your range.", keywords: ["showreel"], department: "Career" },
      { purpose: "Plan three simple photos that show your range: serious, warm, and character.", keywords: ["portfolio", "photos"], department: "Career" },
      { purpose: "Play your best line for a close-up and keep the take that feels most honest.", keywords: ["close-up"], department: "Camera" },
      { purpose: "Record one minute of free speech, listen back, and note one thing to improve.", keywords: ["diary", "record"], department: "Voice" },
      { purpose: "Compare today's work with last month's, not with anyone else's.", keywords: ["growth"], department: "Mind" },
    ],
  },
  {
    theme: "Screen Versus Stage",
    outcome: "shrink a stage performance to camera size, and grow a camera performance to stage size.",
    theory:
      "A classic technique taught at the world's top acting schools: stage size is for the back row, screen size is for one person sitting close, and the truth stays the same while the volume changes.",
    levels: ["Advanced"],
    days: [
      { purpose: "Send your voice to the back wall using breath, not force, and check for throat tension.", keywords: ["projection"], department: "Voice" },
      { purpose: "Keep your voice natural at close range, with no stage projection needed.", keywords: ["voice"], department: "Camera" },
      { purpose: "Play a scene using only three gestures and make each one earn its place.", keywords: ["gesture"], department: "Body" },
      { purpose: "Play the same line at emotion level 2, 5 and 9, and feel the difference.", keywords: ["scale", "ten"], department: "Emotion" },
      { purpose: "Play the same scene big for the stage, then small for the camera, and keep the truth in both.", keywords: ["small"], department: "Camera" },
    ],
  },
  {
    theme: "Term Screen Performance",
    outcome: "perform one screen scene in three takes and keep the best one.",
    theory:
      "A classic technique taught at the world's top acting schools: a term performance is not a test, it is proof to yourself that the work now lives in your body.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play your screen scene in one unbroken take, start to finish.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Repeat the scene so it matches in every take.", keywords: ["continuity"], department: "Camera" },
      { purpose: "Run a full mock of the performance with a friend as the panel, then get honest feedback.", keywords: ["mock"], department: "Audition" },
      { purpose: "Build a short ritual of breath, stretch and one line, and use it every time.", keywords: ["ritual"], department: "Mind" },
      { purpose: "Record a test take and check headroom, eye line and background before the real one.", keywords: ["framing"], department: "Camera" },
    ],
  },
  // ---------------------------------------------------------------
  // TERM 10 — AUDITION SEASON & INDUSTRY (weeks 14–26)
  // ---------------------------------------------------------------
  {
    theme: "The Audition Calendar",
    outcome: "plan a season of auditions and prepare for each one without panic.",
    theory:
      "A classic technique taught at the world's top acting schools: an audition season is won in the calendar, not in the room, so prepare early, rest well, and never let one day decide the week.",
    levels: ["Advanced"],
    days: [
      { purpose: "List three places you will check for auditions every week, and check them.", keywords: ["auditions"], department: "Career" },
      { purpose: "Set one clear intention for today's training before you begin.", keywords: ["intention"], department: "Mind" },
      { purpose: "Do a five-minute voice and body warm-up you can do anywhere before you go in.", keywords: ["warm-up"], department: "Audition" },
      { purpose: "List your skills and pick one to improve this month, on purpose.", keywords: ["skill", "audit"], department: "Career" },
      { purpose: "Compare today's work with last month's, not with anyone else's.", keywords: ["growth"], department: "Mind" },
    ],
  },
  {
    theme: "The Slate and Entrance",
    outcome: "walk in, slate with warmth, and win the room in the first ten seconds.",
    theory:
      "Hagen's first moments: you are already acting from the second you enter, so walk in as a person, not as an applicant.",
    levels: ["Advanced"],
    days: [
      { purpose: "Slate warm, short and human, then keep the take with the best energy.", keywords: ["slate"], department: "Audition" },
      { purpose: "Say your name like you belong in the room, because you do.", keywords: ["confident", "slate"], department: "Audition" },
      { purpose: "Walk in, greet the panel and start, and win the room before your first line.", keywords: ["first", "ten"], department: "Audition" },
      { purpose: "Sit, stand and walk with a long spine, then let the character change it.", keywords: ["posture"], department: "Body" },
      { purpose: "Choose simple clothes that suggest the role without becoming a costume.", keywords: ["dressing"], department: "Audition" },
    ],
  },
  {
    theme: "Sides at Speed",
    outcome: "read new sides cold and perform them within five minutes.",
    theory:
      "A classic technique taught at the world's top acting schools: a cold read is not about being perfect, it is about making one clear choice fast and committing to it.",
    levels: ["Advanced"],
    days: [
      { purpose: "Get a new scene, find the beats, and perform it cold in five minutes.", keywords: ["sides"], department: "Audition" },
      { purpose: "Take ninety seconds with a new script, then perform and mark beats as you read.", keywords: ["cold", "read"], department: "Audition" },
      { purpose: "Run a full mock audition with a friend as the panel, then get honest feedback.", keywords: ["mock"], department: "Audition" },
      { purpose: "Stare at one point for a minute and bring your mind back every time it wanders.", keywords: ["focus"], department: "Mind" },
      { purpose: "When they ask for another take, give them a genuinely different choice.", keywords: ["second", "take"], department: "Audition" },
    ],
  },
  {
    theme: "The Agent-Ready Package",
    outcome: "prepare an agent-ready package, headshot, CV, showreel and a short polite email.",
    theory:
      "A classic technique taught at the world's top acting schools: your package is your shop window, so headshot, CV and reel must all show the same honest actor.",
    levels: ["Advanced"],
    days: [
      { purpose: "Write a one-page CV with your training, roles and skills, honest and clear.", keywords: ["cv"], department: "Career" },
      { purpose: "Look at your headshot and ask: does this look like me on a good day?", keywords: ["headshot"], department: "Career" },
      { purpose: "Pick your three best clips and cut a one-minute reel that shows your range.", keywords: ["showreel"], department: "Career" },
      { purpose: "Write a short, polite email to an agent with your CV and reel attached.", keywords: ["agent", "email"], department: "Career" },
      { purpose: "Fill in your casting profile fully, every field a director might search.", keywords: ["casting", "profile"], department: "Career" },
    ],
  },
  {
    theme: "Callbacks, Second Round",
    outcome: "walk into a callback as a new meeting and give a deeper second take.",
    theory:
      "A classic technique taught at the world's top acting schools: a callback means they already like you, so go deeper, not bigger, and show them a new side of the same role.",
    levels: ["Advanced"],
    days: [
      { purpose: "Treat the callback as a new meeting, not a test you have already passed.", keywords: ["callback"], department: "Audition" },
      { purpose: "When they ask for another take, give them a genuinely different choice.", keywords: ["second", "take"], department: "Audition" },
      { purpose: "Play the minute before the scene starts, when the feeling is still forming.", keywords: ["before"], department: "Emotion" },
      { purpose: "Watch the panel's energy and adjust your pace without losing yourself.", keywords: ["reading", "room"], department: "Audition" },
      { purpose: "Remember a moment you did well and hold that feeling in your body.", keywords: ["confidence", "anchor"], department: "Mind" },
    ],
  },
  {
    theme: "The Chemistry Read",
    outcome: "listen and react to a scene partner so the chemistry is real, not acted.",
    theory:
      "Meisner's living truthfully: chemistry is not something you act, it is something that happens when two people really listen and really answer each other.",
    levels: ["Advanced"],
    days: [
      { purpose: "Listen to a partner's line and let your face answer before your words do.", keywords: ["listening", "feeling"], department: "Emotion" },
      { purpose: "Talk to someone sitting in an empty chair until they feel real to you.", keywords: ["empty", "chair"], department: "Imagination" },
      { purpose: "Watch the panel's energy and adjust your pace without losing yourself.", keywords: ["reading", "room"], department: "Audition" },
      { purpose: "Face a partner and mirror their movements exactly, then lead without words.", keywords: ["mirror"], department: "Body" },
      { purpose: "Replace the person in the scene with someone real from your life.", keywords: ["substitution"], department: "Emotion" },
    ],
  },
  {
    theme: "Handling the No",
    outcome: "hear 'no', walk out with your head high, and learn one thing from it.",
    theory:
      "A classic technique taught at the world's top acting schools: a no is almost never about your worth, it is about fit, and fit is a casting director's problem, not yours.",
    levels: ["Advanced"],
    days: [
      { purpose: "Turn one recent 'no' into three concrete next actions and write them down.", keywords: ["rejection", "reframe"], department: "Mind" },
      { purpose: "Keep a simple log of auditions and outcomes, because patterns teach more than feelings.", keywords: ["rejection", "log"], department: "Career" },
      { purpose: "Write what the critic says, then answer it with one true fact.", keywords: ["inner", "critic"], department: "Mind" },
      { purpose: "Write your worries down, then put the paper away and train anyway.", keywords: ["worry"], department: "Mind" },
      { purpose: "Accept that progress is slow, and keep showing up anyway.", keywords: ["patient"], department: "Mind" },
    ],
  },
  {
    theme: "Professional Habits",
    outcome: "keep professional habits, on time, prepared, rested and kind, every week.",
    theory:
      "A classic technique taught at the world's top acting schools: talent opens the door once, but habits, on time, prepared and kind, are what get you invited back.",
    levels: ["Advanced"],
    days: [
      { purpose: "Build a short ritual of breath, stretch and one line, and use it every time.", keywords: ["ritual"], department: "Mind" },
      { purpose: "Plan your rest like training: same time, dark room, no screens.", keywords: ["sleep"], department: "Mind" },
      { purpose: "Track what acting costs you this month and what it earns, and know the numbers.", keywords: ["money"], department: "Career" },
      { purpose: "Name three good things about your craft before you start.", keywords: ["gratitude"], department: "Mind" },
      { purpose: "Decide your minimum fee for a day's work and write it down before you negotiate.", keywords: ["rate", "card"], department: "Career" },
    ],
  },
  {
    theme: "Talking About Yourself",
    outcome: "talk about yourself and your work clearly, warmly and honestly.",
    theory:
      "A classic technique taught at the world's top acting schools: talking about yourself is still acting, so be clear, be warm, and let the work speak louder than the words.",
    levels: ["Advanced"],
    days: [
      { purpose: "Answer interview questions as if the job depends on it, and keep your own voice.", keywords: ["interview", "test"], department: "Dialect" },
      { purpose: "Clean up your social profiles so a casting director sees an actor.", keywords: ["online", "presence"], department: "Career" },
      { purpose: "Read a page aloud as if telling a friend, not announcing to a crowd.", keywords: ["read", "aloud"], department: "Voice" },
      { purpose: "Remember a moment you did well and hold that feeling in your body.", keywords: ["confidence", "anchor"], department: "Mind" },
      { purpose: "Introduce yourself to one new person in the industry this week.", keywords: ["networking"], department: "Career" },
    ],
  },
  {
    theme: "The Casting Room",
    outcome: "read the casting room and adjust your pace without losing yourself.",
    theory:
      "A classic technique taught at the world's top acting schools: read the room the way you read a scene partner, watch, listen, then adjust without losing yourself.",
    levels: ["Advanced"],
    days: [
      { purpose: "Watch the panel's energy and adjust your pace without losing yourself.", keywords: ["reading", "room"], department: "Audition" },
      { purpose: "Walk in, greet the panel and start, and win the room before your first line.", keywords: ["first", "ten"], department: "Audition" },
      { purpose: "Name the nerves out loud, then breathe through them for two minutes.", keywords: ["nerves"], department: "Mind" },
      { purpose: "Press your feet into the floor and feel the ground before your first line.", keywords: ["grounding"], department: "Body" },
      { purpose: "Practise recovering smoothly when a line goes, and stay in character and keep going.", keywords: ["forget", "line"], department: "Audition" },
    ],
  },
  {
    theme: "The Waiting Room",
    outcome: "stay calm in the waiting room and walk in ready.",
    theory:
      "A classic technique taught at the world's top acting schools: the waiting room is part of the audition, so stay in your own lane, breathe, and keep the work yours.",
    levels: ["Advanced"],
    days: [
      { purpose: "Use the waiting room time to warm up quietly and stay in your own lane.", keywords: ["waiting", "calm"], department: "Audition" },
      { purpose: "Use box breathing and a body scan to clear nerves before you walk in.", keywords: ["reset", "breathing"], department: "Mind" },
      { purpose: "Stare at one point for a minute and bring your mind back every time it wanders.", keywords: ["focus"], department: "Mind" },
      { purpose: "Feet grounded, breath low, shoulders down, and arrive in your body before you act.", keywords: ["breath"], department: "Body" },
      { purpose: "Breathe low into the belly and speak a full sentence on one steady breath.", keywords: ["breath", "support"], department: "Voice" },
    ],
  },
  {
    theme: "The Thank-You Exit",
    outcome: "leave any audition warmly and cleanly, whatever just happened.",
    theory:
      "A classic technique taught at the world's top acting schools: how you leave the room is the last thing they remember, so leave warmly, whatever just happened.",
    levels: ["Advanced"],
    days: [
      { purpose: "Leave the room warmly and cleanly, whatever just happened in there.", keywords: ["thank-you", "exit"], department: "Audition" },
      { purpose: "After an audition, send a short thank-you note and move on.", keywords: ["follow-up"], department: "Career" },
      { purpose: "After every audition, write three things that worked and one to improve.", keywords: ["journal"], department: "Audition" },
      { purpose: "Breathe out the last take and start the next one clean.", keywords: ["letting", "go"], department: "Mind" },
      { purpose: "Name three good things about your craft before you start.", keywords: ["gratitude"], department: "Mind" },
    ],
  },
  {
    theme: "Term Review: Audition Journal",
    outcome: "look back over your audition journal and name exactly what improved.",
    theory:
      "A classic technique taught at the world's top acting schools: a journal turns luck into learning, so write what happened, and the pattern will teach you.",
    levels: ["Advanced"],
    days: [
      { purpose: "After every audition, write three things that worked and one to improve.", keywords: ["journal"], department: "Audition" },
      { purpose: "Keep a simple log of auditions and outcomes, because patterns teach more than feelings.", keywords: ["rejection", "log"], department: "Career" },
      { purpose: "Compare today's work with last month's, not with anyone else's.", keywords: ["growth"], department: "Mind" },
      { purpose: "List your skills and pick one to improve this month, on purpose.", keywords: ["skill", "audit"], department: "Career" },
      { purpose: "Run a full mock audition with a friend as the panel, then get honest feedback.", keywords: ["mock"], department: "Audition" },
    ],
  },
  // ---------------------------------------------------------------
  // TERM 11 — REPERTORY & PRODUCTION (weeks 27–39)
  // ---------------------------------------------------------------
  {
    theme: "Choosing the One-Act",
    outcome: "choose a one-act play that fits you and your cast, and say why.",
    theory:
      "A classic technique taught at the world's top acting schools: choose a play whose question matters to you, because you will live inside that question for weeks.",
    levels: ["Advanced"],
    days: [
      { purpose: "Write where you want to be in five years, then one step for this month.", keywords: ["vision"], department: "Career" },
      { purpose: "Carry a secret into the room and let it change everything you do.", keywords: ["secret"], department: "Imagination" },
      { purpose: "Play the minute before the scene starts, when the feeling is still forming.", keywords: ["before"], department: "Emotion" },
      { purpose: "Pick a monologue that fits you, not one that impresses the room.", keywords: ["monologue", "choice"], department: "Audition" },
      { purpose: "Set one clear intention for today's training before you begin.", keywords: ["intention"], department: "Mind" },
    ],
  },
  {
    theme: "The Rehearsal Schedule",
    outcome: "build a rehearsal schedule week by week and stick to it.",
    theory:
      "A classic technique taught at the world's top acting schools: a rehearsal schedule is a promise to the cast, so plan the work, then trust the plan and do it.",
    levels: ["Advanced"],
    days: [
      { purpose: "Build a short ritual of breath, stretch and one line, and use it every time.", keywords: ["ritual"], department: "Mind" },
      { purpose: "Do a gentle head-to-toe stretch sequence to open the body for rehearsal.", keywords: ["warm-up", "stretch"], department: "Body" },
      { purpose: "Walk to a steady beat, then let the beat change your mood.", keywords: ["rhythm", "walk"], department: "Movement" },
      { purpose: "Stretch the jaw, lips and tongue, then speak each word with crisp endings.", keywords: ["warm-up"], department: "Voice" },
      { purpose: "Plan your rest like training: same time, dark room, no screens.", keywords: ["sleep"], department: "Mind" },
    ],
  },
  {
    theme: "Ensemble Listening",
    outcome: "listen to the whole cast and play as part of an ensemble, not alone.",
    theory:
      "A classic technique taught at the world's top acting schools: ensemble means the whole cast is one instrument, so listen to everyone, not just your own part.",
    levels: ["Advanced"],
    days: [
      { purpose: "Listen to a partner's line and let your face answer before your words do.", keywords: ["listening", "feeling"], department: "Emotion" },
      { purpose: "Listen to a partner for one minute without planning your reply.", keywords: ["listening"], department: "Mind" },
      { purpose: "Face a partner and mirror their movements exactly, then lead without words.", keywords: ["mirror"], department: "Body" },
      { purpose: "Move through an imagined crowd without touching anyone, eyes forward.", keywords: ["crowd"], department: "Movement" },
      { purpose: "Enter a room that is not there and touch five objects with exact consistency.", keywords: ["invisible", "room"], department: "Imagination" },
    ],
  },
  {
    theme: "Blocking the Play",
    outcome: "block a play so every entrance, exit and chair is part of the story.",
    theory:
      "A classic technique taught at the world's top acting schools: blocking is not traffic, it is storytelling, so every move should say something about the character.",
    levels: ["Advanced"],
    days: [
      { purpose: "Find where your character carries their weight, chest, hips, or head.", keywords: ["character", "centre"], department: "Movement" },
      { purpose: "Cross the room ten ways: tired, proud, rushed, lost, and fully at ease.", keywords: ["walk"], department: "Body" },
      { purpose: "Sit, rise, lean and perch, and find five honest ways to use a chair in a scene.", keywords: ["chair"], department: "Body" },
      { purpose: "Walk a straight line heel to toe, steady and slow, like a tightrope.", keywords: ["balance", "beam"], department: "Movement" },
      { purpose: "Learn a short movement sequence and repeat it exactly three times.", keywords: ["movement", "memory"], department: "Movement" },
    ],
  },
  {
    theme: "Tech Week",
    outcome: "rehearse through tech week, lights, sound and entrances, without losing the acting.",
    theory:
      "A classic technique taught at the world's top acting schools: tech week is when the play becomes bigger than any one actor, so serve the whole, and your part will shine.",
    levels: ["Advanced"],
    days: [
      { purpose: "Check what is behind you on camera and remove anything that distracts.", keywords: ["background"], department: "Camera" },
      { purpose: "Press your feet into the floor and feel the ground before your first line.", keywords: ["grounding"], department: "Body" },
      { purpose: "Say one line at five volumes, from whisper to back of the room, without shouting.", keywords: ["volume"], department: "Voice" },
      { purpose: "March across the room as a soldier, a bride and a tired worker.", keywords: ["march"], department: "Movement" },
      { purpose: "Build a short ritual of breath, stretch and one line, and use it every time.", keywords: ["ritual"], department: "Mind" },
    ],
  },
  {
    theme: "The Dress Rehearsal",
    outcome: "run a full dress rehearsal, start to finish, as if the audience were already there.",
    theory:
      "A classic technique taught at the world's top acting schools: a dress rehearsal is the performance with no audience, so run it fully, and the opening night will feel familiar.",
    levels: ["Advanced"],
    days: [
      { purpose: "Run a full mock of the play with a friend watching, then get honest feedback.", keywords: ["mock"], department: "Audition" },
      { purpose: "Breathe low into the belly and speak a full sentence on one steady breath.", keywords: ["breath", "support"], department: "Voice" },
      { purpose: "Name the nerves out loud, then breathe through them for two minutes.", keywords: ["nerves"], department: "Mind" },
      { purpose: "Record the dress run in one unbroken take with no cuts to save you.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Play the minute before the scene starts, when the feeling is still forming.", keywords: ["before"], department: "Emotion" },
    ],
  },
  {
    theme: "Opening Night",
    outcome: "perform for a real audience of friends and family and hold the room.",
    theory:
      "A classic technique taught at the world's top acting schools: a real audience is a gift, not a test, because they came to be moved, so give them something true.",
    levels: ["Advanced"],
    days: [
      { purpose: "Build a short ritual of breath, stretch and one line, and use it every time.", keywords: ["ritual"], department: "Mind" },
      { purpose: "Walk in, greet the room and start, and win the audience before your first line.", keywords: ["first", "ten"], department: "Audition" },
      { purpose: "Let a small happy memory fill your posture, your face and your voice.", keywords: ["joy"], department: "Emotion" },
      { purpose: "Press your feet into the floor and feel the ground before your first line.", keywords: ["grounding"], department: "Body" },
      { purpose: "Record one minute of free speech after the show, listen back, and note one thing to improve.", keywords: ["diary"], department: "Voice" },
    ],
  },
  {
    theme: "The Second Night",
    outcome: "play the second night better than the first, fixing what the first night taught you.",
    theory:
      "A classic technique taught at the world's top acting schools: the second night is where craft beats nerves, so keep what worked, fix one thing, and go deeper.",
    levels: ["Advanced"],
    days: [
      { purpose: "When they ask for another take, give them a genuinely different choice.", keywords: ["second", "take"], department: "Audition" },
      { purpose: "Breathe out the last take and start the next one clean.", keywords: ["letting", "go"], department: "Mind" },
      { purpose: "Move between two opposite emotions on a clap, without preparation.", keywords: ["switch"], department: "Emotion" },
      { purpose: "Tense each muscle group for five seconds, then let it go completely.", keywords: ["tension", "release"], department: "Body" },
      { purpose: "Read the same paragraph slow, normal and fast, keeping every word clear.", keywords: ["pace"], department: "Voice" },
    ],
  },
  {
    theme: "What the Audience Saw",
    outcome: "hear what the audience really saw and use it to grow.",
    theory:
      "A classic technique taught at the world's top acting schools: the audience sees what you cannot, so listen to what they felt, not only to what they praised.",
    levels: ["Advanced"],
    days: [
      { purpose: "Listen to a friend's honest words about the show and let your face answer before your words do.", keywords: ["listening", "feeling"], department: "Emotion" },
      { purpose: "Compare tonight's work with opening night's, not with anyone else's.", keywords: ["growth"], department: "Mind" },
      { purpose: "Face a partner and mirror their movements exactly, then lead without words.", keywords: ["mirror"], department: "Body" },
      { purpose: "Watch the recording back and check headroom, eye line and background.", keywords: ["framing"], department: "Camera" },
      { purpose: "Write three things that worked tonight and one to improve.", keywords: ["journal"], department: "Audition" },
    ],
  },
  {
    theme: "The Actor's Notebook",
    outcome: "write the whole production down in your actor's notebook, what worked, what to fix.",
    theory:
      "A classic technique taught at the world's top acting schools: the actor's notebook is where a production becomes knowledge, so write it down, or the lessons leave with the run.",
    levels: ["Advanced"],
    days: [
      { purpose: "After every performance, write three things that worked and one to improve.", keywords: ["journal"], department: "Audition" },
      { purpose: "Write one memory, then perform the feeling it brings back, fresh.", keywords: ["journal", "recall"], department: "Emotion" },
      { purpose: "Record yourself daily and track one sound that is improving.", keywords: ["journal", "accent"], department: "Dialect" },
      { purpose: "Record one minute of free speech, listen back, and note one thing to improve.", keywords: ["diary"], department: "Voice" },
      { purpose: "Keep a simple log of the whole production, because patterns teach more than feelings.", keywords: ["log"], department: "Career" },
    ],
  },
  {
    theme: "The Curtain Call",
    outcome: "take a curtain call with ease and enjoy the audience's thanks.",
    theory:
      "A classic technique taught at the world's top acting schools: the curtain call is the audience's turn to speak, so receive their thanks the way you receive applause: openly.",
    levels: ["Advanced"],
    days: [
      { purpose: "Sit, stand and walk with a long spine, then let the character change it.", keywords: ["posture"], department: "Body" },
      { purpose: "Move however the music asks for two minutes, with no plan and no judgement.", keywords: ["free", "movement"], department: "Movement" },
      { purpose: "Let a small happy memory fill your posture, your face and your voice.", keywords: ["joy"], department: "Emotion" },
      { purpose: "Hold a simple balance and breathe, because stillness is a skill, not a gift.", keywords: ["balance"], department: "Body" },
      { purpose: "Name three good things about your craft before you start.", keywords: ["gratitude"], department: "Mind" },
    ],
  },
  {
    theme: "The Cast Party",
    outcome: "thank your cast, celebrate the work, and look honestly at the next role.",
    theory:
      "A classic technique taught at the world's top acting schools: celebrate the work, thank the people, and let the next role find you while the joy is still warm.",
    levels: ["Advanced"],
    days: [
      { purpose: "Introduce yourself to one new person in the industry this week.", keywords: ["networking"], department: "Career" },
      { purpose: "Name three good things about your craft before you start.", keywords: ["gratitude"], department: "Mind" },
      { purpose: "Let a small happy memory fill your posture, your face and your voice.", keywords: ["joy"], department: "Emotion" },
      { purpose: "Introduce an invisible friend to the room and keep them alive for a full minute.", keywords: ["friend"], department: "Imagination" },
      { purpose: "Write where you want to be in five years, then one step for this month.", keywords: ["vision"], department: "Career" },
    ],
  },
  {
    theme: "Production Review: Full One-Act",
    outcome: "perform the full one-act, recorded, and review it start to finish.",
    theory:
      "A classic technique taught at the world's top acting schools: a recorded full run is the honest mirror, so watch it kindly, note what to keep, and note one thing to grow.",
    levels: ["Advanced"],
    days: [
      { purpose: "Watch the full recorded run in one sitting, start to finish.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Run a full mock of the best scene once more, then get honest feedback.", keywords: ["mock"], department: "Audition" },
      { purpose: "Compare the final run with the first rehearsal, not with anyone else's.", keywords: ["growth"], department: "Mind" },
      { purpose: "List your skills and pick one to improve this month, on purpose.", keywords: ["skill", "audit"], department: "Career" },
      { purpose: "Record one minute of free speech about the production, listen back, and note one thing to improve.", keywords: ["diary", "record"], department: "Voice" },
    ],
  },
  // ---------------------------------------------------------------
  // TERM 12 — FINAL PERFORMANCE PROJECT (weeks 40–52)
  // ---------------------------------------------------------------
  {
    theme: "Choosing Your Role",
    outcome: "choose one full role that is truly yours and say why it matters to you.",
    theory:
      "Stanislavski's super-objective: a full role needs one deep want that runs through every scene, so find it, and the whole role holds together.",
    levels: ["Advanced"],
    days: [
      { purpose: "Ask 'what if' five times about your character and follow each answer.", keywords: ["what", "if"], department: "Imagination" },
      { purpose: "Fill in your casting profile fully, every field a director might search.", keywords: ["casting", "profile"], department: "Career" },
      { purpose: "Carry a secret into the room and let it change everything you do.", keywords: ["secret"], department: "Imagination" },
      { purpose: "Pick a piece that fits you, not one that impresses the room.", keywords: ["monologue", "choice"], department: "Audition" },
      { purpose: "Set one clear intention for your final role before you begin.", keywords: ["intention"], department: "Mind" },
    ],
  },
  {
    theme: "Reading the Script Twice",
    outcome: "read a whole script twice and know its story, beats and turning points.",
    theory:
      "A classic technique taught at the world's top acting schools: read the script whole before you judge any scene, because the story knows things a single scene cannot.",
    levels: ["Advanced"],
    days: [
      { purpose: "Read a page aloud as if telling a friend, not announcing to a crowd.", keywords: ["read", "aloud"], department: "Voice" },
      { purpose: "Take ninety seconds with a new script, then perform and mark beats as you read.", keywords: ["cold", "read"], department: "Audition" },
      { purpose: "Read a letter that changes everything, but we never see the words.", keywords: ["letter"], department: "Imagination" },
      { purpose: "Stare at one point for a minute and bring your mind back every time it wanders.", keywords: ["focus"], department: "Mind" },
      { purpose: "Play the minute before the scene starts, when the feeling is still forming.", keywords: ["before"], department: "Emotion" },
    ],
  },
  {
    theme: "The Character Journal",
    outcome: "build a character from a journal, questions, research and memories.",
    theory:
      "Strasberg's emotional memory, in your own words: a journal of real memories gives your character a past that the audience can feel, even when it is never spoken.",
    levels: ["Advanced"],
    days: [
      { purpose: "Write one memory, then perform the feeling it brings back, fresh.", keywords: ["journal", "recall"], department: "Emotion" },
      { purpose: "Rebuild your childhood home in the empty room, door by door.", keywords: ["place", "memory"], department: "Imagination" },
      { purpose: "Build a character's walk from their age, job and mood, then keep it for a full minute.", keywords: ["character", "walk"], department: "Body" },
      { purpose: "Record yourself daily in the accent and track one sound that is improving.", keywords: ["journal", "accent"], department: "Dialect" },
      { purpose: "Carry a secret into the room and let it change everything you do.", keywords: ["secret"], department: "Imagination" },
    ],
  },
  {
    theme: "The Voice of the Role",
    outcome: "give your role a voice of its own, sound, pace and rhythm.",
    theory:
      "Linklater's free voice: your role's voice is not a trick, it is your own voice freed to sound the way this person sounds.",
    levels: ["Advanced"],
    days: [
      { purpose: "Hum on one note and move the buzz from chest to mask to forehead.", keywords: ["resonance", "hum"], department: "Voice" },
      { purpose: "Find where the new accent stresses words and copy the rhythm, not just the sounds.", keywords: ["rhythm", "stress"], department: "Dialect" },
      { purpose: "Read the same paragraph slow, normal and fast, keeping every word clear.", keywords: ["pace"], department: "Voice" },
      { purpose: "Map the five problem vowels and drill them inside real sentences.", keywords: ["vowel", "mapping"], department: "Dialect" },
      { purpose: "Say one sentence with five different feelings and let the voice follow the heart.", keywords: ["emotional", "colour"], department: "Voice" },
    ],
  },
  {
    theme: "The Body of the Role",
    outcome: "give your role a body of its own, walk, weight and posture.",
    theory:
      "Chekhov's psychological gesture: find one movement that holds the whole character, and the body will remember what the mind forgets.",
    levels: ["Advanced"],
    days: [
      { purpose: "Study one animal's weight and rhythm, then let it shape a human character.", keywords: ["animal", "walk"], department: "Movement" },
      { purpose: "Build a character's walk from their age, job and mood, then keep it for a full minute.", keywords: ["character", "walk"], department: "Body" },
      { purpose: "Play exhaustion honestly, with heavy limbs, slow breath and no acting.", keywords: ["tired", "body"], department: "Movement" },
      { purpose: "Sit, stand and walk with a long spine, then let the character change it.", keywords: ["posture"], department: "Body" },
      { purpose: "Shift your weight from foot to foot and let the movement find a rhythm.", keywords: ["weight", "shift"], department: "Movement" },
    ],
  },
  {
    theme: "The First Full Run",
    outcome: "run your whole role start to finish without stopping.",
    theory:
      "A classic technique taught at the world's top acting schools: the first full run is not about being good, it is about learning where the role is long, where it is thin, and where it sings.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play your whole role in one unbroken take with no cuts to save you.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Breathe low into the belly and speak a full sentence on one steady breath.", keywords: ["breath", "support"], department: "Voice" },
      { purpose: "Press your feet into the floor and feel the ground before your first line.", keywords: ["grounding"], department: "Body" },
      { purpose: "Build a short ritual of breath, stretch and one line, and use it every time.", keywords: ["ritual"], department: "Mind" },
      { purpose: "Play the minute before the scene starts, when the feeling is still forming.", keywords: ["before"], department: "Emotion" },
    ],
  },
  {
    theme: "Fixing the Weak Scenes",
    outcome: "find the weak scenes in your role and fix them one by one.",
    theory:
      "A classic technique taught at the world's top acting schools: weak scenes are usually unclear wants, so ask what your character wants in that scene, and play only that.",
    levels: ["Advanced"],
    days: [
      { purpose: "When they ask for another take, give them a genuinely different choice.", keywords: ["second", "take"], department: "Audition" },
      { purpose: "Move between two opposite emotions on a clap, without preparation.", keywords: ["switch"], department: "Emotion" },
      { purpose: "Record one minute of free speech, listen back, and note one thing to improve.", keywords: ["diary", "record"], department: "Voice" },
      { purpose: "Tense each muscle group for five seconds, then let it go completely.", keywords: ["tension", "release"], department: "Body" },
      { purpose: "Compare today's work with last month's, not with anyone else's.", keywords: ["growth"], department: "Mind" },
    ],
  },
  {
    theme: "The Dress Run",
    outcome: "run the full dress run of your role as if it were the performance.",
    theory:
      "A classic technique taught at the world's top acting schools: the dress run is the last rehearsal where you may still change things, so after it, trust the work.",
    levels: ["Advanced"],
    days: [
      { purpose: "Run a full mock of your role with a friend watching, then get honest feedback.", keywords: ["mock"], department: "Audition" },
      { purpose: "Repeat the same action three times so it matches in every take.", keywords: ["continuity"], department: "Camera" },
      { purpose: "Say one line at five volumes, from whisper to back of the room, without shouting.", keywords: ["volume"], department: "Voice" },
      { purpose: "Do a gentle head-to-toe stretch sequence to open the body for rehearsal.", keywords: ["warm-up", "stretch"], department: "Body" },
      { purpose: "Name the nerves out loud, then breathe through them for two minutes.", keywords: ["nerves"], department: "Mind" },
    ],
  },
  {
    theme: "The Final Notes",
    outcome: "take your final notes, fix the last details, and leave the rest alone.",
    theory:
      "A classic technique taught at the world's top acting schools: final notes are for sharpening, not rebuilding, so fix the small things, and leave the big choices alone.",
    levels: ["Advanced"],
    days: [
      { purpose: "Write three things that worked in the dress run and one to improve.", keywords: ["journal"], department: "Audition" },
      { purpose: "Write one memory, then perform the feeling it brings back, fresh.", keywords: ["journal", "recall"], department: "Emotion" },
      { purpose: "Write what the critic says, then answer it with one true fact.", keywords: ["inner", "critic"], department: "Mind" },
      { purpose: "Add a two-second pause after each key line and feel how the room changes.", keywords: ["pause"], department: "Voice" },
      { purpose: "Face a partner and mirror their movements exactly, then lead without words.", keywords: ["mirror"], department: "Body" },
    ],
  },
  {
    theme: "The Performance",
    outcome: "perform your full role, start to finish, and record it.",
    theory:
      "A classic technique taught at the world's top acting schools: a performance is a gift you have prepared for three years, so give it fully, and let the audience keep it.",
    levels: ["Advanced"],
    days: [
      { purpose: "Build a short ritual of breath, stretch and one line, and use it every time.", keywords: ["ritual"], department: "Mind" },
      { purpose: "Walk in, greet the room and start, and win the audience before your first line.", keywords: ["first", "ten"], department: "Audition" },
      { purpose: "Record the whole performance in one unbroken take with no cuts to save you.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Play one whole emotional beat with no words at all, face and body only.", keywords: ["silent", "scene"], department: "Emotion" },
      { purpose: "Record one minute of free speech after the performance, listen back, and note one thing to improve.", keywords: ["diary", "record"], department: "Voice" },
    ],
  },
  {
    theme: "Your Three-Year Portfolio",
    outcome: "gather your best takes from three years into a portfolio you can show.",
    theory:
      "A classic technique taught at the world's top acting schools: a portfolio is not a boast, it is a record of growth, so show the work that shows how far you have come.",
    levels: ["Advanced"],
    days: [
      { purpose: "Pick your three best clips and cut a one-minute reel that shows your range.", keywords: ["showreel"], department: "Career" },
      { purpose: "Plan three simple photos that show your range: serious, warm, and character.", keywords: ["portfolio", "photos"], department: "Career" },
      { purpose: "Write a one-page CV with your training, roles and skills, honest and clear.", keywords: ["cv"], department: "Career" },
      { purpose: "Look at your headshot and ask: does this look like me on a good day?", keywords: ["headshot"], department: "Career" },
      { purpose: "Fill in your casting profile fully, every field a director might search.", keywords: ["casting", "profile"], department: "Career" },
    ],
  },
  {
    theme: "What Three Years Changed",
    outcome: "look back over three years and name what changed in your acting.",
    theory:
      "A classic technique taught at the world's top acting schools: three years of training changes how you see people, so the review is not about praise, it is about noticing what is different now.",
    levels: ["Advanced"],
    days: [
      { purpose: "Compare today's work with your first month's, not with anyone else's.", keywords: ["growth"], department: "Mind" },
      { purpose: "List your skills and pick one to improve this month, on purpose.", keywords: ["skill", "audit"], department: "Career" },
      { purpose: "Record one minute of free speech, listen back, and note one thing to improve.", keywords: ["diary"], department: "Voice" },
      { purpose: "Write one memory, then perform the feeling it brings back, fresh.", keywords: ["journal", "recall"], department: "Emotion" },
      { purpose: "Remember a moment you did well and hold that feeling in your body.", keywords: ["confidence", "anchor"], department: "Mind" },
    ],
  },
  {
    theme: "Graduation Week",
    outcome: "perform, record, and begin again, with a clear plan for the years ahead.",
    theory:
      "A classic technique taught at the world's top acting schools: graduation is not an ending, it is a beginning with better tools, so perform, record, and start the next role.",
    levels: ["Advanced"],
    days: [
      { purpose: "Name three good things about your craft before you start.", keywords: ["gratitude"], department: "Mind" },
      { purpose: "Write where you want to be in five years, then one step for this month.", keywords: ["vision"], department: "Career" },
      { purpose: "Run one final full mock of your role, then get honest feedback.", keywords: ["mock"], department: "Audition" },
      { purpose: "Record the graduation performance in one unbroken take and keep it.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Set one clear intention for the years ahead before you begin.", keywords: ["intention"], department: "Mind" },
    ],
  },
];
