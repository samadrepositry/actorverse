// ACTORVERSE — Master Actor: 3-year course, Year 2 (weeks 53–104)
// Terms 5–8: Classical Theatre, Contemporary Scene Study, Voice &
// Movement Mastery, Character & Transformation. The 52 NEW weeks that
// follow the 1-year Advanced arc. Filled in by the course author: 52
// deliberate week specs. Each week: theme, outcome, one line of
// original theory, explicit levels, and exactly 5 days (Mon–Fri) with
// purpose + keywords that match real exercises + the department to
// pick them from.
//
// Methods are named as classic techniques taught at the world's top
// acting schools, explained here in our own plain words. Nothing here
// claims affiliation with, endorsement by, or curriculum from any real
// school. Stage combat is non-contact drills only — distance, timing
// and a sold reaction, never real contact.
import type { WeekSpec } from "@/lib/planTimetable";

export const MASTER_YEAR2_ARC: WeekSpec[] = [
  // ---------------------------------------------------------------
  // TERM 5 — CLASSICAL THEATRE (weeks 1–13)
  // ---------------------------------------------------------------
  {
    theme: "Greek Tragedy and Chorus",
    outcome:
      "speak as one chorus voice with a group, and carry a big tragic feeling without shouting.",
    theory:
      "The old Greek chorus idea, in plain words: when many actors breathe and speak as one body, the feeling becomes bigger than any single voice.",
    levels: ["Advanced"],
    days: [
      { purpose: "Learn the chorus rule: breathe together, move together, speak together.", keywords: ["breath", "voice"], department: "Voice" },
      { purpose: "Practise a group walk where everyone steps on the same beat.", keywords: ["rhythm", "walk"], department: "Movement" },
      { purpose: "Feel a big tragic feeling in the body and let it stay small and true.", keywords: ["grief", "stillness"], department: "Emotion" },
      { purpose: "Imagine the whole theatre around you and speak to the farthest seat.", keywords: ["room", "invisible"], department: "Imagination" },
      { purpose: "Put it together: one chorus speech, one breath, one movement.", keywords: ["breath", "read"], department: "Voice" },
    ],
  },
  {
    theme: "Shakespeare Histories",
    outcome:
      "speak a history speech so the argument lands, and play a king or a soldier with weight.",
    theory:
      "The history-play idea, in plain words: a king is not a crown, he is a person carrying the weight of a whole country on his shoulders.",
    levels: ["Advanced"],
    days: [
      { purpose: "Speak a history speech slowly and find where the argument turns.", keywords: ["pace", "read"], department: "Voice" },
      { purpose: "Build a king's walk — slow, heavy, and never rushed.", keywords: ["walk", "character"], department: "Body" },
      { purpose: "Play a soldier's fear honestly, without showing off.", keywords: ["fear"], department: "Emotion" },
      { purpose: "Imagine yourself at ten and at eighty, then find the king between them.", keywords: ["time", "travel"], department: "Imagination" },
      { purpose: "Record your best history speech and fix one flat line.", keywords: ["read", "record"], department: "Voice" },
    ],
  },
  {
    theme: "Shakespeare Tragedies",
    outcome:
      "carry a tragic hero's fall from pride to ruin in one speech, and keep it honest.",
    theory:
      "The tragedy idea, in plain words: the hero falls because of one flaw he cannot see — your job is to play the man, not the fall.",
    levels: ["Advanced"],
    days: [
      { purpose: "Speak the hero's proudest line, then the line where it all breaks.", keywords: ["emotional", "colour"], department: "Voice" },
      { purpose: "Play grief through one small action, not a big cry.", keywords: ["grief", "small"], department: "Emotion" },
      { purpose: "Carry a secret into the room and let it change how you stand.", keywords: ["secret"], department: "Imagination" },
      { purpose: "Switch from pride to fear on a clap, with no preparation.", keywords: ["switch"], department: "Emotion" },
      { purpose: "Hold a close-up of the tragic moment for thirty seconds, still and true.", keywords: ["stillness", "close-up"], department: "Camera" },
    ],
  },
  {
    theme: "Verse Speaking at Speed",
    outcome:
      "speak fast verse clearly, keeping every word clean and every thought alive.",
    theory:
      "The verse idea, in plain words: the rhythm carries the words, so trust the beat and let the meaning ride on top of it.",
    levels: ["Advanced"],
    days: [
      { purpose: "Run tongue twisters slow, then fast, without losing a single ending.", keywords: ["tongue", "twister"], department: "Voice" },
      { purpose: "Read one paragraph slow, normal and fast, keeping every word clear.", keywords: ["pace", "read"], department: "Voice" },
      { purpose: "Over-articulate the hard consonants until they land cleanly.", keywords: ["diction", "consonant"], department: "Voice" },
      { purpose: "Speak a fast passage while walking the room, steady and clear.", keywords: ["walk", "rhythm"], department: "Movement" },
      { purpose: "Your fastest clean take: one verse speech, recorded, no swallowed words.", keywords: ["record", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Antithesis and Argument",
    outcome:
      "play both sides of an argument in one speech, and make the turn between them sharp.",
    theory:
      "The antithesis idea, in plain words: every strong speech argues with itself — show us the two sides fighting, and the audience will listen.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play a happy line sad and a sad line happy, and find the truth underneath.", keywords: ["opposite"], department: "Emotion" },
      { purpose: "Argue both sides of one question out loud, and mean both.", keywords: ["opposite", "switch"], department: "Emotion" },
      { purpose: "Speak one line at five volumes, from whisper to the back of the room.", keywords: ["volume", "whisper"], department: "Voice" },
      { purpose: "Practise turning into the lens on the exact word that matters.", keywords: ["turn", "camera"], department: "Camera" },
      { purpose: "Two people, one argument: share the frame and hold your ground.", keywords: ["two-person", "frame"], department: "Camera" },
    ],
  },
  {
    theme: "The Soliloquy, Alone on Stage",
    outcome:
      "hold a full soliloquy alone on stage, talking to the audience like a trusted friend.",
    theory:
      "The soliloquy idea, in plain words: when a character speaks alone, he is really talking to us — so speak to the room, not to yourself.",
    levels: ["Advanced"],
    days: [
      { purpose: "Speak to the lens like a trusted friend, not a machine.", keywords: ["lens", "friend"], department: "Camera" },
      { purpose: "Hold a close-up for thirty seconds and let the audience come to you.", keywords: ["stillness"], department: "Camera" },
      { purpose: "Say one sentence with five different feelings and let the voice follow.", keywords: ["emotional", "colour"], department: "Voice" },
      { purpose: "Imagine the room is full and speak to the farthest seat.", keywords: ["room", "invisible"], department: "Imagination" },
      { purpose: "Your best soliloquy: one full speech, alone, recorded.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Mask Work in Character",
    outcome:
      "play a full scene in a mask, letting the body speak where the face cannot.",
    theory:
      "The mask idea, in plain words: when the face is hidden, the body has to tell the whole truth — the mask frees you to be bigger.",
    levels: ["Advanced"],
    days: [
      { purpose: "Move across the room at half speed and notice every shift of weight.", keywords: ["slow", "walk"], department: "Body" },
      { purpose: "Tell a story using only your hands for one full minute.", keywords: ["hands"], department: "Movement" },
      { purpose: "Play a scene using only three gestures and make each one earn its place.", keywords: ["gesture"], department: "Body" },
      { purpose: "Study one animal's weight and rhythm, then let it shape a character.", keywords: ["animal", "rhythm"], department: "Movement" },
      { purpose: "Become the mask: one character, one walk, one full minute.", keywords: ["character", "walk"], department: "Body" },
    ],
  },
  {
    theme: "Classical Comedy, Played Light",
    outcome:
      "play classical comedy with light timing, and land a laugh without pushing for it.",
    theory:
      "The comedy idea, in plain words: a joke lands when the actor believes it completely — play it straight, and the audience will laugh.",
    levels: ["Advanced"],
    days: [
      { purpose: "Move from a real laugh into tears and back, letting the body lead.", keywords: ["laugh", "cry"], department: "Emotion" },
      { purpose: "Walk the room ten ways — tired, proud, rushed, lost, and fully at ease.", keywords: ["walk"], department: "Body" },
      { purpose: "Play the fool with a straight face and let the words do the work.", keywords: ["opposite"], department: "Emotion" },
      { purpose: "Find where the new accent stresses words and copy the rhythm.", keywords: ["rhythm", "stress"], department: "Dialect" },
      { purpose: "Your lightest take: one comic speech, quick and clean, recorded.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "The Classical Monologue, Polished",
    outcome:
      "perform a polished classical monologue from entry to exit, ready to show a room.",
    theory:
      "The monologue idea, in plain words: a good monologue is a short play — it needs a beginning that hooks, a middle that turns, and an end that lands.",
    levels: ["Advanced"],
    days: [
      { purpose: "Pick a monologue that fits you, not one that impresses the room.", keywords: ["monologue", "choice"], department: "Audition" },
      { purpose: "Warm up like a pro: five minutes of voice and body before you start.", keywords: ["warm-up"], department: "Audition" },
      { purpose: "The first ten seconds — walk in, greet the panel, and win the room fast.", keywords: ["first", "ten"], department: "Audition" },
      { purpose: "When they ask for another take, give them a genuinely different choice.", keywords: ["second", "take"], department: "Audition" },
      { purpose: "Final polish: your monologue, start to finish, recorded and reviewed.", keywords: ["mock"], department: "Audition" },
    ],
  },
  {
    theme: "Chorus Movement, One Body",
    outcome:
      "move as one chorus body — same step, same breath, same turn — and hold it for a full scene.",
    theory:
      "The chorus movement idea, in plain words: a group that moves as one body can fill a stage the way one actor never can.",
    levels: ["Advanced"],
    days: [
      { purpose: "Shift your weight from foot to foot and let the movement find a rhythm.", keywords: ["weight", "rhythm"], department: "Movement" },
      { purpose: "Walk a straight line heel to toe, steady and slow, like a tightrope.", keywords: ["balance"], department: "Movement" },
      { purpose: "Face a partner and mirror their movements exactly, then lead without words.", keywords: ["mirror"], department: "Body" },
      { purpose: "Move through an imagined crowd without touching anyone, eyes forward.", keywords: ["crowd"], department: "Movement" },
      { purpose: "One chorus, one movement: a full group piece, practised until it breathes as one.", keywords: ["rhythm", "walk"], department: "Movement" },
    ],
  },
  {
    theme: "Playing Kings and Clowns",
    outcome:
      "switch between a king and a clown in one breath, and make both of them real people.",
    theory:
      "The king-and-clown idea, in plain words: the king and the fool are the same person in different clothes — both of them want to be heard.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play one minute as a ruler, a beggar and a child — switch on a clap.", keywords: ["king"], department: "Imagination" },
      { purpose: "Build a character's walk from their age, job and mood, then keep it.", keywords: ["character", "walk"], department: "Body" },
      { purpose: "Find where your character carries their weight — chest, hips, or head.", keywords: ["character"], department: "Movement" },
      { purpose: "Switch between two opposite emotions on a clap, without preparation.", keywords: ["switch"], department: "Emotion" },
      { purpose: "King then clown, back to back: two characters, one actor, one minute each.", keywords: ["opposite"], department: "Emotion" },
    ],
  },
  {
    theme: "Classical Scene Study",
    outcome:
      "rehearse a full classical scene with a partner, beat by beat, and hold it from start to finish.",
    theory:
      "The scene study idea, in plain words: a scene is built one beat at a time — find what each person wants in each beat, and the scene will play itself.",
    levels: ["Advanced"],
    days: [
      { purpose: "Get a new scene, find the beats, and perform it cold in five minutes.", keywords: ["sides"], department: "Audition" },
      { purpose: "Listen to a partner's line and let your face answer before your words do.", keywords: ["listening", "feeling"], department: "Emotion" },
      { purpose: "Practise recovering smoothly when a line goes — stay in character, keep going.", keywords: ["forget", "line"], department: "Audition" },
      { purpose: "Repeat the same action three times so it matches in every take.", keywords: ["continuity"], department: "Camera" },
      { purpose: "Full run: your classical scene, start to finish, with a partner.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Classical Scene, Recorded",
    outcome:
      "record one full classical scene you are proud to show, and name one thing to improve next term.",
    theory:
      "The performance idea, in plain words: a recording never lies — watch it back once, keep what works, and fix one thing at a time.",
    levels: ["Advanced"],
    days: [
      { purpose: "Build a short ritual — breath, stretch, one line — and use it every time.", keywords: ["ritual"], department: "Mind" },
      { purpose: "Run the full scene once, watch it back, and fix the weakest moment.", keywords: ["record", "take"], department: "Camera" },
      { purpose: "The confident slate: say your name like you belong in the room.", keywords: ["slate", "confident"], department: "Audition" },
      { purpose: "Record your classical scene in one unbroken take, no cuts to save you.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Watch your recording back, write three things that worked and one to improve.", keywords: ["journal"], department: "Audition" },
    ],
  },
  // ---------------------------------------------------------------
  // TERM 6 — CONTEMPORARY SCENE STUDY (weeks 14–26)
  // ---------------------------------------------------------------
  {
    theme: "Modern Realism, Honest Rooms",
    outcome:
      "play a modern scene like real life — small, honest, and close enough to touch.",
    theory:
      "The realism idea, in plain words: real life is small — the smaller and truer you play it, the bigger it feels to the audience.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play a whole emotional beat with no words at all, face and body only.", keywords: ["silent", "scene"], department: "Emotion" },
      { purpose: "Listen to a partner for one minute without planning your reply.", keywords: ["listening"], department: "Mind" },
      { purpose: "Keep your voice natural at close range — no stage projection needed.", keywords: ["camera-ready", "voice"], department: "Camera" },
      { purpose: "Rebuild your childhood home in the empty room, door by door.", keywords: ["place", "room"], department: "Imagination" },
      { purpose: "One honest modern moment, played small and true, recorded.", keywords: ["small"], department: "Camera" },
    ],
  },
  {
    theme: "Two-Person Scene, First Pass",
    outcome:
      "play a full two-person scene, listening for real and answering for real.",
    theory:
      "The two-person idea, in plain words: a scene is a conversation — if you really listen, your lines will take care of themselves.",
    levels: ["Advanced"],
    days: [
      { purpose: "Share the frame with a partner and find your space without crowding.", keywords: ["two-person", "frame"], department: "Camera" },
      { purpose: "Listen and react to a voice from off-screen while the camera stays on you.", keywords: ["reacting", "off-camera"], department: "Camera" },
      { purpose: "Replace the person in the scene with someone real from your life.", keywords: ["substitution"], department: "Emotion" },
      { purpose: "Glance at your reader, then back to the lens, without losing the line.", keywords: ["eye", "reader"], department: "Camera" },
      { purpose: "First full pass: your two-person scene, start to finish, no stopping.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Subtext in a Full Play",
    outcome:
      "play the meaning under the words, so the audience hears what your character cannot say.",
    theory:
      "The subtext idea, in plain words: people almost never say what they mean — play the thought underneath the line, and the line will carry it.",
    levels: ["Advanced"],
    days: [
      { purpose: "Read a letter that changes everything — but we never see the words.", keywords: ["letter"], department: "Imagination" },
      { purpose: "Play the same line at emotion level 2, 5 and 9, and feel the difference.", keywords: ["scale", "ten"], department: "Emotion" },
      { purpose: "Say one line at five volumes and find which volume hides the truth.", keywords: ["volume"], department: "Voice" },
      { purpose: "Talk to someone sitting in an empty chair until they feel real to you.", keywords: ["chair"], department: "Imagination" },
      { purpose: "A full scene played on the subtext, not the words — record it and watch it back.", keywords: ["record", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Objectives Through a Scene",
    outcome:
      "carry one clear objective through a whole scene, and fight for it in every line.",
    theory:
      "The objective idea, in plain words: every character wants something from the other person — name it in one short sentence, and never let it go.",
    levels: ["Advanced"],
    days: [
      { purpose: "Set one clear intention for today's training before you begin.", keywords: ["intention"], department: "Mind" },
      { purpose: "Play anger cold and quiet, and let the stillness do the work.", keywords: ["anger", "stillness"], department: "Emotion" },
      { purpose: "Deliver the same line to three eyelines: lens, just-left, and far off-screen.", keywords: ["eyeline"], department: "Camera" },
      { purpose: "Ask 'what if' five times about your character and follow each answer.", keywords: ["what"], department: "Imagination" },
      { purpose: "One objective, one scene, start to finish — and check: did you fight for it?", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Status Games, High and Low",
    outcome:
      "play high and low status with your body and voice, and shift the balance inside a scene.",
    theory:
      "The status idea, in plain words: status is not about being rich or poor — it is about who is comfortable in the room, and comfort can change in one line.",
    levels: ["Advanced"],
    days: [
      { purpose: "Walk the room ten ways and notice how each walk changes your status.", keywords: ["walk"], department: "Body" },
      { purpose: "Play a scene using only three gestures and make each one earn its place.", keywords: ["gesture"], department: "Body" },
      { purpose: "Alternate a heavy, tired body with a light, alert one on a single clap.", keywords: ["opposite"], department: "Body" },
      { purpose: "Watch the panel's energy and adjust your pace without losing yourself.", keywords: ["reading", "room"], department: "Audition" },
      { purpose: "High to low in one scene: shift the balance and let the audience feel it.", keywords: ["switch"], department: "Emotion" },
    ],
  },
  {
    theme: "Silence and Stillness",
    outcome:
      "hold silence on stage and on camera, and let the audience come to you.",
    theory:
      "The stillness idea, in plain words: silence is not empty — when an actor is truly still, the audience leans in to fill the quiet.",
    levels: ["Advanced"],
    days: [
      { purpose: "Hold a close-up for thirty seconds and let the audience come to you.", keywords: ["stillness"], department: "Camera" },
      { purpose: "Play a huge feeling with the smallest possible movement for the camera.", keywords: ["small"], department: "Camera" },
      { purpose: "Stare at one point for a minute and bring your mind back every time it wanders.", keywords: ["focus"], department: "Mind" },
      { purpose: "Balance on one leg, steady and calm — stillness is a skill, not a gift.", keywords: ["balance"], department: "Body" },
      { purpose: "One silent scene, no words at all, held to the end.", keywords: ["silent", "scene"], department: "Emotion" },
    ],
  },
  {
    theme: "The Long Scene, Ten Minutes",
    outcome:
      "hold a ten-minute scene without dropping energy, and keep every beat alive.",
    theory:
      "The long-scene idea, in plain words: a long scene is a marathon, not a sprint — save your breath, keep listening, and let each beat earn the next one.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play a two-minute scene in one unbroken take with no cuts to save you.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Hold a comfortable note for as long as your breath lasts, steady and even.", keywords: ["sustained", "note"], department: "Voice" },
      { purpose: "Keep a voice diary: record one minute, listen back, note one thing to improve.", keywords: ["diary"], department: "Voice" },
      { purpose: "Learn a short movement sequence and repeat it exactly three times.", keywords: ["memory"], department: "Movement" },
      { purpose: "The full ten minutes: your longest scene yet, start to finish, recorded.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Comedy Timing, Beat by Beat",
    outcome:
      "time a comic beat so it lands, and recover fast when a joke misses.",
    theory:
      "The timing idea, in plain words: comedy lives in the pause before the line — wait half a beat longer than feels safe, and the laugh will find you.",
    levels: ["Advanced"],
    days: [
      { purpose: "Add a two-second pause after each key line and feel how the room changes.", keywords: ["pause"], department: "Voice" },
      { purpose: "Move from a real laugh into tears and back, letting the body lead.", keywords: ["laugh", "cry"], department: "Emotion" },
      { purpose: "Play one minute as a ruler, a beggar and a child — switch on a clap.", keywords: ["king"], department: "Imagination" },
      { purpose: "Walk to your mark without looking down, and land exactly on your line.", keywords: ["mark"], department: "Camera" },
      { purpose: "Your best comic timing: one scene, beat by beat, recorded and reviewed.", keywords: ["record", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Tragedy in the Everyday",
    outcome:
      "play an ordinary loss with full weight, and let small moments carry big feelings.",
    theory:
      "The everyday-tragedy idea, in plain words: the saddest scenes are the small ones — a folded shirt, a cup of tea — because the audience has lived them too.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play loss through one small action — folding a shirt, making tea.", keywords: ["grief", "small"], department: "Emotion" },
      { purpose: "Rebuild a real memory through the five senses until the feeling arrives.", keywords: ["sense", "tea"], department: "Emotion" },
      { purpose: "Remember a rainy day in detail until the feeling of it returns.", keywords: ["memory", "rain"], department: "Emotion" },
      { purpose: "Apologise to someone who is not there, and mean it.", keywords: ["quiet", "apology"], department: "Emotion" },
      { purpose: "One everyday tragedy, played small and true, recorded.", keywords: ["small"], department: "Camera" },
    ],
  },
  {
    theme: "The Argument Scene",
    outcome:
      "play a full argument scene where both people are right, and neither one gives in.",
    theory:
      "The argument idea, in plain words: a good argument is not shouting — it is two people who both believe they are right, fighting to be heard.",
    levels: ["Advanced"],
    days: [
      { purpose: "Alternate a heavy, tired body with a light, alert one — argue with your body first.", keywords: ["opposite"], department: "Body" },
      { purpose: "Breathe the way your character breathes when they feel this way.", keywords: ["breathing", "emotion"], department: "Emotion" },
      { purpose: "Send your voice to the back wall using breath, not force.", keywords: ["projection"], department: "Voice" },
      { purpose: "Ninety seconds with a new script, then perform — mark beats as you read.", keywords: ["cold", "read"], department: "Audition" },
      { purpose: "The full argument: two people, both right, neither giving in — recorded.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "The Love Scene",
    outcome:
      "play a love scene with honesty and respect, where listening matters more than the lines.",
    theory:
      "The love-scene idea, in plain words: love on stage is not about the kiss — it is about two people really seeing each other for the first time.",
    levels: ["Advanced"],
    days: [
      { purpose: "Let a small happy memory fill your posture, your face and your voice.", keywords: ["joy"], department: "Emotion" },
      { purpose: "Listen to a partner's line and let your face answer before your words do.", keywords: ["listening", "feeling"], department: "Emotion" },
      { purpose: "Say one sentence with five different feelings and let the voice follow the heart.", keywords: ["emotional", "colour"], department: "Voice" },
      { purpose: "Hold an object that matters to you and speak about it until the feeling arrives.", keywords: ["personal", "object"], department: "Emotion" },
      { purpose: "One love scene, played gently and honestly, recorded.", keywords: ["close-up", "whisper"], department: "Camera" },
    ],
  },
  {
    theme: "The Goodbye Scene",
    outcome:
      "play a goodbye where everything unsaid matters more than the words spoken.",
    theory:
      "The goodbye idea, in plain words: a goodbye hurts because of everything the characters will never say — play the words they swallow, not the words they speak.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play the minute before the scene starts, when the feeling is still forming.", keywords: ["before"], department: "Emotion" },
      { purpose: "Write one memory, then perform the feeling it brings back, fresh.", keywords: ["journal", "recall"], department: "Emotion" },
      { purpose: "Breathe out the last take and start the next one clean.", keywords: ["letting"], department: "Mind" },
      { purpose: "Deliver lines to a reader you cannot see, keeping your face open to camera.", keywords: ["over-the-shoulder"], department: "Camera" },
      { purpose: "The goodbye, start to finish — hold the feeling, don't push it.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Contemporary Scene, Recorded",
    outcome:
      "record one full contemporary scene you are proud to show, and name one thing to improve next term.",
    theory:
      "The review idea, in plain words: your best teacher is your own recording — watch it once as an audience member, not as the actor, and you will see what to fix.",
    levels: ["Advanced"],
    days: [
      { purpose: "Use the waiting room time to warm up quietly and stay in your own lane.", keywords: ["waiting", "calm"], department: "Audition" },
      { purpose: "Run a full mock audition with a friend as the panel, then get honest feedback.", keywords: ["mock"], department: "Audition" },
      { purpose: "Record a full audition tape in one session: slate, scene, and a second take.", keywords: ["self-tape"], department: "Audition" },
      { purpose: "Record your contemporary scene in one unbroken take, no cuts to save you.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "After every performance, write three things that worked and one to improve.", keywords: ["journal"], department: "Audition" },
    ],
  },
  // ---------------------------------------------------------------
  // TERM 7 — VOICE & MOVEMENT MASTERY (weeks 27–39)
  // ---------------------------------------------------------------
  {
    theme: "Linklater: Free Voice, Long Speech",
    outcome:
      "speak a long speech on free, easy breath, with your voice open from belly to mouth.",
    theory:
      "The Linklater idea, in plain words: your voice is already free — the work is to let go of the tension that holds it back, breath by breath.",
    levels: ["Advanced"],
    days: [
      { purpose: "Breathe low into the belly and speak a full sentence on one steady breath.", keywords: ["breath", "support"], department: "Voice" },
      { purpose: "Loosen the lips and connect breath to sound with steady trills.", keywords: ["trill"], department: "Voice" },
      { purpose: "Hum on one note and move the buzz from chest to mask to forehead.", keywords: ["resonance", "hum"], department: "Voice" },
      { purpose: "Send your voice to the back wall using breath, not force.", keywords: ["projection"], department: "Voice" },
      { purpose: "One long speech, free voice, no strain — record it and hear the freedom.", keywords: ["read", "record"], department: "Voice" },
    ],
  },
  {
    theme: "Rodenburg: Filling a Large Room",
    outcome:
      "fill a large room with your voice and presence, without shouting or pushing.",
    theory:
      "The Rodenburg idea, in plain words: a big room is not filled by a loud voice — it is filled by a voice that reaches out and touches the farthest listener.",
    levels: ["Advanced"],
    days: [
      { purpose: "Say one line at five volumes, from whisper to back of the room, without shouting.", keywords: ["volume"], department: "Voice" },
      { purpose: "Start a line in a whisper and grow it to full voice without a break.", keywords: ["whisper", "voice"], department: "Voice" },
      { purpose: "Stand tall, soften the knees, and find the stillness every character starts from.", keywords: ["stance", "neutral"], department: "Body" },
      { purpose: "Press your feet into the floor and feel the ground before your first line.", keywords: ["grounding"], department: "Body" },
      { purpose: "Fill the room: one speech to the farthest seat, steady and easy.", keywords: ["projection"], department: "Voice" },
    ],
  },
  {
    theme: "Fitzmaurice: Breath Under Pressure",
    outcome:
      "keep your breath free and your voice steady even when the scene puts you under pressure.",
    theory:
      "The Fitzmaurice idea, in plain words: pressure lives in the body as tension — shake it out, breathe it out, and the voice will follow.",
    levels: ["Advanced"],
    days: [
      { purpose: "Tense each muscle group for five seconds, then let it go completely.", keywords: ["tension", "release"], department: "Body" },
      { purpose: "Slow rolls and drops to let go of the tension actors carry in the neck.", keywords: ["neck", "shoulder"], department: "Body" },
      { purpose: "Hold a comfortable note for as long as your breath lasts, steady and even.", keywords: ["sustained", "note"], department: "Voice" },
      { purpose: "Name the nerves out loud, then breathe through them for two minutes.", keywords: ["nerves"], department: "Mind" },
      { purpose: "A pressured scene, played on free breath — record it and check for strain.", keywords: ["read", "record"], department: "Voice" },
    ],
  },
  {
    theme: "Laban Efforts in Character",
    outcome:
      "shape a character with clear movement efforts — weight, time, space and flow — and hold them through a scene.",
    theory:
      "The Laban idea, in plain words: every movement has a quality — heavy or light, quick or slow — and choosing one quality can build a whole character.",
    levels: ["Advanced"],
    days: [
      { purpose: "Walk to a steady beat, then let the beat change your mood.", keywords: ["rhythm", "walk"], department: "Movement" },
      { purpose: "Move across the room at half speed and notice every shift of weight.", keywords: ["slow", "walk"], department: "Body" },
      { purpose: "Shift your weight from foot to foot and let the movement find a rhythm.", keywords: ["weight", "rhythm"], department: "Movement" },
      { purpose: "Find where your character carries their weight — chest, hips, or head.", keywords: ["character"], department: "Movement" },
      { purpose: "One character, one effort: a full scene played in a single movement quality.", keywords: ["character", "walk"], department: "Body" },
    ],
  },
  {
    theme: "Suzuki: Stomps and Stillness",
    outcome:
      "stand, stomp and hold stillness with full discipline, and let the body speak with power.",
    theory:
      "The Suzuki idea, in plain words: the body's power comes from the ground — stamp your feet, hold still, and let the energy rise from the floor.",
    levels: ["Advanced"],
    days: [
      { purpose: "March across the room as a soldier, a bride and a tired worker.", keywords: ["march"], department: "Movement" },
      { purpose: "Hold a simple balance and breathe — stillness is a skill, not a gift.", keywords: ["balance"], department: "Body" },
      { purpose: "Practise small jumps with quiet, bent-knee landings.", keywords: ["jump"], department: "Movement" },
      { purpose: "Stare at one point for a minute and bring your mind back every time it wanders.", keywords: ["focus"], department: "Mind" },
      { purpose: "Stomps and stillness: one disciplined movement piece, start to finish.", keywords: ["rhythm", "walk"], department: "Movement" },
    ],
  },
  {
    theme: "Stage Combat: Safe Distance",
    outcome:
      "perform safe non-contact stage combat — distance, timing and a sold reaction — without ever touching your partner.",
    theory:
      "The stage combat idea, in plain words: a stage fight is a dance, not a fight — the distance is the trick, the timing is the magic, and nobody ever gets touched.",
    levels: ["Advanced"],
    days: [
      { purpose: "Learn the safe distance, the sold reaction and the pulled punch — slow first.", keywords: ["combat", "distance"], department: "Body" },
      { purpose: "Practise the forward fall with bent knees and a soft landing, on a mat only.", keywords: ["fall", "forward"], department: "Body" },
      { purpose: "Safe falling technique: knees, hip, shoulder roll — practise on a mat only.", keywords: ["fall", "safe"], department: "Body" },
      { purpose: "Move through an imagined crowd without touching anyone, eyes forward.", keywords: ["crowd"], department: "Movement" },
      { purpose: "Slow combat, full timing: one safe non-contact exchange, rehearsed until it is clean.", keywords: ["combat"], department: "Body" },
    ],
  },
  {
    theme: "Alexander in Performance",
    outcome:
      "use the Alexander idea in a real scene — long spine, free neck, and no extra tension.",
    theory:
      "The Alexander idea, in plain words: most of the tension you carry is a habit, not a need — stop doing the extra work, and your body will find its own balance.",
    levels: ["Advanced"],
    days: [
      { purpose: "Release the spine vertebra by vertebra to find a neutral, ready posture.", keywords: ["spine", "roll"], department: "Body" },
      { purpose: "Sit, stand and walk with a long spine, then let the character change it.", keywords: ["posture"], department: "Body" },
      { purpose: "Imagine a string pulling you up from the crown of your head as you move.", keywords: ["puppet"], department: "Body" },
      { purpose: "Feet grounded, breath low, shoulders down — arrive in your body before you act.", keywords: ["center", "grounding"], department: "Body" },
      { purpose: "One scene, Alexander style: long spine, free neck, nothing extra.", keywords: ["posture"], department: "Body" },
    ],
  },
  {
    theme: "The Voice Diary, Reviewed",
    outcome:
      "review your own voice diary like a coach, and name the one habit that will change your voice most.",
    theory:
      "The diary idea, in plain words: your ear learns faster than your voice — listen back to yourself every week, and your voice will follow what your ear already knows.",
    levels: ["Advanced"],
    days: [
      { purpose: "Record one minute of free speech, listen back, and note one thing to improve.", keywords: ["diary"], department: "Voice" },
      { purpose: "Slow down the words you rush and give every syllable its full weight.", keywords: ["clarity", "accent"], department: "Voice" },
      { purpose: "Read a news paragraph aloud as if telling a friend, not announcing to a crowd.", keywords: ["read", "news"], department: "Voice" },
      { purpose: "Gentle hums and easy slides to bring the voice home after a long session.", keywords: ["cool-down"], department: "Voice" },
      { purpose: "Your best take of the week: record, listen, fix one thing.", keywords: ["read", "record", "diary"], department: "Voice" },
    ],
  },
  {
    theme: "The Walk and the Centre",
    outcome:
      "build a character from the walk up, and keep their centre through a full scene.",
    theory:
      "The centre idea, in plain words: every character carries their weight in one place — find that place, and the walk, the voice and the feeling will follow.",
    levels: ["Advanced"],
    days: [
      { purpose: "Build a character's walk from their age, job and mood, then keep it for a full minute.", keywords: ["character", "walk"], department: "Body" },
      { purpose: "Find where your character carries their weight — chest, hips, or head.", keywords: ["character"], department: "Movement" },
      { purpose: "Borrow an elder's walk and let it change how you stand and speak.", keywords: ["walk"], department: "Movement" },
      { purpose: "Cross the room ten ways: tired, proud, rushed, lost, and fully at ease.", keywords: ["walk"], department: "Body" },
      { purpose: "One character, one walk, one centre: a full scene, held from start to finish.", keywords: ["character", "walk"], department: "Body" },
    ],
  },
  {
    theme: "Rhythm and Tempo in the Body",
    outcome:
      "play a scene at three different tempos, and use rhythm to change the feeling of a room.",
    theory:
      "The tempo idea, in plain words: speed is a feeling — a slow walk says something different from a fast one, and changing the tempo can change the whole scene.",
    levels: ["Advanced"],
    days: [
      { purpose: "Walk to a steady beat, then let the beat change your mood.", keywords: ["rhythm", "walk"], department: "Movement" },
      { purpose: "Control your pace — slow, normal, fast — keeping every word clear.", keywords: ["pace"], department: "Voice" },
      { purpose: "Find where the new accent stresses words and copy the rhythm, not just the sounds.", keywords: ["rhythm", "stress"], department: "Dialect" },
      { purpose: "Move however the music asks for two minutes — no plan, no judgement.", keywords: ["free"], department: "Movement" },
      { purpose: "One scene, three tempos: slow, steady, fast — and feel how the room changes.", keywords: ["rhythm"], department: "Movement" },
    ],
  },
  {
    theme: "The Warm-Up You Own",
    outcome:
      "build your own five-minute warm-up — voice, body and focus — and use it before every performance.",
    theory:
      "The warm-up idea, in plain words: a warm-up you built yourself is one you will actually do — pick the moves that wake you up, and keep them in the same order every time.",
    levels: ["Advanced"],
    days: [
      { purpose: "A gentle head-to-toe stretch sequence to open the body for rehearsal.", keywords: ["stretch", "warm"], department: "Body" },
      { purpose: "Stretch the jaw, lips and tongue, then speak each word with crisp endings.", keywords: ["articulation", "tongue"], department: "Voice" },
      { purpose: "A five-minute voice and body warm-up you can do anywhere before you go in.", keywords: ["warm-up"], department: "Audition" },
      { purpose: "Box breathing and a body scan to clear nerves before you walk in.", keywords: ["reset"], department: "Mind" },
      { purpose: "Your warm-up, your order: run it start to finish and write it down.", keywords: ["ritual"], department: "Mind" },
    ],
  },
  {
    theme: "Breath and Movement Together",
    outcome:
      "move and speak on one breath, so your voice and your body tell the same story.",
    theory:
      "The breath-and-body idea, in plain words: breath is the bridge between voice and movement — when they share one breath, the performance feels whole.",
    levels: ["Advanced"],
    days: [
      { purpose: "Slide your voice from low to high and back on a soft 'ng' sound.", keywords: ["siren"], department: "Voice" },
      { purpose: "Reach for high shelves and low corners to open the whole body.", keywords: ["stretch", "reach"], department: "Movement" },
      { purpose: "Lower yourself to the floor in slow motion, controlling every inch.", keywords: ["slow", "fall"], department: "Movement" },
      { purpose: "Breathe the way your character breathes when they feel this way.", keywords: ["breathing", "emotion"], department: "Emotion" },
      { purpose: "One breath, one body, one voice: a movement piece with speech, start to finish.", keywords: ["breath", "voice"], department: "Voice" },
    ],
  },
  {
    theme: "Movement Piece, Recorded",
    outcome:
      "record a movement piece you built yourself, and name one thing your body does better now than a year ago.",
    theory:
      "The movement piece idea, in plain words: a piece with no words shows everything your body has learned — if the audience understands it without a single line, your body is doing its job.",
    levels: ["Advanced"],
    days: [
      { purpose: "Set one clear intention for today's training before you begin.", keywords: ["intention"], department: "Mind" },
      { purpose: "Learn a short movement sequence and repeat it exactly three times.", keywords: ["memory"], department: "Movement" },
      { purpose: "Tell a story using only your hands for one full minute.", keywords: ["hands"], department: "Movement" },
      { purpose: "Start as your animal, then slowly stand and become human — keep the rhythm.", keywords: ["animal", "human"], department: "Movement" },
      { purpose: "Record your movement piece, watch it back, and keep your best take.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  // ---------------------------------------------------------------
  // TERM 8 — CHARACTER & TRANSFORMATION (weeks 40–52)
  // ---------------------------------------------------------------
  {
    theme: "Chekhov Archetypes, Lived In",
    outcome:
      "play a Chekhov archetype — king, fool, lover, servant — as a living person, not a label.",
    theory:
      "The Chekhov idea, in plain words: an archetype is a big human shape — step into it with your whole body, then let the real person inside it breathe.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play one minute as a ruler, a beggar and a child — switch on a clap.", keywords: ["king"], department: "Imagination" },
      { purpose: "Open an invisible box and find something surprising inside — show us what it is.", keywords: ["box"], department: "Imagination" },
      { purpose: "Let an imagined storm, heatwave or snowfall change how your body moves.", keywords: ["weather"], department: "Imagination" },
      { purpose: "Enter a room that isn't there and touch five objects with exact consistency.", keywords: ["invisible", "room"], department: "Imagination" },
      { purpose: "One archetype, lived in: a full scene as your king, your fool, or your lover.", keywords: ["king"], department: "Imagination" },
    ],
  },
  {
    theme: "Dialect in Character, Held",
    outcome:
      "hold a dialect through a full scene in character, without slipping back to your own voice.",
    theory:
      "The dialect idea, in plain words: an accent is not a trick you put on — it is the way your character hears the world, so keep it in your ear all the way through the scene.",
    levels: ["Advanced"],
    days: [
      { purpose: "Listen to a native speaker for two minutes and copy the music of their speech.", keywords: ["listening", "ear"], department: "Dialect" },
      { purpose: "Drill the consonants that change between your accent and the target accent.", keywords: ["consonant", "shifts"], department: "Dialect" },
      { purpose: "Feel where your tongue sits for each new vowel and hold it there.", keywords: ["tongue"], department: "Dialect" },
      { purpose: "Hold a two-minute chat in the accent without slipping back.", keywords: ["accent", "conversation"], department: "Dialect" },
      { purpose: "One full scene in character and in dialect, start to finish, recorded.", keywords: ["accent", "conversation"], department: "Dialect" },
    ],
  },
  {
    theme: "Playing Older, Playing Younger",
    outcome:
      "play ten years older and ten years younger, and make both ages honest, not a caricature.",
    theory:
      "The age idea, in plain words: age is not a funny voice — it is how the body carries its years, in the walk, the breath and the hands.",
    levels: ["Advanced"],
    days: [
      { purpose: "Walk into the room as yourself at ten years old, then at eighty.", keywords: ["time", "travel"], department: "Imagination" },
      { purpose: "Borrow an elder's walk and let it change how you stand and speak.", keywords: ["walk"], department: "Movement" },
      { purpose: "Play exhaustion honestly — heavy limbs, slow breath, no acting.", keywords: ["tired"], department: "Movement" },
      { purpose: "Read the same lines as your older self, then your younger self — same words, different pace.", keywords: ["pace"], department: "Voice" },
      { purpose: "Older then younger, back to back: two ages, one actor, one scene each.", keywords: ["time", "travel"], department: "Imagination" },
    ],
  },
  {
    theme: "The Walk, the Hands, the Spine",
    outcome:
      "transform your body — walk, hands and spine — and keep the transformation for a whole scene.",
    theory:
      "The transformation idea, in plain words: change the body first and the feeling will follow — a new walk makes a new person faster than thinking about it does.",
    levels: ["Advanced"],
    days: [
      { purpose: "Build a character's walk from their age, job and mood, then keep it for a full minute.", keywords: ["character", "walk"], department: "Body" },
      { purpose: "Tell a story using only your hands for one full minute.", keywords: ["hands"], department: "Movement" },
      { purpose: "Release the spine vertebra by vertebra to find a neutral, ready posture.", keywords: ["spine", "roll"], department: "Body" },
      { purpose: "Find where your character carries their weight — chest, hips, or head.", keywords: ["character"], department: "Movement" },
      { purpose: "Walk, hands, spine: one full transformation, held for a whole scene.", keywords: ["character", "walk"], department: "Body" },
    ],
  },
  {
    theme: "The Character Journal",
    outcome:
      "keep a character journal that feeds your performance, and use it to make one clear choice per scene.",
    theory:
      "The journal idea, in plain words: writing down what your character wants, fears and hides makes the choices in rehearsal faster — the page remembers so the body can play.",
    levels: ["Advanced"],
    days: [
      { purpose: "After every rehearsal, write three things that worked and one to improve.", keywords: ["journal"], department: "Audition" },
      { purpose: "Write one memory, then perform the feeling it brings back, fresh.", keywords: ["journal", "recall"], department: "Emotion" },
      { purpose: "Record yourself daily in the accent and track one sound that is improving.", keywords: ["journal", "accent"], department: "Dialect" },
      { purpose: "Record one minute of free speech, listen back, and note one thing to improve.", keywords: ["diary"], department: "Voice" },
      { purpose: "Read your journal back and pick the one choice that will change your next scene.", keywords: ["journal"], department: "Audition" },
    ],
  },
  {
    theme: "The Secret the Character Hides",
    outcome:
      "play a character who hides a secret, and let the secret change every line without ever saying it.",
    theory:
      "The secret idea, in plain words: a secret is fuel — the audience may never learn it, but they will feel it in every look and every pause.",
    levels: ["Advanced"],
    days: [
      { purpose: "Carry a secret into the room and let it change everything you do.", keywords: ["secret"], department: "Imagination" },
      { purpose: "Play a whole emotional beat with no words at all, face and body only.", keywords: ["silent", "scene"], department: "Emotion" },
      { purpose: "Say one sentence with five different feelings and let the voice follow the heart.", keywords: ["emotional", "colour"], department: "Voice" },
      { purpose: "Hold a close-up for thirty seconds and let the audience come to you.", keywords: ["stillness"], department: "Camera" },
      { purpose: "One scene, one secret, never spoken — record it and see if the audience can feel it.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "The Animal, the Character",
    outcome:
      "build a character from one animal — its weight, rhythm and stillness — and keep it human.",
    theory:
      "The animal idea, in plain words: an animal gives you a body to borrow — take its weight and rhythm, leave the costume behind, and a human character will appear.",
    levels: ["Advanced"],
    days: [
      { purpose: "Study one animal's weight and rhythm, then let it shape a human character.", keywords: ["animal", "rhythm"], department: "Movement" },
      { purpose: "Start as your animal, then slowly stand and become human — keep the rhythm.", keywords: ["animal", "human"], department: "Movement" },
      { purpose: "Move across the room at half speed and notice every shift of weight.", keywords: ["slow", "walk"], department: "Body" },
      { purpose: "Walk to a steady beat, then let the beat change your mood.", keywords: ["rhythm", "walk"], department: "Movement" },
      { purpose: "One animal, one character: a full scene as the person your animal became.", keywords: ["animal"], department: "Movement" },
    ],
  },
  {
    theme: "Playing Against the Line",
    outcome:
      "play against the line — happy words sad, sad words happy — and find the truth underneath.",
    theory:
      "The against-the-line idea, in plain words: when the words and the feeling disagree, the audience leans in — the gap between them is where the character lives.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play a happy line sad and a sad line happy — find the truth underneath.", keywords: ["opposite"], department: "Emotion" },
      { purpose: "Move between two opposite emotions on a clap, without preparation.", keywords: ["switch"], department: "Emotion" },
      { purpose: "Play anger cold and quiet, and let the stillness do the work.", keywords: ["anger", "stillness"], department: "Emotion" },
      { purpose: "Play a huge feeling with the smallest possible movement for the camera.", keywords: ["small"], department: "Camera" },
      { purpose: "One scene played against the line, all the way through, recorded.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "The Before-Moment, Full Scene",
    outcome:
      "play the minute before the scene and carry it in, so the scene starts already alive.",
    theory:
      "The before-moment idea, in plain words: a scene never starts at its first line — it starts a minute earlier, in the feeling your character walks in with.",
    levels: ["Advanced"],
    days: [
      { purpose: "Play the minute before the scene starts, when the feeling is still forming.", keywords: ["before"], department: "Emotion" },
      { purpose: "See yourself walking into the audition and doing well, moment by moment.", keywords: ["visualisation"], department: "Mind" },
      { purpose: "Remember a moment you did well and hold that feeling in your body.", keywords: ["confidence"], department: "Mind" },
      { purpose: "Use the waiting room time to warm up quietly and stay in your own lane.", keywords: ["waiting", "calm"], department: "Audition" },
      { purpose: "Before-moment to final line: one full scene, starting a minute early.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "The Character's Own Voice",
    outcome:
      "give each of your characters their own voice — pace, breath and sound — and switch between them cleanly.",
    theory:
      "The character-voice idea, in plain words: a character's voice is not an accent — it is how fast they think, how deep they breathe, and how much they dare to say.",
    levels: ["Advanced"],
    days: [
      { purpose: "Say one sentence with five different feelings and let the voice follow the heart.", keywords: ["emotional", "colour"], department: "Voice" },
      { purpose: "Control your pace — slow, normal, fast — keeping every word clear.", keywords: ["pace"], department: "Voice" },
      { purpose: "From your accent out — keep your own voice, then shift one sound at a time.", keywords: ["from", "accent"], department: "Dialect" },
      { purpose: "Copy a newsreader's accent line by line, pausing after every sentence.", keywords: ["mimic", "newsreader"], department: "Dialect" },
      { purpose: "Three voices, one actor: switch characters on a clap, voice first.", keywords: ["switch"], department: "Emotion" },
    ],
  },
  {
    theme: "Transformation Review: Three Characters",
    outcome:
      "review your three transformations side by side, and name what makes each one unmistakably different.",
    theory:
      "The review idea, in plain words: three characters only work if the audience can tell them apart with the sound off — check the walk, the hands and the spine, not the costume.",
    levels: ["Advanced"],
    days: [
      { purpose: "Compare today's work with last month's, not with anyone else's.", keywords: ["growth"], department: "Mind" },
      { purpose: "Write what the critic says, then answer it with one true fact.", keywords: ["critic"], department: "Mind" },
      { purpose: "Decide your minimum fee for a day's work and write it down before you negotiate.", keywords: ["rate", "fee"], department: "Career" },
      { purpose: "Watch your three characters back and write three things that worked and one to improve for each.", keywords: ["journal"], department: "Audition" },
      { purpose: "Record all three characters in one session and check: can a stranger tell them apart?", keywords: ["record", "take"], department: "Camera" },
    ],
  },
  {
    theme: "The Final Rehearsal",
    outcome:
      "run a full rehearsal week like a professional — on time, off book, and ready for an audience.",
    theory:
      "The rehearsal idea, in plain words: professionals do not rehearse until they get it right — they rehearse until they cannot get it wrong.",
    levels: ["Advanced"],
    days: [
      { purpose: "Build a short ritual — breath, stretch, one line — and use it every time.", keywords: ["ritual"], department: "Mind" },
      { purpose: "Full dress rehearsal: all three characters, timed, with a friend watching.", keywords: ["mock"], department: "Audition" },
      { purpose: "Practise recovering smoothly when a line goes — stay in character, keep going.", keywords: ["forget", "line"], department: "Audition" },
      { purpose: "Breathe out the last take and start the next one clean.", keywords: ["letting"], department: "Mind" },
      { purpose: "Final run-through: three characters, one evening, no stopping.", keywords: ["long", "take"], department: "Camera" },
    ],
  },
  {
    theme: "Three Characters, One Evening",
    outcome:
      "perform three characters in one evening, recorded, and walk away knowing exactly what you will work on next year.",
    theory:
      "The final-performance idea, in plain words: three characters in one evening is the hardest test of a transforming actor — if the audience forgets it is one person, you have done the work.",
    levels: ["Advanced"],
    days: [
      { purpose: "Set one clear intention for today's performance before you begin.", keywords: ["intention"], department: "Mind" },
      { purpose: "Name the nerves out loud, then breathe through them for two minutes.", keywords: ["nerves"], department: "Mind" },
      { purpose: "Record all three characters in one session, slate to finish.", keywords: ["self-tape"], department: "Audition" },
      { purpose: "Three characters, one evening: perform them all, start to finish, recorded.", keywords: ["long", "take"], department: "Camera" },
      { purpose: "Compare today's three characters with your work a year ago, and write down what changed.", keywords: ["growth"], department: "Mind" },
    ],
  },
];
