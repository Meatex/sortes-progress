window.SORTES_STATUS = {
  "generated": "2026-12-27",
  "overall": {
    "pct": 32,
    "permille": 326,
    "weight_done": 120,
    "weight_total": 368,
    "tasks_done": 86,
    "tasks_total": 228,
    "side_quests": 31,
    "started": "2026-10-13",
    "eta": "2027-05-31"
  },
  "who": {
    "human": 13,
    "agent": 69,
    "both": 4,
    "delegated": 14
  },
  "current": {
    "id": "M2.1",
    "milestone": "M2",
    "milestone_name": "AI narrator, memory, debug core",
    "planned_who": "agent"
  },
  "milestones": [
    {
      "id": "P0",
      "name": "setup",
      "tasks_total": 9,
      "tasks_done": 9,
      "weight_total": 9,
      "weight_done": 9,
      "pct": 100
    },
    {
      "id": "M0",
      "name": "walking skeleton",
      "tasks_total": 15,
      "tasks_done": 15,
      "weight_total": 15,
      "weight_done": 15,
      "pct": 100
    },
    {
      "id": "M1a",
      "name": "engine core and toy ruleset, playable loop (no AI)",
      "tasks_total": 52,
      "tasks_done": 52,
      "weight_total": 84,
      "weight_done": 84,
      "pct": 100
    },
    {
      "id": "M1b",
      "name": "fate engine and pacing (no AI)",
      "tasks_total": 10,
      "tasks_done": 10,
      "weight_total": 12,
      "weight_done": 12,
      "pct": 100
    },
    {
      "id": "M2",
      "name": "AI narrator, memory, debug core",
      "tasks_total": 31,
      "tasks_done": 0,
      "weight_total": 55,
      "weight_done": 0,
      "pct": 0
    },
    {
      "id": "M3",
      "name": "UI polish",
      "tasks_total": 11,
      "tasks_done": 0,
      "weight_total": 17,
      "weight_done": 0,
      "pct": 0
    },
    {
      "id": "M4",
      "name": "grid combat",
      "tasks_total": 9,
      "tasks_done": 0,
      "weight_total": 13,
      "weight_done": 0,
      "pct": 0
    },
    {
      "id": "M5",
      "name": "D&D 5e SRD (phases A–B)",
      "tasks_total": 14,
      "tasks_done": 0,
      "weight_total": 20,
      "weight_done": 0,
      "pct": 0
    },
    {
      "id": "M6",
      "name": "campaign story, companions, adventure packs",
      "tasks_total": 11,
      "tasks_done": 0,
      "weight_total": 17,
      "weight_done": 0,
      "pct": 0
    },
    {
      "id": "M6b",
      "name": "maps and travel",
      "tasks_total": 9,
      "tasks_done": 0,
      "weight_total": 19,
      "weight_done": 0,
      "pct": 0
    },
    {
      "id": "M7",
      "name": "management and AI rules authoring",
      "tasks_total": 11,
      "tasks_done": 0,
      "weight_total": 25,
      "weight_done": 0,
      "pct": 0
    },
    {
      "id": "M8",
      "name": "art, 5e phase C, packaging",
      "tasks_total": 10,
      "tasks_done": 0,
      "weight_total": 18,
      "weight_done": 0,
      "pct": 0
    },
    {
      "id": "M9",
      "name": "home-lab deployment",
      "tasks_total": 1,
      "tasks_done": 0,
      "weight_total": 1,
      "weight_done": 0,
      "pct": 0
    },
    {
      "id": "M10",
      "name": "multiplayer and long-delay play",
      "tasks_total": 23,
      "tasks_done": 0,
      "weight_total": 45,
      "weight_done": 0,
      "pct": 0
    },
    {
      "id": "M11",
      "name": "human-GM mode",
      "tasks_total": 8,
      "tasks_done": 0,
      "weight_total": 14,
      "weight_done": 0,
      "pct": 0
    },
    {
      "id": "M12",
      "name": "voice (text-to-speech)",
      "tasks_total": 4,
      "tasks_done": 0,
      "weight_total": 4,
      "weight_done": 0,
      "pct": 0
    }
  ],
  "features": [
    {
      "key": "engine",
      "name": "The Engine Decides",
      "blurb": "Every roll, rule and hit point lives in a deterministic Rust engine. The AI can't fudge your dice, however much it wants to.",
      "milestones": [
        "M0",
        "M1a",
        "M1b"
      ],
      "pct": 100
    },
    {
      "key": "narrator",
      "name": "The AI Narrates",
      "blurb": "An AI game master (local or cloud) describes what the engine decided, voices the NPCs and plans the campaign.",
      "milestones": [
        "M2"
      ],
      "pct": 0
    },
    {
      "key": "solo",
      "name": "Solo Adventures, AI Companions",
      "blurb": "Play a full tabletop campaign alone, with an AI GM and AI party members who have opinions about your choices.",
      "milestones": [
        "M6",
        "M6b"
      ],
      "pct": 0
    },
    {
      "key": "any-game",
      "name": "Any Game, Any Rules",
      "blurb": "Rulesets are packs. Tweak the rules, write your own, or invent an entirely new kind of game. D&D 5e SRD is the proof it works.",
      "milestones": [
        "M5",
        "M7"
      ],
      "pct": 0
    },
    {
      "key": "multiplayer",
      "name": "Multiplayer, Even Asynchronous",
      "blurb": "Any seat can be a human or an AI, GM included. Take your turn tonight; your friend takes theirs tomorrow.",
      "milestones": [
        "M10",
        "M11"
      ],
      "pct": 0
    }
  ],
  "recent": [
    {
      "id": "M1b.fix-2",
      "milestone": "M1b",
      "date": "2026-12-27",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1b.fix-1",
      "milestone": "M1b",
      "date": "2026-12-27",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.28",
      "milestone": "M1b",
      "date": "2026-12-27",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.27",
      "milestone": "M1b",
      "date": "2026-12-27",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.23",
      "milestone": "M1b",
      "date": "2026-12-27",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.22",
      "milestone": "M1b",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": true
    },
    {
      "id": "M1.42",
      "milestone": "M1b",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.21",
      "milestone": "M1b",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": true
    },
    {
      "id": "M1.20",
      "milestone": "M1b",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.18",
      "milestone": "M1b",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": true
    },
    {
      "id": "M1a.fix-4",
      "milestone": "M1a",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1a.fix-3",
      "milestone": "M1a",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": false
    }
  ],
  "activity": [
    {
      "date": "2026-10-13",
      "count": 3
    },
    {
      "date": "2026-10-15",
      "count": 3
    },
    {
      "date": "2026-10-27",
      "count": 1
    },
    {
      "date": "2026-11-02",
      "count": 3
    },
    {
      "date": "2026-11-04",
      "count": 2
    },
    {
      "date": "2026-11-05",
      "count": 3
    },
    {
      "date": "2026-11-06",
      "count": 3
    },
    {
      "date": "2026-11-12",
      "count": 3
    },
    {
      "date": "2026-11-22",
      "count": 2
    },
    {
      "date": "2026-11-25",
      "count": 3
    },
    {
      "date": "2026-11-26",
      "count": 3
    },
    {
      "date": "2026-12-17",
      "count": 3
    },
    {
      "date": "2026-12-19",
      "count": 1
    },
    {
      "date": "2026-12-23",
      "count": 2
    },
    {
      "date": "2026-12-24",
      "count": 10
    },
    {
      "date": "2026-12-25",
      "count": 19
    },
    {
      "date": "2026-12-26",
      "count": 17
    },
    {
      "date": "2026-12-27",
      "count": 5
    }
  ]
};
