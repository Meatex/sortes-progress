window.SORTES_STATUS = {
  "generated": "2026-12-17",
  "overall": {
    "pct": 9,
    "permille": 91,
    "weight_done": 30,
    "weight_total": 328,
    "tasks_done": 30,
    "tasks_total": 204,
    "side_quests": 21,
    "started": "2026-10-13",
    "eta": "2028-09-22"
  },
  "who": {
    "human": 9,
    "agent": 17,
    "both": 4,
    "delegated": 2
  },
  "current": {
    "id": "M1.35",
    "milestone": "M1a",
    "milestone_name": "engine core and toy ruleset, playable loop (no AI)",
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
      "tasks_total": 40,
      "tasks_done": 6,
      "weight_total": 64,
      "weight_done": 6,
      "pct": 9
    },
    {
      "id": "M1b",
      "name": "fate engine and pacing (no AI)",
      "tasks_total": 8,
      "tasks_done": 0,
      "weight_total": 10,
      "weight_done": 0,
      "pct": 0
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
      "tasks_total": 8,
      "tasks_done": 0,
      "weight_total": 12,
      "weight_done": 0,
      "pct": 0
    },
    {
      "id": "M5",
      "name": "D&D 5e SRD (phases A–B)",
      "tasks_total": 11,
      "tasks_done": 0,
      "weight_total": 15,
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
      "tasks_total": 17,
      "tasks_done": 0,
      "weight_total": 33,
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
      "pct": 23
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
      "id": "M1.3",
      "milestone": "M1a",
      "date": "2026-12-17",
      "who": "human",
      "delegated": false
    },
    {
      "id": "M1.2c",
      "milestone": "M1a",
      "date": "2026-11-26",
      "who": "agent",
      "delegated": true
    },
    {
      "id": "M1.2b",
      "milestone": "M1a",
      "date": "2026-11-26",
      "who": "agent",
      "delegated": true
    },
    {
      "id": "M1.2a",
      "milestone": "M1a",
      "date": "2026-11-26",
      "who": "human",
      "delegated": false
    },
    {
      "id": "M0.fix-9",
      "milestone": "M0",
      "date": "2026-11-25",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "P0.7",
      "milestone": "P0",
      "date": "2026-11-25",
      "who": "both",
      "delegated": false
    },
    {
      "id": "P0.1b",
      "milestone": "P0",
      "date": "2026-11-25",
      "who": "both",
      "delegated": false
    },
    {
      "id": "M1.1",
      "milestone": "M1a",
      "date": "2026-11-22",
      "who": "human",
      "delegated": false
    },
    {
      "id": "P0.8",
      "milestone": "P0",
      "date": "2026-11-22",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.44",
      "milestone": "M1a",
      "date": "2026-11-12",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M0.fix-8",
      "milestone": "M0",
      "date": "2026-11-12",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M0.fix-7",
      "milestone": "M0",
      "date": "2026-11-12",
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
      "count": 1
    }
  ]
};
