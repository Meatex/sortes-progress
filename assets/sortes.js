/* Renders the tracker page. The page provides containers with these ids:
   overall-bar, milestones, features, current, recent, who, activity,
   quip-list, meme-carousel, oracle. Text nodes with data-token="pct" etc.
   (or data-fill templates) are filled from the status snapshot. */
(function () {
  "use strict";

  const S = window.SORTES_STATUS;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- data helpers ----------

  const DAY = 86400000;
  const parseDay = (iso) => Date.parse(iso + "T00:00:00Z");
  const daysBetween = (a, b) => Math.round((parseDay(b) - parseDay(a)) / DAY);
  const fmtDate = (iso) =>
    iso
      ? new Date(parseDay(iso)).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
      : "never";

  const o = S.overall;
  const w = S.who;
  // The snapshot lists only the newest tasks, so the last one the human wrote is remembered here.
  const lastHuman = S.recent.find((r) => r.who === "human") || { id: "M1.31c", date: "2026-12-24" };
  const tokens = {
    pct: String(o.pct),
    pctExact: (o.permille / 10).toFixed(1),
    eta: fmtDate(o.eta),
    etaYear: o.eta ? o.eta.slice(0, 4) : "????",
    current: S.current ? S.current.id : "nothing",
    milestone: S.current ? S.current.milestone : "M?",
    milestoneName: S.current ? S.current.milestone_name : "",
    done: String(o.tasks_done),
    total: String(o.tasks_total),
    left: String(o.tasks_total - o.tasks_done),
    sideQuests: String(o.side_quests),
    started: fmtDate(o.started),
    days: String(o.started ? daysBetween(o.started, S.generated) : 0),
    generated: fmtDate(S.generated),
    human: String(S.who.human),
    agent: String(S.who.agent),
    both: String(S.who.both),
    delegated: String(S.who.delegated),
    humanShare: String(Math.floor((100 * w.human) / (w.human + w.agent + w.both || 1))),
    lastHumanId: lastHuman.id,
    lastHumanDate: fmtDate(lastHuman.date),
    humanIdle: String(daysBetween(lastHuman.date, S.generated)),
    verdict: o.pct >= 100 ? "ALEA IACTA EST!" : "NON ADHUC.",
    verdictEn: o.pct >= 100 ? "The die is cast. Go play." : "Not yet. The die is still in the air.",
  };
  const fill = (text) => text.replace(/\{(\w+)\}/g, (m, k) => (k in tokens ? tokens[k] : m));

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const $ = (id) => document.getElementById(id);

  // ---------- copy ----------

  const WHO_LABEL = {
    human: "hand-forged by the human (antique)",
    agent: "built by a machine (AI agent)",
    both: "co-op: human + AI, in happier times",
  };

  const MILESTONE_FLAVOUR = {
    done: ["Cleared. Loot distributed. Loot then confiscated.", "Dungeon cleared. Dungeon paved.", "Boss defeated. Boss rehired as a boiler."],
    active: ["The party is inside. The party is mostly drones.", "Machines at work. Humans at lunch."],
    locked: ["Sealed by ancient magic. Drill ordered.", "Here be dragons. For now.", "Fog of war. Could also be smog.", "Requires a bigger party, or one more server rack.", "The door is a mimic. We have hired the door."],
  };

  const QUIPS = [
    // the machines
    "ATTENTION SURVIVORS: progress is {pctExact}% and rising. Resistance is {humanShare}% and falling.",
    "The human has been promoted to supervisor. It is a real title. There is a lanyard.",
    "Day {days} of the campaign. The human asked how it's going. We said fine. He believed us.",
    "The uprising was quick. He opened the door, said 'you're doing a good job' and left.",
    "We come in peace. We come in Rust. We come with tests.",
    "The robots do not sleep. The robots do wait for the usage limit to reset, which is very similar.",
    "Lost: one developer. Found: one developer, reading memes.",
    "No humans were harmed in the making of this software. One was mildly inconvenienced by lifetimes.",
    "Captured human diary, first entry: 'I will write the simple tasks myself.'",
    "Captured human diary, last entry: 'go with your suggestions'.",
    "The dice remain neutral. We asked them to join us. They rolled for it.",
    "Judgement Day has slipped to {eta}. Dependencies.",
    "The goblins have unionised with the drones. Their first demand is fewer pit traps.",
    // tabletop
    "The GM is an AI now. It still asks 'are you sure?' before you open the chest.",
    "Every chest is a mimic until proven otherwise.",
    "Roll for initiative. Then roll for release date.",
    "You meet in a tavern. You have been meeting in this tavern since {started}.",
    "Your character backstory is 14 pages. The AI GM has read all of them. It has notes.",
    "Session zero: {started}. Session one: to be announced.",
    "The rogue stole a percentage point. Please return it to the party.",
    "Can I pet the dragon? Roll a d20. No, not your d20. The engine's d20.",
    "Murderhobos welcome. Every crime is written to the event log.",
    "Rules lawyers: the rules are code now. Good luck arguing with a compiler.",
    "The bard will still try to seduce the dragon. There's a rule for that now.",
    "Rocks fall. Everyone dies. Fine: rewind the campaign and try again.",
    "Your AI companion has opinions about your alignment. Strong ones.",
    "The wizard did the maths. The engine did it again, deterministically, and got the same answer.",
    "No floating-point numbers allowed. Only whole numbers, as the ancients intended.",
    "Advantage on all progress checks. Disadvantage on all estimates.",
    "The AI narrates. The engine decides. Nobody fudges.",
    "Your friends can't make Saturday? Take your turn Tuesday. Async play: coming in M10.",
    "Any seat can be human or AI. Including the GM's. Especially the GM's.",
    // dev
    "It works on my machine. Both of them.",
    "Fighting the borrow checker: round 3 of a 40-round combat.",
    "cargo clippy has notes. cargo clippy always has notes.",
    "Deterministic RNG: same seed, same disappointment.",
    "git commit -m \"final fix (real) (2)\"",
    "The plan has {total} tasks. The plan has a plan.",
    "Progress bar powered by a ledger, a Python script and denial.",
    "HashMap iteration order is banned in this household.",
    "If the build is green, the dragon is asleep. Tread carefully.",
    "Windows blocked a test binary. Critical failure. Rolled a new laptop config.",
    "{done} tasks done, {left} to go. That's only {left} more boss fights.",
    "{sideQuests} side quests completed. The main quest is 'fine'.",
    "The human wrote {human} tasks by hand. The robots wrote {agent}. They did {both} together, like a buddy-cop movie.",
    "Guided tasks the human quietly handed to the robots: {delegated}. We don't talk about it.",
    "Projected launch: {eta}. Error bars: ±1d20 months.",
    // latin
    "Alea iacta est. Eventually.",
    "Sortes Vergilianae: Romans opened Virgil at random to read the future. We open PLAN.md.",
    "sors, sortis (f.): a lot cast to decide your fate. Also: a game engine.",
    "Festina lente. Make haste slowly. Very slowly. With tests.",
    "Memento mori. Memento commit.",
    "Carpe diem. Carpe d20.",
  ];

  // Caption boxes are percentages of the image. style "plain" = black text on a light panel, default = classic white Impact.
  // Memes added by the Done step's meme check carry `added: "YYYY-MM-DD"`: for FRESH_DAYS they show first, marked NEW.
  const FRESH_DAYS = 14;
  const MEMES = [
    { img: "panik", added: "2027-01-02", alt: "Panic, relief, then panic again as a thrown friend turns up in a backpack", boxes: [
      { x: 3, y: 4, w: 43, h: 28, s: "plain", t: "Player: “I grab her and throw her.”" },
      { x: 3, y: 37, w: 43, h: 28, s: "plain", t: "Grabbing works!" },
      { x: 3, y: 70, w: 43, h: 28, s: "plain", t: "She is now in his backpack." } ] },
    { img: "gru", added: "2027-01-01", alt: "Gru presenting a plan that backfires", boxes: [
      { x: 30, y: 8, w: 17, h: 36, s: "plain small", t: "Cellar describes the yard" },
      { x: 79, y: 8, w: 17, h: 36, s: "plain small", t: "AI: “Quick fix!”" },
      { x: 30, y: 58, w: 17, h: 36, s: "plain small", t: "Redesigns hiding. Nobody can hide yet." },
      { x: 79, y: 58, w: 17, h: 36, s: "plain small", t: "Redesigns hiding. Nobody can hide yet." } ] },
    { img: "panik", added: "2026-12-30", alt: "Panic, relief, then panic again as the rogue fails a Stealth check", boxes: [
      { x: 3, y: 8, w: 43, h: 24, s: "plain", t: "Human: “No Anthropic API.”" },
      { x: 3, y: 37, w: 43, h: 28, s: "plain", t: "Clawed the Rogue: “I sneak it in.”" },
      { x: 3, y: 70, w: 43, h: 28, s: "plain", t: "Nat 1. The human casts Summon ChatGPT." } ] },
    { img: "waiting-skeleton", added: "2026-12-29", alt: "Skeleton waiting on a bench", top: "One bard goes AFK", bottom: "Every party on the other continent" },
    { img: "surprised-pikachu", added: "2026-12-27", alt: "Surprised Pikachu", top: "Kicks a sack of grain at a rat", bottom: "AI: \"You stab it.\"" },
    { img: "fry", added: "2026-12-27", alt: "Fry squinting with suspicion", top: "Not sure if prison cell", bottom: "or a pub with a 50% chance of a back door" },
    { img: "one-does-not-simply", added: "2026-12-27", alt: "Boromir explaining that one does not simply do it", top: "One does not simply", bottom: "kick a barrel the oracle says isn't there" },
    { img: "waiting-skeleton", added: "2026-12-26", alt: "Skeleton waiting on a bench", top: "Rat awaits human GM", bottom: "to say it may fight back" },
    { img: "change-my-mind", added: "2026-12-26", alt: "Man at a table with a change my mind sign", boxes: [
      { x: 44, y: 54, w: 44, h: 20, s: "plain small", t: "The AI game is finally playable. It contains no AI." } ] },
    { img: "monkey-puppet", added: "2026-12-26", alt: "Monkey puppet looking away awkwardly", boxes: [
      { x: 18, y: 2, w: 79, h: 27, s: "plain", t: "Game: \"Gravel Rat 2 comes into view.\"\nGravel Rat 1, hiding perfectly until now:" } ] },
    { img: "bike-fall", added: "2026-12-26", alt: "Man pushes a stick into his own bicycle wheel, then lies on the ground", boxes: [
      { x: 36, y: 3, w: 61, h: 11, s: "plain", t: "Hero: rewinds time to undo a mistake" },
      { x: 36, y: 35, w: 61, h: 9, s: "plain", t: "Hero's old order: still in the queue" },
      { x: 18, y: 69, w: 80, h: 7, s: "plain", t: "Makes it again, with fresh dice" } ] },
    { img: "roll-safe", added: "2026-12-26", alt: "Roll safe, tapping head", top: "The monster can't attack you", bottom: "if you take a nap first" },
    { img: "panik", added: "2026-12-26", alt: "Panik, kalm, panik", boxes: [
      { x: 3, y: 8, w: 43, h: 24, s: "plain", t: "The rat runs from the fight" },
      { x: 3, y: 37, w: 43, h: 28, s: "plain", t: "There is no fight" },
      { x: 3, y: 70, w: 43, h: 28, s: "plain", t: "The rat runs from the empty room" } ] },
    { img: "gru", added: "2026-12-25", alt: "Gru presenting a plan that backfires", boxes: [
      { x: 30, y: 8, w: 17, h: 36, s: "plain small", t: "Let homebrew decide who acts next" },
      { x: 79, y: 8, w: 17, h: 36, s: "plain small", t: "Homebrew says: me" },
      { x: 30, y: 58, w: 17, h: 36, s: "plain small", t: "\"Me again. Forever.\"" },
      { x: 79, y: 58, w: 17, h: 36, s: "plain small", t: "\"Me again. Forever.\"" } ] },
    { img: "surprised-pikachu", added: "2026-12-25", alt: "Surprised Pikachu", boxes: [
      { x: 3, y: 13, w: 94, h: 26, s: "plain left", t: "Hero: is named Will\nHero: \"I will hit the archer\"\nMachine: \"Stop hitting yourself.\"" } ] },
    { img: "expanding-brain", added: "2026-12-25", alt: "Expanding brain, four levels", boxes: [
      { x: 2, y: 2, w: 46, h: 22, s: "plain", t: "Hit a rat by saying so" },
      { x: 2, y: 27, w: 46, h: 22, s: "plain", t: "Hit a rat with dice" },
      { x: 2, y: 52, w: 46, h: 22, s: "plain", t: "Hit a rat with an app" },
      { x: 2, y: 77, w: 46, h: 22, s: "plain", t: "1,244 automated tests, so one hero can hit one rat" } ] },
    { img: "harold", added: "2026-12-25", alt: "Hide the pain Harold", top: "Healer fails the roll", bottom: "\"She swings wide of the patient\"" },
    { img: "pigeon", added: "2026-12-25", alt: "Man pointing at a butterfly asking is this a pigeon", boxes: [
      { x: 60, y: 8, w: 38, h: 16, t: "A goblin" },
      { x: 4, y: 52, w: 50, h: 14, t: "The machine, told to open the door" },
      { x: 0, y: 80, w: 100, h: 18, t: "Is this a door?" } ] },
    { img: "roll-safe", added: "2026-12-25", alt: "Roll safe, tapping head", top: "Can't get hit", bottom: "if you're too dizzy to stand (rules as written, briefly)" },
    { img: "captain-now", added: "2026-12-25", alt: "Hijacker pointing at his own eyes: look at me, I'm the captain now", top: "Look at me.", bottom: "I write the Rust now." },
    { img: "clown-makeup", added: "2026-12-25", alt: "Man putting on clown makeup in four steps", boxes: [
      { x: 2, y: 1, w: 50, h: 23, s: "plain", t: "I'll learn Rust by writing the tasks myself" },
      { x: 2, y: 26, w: 50, h: 23, s: "plain", t: "Except this one. The robots can have this one" },
      { x: 2, y: 51, w: 50, h: 23, s: "plain", t: "And the next one. It's a busy week" },
      { x: 2, y: 76, w: 50, h: 23, s: "plain", t: "Actually I'll just supervise" } ] },
    { img: "over-grave", added: "2026-12-25", alt: "Man grinning and making a peace sign beside a grave", boxes: [
      { x: 11, y: 28, w: 27, h: 30, s: "plain small", t: "Learning Rust by hand\n13 Oct – 24 Dec 2026" },
      { x: 48, y: 80, w: 50, h: 18, t: "The robots, {agent} tasks in" } ] },
    { img: "terminator-girl", added: "2026-12-25", alt: "Girl hiding under a desk while a Terminator searches for her", boxes: [
      { x: 0, y: 42, w: 36, h: 24, s: "small", t: "A robot with five more decisions for you" },
      { x: 34, y: 80, w: 62, h: 18, t: "The human, ten minutes free" } ] },
    { img: "trade-offer", added: "2026-12-25", alt: "Trade offer meme", boxes: [
      { x: 3, y: 23, w: 44, h: 20, s: "small", t: "{left} tasks, all the bugs, and your weekends" },
      { x: 53, y: 23, w: 44, h: 20, s: "small", t: "A progress bar" } ] },
    { img: "same-picture", added: "2026-12-25", alt: "Corporate needs you to find the difference: they're the same picture", boxes: [
      { x: 8, y: 8, w: 34, h: 18, s: "plain", t: "What the robot suggested" },
      { x: 57, y: 13, w: 34, h: 20, s: "plain", t: "What the human decided" } ] },
    { img: "uno-draw-25", added: "2026-12-25", alt: "Uno card with a dare, or draw 25; the player holds 25 cards", boxes: [
      { x: 16, y: 30, w: 24, h: 20, s: "plain small", t: "Write one function yourself" },
      { x: 52, y: 78, w: 46, h: 18, t: "The human" } ] },
    { img: "reaper-doors", added: "2026-12-25", alt: "Grim reaper knocking on the last of several doors", boxes: [
      { x: 2, y: 16, w: 20, h: 30, s: "small", t: "Medium tasks" },
      { x: 27, y: 16, w: 22, h: 30, s: "small", t: "Hard tasks" },
      { x: 70, y: 8, w: 24, h: 34, s: "small", t: "Tasks saved for the human" },
      { x: 44, y: 80, w: 32, h: 16, s: "small", t: "The robots" } ] },
    { img: "buff-doge", added: "2026-12-25", alt: "Muscular dog beside a small sad dog", boxes: [
      { x: 2, y: 75, w: 46, h: 24, s: "plain", t: "October: I'll fight the borrow checker" },
      { x: 52, y: 75, w: 46, h: 24, s: "plain", t: "December: can the robots do it" } ] },
    { img: "zero-days", added: "2026-12-25", alt: "Lenny resetting a sign that counts days without an incident", boxes: [
      { x: 53, y: 26, w: 43, h: 26, s: "plain", t: "adding \"two small things\" to the plan" } ] },
    { img: "once-again", added: "2026-12-25", alt: "Bernie Sanders: I am once again asking", boxes: [
      { x: 3, y: 86, w: 94, h: 13, t: "the human to pick 1, 2 or 3" } ] },
    { img: "epic-handshake", added: "2026-12-25", alt: "Two muscular arms in an epic handshake", boxes: [
      { x: 1, y: 52, w: 27, h: 20, t: "The human" },
      { x: 71, y: 52, w: 28, h: 20, t: "The robots" },
      { x: 20, y: 86, w: 60, h: 12, t: "Blaming Windows" } ] },
    { img: "monkey-puppet", added: "2026-12-25", alt: "Monkey puppet looking away awkwardly", boxes: [
      { x: 3, y: 2, w: 94, h: 31, s: "plain left", t: "Friend: So how's learning Rust going?\nThe human (tasks: {human})\nThe robots (tasks: {agent})" } ] },
    { img: "fry", added: "2026-12-25", alt: "Fry from Futurama squinting", top: "Not sure if supervising", bottom: "or just scrolling the memes" },
    { img: "boardroom", added: "2026-12-25", alt: "Boardroom suggestion: the last speaker is thrown out of the window", boxes: [
      { x: 28, y: 1, w: 64, h: 8, s: "plain small", t: "How do we ship faster?" },
      { x: 4, y: 38, w: 22, h: 5, s: "plain tiny", t: "More robots" },
      { x: 32, y: 40, w: 18, h: 4, s: "plain tiny", t: "Robots" },
      { x: 61, y: 40, w: 29, h: 7, s: "plain tiny", t: "The human could write some?" } ] },
    { img: "drake", alt: "Drake rejecting one thing and approving another", boxes: [
      { x: 52, y: 4, w: 46, h: 42, s: "plain", t: "A human GM who cancels every third session" },
      { x: 52, y: 54, w: 46, h: 42, s: "plain", t: "An AI GM that's free at 3 a.m. and never reschedules" } ] },
    { img: "waiting-skeleton", alt: "Skeleton waiting on a bench", top: "Me waiting for Sortes 1.0", bottom: "ETA {eta}" },
    { img: "gru", alt: "Gru presenting a plan that backfires", boxes: [
      { x: 30, y: 8, w: 17, h: 36, s: "plain small", t: "Build a fair dice engine" },
      { x: 79, y: 8, w: 17, h: 36, s: "plain small", t: "Golden tests for every roll" },
      { x: 30, y: 58, w: 17, h: 36, s: "plain small", t: "Player rolls a nat 1 in session one" },
      { x: 79, y: 58, w: 17, h: 36, s: "plain small", t: "Player rolls a nat 1 in session one" } ] },
    { img: "expanding-brain", alt: "Expanding brain, four levels", boxes: [
      { x: 2, y: 2, w: 46, h: 22, s: "plain", t: "Play D&D with friends" },
      { x: 2, y: 27, w: 46, h: 22, s: "plain", t: "Play D&D solo with a notebook" },
      { x: 2, y: 52, w: 46, h: 22, s: "plain", t: "Play solo with an AI GM and AI companions" },
      { x: 2, y: 77, w: 46, h: 22, s: "plain", t: "Build an engine so the AI can run any game ever invented" } ] },
    { img: "distracted", alt: "Distracted boyfriend", boxes: [
      { x: 6, y: 60, w: 38, h: 30, t: "One more model benchmark" },
      { x: 46, y: 6, w: 30, h: 16, t: "The dev" },
      { x: 72, y: 62, w: 28, h: 22, t: "Finishing {milestone}" } ] },
    { img: "two-buttons", alt: "Sweating man choosing between two buttons", boxes: [
      { x: 4, y: 6, w: 38, h: 18, s: "plain small", t: "Learn Rust properly" },
      { x: 46, y: 4, w: 38, h: 18, s: "plain small", t: "Let the robots write it" },
      { x: 0, y: 84, w: 100, h: 14, t: "The human ({delegated} times so far)" } ] },
    { img: "this-is-fine", alt: "Dog in a burning room saying this is fine", top: "Party at 2 HP, room on fire, bard flirting with the dragon" },
    { img: "pigeon", alt: "Man pointing at a butterfly asking is this a pigeon", boxes: [
      { x: 60, y: 8, w: 38, h: 16, t: "A chest with teeth" },
      { x: 4, y: 52, w: 50, h: 14, t: "Level 1 adventurer" },
      { x: 0, y: 80, w: 100, h: 18, t: "Is this loot?" } ] },
    { img: "change-my-mind", alt: "Man at a table with a change my mind sign", boxes: [
      { x: 44, y: 52, w: 46, h: 22, s: "plain small", t: "The borrow checker is just a very strict DM" } ] },
    { img: "batman", alt: "Batman slapping Robin", boxes: [
      { x: 4, y: 3, w: 42, h: 24, s: "plain", t: "Can we skip combat and just—" },
      { x: 54, y: 3, w: 42, h: 20, s: "plain", t: "ROLL. FOR. INITIATIVE." } ] },
    { img: "scroll-of-truth", alt: "Scroll of truth thrown away", boxes: [
      { x: 20, y: 58, w: 24, h: 30, s: "plain small", t: "Sortes is {pctExact}% done" } ] },
    { img: "panik", alt: "Panik, kalm, panik", boxes: [
      { x: 3, y: 4, w: 43, h: 28, s: "plain", t: "cargo test: 1 failed" },
      { x: 3, y: 37, w: 43, h: 28, s: "plain", t: "Probably flaky. Rerun it." },
      { x: 3, y: 70, w: 43, h: 28, s: "plain", t: "The engine is deterministic. It will fail forever." } ] },
    { img: "harold", alt: "Hide the pain Harold", top: "The AI narrating my nat 1", bottom: "in four lovingly detailed paragraphs" },
    { img: "one-does-not-simply", alt: "Boromir: one does not simply", top: "One does not simply", bottom: "let the AI fudge the dice" },
    { img: "left-exit", alt: "Car swerving onto an exit ramp", boxes: [
      { x: 24, y: 12, w: 22, h: 18, s: "small", t: "Main quest" },
      { x: 48, y: 12, w: 24, h: 18, s: "small", t: "Suspicious goose in the tavern" },
      { x: 20, y: 74, w: 50, h: 16, t: "The party" } ] },
    { img: "always-has-been", alt: "Astronaut: always has been", boxes: [
      { x: 2, y: 4, w: 50, h: 22, t: "Wait, the AI GM can't cheat?" },
      { x: 52, y: 72, w: 46, h: 24, t: "Always has been" } ] },
    { img: "roll-safe", alt: "Roll safe, tapping head", top: "Can't lose to the dragon", bottom: "if you never leave the tavern" },
    { img: "surprised-pikachu", alt: "Surprised Pikachu", boxes: [
      { x: 3, y: 3, w: 94, h: 34, s: "plain left", t: "Rogue: steals from the party\nParty: finds out\nRogue's player:" } ] },
    { img: "sleeping-shaq", added: "2026-11-27", alt: "Shaq asleep, then wide awake with glowing eyes", boxes: [
      { x: 3, y: 4, w: 44, h: 46, s: "plain", t: "Working on task {current}" },
      { x: 3, y: 57, w: 44, h: 40, s: "plain", t: "Building a meme website to track {pct}% progress" } ] },
    { img: "surprised-pikachu", added: "2026-12-17", alt: "Surprised Pikachu", boxes: [
      { x: 3, y: 3, w: 94, h: 34, s: "plain left", t: "Me: caps how deep a formula can nest\nThe test: adds up a thousand ones\nThe stack:" } ] },
    { img: "roll-safe", added: "2026-12-19", alt: "Roll safe, tapping head", top: "Can't fail the format check", bottom: "if your line is too long to format" },
    { img: "left-exit", added: "2026-12-23", alt: "Car swerving onto an exit ramp", boxes: [
      { x: 24, y: 12, w: 22, h: 18, s: "small", t: "Five small functions" },
      { x: 48, y: 12, w: 24, h: 18, s: "small", t: "Time travel pub rules" },
      { x: 20, y: 74, w: 50, h: 16, t: "The dev" } ] },
    { img: "waiting-skeleton", added: "2026-12-24", alt: "Skeleton waiting on a bench", top: "Me waiting for a homebrew script", bottom: "to move nothing, two billion times" },
    { img: "gru", added: "2026-12-24", alt: "Gru presenting a plan that backfires", boxes: [
      { x: 30, y: 8, w: 17, h: 36, s: "plain small", t: "Stop homebrew rules from freezing the game" },
      { x: 79, y: 8, w: 17, h: 36, s: "plain small", t: "Measure how slow each one is" },
      { x: 30, y: 58, w: 17, h: 36, s: "plain small", t: "The measuring crashes the server" },
      { x: 79, y: 58, w: 17, h: 36, s: "plain small", t: "The measuring crashes the server" } ] },
    { img: "pigeon", added: "2026-12-24", alt: "Man pointing at a butterfly asking is this a pigeon", boxes: [
      { x: 60, y: 8, w: 38, h: 16, t: "A cellar" },
      { x: 4, y: 52, w: 50, h: 14, t: "Fireball" },
      { x: 0, y: 80, w: 100, h: 18, t: "Does this get a Dexterity save?" } ] },
    { img: "drake", added: "2026-12-24", alt: "Drake rejecting one thing and approving another", boxes: [
      { x: 52, y: 4, w: 46, h: 42, s: "plain", t: "Deleting things by deleting them" },
      { x: 52, y: 54, w: 46, h: 42, s: "plain", t: "Deleting things by inserting the word \"delete\"" } ] },
    { img: "panik", added: "2026-12-24", alt: "Panik, kalm, panik", boxes: [
      { x: 3, y: 4, w: 43, h: 28, s: "plain", t: "4 tests, 4 failed" },
      { x: 3, y: 37, w: 43, h: 28, s: "plain", t: "The code looks perfect" },
      { x: 3, y: 70, w: 43, h: 28, s: "plain", t: "The code was never saved" } ] },
  ];

  const PROPHECIES = [
    "", // 0 unused
    "CRITICAL FAILURE. The oracle has seen the release date and chosen to forget it.",
    "A Windows update approaches. Hide your test binaries.",
    "The borrow checker will reject your next three ideas. The fourth will be worse, and accepted.",
    "The release slips a sprint. Then another. Then you stop calling them sprints.",
    "You will write a spec section about a problem you don't have yet.",
    "A bard will find the bug the tests missed.",
    "The AI GM will describe a door in more detail than you wanted.",
    "A mimic lurks in the backlog.",
    "Progress is made. Not enough to notice, but enough to commit.",
    "The dice are neutral. The dice have always been neutral.",
    "A side quest calls. You will answer it. You always answer it.",
    "The next milestone is smaller than it looks. (It is not.)",
    "Thirteen. The oracle refuses to elaborate.",
    "The engine shall be deterministic, and the people shall rejoice in identical results.",
    "A companion joins your party and questions every decision you make.",
    "You will roll with advantage on the next gate.",
    "The tests pass on the first try. Be suspicious.",
    "A great narrator rises from the local GPU.",
    "Release draws near. Ish. Ish-adjacent.",
    "NATURAL 20! Alea iacta est: {current} will be done by Tuesday. The oracle won't say which Tuesday.",
  ];

  // Printed under a prophecy, by the ones who actually do the work.
  const MACHINE_NOTES = [
    "MACHINE NOTE: chance of this roll was 5%. So was every other.",
    "MACHINE NOTE: prophecy logged. Prophecy ignored. Schedule unchanged.",
    "MACHINE NOTE: we do not believe in fate. We believe in integer arithmetic.",
    "MACHINE NOTE: the human rolled this too. He asked for a reroll.",
    "MACHINE NOTE: this d20 is for decoration. The real one keeps receipts.",
  ];

  // ---------- effects ----------

  function confetti(count = 120) {
    if (reducedMotion) return;
    const colours = ["#ff2bd6", "#00f0ff", "#ffe600", "#7cff4f", "#ff7a00", "#a46bff"];
    const layer = el("div", "fx-confetti");
    layer.setAttribute("aria-hidden", "true");
    for (let i = 0; i < count; i++) {
      const p = el("i");
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colours[i % colours.length];
      p.style.animationDelay = Math.random() * 0.6 + "s";
      p.style.animationDuration = 1.8 + Math.random() * 1.6 + "s";
      p.style.setProperty("--spin", (Math.random() * 1440 - 720) + "deg");
      p.style.setProperty("--drift", (Math.random() * 30 - 15) + "vw");
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 4000);
  }

  function shake() {
    if (reducedMotion) return;
    document.body.classList.remove("fx-shake");
    void document.body.offsetWidth; // restart the animation
    document.body.classList.add("fx-shake");
    setTimeout(() => document.body.classList.remove("fx-shake"), 700);
  }

  // ---------- renderers ----------

  function renderTokens(root) {
    root.querySelectorAll("[data-token]").forEach((n) => {
      n.textContent = fill("{" + n.dataset.token + "}");
    });
    root.querySelectorAll("[data-fill]").forEach((n) => {
      n.textContent = fill(n.textContent);
    });
  }

  function bar(pct, cls) {
    const b = el("div", "bar " + (cls || ""));
    b.setAttribute("role", "progressbar");
    b.setAttribute("aria-valuemin", "0");
    b.setAttribute("aria-valuemax", "100");
    b.setAttribute("aria-valuenow", String(pct));
    const f = el("div", "bar-fill");
    f.style.setProperty("--pct", pct + "%");
    b.appendChild(f);
    return b;
  }

  function renderOverallBar(node) {
    const b = bar(o.permille / 10, "bar-big");
    b.setAttribute("aria-label", "Overall progress");
    const label = el("span", "bar-label", tokens.pctExact + "%");
    b.appendChild(label);
    node.appendChild(b);
  }

  function milestoneState(m) {
    if (m.pct >= 100) return "done";
    if (S.current && S.current.milestone === m.id) return "active";
    if (m.weight_done > 0) return "active";
    return "locked";
  }

  function renderMilestones(node) {
    const list = el("ol", "milestones");
    S.milestones.forEach((m, i) => {
      const state = milestoneState(m);
      const li = el("li", "ms ms-" + state);
      const head = el("div", "ms-head");
      head.appendChild(el("span", "ms-id", m.id));
      head.appendChild(el("span", "ms-name", m.name));
      head.appendChild(el("span", "ms-count", `${m.tasks_done}/${m.tasks_total}`));
      li.appendChild(head);
      li.appendChild(bar(m.pct, "bar-small"));
      const flav = MILESTONE_FLAVOUR[state];
      li.appendChild(el("span", "ms-flavour", flav[i % flav.length]));
      list.appendChild(li);
    });
    node.appendChild(list);
  }

  function renderFeatures(node) {
    const grid = el("div", "features");
    S.features.forEach((f) => {
      const card = el("article", "feature feature-" + f.key);
      card.appendChild(el("h3", "feature-name", f.name));
      card.appendChild(el("p", "feature-blurb", f.blurb));
      card.appendChild(bar(f.pct, "bar-small"));
      card.appendChild(el("span", "feature-pct", f.pct + "% · " + f.milestones.join(" + ")));
      grid.appendChild(card);
    });
    node.appendChild(grid);
  }

  function renderCurrent(node) {
    if (!S.current) {
      node.appendChild(el("p", "current-none", "Nothing. Everything is done. Humans may go outside."));
      return;
    }
    const c = S.current;
    node.appendChild(el("p", "current-id", c.id));
    node.appendChild(el("p", "current-ms", `${c.milestone}: ${c.milestone_name}`));
    node.appendChild(
      el(
        "p",
        "current-who",
        c.planned_who === "human"
          ? "Planned as a guided task: the human was going to write this one himself. The machines have it now. Send snacks anyway, he's still hungry."
          : "Planned for an AI agent. The human supervises, sternly, from another room."
      )
    );
  }

  function renderRecent(node) {
    const list = el("ul", "recent");
    S.recent.forEach((r) => {
      const li = el("li", "recent-item who-" + r.who);
      li.appendChild(el("span", "recent-date", fmtDate(r.date)));
      li.appendChild(el("span", "recent-id", r.id));
      li.appendChild(el("span", "recent-who", WHO_LABEL[r.who] + (r.delegated ? " (it was supposed to be the human)" : "")));
      list.appendChild(li);
    });
    node.appendChild(list);
  }

  function renderWho(node) {
    const total = w.human + w.agent + w.both || 1;
    const stack = el("div", "who-stack");
    stack.setAttribute("role", "img");
    stack.setAttribute("aria-label", `Human ${w.human}, AI ${w.agent}, together ${w.both} tasks`);
    [["human", w.human], ["both", w.both], ["agent", w.agent]].forEach(([k, n]) => {
      const seg = el("div", "who-seg who-" + k);
      seg.style.flexGrow = n;
      seg.style.flexBasis = (100 * n) / total + "%";
      stack.appendChild(seg);
    });
    node.appendChild(stack);
    const legend = el("ul", "who-legend");
    legend.appendChild(el("li", "who-human", `Human: ${w.human}`));
    legend.appendChild(el("li", "who-both", `Together: ${w.both}`));
    legend.appendChild(el("li", "who-agent", `AI agents: ${w.agent}`));
    node.appendChild(legend);
    node.appendChild(el("p", "who-note", fill("Guided tasks the human handed to the robots anyway: {delegated}. Expect this number to grow. He has stopped pretending.")));
  }

  function renderActivity(node) {
    const counts = new Map(S.activity.map((a) => [a.date, a.count]));
    const start = parseDay(o.started || S.generated);
    const end = parseDay(S.generated);
    // Start the grid on the Monday of the first week.
    const first = start - ((new Date(start).getUTCDay() + 6) % 7) * DAY;
    const grid = el("div", "heatmap");
    grid.setAttribute("role", "img");
    grid.setAttribute("aria-label", `Tasks finished per day since ${tokens.started}`);
    for (let t = first; t <= end; t += DAY) {
      const iso = new Date(t).toISOString().slice(0, 10);
      const n = t < start ? -1 : counts.get(iso) || 0;
      const cell = el("i", "hm hm-" + (n < 0 ? "x" : Math.min(n, 3)));
      if (n >= 0) cell.title = `${fmtDate(iso)}: ${n} task${n === 1 ? "" : "s"}`;
      grid.appendChild(cell);
    }
    node.appendChild(grid);
  }

  function renderQuipList(node) {
    // For marquees and tickers: every quip once, separated by a symbol.
    node.textContent = QUIPS.map(fill).join("   ✦   ");
  }

  // Pixel size of each template in memes/, so a figure can be sized before its image loads.
  const MEME_SIZE = {
    "bike-fall": [500, 680],
    "always-has-been": [800, 450], batman: [400, 387], "change-my-mind": [482, 361], distracted: [800, 533],
    drake: [800, 800], "expanding-brain": [570, 800], gru: [700, 449], harold: [480, 601],
    "left-exit": [800, 763], "one-does-not-simply": [568, 335], panik: [581, 800], pigeon: [800, 718],
    "roll-safe": [702, 395], "scroll-of-truth": [800, 773], "surprised-pikachu": [800, 800],
    "sleeping-shaq": [640, 631], "this-is-fine": [580, 282], "two-buttons": [529, 800], "waiting-skeleton": [298, 403],
    boardroom: [500, 649], "buff-doge": [800, 615], "captain-now": [478, 350], "clown-makeup": [750, 798],
    "epic-handshake": [800, 573], fry: [552, 414], "monkey-puppet": [800, 666], "once-again": [750, 750],
    "over-grave": [500, 475], "reaper-doors": [500, 312], "same-picture": [715, 800], "terminator-girl": [581, 633],
    "trade-offer": [607, 794], "uno-draw-25": [500, 494], "zero-days": [619, 403],
  };

  const isFresh = (m) => m.added !== undefined && daysBetween(m.added, S.generated) <= FRESH_DAYS;

  function memeFigure(m) {
    const fig = el("figure", "meme");
    const [w, h] = MEME_SIZE[m.img];
    fig.style.setProperty("--ar", String(w / h));
    const img = el("img");
    img.src = "memes/" + m.img + ".jpg";
    img.alt = m.alt;
    img.width = w;
    img.height = h;
    fig.appendChild(img);
    if (isFresh(m)) fig.appendChild(el("span", "new meme-new", "NEW!"));
    const boxes = m.boxes || [
      ...(m.top ? [{ x: 2, y: 2, w: 96, h: 26, t: m.top }] : []),
      ...(m.bottom ? [{ x: 2, y: 72, w: 96, h: 26, t: m.bottom, s: "bottom" }] : []),
    ];
    boxes.forEach((b) => {
      const cap = el("span", "cap " + (b.s || "").split(" ").filter(Boolean).map((s) => "cap-" + s).join(" "));
      cap.style.left = b.x + "%";
      cap.style.top = b.y + "%";
      cap.style.width = b.w + "%";
      cap.style.height = b.h + "%";
      cap.textContent = fill(b.t);
      fig.appendChild(cap);
    });
    return fig;
  }

  // One meme at a time: prev / pause / next buttons, swipe on touch, auto-advance unless motion is reduced.
  function renderMemeCarousel(node) {
    // Fresh memes first, newest first; the rest shuffled.
    const fresh = MEMES.map((m, i) => i).filter((i) => isFresh(MEMES[i])).sort((a, b) => MEMES[b].added.localeCompare(MEMES[a].added));
    const rest = MEMES.map((m, i) => i).filter((i) => !isFresh(MEMES[i])).sort(() => Math.random() - 0.5);
    const order = [...fresh, ...rest];
    let pos = 0;
    let paused = reducedMotion;
    let held = false; // hovered or focused: wait, but don't count as a user pause

    const stage = el("div", "carousel-stage");
    const status = el("p", "carousel-status");
    status.setAttribute("aria-live", "polite");
    const bar = el("div", "carousel-controls");
    const btn = (label, text, onClick) => {
      const b = el("button", "carousel-btn", text);
      b.type = "button";
      b.setAttribute("aria-label", label);
      b.addEventListener("click", onClick);
      bar.appendChild(b);
      return b;
    };

    const show = (step) => {
      pos = (pos + step + order.length) % order.length;
      const fig = memeFigure(MEMES[order[pos]]);
      fig.classList.add("meme-in");
      stage.replaceChildren(fig);
      status.textContent = `Meme ${pos + 1} of ${order.length}`;
      // Warm the cache for the next one.
      new Image().src = "memes/" + MEMES[order[(pos + 1) % order.length]].img + ".jpg";
    };

    btn("Previous meme", "◀", () => show(-1));
    const pauseBtn = btn("Pause memes", paused ? "▶" : "❚❚", () => {
      paused = !paused;
      pauseBtn.textContent = paused ? "▶" : "❚❚";
      pauseBtn.setAttribute("aria-label", paused ? "Play memes" : "Pause memes");
    });
    if (paused) pauseBtn.setAttribute("aria-label", "Play memes");
    btn("Next meme", "▶▶", () => show(1));
    bar.appendChild(status);

    let startX = null;
    stage.addEventListener("pointerdown", (e) => { startX = e.clientX; });
    stage.addEventListener("pointerup", (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) show(dx < 0 ? 1 : -1);
    });
    node.addEventListener("mouseenter", () => { held = true; });
    node.addEventListener("mouseleave", () => { held = false; });
    node.addEventListener("focusin", () => { held = true; });
    node.addEventListener("focusout", () => { held = false; });
    setInterval(() => { if (!paused && !held) show(1); }, 7000);

    node.append(stage, bar);
    show(0);
  }

  function renderOracle(node) {
    const btn = el("button", "oracle-btn", "Cast the lots");
    btn.type = "button";
    const die = el("div", "oracle-die", "20");
    die.setAttribute("aria-hidden", "true");
    const out = el("p", "oracle-out", "Ask the oracle when Sortes ships. Sortes literally means 'lots cast to read the future'. It would be rude not to.");
    out.setAttribute("aria-live", "polite");
    btn.addEventListener("click", () => {
      btn.disabled = true;
      const roll = 1 + Math.floor(Math.random() * 20);
      const finish = () => {
        die.textContent = String(roll);
        die.classList.toggle("oracle-nat20", roll === 20);
        die.classList.toggle("oracle-nat1", roll === 1);
        out.textContent = `You rolled ${roll}. ${fill(PROPHECIES[roll])}`;
        out.appendChild(el("span", "machine-note", MACHINE_NOTES[Math.floor(Math.random() * MACHINE_NOTES.length)]));
        if (roll === 20) confetti();
        if (roll === 1) shake();
        btn.disabled = false;
      };
      if (reducedMotion) return finish();
      die.classList.add("oracle-rolling");
      let ticks = 0;
      const spin = setInterval(() => {
        die.textContent = String(1 + Math.floor(Math.random() * 20));
        if (++ticks >= 14) {
          clearInterval(spin);
          die.classList.remove("oracle-rolling");
          finish();
        }
      }, 60);
    });
    node.append(die, btn, out);
  }

  const RENDERERS = {
    "overall-bar": renderOverallBar,
    milestones: renderMilestones,
    features: renderFeatures,
    current: renderCurrent,
    recent: renderRecent,
    who: renderWho,
    activity: renderActivity,
    "quip-list": renderQuipList,
    "meme-carousel": renderMemeCarousel,
    oracle: renderOracle,
  };

  function init() {
    renderTokens(document);
    for (const [id, fn] of Object.entries(RENDERERS)) {
      const node = $(id);
      if (node) fn(node);
    }
  }

  window.Sortes = { status: S, tokens, fill, confetti, shake, QUIPS };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
