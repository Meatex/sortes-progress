window.SORTES_STATUS = {
  "generated": "2026-12-26",
  "overall": {
    "pct": 28,
    "permille": 282,
    "weight_done": 101,
    "weight_total": 357,
    "tasks_done": 73,
    "tasks_total": 223,
    "side_quests": 31,
    "started": "2026-10-13",
    "eta": "2027-07-01"
  },
  "who": {
    "human": 13,
    "agent": 56,
    "both": 4,
    "delegated": 11
  },
  "current": {
    "id": "M1a.fix-2",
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
      "tasks_total": 50,
      "tasks_done": 49,
      "weight_total": 78,
      "weight_done": 77,
      "pct": 98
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
      "tasks_total": 12,
      "tasks_done": 0,
      "weight_total": 18,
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
      "tasks_total": 12,
      "tasks_done": 0,
      "weight_total": 16,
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
      "pct": 89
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
      "id": "M1a.fix-1",
      "milestone": "M1a",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.26",
      "milestone": "M1a",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.53",
      "milestone": "M1a",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.25",
      "milestone": "M1a",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.19",
      "milestone": "M1a",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": true
    },
    {
      "id": "M1.7",
      "milestone": "M1a",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.40",
      "milestone": "M1a",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.41",
      "milestone": "M1a",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": true
    },
    {
      "id": "M1.37",
      "milestone": "M1a",
      "date": "2026-12-26",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.45",
      "milestone": "M1a",
      "date": "2026-12-25",
      "who": "agent",
      "delegated": false
    },
    {
      "id": "M1.24",
      "milestone": "M1a",
      "date": "2026-12-25",
      "who": "agent",
      "delegated": true
    },
    {
      "id": "M1.36",
      "milestone": "M1a",
      "date": "2026-12-25",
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
      "count": 9
    }
  ]
};
