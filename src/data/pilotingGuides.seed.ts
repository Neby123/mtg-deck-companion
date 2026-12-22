import type { DeckPilotingGuide } from '../schema/deckSchema';

export const PILOTING_GUIDES_BY_ID: Record<string, DeckPilotingGuide> = {
  "alela": {
    "deckId": "alela",
    "summary": "Alela builds a wide evasive board by chaining artifact and enchantment spells into 1/1 Faerie tokens, then stacking anthems until the swarm overwhelms the table. She wins by turning free tokens into damage while taxing opponents with draw engines and holding protection for the alpha strike.",
    "gamePlan": {
      "early": "Play Sol Ring and signets, cast a cheap enchantment or artifact to make a Faerie, and deploy Esper Sentinel or Rhystic Study to tax the table.",
      "mid": "Chain Bitterblossom, Smothering Tithe, and more artifact/enchantment casts to flood the board, then add two or three anthems.",
      "late": "Deploy Teferi's Protection-backed alpha strike with stacked anthems, or rebuild quickly after a wipe with token engines."
    },
    "winConditions": [
      "Overwhelm with anthemed flying Faerie tokens",
      "Convert Smothering Tithe and draw engines into a dominant resource lead",
      "Alpha strike behind Teferi's Protection or an indestructibility effect"
    ],
    "ratings": {
      "overall": 7,
      "powerBracket": 3,
      "consistency": 4,
      "interaction": 4,
      "speed": 2,
      "resilience": 3,
      "complexity": 3
    },
    "bestCards": [
      {
        "cardName": "Alela, Artful Provocateur",
        "tier": "MVP",
        "why": "Turns every artifact and enchantment cast into a flying token and boosts your evasive board."
      },
      {
        "cardName": "Rhystic Study",
        "tier": "Engine",
        "why": "Punishes opponents for playing spells while you cast cheap triggers constantly."
      },
      {
        "cardName": "Bitterblossom",
        "tier": "Engine",
        "why": "Reliable Faerie production every turn for anthems and combat damage."
      },
      {
        "cardName": "Smothering Tithe",
        "tier": "Engine",
        "why": "Generates Treasure while opponents play normally, funding your game plan."
      },
      {
        "cardName": "Cathars' Crusade",
        "tier": "Finisher",
        "why": "Grows each new Faerie token as the swarm enters, snowballing combat power."
      },
      {
        "cardName": "Anointed Procession",
        "tier": "Engine",
        "why": "Doubles Faerie output from Bitterblossom and Alela triggers."
      },
      {
        "cardName": "Teferi's Protection",
        "tier": "Utility",
        "why": "Phases you out to protect a developed board and survive the countermove."
      }
    ],
    "mechanics": [
      {
        "name": "Artifact/enchantment cast triggers",
        "reminder": "Each artifact or enchantment spell makes a 1/1 flying Faerie; sequence cheap permanents to multiply tokens.",
        "gotcha": "Alela must be on the battlefield when the spell resolves; losing her stops token production.",
        "keyCards": [
          "Alela, Artful Provocateur",
          "Bitterblossom",
          "Smothering Tithe",
          "Rhystic Study"
        ]
      },
      {
        "name": "Anthem stacking",
        "reminder": "Track every +1/+1 and lord effect separately before declaring attackers.",
        "gotcha": "Cathars' Crusade adds counters as creatures enter, so older tokens may be larger than new ones.",
        "keyCards": [
          "Cathars' Crusade",
          "Dictate of Heliod",
          "Force of Virtue",
          "Intangible Virtue"
        ]
      },
      {
        "name": "Taxing draw engines",
        "reminder": "Ask opponents to pay for Rhystic Study and Esper Sentinel every relevant spell.",
        "gotcha": "Mystic Remora needs cumulative upkeep payments; track them or cut it loose.",
        "keyCards": [
          "Rhystic Study",
          "Esper Sentinel",
          "Mystic Remora",
          "Bident of Thassa"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3-4 lands with Sol Ring or a two-mana rock",
      "keepCriteria": [
        "At least one reliable token or trigger source",
        "Early ramp to turn 2 or 3",
        "At least one cheap draw engine or removal spell",
        "Enough white mana for early enchantments"
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Rhystic Study",
        "Esper Sentinel",
        "Bitterblossom",
        "Mystical Tutor"
      ],
      "mulliganWarnings": [
        "No ramp and no cheap trigger",
        "Six lands with no action before turn 4",
        "Only high-cost anthems and no way to make tokens"
      ],
      "firstThreeTurns": "Ramp, deploy a cheap taxing draw piece, then spend remaining mana on an enchantment or artifact to start making Faeries."
    },
    "tutors": [
      {
        "tutorCard": "Demonic Tutor",
        "canFind": "Any card",
        "topTargets": [
          {
            "cardName": "Rhystic Study",
            "situation": "When you need card advantage and table pressure early"
          },
          {
            "cardName": "Bitterblossom",
            "situation": "When you have Alela out but no token engine"
          },
          {
            "cardName": "Cathars' Crusade",
            "situation": "When your token count is already high and you want to close"
          }
        ]
      },
      {
        "tutorCard": "Mystical Tutor",
        "canFind": "Instant or sorcery",
        "topTargets": [
          {
            "cardName": "Teferi's Protection",
            "situation": "Before a board-threatening opponent turn"
          },
          {
            "cardName": "Smothering Tithe",
            "situation": "To set up mana before a big token turn"
          },
          {
            "cardName": "Dovin's Veto",
            "situation": "To counter a key spell or protect your combo turn"
          }
        ]
      }
    ],
    "turnReminders": [
      "Cast artifacts and enchantments before combat to grow your attack force",
      "Ask the table to pay Rhystic Study costs out loud",
      "Hold a flash anthem or protection spell for opponent turns",
      "Count tokens before deciding between Farewell and holding back"
    ],
    "tablePoliticsNote": "Present yourself as the tax collector, not the immediate threat; sell Rhystic Study payments as the table's choice and save big alpha strikes for one decisive turn."
  },
  "avacyn": {
    "deckId": "avacyn",
    "summary": "Avacyn is a mono-white damage-prevention pillowfort that stops combat damage and slowly wins through Angels, equipment, and superior resources. She wins by making attacks unprofitable, answering threats one-for-one, and closing with indestructible Angels.",
    "gamePlan": {
      "early": "Play Mother of Runes, Giver of Runes, Esper Sentinel, and Land Tax to build early protection and card flow.",
      "mid": "Deploy Moat effects, prevention abilities, and equipment while tutoring for the missing piece of your lock.",
      "late": "Cast Avacyn, Angel of Hope behind a protected board and win with evasive Angels and accumulated card advantage."
    },
    "winConditions": [
      "Lock the table with Moat-style effects and damage prevention",
      "Win combat with Avacyn, Angel of Hope and equipped Angels",
      "Out-resource opponents after repeated board wipes"
    ],
    "ratings": {
      "overall": 6,
      "powerBracket": 3,
      "consistency": 3,
      "interaction": 3,
      "speed": 1,
      "resilience": 5,
      "complexity": 2
    },
    "bestCards": [
      {
        "cardName": "Avacyn, Guardian Angel",
        "tier": "MVP",
        "why": "Prevents targeted damage to creatures or players and scales into a late-game lock piece."
      },
      {
        "cardName": "Avacyn, Angel of Hope",
        "tier": "Finisher",
        "why": "Makes your whole board indestructible and turns wipes into one-sided reset turns."
      },
      {
        "cardName": "Teferi's Protection",
        "tier": "Utility",
        "why": "Phases you and your permanents out to dodge removal and board wipes."
      },
      {
        "cardName": "Moat",
        "tier": "Engine",
        "why": "Shuts down ground attackers, buying time for prevention and Angels."
      },
      {
        "cardName": "Land Tax",
        "tier": "Engine",
        "why": "Refills your hand with Plains while opponents develop ahead of you."
      },
      {
        "cardName": "Smothering Tithe",
        "tier": "Engine",
        "why": "Creates Treasure from opponents' normal play, funding expensive white spells."
      },
      {
        "cardName": "Enlightened Tutor",
        "tier": "Utility",
        "why": "Finds the equipment or enchantment that completes your defensive setup."
      }
    ],
    "mechanics": [
      {
        "name": "Damage prevention by color",
        "reminder": "Announce the color before damage is dealt; this prevents all damage from that color this turn.",
        "gotcha": "Colorless damage and damage before activation are not prevented.",
        "keyCards": [
          "Avacyn, Guardian Angel",
          "Prismatic Strands",
          "Comeuppance"
        ]
      },
      {
        "name": "Pillowfort attack restriction",
        "reminder": "Track which opponents can actually attack through Moat effects before holding back blockers.",
        "gotcha": "Flying and unblockable-style threats bypass most of this package.",
        "keyCards": [
          "Moat",
          "Magus of the Moat",
          "Silent Arbiter",
          "Crawlspace"
        ]
      },
      {
        "name": "Land tutoring ramp",
        "reminder": "Use Land Tax and land tutors when opponents are ahead on lands to refill and fix Plains count.",
        "gotcha": "Scrying Sheets does nothing without snow lands; do not count on it in the current list.",
        "keyCards": [
          "Land Tax",
          "Endless Horizons",
          "Weathered Wayfarer",
          "Archaeomancer's Map"
        ]
      },
      {
        "name": "Equipment protection",
        "reminder": "Move Lightning Greaves or Swiftfoot Boots to Avacyn before she becomes a removal target.",
        "gotcha": "Equipment must be reattached after summoning sickness or when the creature leaves play.",
        "keyCards": [
          "Lightning Greaves",
          "Swiftfoot Boots",
          "Champion's Helm",
          "Commander's Plate"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "4 lands including Plains-heavy mana, plus early interaction or ramp",
      "keepCriteria": [
        "At least one early protector or tax piece",
        "Land Tax or Sensei's Divining Top for consistency",
        "Removal for an early commander",
        "A path to cast Avacyn by turn 6"
      ],
      "autoKeepCards": [
        "Land Tax",
        "Esper Sentinel",
        "Mother of Runes",
        "Sol Ring",
        "Enlightened Tutor"
      ],
      "mulliganWarnings": [
        "No early interaction and no ramp",
        "All expensive Angels with no way to reach them",
        "One land hands relying on late redraws"
      ],
      "firstThreeTurns": "Deploy a one-drop protector or draw piece, ramp with Sol Ring, then tutor or remove the biggest early threat."
    },
    "tutors": [
      {
        "tutorCard": "Enlightened Tutor",
        "canFind": "Artifact or enchantment",
        "topTargets": [
          {
            "cardName": "Lightning Greaves",
            "situation": "To protect Avacyn immediately"
          },
          {
            "cardName": "Sensei's Divining Top",
            "situation": "To smooth draws in a slow mono-white deck"
          },
          {
            "cardName": "Smuggler's Share",
            "situation": "To catch up on cards and Treasure when opponents ramp"
          }
        ]
      },
      {
        "tutorCard": "Steelshaper's Gift",
        "canFind": "Artifact Equipment",
        "topTargets": [
          {
            "cardName": "Champion's Helm",
            "situation": "To protect your commander or finisher Angel"
          },
          {
            "cardName": "Commander's Plate",
            "situation": "To give Avacyn protection from common colors"
          },
          {
            "cardName": "Blackblade Reforged",
            "situation": "To turn a protected Angel into a lethal attacker"
          }
        ]
      },
      {
        "tutorCard": "Weathered Wayfarer",
        "canFind": "Basic land",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "To fix mana and trigger Land Tax"
          },
          {
            "cardName": "Maze of Ith",
            "situation": "To stop a single huge attacker"
          },
          {
            "cardName": "Emeria, the Sky Ruin",
            "situation": "Late game to recur value creatures"
          }
        ]
      },
      {
        "tutorCard": "Burnished Hart",
        "canFind": "Basic lands",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "To ramp from 3 to 5 mana for Avacyn or a wipe"
          }
        ]
      },
      {
        "tutorCard": "Land Tax",
        "canFind": "Basic Plains",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "To refill after opponents play extra lands"
          },
          {
            "cardName": "Plains",
            "situation": "To hold lands for Emeria recursion"
          }
        ]
      },
      {
        "tutorCard": "Endless Horizons",
        "canFind": "Basic Plains",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "To bank Plains for later ramp and Emeria turns"
          }
        ]
      },
      {
        "tutorCard": "Archaeomancer's Map",
        "canFind": "Basic Plains",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "To turn opponents' land advantage into your ramp"
          }
        ]
      }
    ],
    "turnReminders": [
      "Name a damage color before combat damage resolves",
      "Keep Mother of Runes or Giver of Runes untapped for protection",
      "Tutor for protection before casting Avacyn into open mana",
      "Use wipes when they leave your Angels or indestructible board intact"
    ],
    "tablePoliticsNote": "Offer yourself as the shield against the biggest attacker; opponents tolerate pillowfort longer if you use prevention to stop the table bully instead of locking everyone equally."
  },
  "kaalia": {
    "deckId": "kaalia",
    "summary": "Kaalia is an explosive cheat-into-play deck that drops huge Angels, Demons, and Dragons on attack triggers. She wins by connecting once with protection up, then chaining backbreaking ETB and combat effects before opponents recover.",
    "gamePlan": {
      "early": "Ramp and protect Kaalia with Mother of Runes or haste equipment so she can attack on turn 3 or 4.",
      "mid": "Cheat in a finisher, then double attack triggers or take extra combats to snowball the board.",
      "late": "Tutor for the missing bomb or Sneak Attack effect and close through repeated massive attackers."
    },
    "winConditions": [
      "Cheat in Master of Cruelties or Gisela for a one-shot kill",
      "Chain extra combats with Aurelia and Scourge of the Throne",
      "Overwhelm with Ancient Copper Dragon Treasure and Vilis value"
    ],
    "ratings": {
      "overall": 8,
      "powerBracket": 4,
      "consistency": 3,
      "interaction": 3,
      "speed": 5,
      "resilience": 2,
      "complexity": 3
    },
    "bestCards": [
      {
        "cardName": "Kaalia of the Vast",
        "tier": "MVP",
        "why": "Her attack trigger cheats the entire game plan into play for free."
      },
      {
        "cardName": "Master of Cruelties",
        "tier": "Finisher",
        "why": "Sets a defending player's life to 1 when he connects in combat."
      },
      {
        "cardName": "Gisela, Blade of Goldnight",
        "tier": "Finisher",
        "why": "Doubles your damage and halves damage taken while she is out."
      },
      {
        "cardName": "Ancient Copper Dragon",
        "tier": "Finisher",
        "why": "Creates Treasure on hit, funding more cheat effects and kill turns."
      },
      {
        "cardName": "Vilis, Broker of Blood",
        "tier": "Engine",
        "why": "Draws a card whenever a creature you control dies and provides huge flying bodies."
      },
      {
        "cardName": "Serra's Emissary",
        "tier": "Utility",
        "why": "Names creature type to make your board immune to that category's removal."
      },
      {
        "cardName": "Sneak Attack",
        "tier": "Engine",
        "why": "Provides a second cheat outlet when Kaalia is removed or mana-flooded."
      }
    ],
    "mechanics": [
      {
        "name": "Attack-trigger cheat",
        "reminder": "Declare Kaalia attacking, then choose the Angel, Demon, or Dragon from hand after blockers are considered per rules timing.",
        "gotcha": "The cheated creature enters tapped and attacking that opponent, so haste-text matters less than immediate attack value.",
        "keyCards": [
          "Kaalia of the Vast",
          "Lightning Greaves",
          "Swiftfoot Boots",
          "Mother of Runes"
        ]
      },
      {
        "name": "Extra combat steps",
        "reminder": "Untap all creatures appropriately and track which extra combat you are in.",
        "gotcha": "Isshin and Strionic Resonator copy attack triggers, not the extra combat itself.",
        "keyCards": [
          "Aurelia, the Warleader",
          "Scourge of the Throne",
          "Isshin, Two Heavens as One",
          "Strionic Resonator"
        ]
      },
      {
        "name": "Creature sacrifice tutors",
        "reminder": "Sacrifice a cheated or low-value creature to Razaketh or Varragoth only after combat value is extracted.",
        "gotcha": "Varragoth puts the tutored card on top, so set up your next draw or tutor chain.",
        "keyCards": [
          "Razaketh, the Foulblooded",
          "Varragoth, Bloodsky Sire",
          "Rune-Scarred Demon",
          "Vilis, Broker of Blood"
        ]
      },
      {
        "name": "Board wipe recovery",
        "reminder": "Hold a cheat target in hand after casting Damnation or Farewell so you rebuild first.",
        "gotcha": "Cheating in Avacyn, Angel of Hope before your own wipe protects your new board.",
        "keyCards": [
          "Damnation",
          "Farewell",
          "Avacyn, Angel of Hope",
          "Flawless Maneuver"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3 lands with fast mana and a protection piece",
      "keepCriteria": [
        "Kaalia or a fast ramp path to her",
        "At least one cheat target in hand",
        "Haste or protection for Kaalia",
        "Low-cost interaction for early blockers"
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Lightning Greaves",
        "Mother of Runes",
        "Demonic Tutor",
        "Sneak Attack"
      ],
      "mulliganWarnings": [
        "Kaalia with no protection and no ramp",
        "Seven- and eight-drops with only slow lands",
        "No way to attack through early blockers"
      ],
      "firstThreeTurns": "Ramp to Kaalia, protect her on cast, then attack the weakest defender with the biggest cheat target in hand."
    },
    "tutors": [
      {
        "tutorCard": "Demonic Tutor",
        "canFind": "Any card",
        "topTargets": [
          {
            "cardName": "Master of Cruelties",
            "situation": "To close out one opponent the turn Kaalia connects"
          },
          {
            "cardName": "Gisela, Blade of Goldnight",
            "situation": "To double damage and protect your swing"
          },
          {
            "cardName": "Sneak Attack",
            "situation": "When Kaalia keeps dying and you need a backup outlet"
          }
        ]
      },
      {
        "tutorCard": "Vampiric Tutor",
        "canFind": "Any card",
        "topTargets": [
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "To generate Treasure and refill after a big attack"
          },
          {
            "cardName": "Vilis, Broker of Blood",
            "situation": "To rebuild cards after a wipe"
          }
        ]
      },
      {
        "tutorCard": "Enlightened Tutor",
        "canFind": "Artifact or enchantment",
        "topTargets": [
          {
            "cardName": "Lightning Greaves",
            "situation": "To give Kaalia haste and shroud immediately"
          },
          {
            "cardName": "Sneak Attack",
            "situation": "To set up a cheat without Kaalia"
          },
          {
            "cardName": "Strionic Resonator",
            "situation": "To copy a Kaalia attack trigger"
          }
        ]
      },
      {
        "tutorCard": "Rune-Scarred Demon",
        "canFind": "Any card on ETB",
        "topTargets": [
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "To chain a Treasure-producing Dragon next"
          },
          {
            "cardName": "Gisela, Blade of Goldnight",
            "situation": "To find your best combat finisher"
          }
        ]
      },
      {
        "tutorCard": "Razaketh, the Foulblooded",
        "canFind": "Any card by sacrificing a creature",
        "topTargets": [
          {
            "cardName": "Master of Cruelties",
            "situation": "To find a lethal attacker after a sacrifice"
          },
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "To find Treasure generation mid-combat plan"
          }
        ]
      },
      {
        "tutorCard": "Varragoth, Bloodsky Sire",
        "canFind": "Any card to top of library via Boast",
        "topTargets": [
          {
            "cardName": "Vilis, Broker of Blood",
            "situation": "To set up a huge Demon for your next turn"
          },
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "To queue Treasure generation on top"
          }
        ]
      }
    ],
    "turnReminders": [
      "Protect Kaalia before she attacks, not after blockers",
      "Attack the player who can least afford a Master of Cruelties hit",
      "Save a tutor for after Kaalia resolves",
      "Do not cheat Avacyn, Angel of Hope into your own Farewell unless timing protects the board"
    ],
    "tablePoliticsNote": "You are archenemy the moment Kaalia connects; negotiate by threatening the player attacking you and offering to aim the first cheat elsewhere if you get a clean swing."
  },
  "kykar": {
    "deckId": "kykar",
    "summary": "Kykar is a Polymorph lottery that turns Spirit tokens from noncreature spells into huge creatures drawn from the top of your deck. She wins by sacrificing the setup cost of having almost no creatures, then hitting a game-ending jackpot creature.",
    "gamePlan": {
      "early": "Cast Ponder, Brainstorm, and cheap noncreatures to make Spirits while digging toward Polymorph effects.",
      "mid": "Sacrifice a Spirit into Polymorph, Mass Polymorph, or Proteus Staff and read the jackpot creature.",
      "late": "Protect the jackpot with counterspells and Teferi's Protection, or chain another Polymorph turn."
    },
    "winConditions": [
      "Hit Avacyn, Angel of Hope or Gisela with Polymorph",
      "Lock combat with Blazing Archon or Stormtide Leviathan",
      "Chain Mass Polymorph into multiple huge creatures"
    ],
    "ratings": {
      "overall": 6,
      "powerBracket": 3,
      "consistency": 2,
      "interaction": 4,
      "speed": 3,
      "resilience": 2,
      "complexity": 4
    },
    "bestCards": [
      {
        "cardName": "Kykar, Wind's Fury",
        "tier": "MVP",
        "why": "Every noncreature spell makes a Spirit to sacrifice, and Spirits also become red mana."
      },
      {
        "cardName": "Polymorph",
        "tier": "Engine",
        "why": "Turns a single Spirit into a random huge creature from your deck."
      },
      {
        "cardName": "Mass Polymorph",
        "tier": "Finisher",
        "why": "Converts several Spirits at once into a board of jackpot creatures."
      },
      {
        "cardName": "Smothering Tithe",
        "tier": "Engine",
        "why": "Funds repeated Polymorph turns with Treasure from opponents' spells."
      },
      {
        "cardName": "Consecrated Sphinx",
        "tier": "Engine",
        "why": "Draws two cards for opponents' draws and provides a strong Polymorph hit."
      },
      {
        "cardName": "Avacyn, Angel of Hope",
        "tier": "Finisher",
        "why": "Premium Polymorph jackpot that protects your new board from removal."
      },
      {
        "cardName": "Teferi's Protection",
        "tier": "Utility",
        "why": "Phases your jackpot board out through the response to your Polymorph turn."
      }
    ],
    "mechanics": [
      {
        "name": "Noncreature spell to Spirit",
        "reminder": "Every instant and sorcery makes a Spirit before Polymorph resolves; attack or sacrifice it intentionally.",
        "gotcha": "The Spirit enters after Kykar's trigger, so you cannot sacrifice that same Spirit with her mana ability in response.",
        "keyCards": [
          "Kykar, Wind's Fury",
          "Polymorph",
          "Transmogrify",
          "Proteus Staff"
        ]
      },
      {
        "name": "Polymorph mass transformation",
        "reminder": "Count Spirits and opponents' creatures before casting Mass Polymorph or Divergent Transformations.",
        "gotcha": "You reveal until you hit a creature; a thin creature count in deck can whiff.",
        "keyCards": [
          "Mass Polymorph",
          "Synthetic Destiny",
          "Divergent Transformations",
          "Reality Scramble"
        ]
      },
      {
        "name": "Miracle timing",
        "reminder": "If Terminus is the first card drawn that turn, you may cast it for its miracle cost.",
        "gotcha": "Ponder and Brainstorm set up miracles, but shuffle effects can bury them.",
        "keyCards": [
          "Terminus",
          "Ponder",
          "Brainstorm"
        ]
      },
      {
        "name": "Spirit sacrifice mana",
        "reminder": "Sacrifice a Spirit for red mana only when it speeds up Polymorph or protects your board.",
        "gotcha": "Sacrificing your last Spirit leaves you with no Polymorph fodder next turn.",
        "keyCards": [
          "Kykar, Wind's Fury",
          "Impact Tremors",
          "Lazotep Plating"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3-4 lands with at least two colors online and a one-mana cantrip",
      "keepCriteria": [
        "Ponder or Brainstorm to dig",
        "Sol Ring or signet for early Polymorph",
        "Protection for your first jackpot",
        "At least one Spirit source before turn 4"
      ],
      "autoKeepCards": [
        "Ponder",
        "Brainstorm",
        "Sol Ring",
        "Polymorph",
        "Mystical Tutor"
      ],
      "mulliganWarnings": [
        "No cantrips and no ramp",
        "Only huge creatures with no way to make Spirits",
        "Hands that need Kykar plus Polymorph with no backup"
      ],
      "firstThreeTurns": "Cantrip to dig and make a Spirit, ramp, then cast Polymorph only when you can protect the resulting creature."
    },
    "tutors": [],
    "turnReminders": [
      "Never Polymorph without a Spirit you can afford to lose",
      "Hold counterspell mana for the response to your jackpot",
      "Use Kykar's red mana ability before casting the Polymorph, not after",
      "Track how many creatures remain in your deck"
    ],
    "tablePoliticsNote": "Sell the lottery as random and harmless; opponents hesitate to counter when you frame Polymorph as a gamble, then protect the one result that matters."
  },
  "marchesa": {
    "deckId": "marchesa",
    "summary": "Marchesa steals, sacrifices, and recurs creatures to keep stolen boards permanently while Dethrone grows her team. She wins by turning opponents' best creatures into her loop pieces and closing with Insurrection or an overwhelming recurred board.",
    "gamePlan": {
      "early": "Play Carrion Feeder or Viscera Seer, cast Marchesa, and attack the life leader to start Dethrone counters.",
      "mid": "Steal a creature, put a +1/+1 counter on it, sacrifice it with a counter on it, and get it back under your control.",
      "late": "Chain Insurrection, Sheoldred recursion, and Grave Titan tokens into a final overwhelming turn."
    },
    "winConditions": [
      "Keep stolen creatures permanently through Marchesa's return trigger",
      "Win with Insurrection by taking every creature for one combat",
      "Out-value opponents by recurring Grave Titan and Mikaeus, the Unhallowed"
    ],
    "ratings": {
      "overall": 7,
      "powerBracket": 3,
      "consistency": 4,
      "interaction": 5,
      "speed": 3,
      "resilience": 4,
      "complexity": 5
    },
    "bestCards": [
      {
        "cardName": "Marchesa, the Black Rose",
        "tier": "MVP",
        "why": "Gives your whole team Dethrone and returns countered creatures you control to the battlefield."
      },
      {
        "cardName": "Mikaeus, the Unhallowed",
        "tier": "Engine",
        "why": "Gives non-Human creatures you control undying and boosts them with +1/+1 counters."
      },
      {
        "cardName": "Grave Titan",
        "tier": "Finisher",
        "why": "Creates Zombie tokens on entry and attack, each a sac target or Dethrone attacker."
      },
      {
        "cardName": "Sheoldred, Whispering One",
        "tier": "Engine",
        "why": "Recurs a creature from any graveyard each upkeep and sacrifices opponents' creatures."
      },
      {
        "cardName": "Insurrection",
        "tier": "Finisher",
        "why": "Steals every creature for a turn; sacrifice them with counters to keep key pieces."
      },
      {
        "cardName": "Ashnod's Altar",
        "tier": "Engine",
        "why": "Provides repeatable sacrifice mana for theft and recursion loops."
      },
      {
        "cardName": "Demonic Tutor",
        "tier": "Utility",
        "why": "Finds the missing sac outlet, theft piece, or finisher on demand."
      }
    ],
    "mechanics": [
      {
        "name": "Dethrone counters",
        "reminder": "Attack the player with the most life, or tied for most, to place +1/+1 counters on Marchesa's team.",
        "gotcha": "Dethrone only triggers against the current life leader; track life totals every turn.",
        "keyCards": [
          "Marchesa, the Black Rose",
          "Herald of Secret Streams",
          "Thalakos Deceiver",
          "Falkenrath Aristocrat"
        ]
      },
      {
        "name": "Persist and undying recursion",
        "reminder": "A creature with a +1/+1 counter that dies returns via Marchesa; persist/undying interacts with counter removal.",
        "gotcha": "Mikaeus gives undying only to non-Humans; Marchesa herself is a Human Wizard.",
        "keyCards": [
          "Mikaeus, the Unhallowed",
          "River Kelpie",
          "Glen Elendra Archmage",
          "Flayer of the Hatebound"
        ]
      },
      {
        "name": "Sacrifice outlets",
        "reminder": "Sacrifice stolen creatures after combat damage with a counter on them to keep them permanently.",
        "gotcha": "Tokens cease to exist after sacrifice and cannot return via Marchesa.",
        "keyCards": [
          "Carrion Feeder",
          "Viscera Seer",
          "Goblin Bombardment",
          "Ashnod's Altar",
          "Phyrexian Altar"
        ]
      },
      {
        "name": "Theft duration and return",
        "reminder": "Check whether control effects return at end of turn or end step before sacrificing.",
        "gotcha": "If the creature returns to its owner before you sacrifice it, Marchesa's trigger will not save it for you.",
        "keyCards": [
          "Sower of Temptation",
          "Thalakos Deceiver",
          "Dack Fayden",
          "Dack's Duplicate"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3-4 lands with a one-mana sac outlet or tutor",
      "keepCriteria": [
        "Carrion Feeder or Viscera Seer",
        "Marchesa or ramp toward her",
        "At least one theft or recursion piece",
        "Removal to protect your commander attacks"
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Carrion Feeder",
        "Viscera Seer",
        "Mystical Tutor",
        "Reanimate"
      ],
      "mulliganWarnings": [
        "No sac outlet and no tutor",
        "Only theft with no way to keep the stolen creature",
        "All high-cost finishers with slow lands"
      ],
      "firstThreeTurns": "Play a sac outlet, cast Marchesa, attack the life leader, then set up a theft effect you can convert into permanent control."
    },
    "tutors": [
      {
        "tutorCard": "Demonic Tutor",
        "canFind": "Any card",
        "topTargets": [
          {
            "cardName": "Mikaeus, the Unhallowed",
            "situation": "To start undying loops with your sac outlet"
          },
          {
            "cardName": "Grave Titan",
            "situation": "To build a recursive token engine"
          },
          {
            "cardName": "Insurrection",
            "situation": "To close the game in one combat"
          }
        ]
      },
      {
        "tutorCard": "Diabolic Intent",
        "canFind": "Any card by sacrificing a creature",
        "topTargets": [
          {
            "cardName": "Ashnod's Altar",
            "situation": "When you need a repeatable sac outlet immediately"
          },
          {
            "cardName": "Sheoldred, Whispering One",
            "situation": "To set up endgame recursion"
          }
        ]
      },
      {
        "tutorCard": "Mystical Tutor",
        "canFind": "Instant or sorcery",
        "topTargets": [
          {
            "cardName": "Demonic Tutor",
            "situation": "To chain into any missing piece"
          },
          {
            "cardName": "Cyclonic Rift",
            "situation": "To clear the board before your Insurrection turn"
          },
          {
            "cardName": "Reanimate",
            "situation": "To revive a sacrificed finisher"
          }
        ]
      },
      {
        "tutorCard": "Muddle the Mixture",
        "canFind": "Instant or sorcery with converted mana cost 3 via Transmute",
        "topTargets": [
          {
            "cardName": "Toxic Deluge",
            "situation": "To wipe small boards and set Marchesa up to return creatures"
          },
          {
            "cardName": "Victimize",
            "situation": "To put a big creature into play while saccing value"
          },
          {
            "cardName": "Fabricate",
            "situation": "To find a sac outlet artifact"
          }
        ]
      },
      {
        "tutorCard": "Fabricate",
        "canFind": "Artifact or enchantment",
        "topTargets": [
          {
            "cardName": "Ashnod's Altar",
            "situation": "To enable repeatable sacrifice loops"
          },
          {
            "cardName": "Phyrexian Altar",
            "situation": "As a second altar for mana-positive loops"
          },
          {
            "cardName": "Skullclamp",
            "situation": "To draw cards off tokens and small creatures"
          }
        ]
      },
      {
        "tutorCard": "Trinket Mage",
        "canFind": "Artifact with converted mana cost 1 or less",
        "topTargets": [
          {
            "cardName": "Sol Ring",
            "situation": "To accelerate into Marchesa"
          },
          {
            "cardName": "Sensei's Divining Top",
            "situation": "To smooth draws and set up Scroll Rack"
          },
          {
            "cardName": "The Ozolith",
            "situation": "To move +1/+1 counters onto Marchesa's team"
          }
        ]
      },
      {
        "tutorCard": "Sidisi, Undead Vizier",
        "canFind": "Any card by Exploiting a creature",
        "topTargets": [
          {
            "cardName": "Mikaeus, the Unhallowed",
            "situation": "To start persist and undying engines"
          },
          {
            "cardName": "Grave Titan",
            "situation": "To make a durable sac and token engine"
          },
          {
            "cardName": "Consecrated Sphinx",
            "situation": "To draw through your recursion plan"
          }
        ]
      }
    ],
    "turnReminders": [
      "Attack the current life leader to trigger Dethrone",
      "Sacrifice stolen creatures before control effects expire",
      "Keep a sac outlet untapped during opponents' turns",
      "Track which creatures have +1/+1 counters before every board wipe"
    ],
    "tablePoliticsNote": "Promise to return borrowed creatures they do not want back; use theft as leverage against the leader and frame permanents you keep as the cost of attacking you."
  },
  "willowdusk": {
    "deckId": "willowdusk",
    "summary": "A pay-life and gain-life engine that converts huge life swings into massive counters and drain. It wins by swinging an oversized lifelinker, draining the table, or doubling lifegain payoffs.",
    "gamePlan": {
      "early": "Play cheap payoffs like Dina, Soul Steeper and ramp. Take small, deliberate life changes to set up your first Willowdusk activation.",
      "mid": "Trigger Willowdusk on your best lifelink or evasive creature. Chain lifegain to draw, drain, and rebuild after being attacked.",
      "late": "Deploy finishers and board wipes, then activate Willowdusk again for a lethal swing. Close with repeated drain triggers from lifegain."
    },
    "winConditions": [
      "Swing a huge creature pumped by Willowdusk, Essence Seer",
      "Drain opponents with repeated lifegain triggers",
      "Double lifegain effects into overwhelming board presence"
    ],
    "ratings": {
      "overall": 6,
      "powerBracket": 3,
      "consistency": 3,
      "interaction": 3,
      "speed": 2,
      "resilience": 3,
      "complexity": 3
    },
    "bestCards": [
      {
        "cardName": "Willowdusk, Essence Seer",
        "tier": "MVP",
        "why": "Turns any big life gain or loss into a massive threat on a creature of your choice."
      },
      {
        "cardName": "Sheoldred, the Apocalypse",
        "tier": "Engine",
        "why": "Punishes opponents for drawing while feeding your life totals and card flow."
      },
      {
        "cardName": "Dina, Soul Steeper",
        "tier": "Engine",
        "why": "Cheap drain on every life gain and a ready sacrifice outlet for pay-life effects."
      },
      {
        "cardName": "Sanguine Bond",
        "tier": "Finisher",
        "why": "Doubles every lifegain spike into direct damage to an opponent."
      },
      {
        "cardName": "Vito, Thorn of the Dusk Rose",
        "tier": "Finisher",
        "why": "Turns each life gained into another point of drain at the table."
      },
      {
        "cardName": "Alhammarret's Archive",
        "tier": "Engine",
        "why": "Doubles lifegain for bigger Willowdusk pumps and extra cards from lifegain draw."
      }
    ],
    "mechanics": [
      {
        "name": "Life-Swing Counters",
        "reminder": "Track total life gained and lost this turn. Willowdusk uses whichever total is greater, once, at sorcery speed.",
        "gotcha": "The counters are based on this turn only. Do not count life changes from previous turns.",
        "keyCards": [
          "Willowdusk, Essence Seer",
          "Vampire Nighthawk",
          "Bloodthirsty Aerialist"
        ]
      },
      {
        "name": "Lifegain Drain",
        "reminder": "Each lifegain event can trigger multiple separate drain effects. Announce them in an order you choose.",
        "gotcha": "A single effect gaining life once is one trigger per payoff, not one per point.",
        "keyCards": [
          "Dina, Soul Steeper",
          "Vito, Thorn of the Dusk Rose",
          "Sanguine Bond",
          "Epicure of Blood"
        ]
      },
      {
        "name": "Pay-Life Costs",
        "reminder": "Activate pay-life costs before Willowdusk resolves your turn plan. The loss sets up the counter amount.",
        "gotcha": "You cannot use Willowdusk's activation to pay costs after choosing its target at sorcery speed.",
        "keyCards": [
          "Greed",
          "Damnable Pact",
          "Reckless Spite"
        ]
      },
      {
        "name": "Graveyard Recovery",
        "reminder": "Recover a key creature or answer instead of rebuilding your whole board. Prioritize lifegain engines.",
        "gotcha": "Exile-based graveyard effects can remove targets before you resolve recovery spells.",
        "keyCards": [
          "Revival Experiment",
          "Pulse of Murasa",
          "Veinwitch Coven"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3-4 lands with at least one Swamp and one Forest source, plus an early playable spell.",
      "keepCriteria": [
        "At least 3 lands and one early creature or enchantment",
        "A lifelink creature or cheap lifegain payoff in hand",
        "Removal or card draw to survive to your first big swing",
        "No need for Willowdusk in the opening hand if the curve is functional"
      ],
      "autoKeepCards": [
        "Dina, Soul Steeper",
        "Vampire Nighthawk"
      ],
      "mulliganWarnings": [
        "Hands with only expensive payoffs and no early life swing",
        "Hands flooded with slow lands and no interaction",
        "Hands that depend on drawing Willowdusk immediately"
      ],
      "firstThreeTurns": "Play Dina, Soul Steeper or a lifelink creature, ramp, then set up a small life swing before casting Willowdusk, Essence Seer."
    },
    "tutors": [
      {
        "tutorCard": "Worldly Tutor",
        "canFind": "Any permanent, best used for a creature finisher or key enchantment.",
        "topTargets": [
          {
            "cardName": "Sanguine Bond",
            "situation": "When you have lifegain and want to convert it into immediate damage."
          },
          {
            "cardName": "Sheoldred, the Apocalypse",
            "situation": "When opponents are drawing heavily and you need pressure plus life gain."
          },
          {
            "cardName": "Tivash, Gloom Summoner",
            "situation": "When your life total is high and you need tokens plus drain."
          }
        ]
      },
      {
        "tutorCard": "Rushed Rebirth",
        "canFind": "A creature from your library after a creature dies, with cost limited by the dying creature.",
        "topTargets": [
          {
            "cardName": "Dina, Soul Steeper",
            "situation": "Replace a lost small creature with your cheapest drain engine."
          },
          {
            "cardName": "Vampire Nighthawk",
            "situation": "Get a lifelink flying blocker that also sets up a Willowdusk pump."
          }
        ]
      }
    ],
    "turnReminders": [
      "Announce your life gained and lost totals before Willowdusk activation.",
      "Put counters on an evasive or lifelink creature, not your most easily blocked attacker.",
      "Trigger all lifegain payoffs separately and in your preferred order.",
      "Do not pay life below a safe buffer just to make counters bigger."
    ],
    "tablePoliticsNote": "You are not the biggest threat early. Point drain at the leader and describe your life swings as defensive until the pump swing is lethal."
  },
  "xantcha": {
    "deckId": "xantcha",
    "summary": "Rakdos group slug, goad and politics deck built around donating Xantcha, Sleeper Agent to an opponent who must attack everyone else while you profit from their forced combat and pay Xantcha's ability to drain them and draw cards. Enchantments punish casting, attacking and keeping a full hand, curses reward you while opponents fight, and late-game X spells convert Cabal Coffers mana into table-wide life loss.",
    "gamePlan": {
      "early": "Play low-cost ramp like Sol Ring, Rakdos Signet, Talisman of Indulgence, Arcane Signet and Fellwar Stone, cast Xantcha, Sleeper Agent and donate her to the most aggressive or unruly opponent, and establish cheap slug enchantments such as Bloodchief Ascension, Curse of Opulence and Curse of Disturbance.",
      "mid": "Goad and vow creatures away from you with Disrupt Decorum, Kardur, Doomscourge, Karazikar, the Eye Tyrant, Vow of Lightning, Vow of Malice and Shiny Impetus while Mogis, God of Slaughter, Painful Quandary, No Mercy, Silent Arbiter and Crawlspace tax opponents for playing, attacking and keeping hands full. Activate Xantcha every turn to make her controller lose life and draw you into answers.",
      "late": "Close with repeated life-loss triggers from Archfiend of Despair, Havoc Festival, Sower of Discord, Captive Audience and Sire of Insanity, or spend Cabal Coffers and Crypt Ghast mana on Exsanguinate and Torment of Hailfire. Use Phyrexian Arena, Underworld Connections, Vilis, Broker of Blood and Gix, Yawgmoth Praetor to keep your hand full while the table bleeds itself out."
    },
    "winConditions": [
      "Group slug attrition: Mogis, God of Slaughter plus Painful Quandary, Marchesa's Decree, Havoc Festival and Archfiend of Despair make opponents lose life for casting, attacking, not attacking you and ending the game, while Xantcha, Sleeper Agent's controller loses 2 life each activation.",
      "Forced-combat political win: Disrupt Decorum, Kardur, Doomscourge and Shiny Impetus goad the table into fighting each other while Crawlspace, Silent Arbiter, No Mercy and Kazuul, Tyrant of the Cliffs keep attacks off you, letting opponents eliminate each other.",
      "Big-mana drain: Cabal Coffers with Crypt Ghast producing excess mana for Exsanguinate or Torment of Hailfire to drain the whole table at once.",
      "Hand-lock and chaos lockout: Sire of Insanity empties hands while Painful Quandary and Mogis, God of Slaughter punish any attempt to rebuild, backed by Captive Audience and Sower of Discord handing out the ending choices."
    ],
    "ratings": {
      "overall": 6,
      "powerBracket": 3,
      "consistency": 3,
      "interaction": 4,
      "speed": 3,
      "resilience": 3,
      "complexity": 4
    },
    "bestCards": [
      {
        "cardName": "Xantcha, Sleeper Agent",
        "tier": "MVP",
        "why": "The commander and engine of the whole deck: she enters under an opponent's control, must attack each combat, cannot attack her owner, and her {3} ability makes her controller lose 2 life while you draw a card, turning politics into card advantage and a clock."
      },
      {
        "cardName": "Mogis, God of Slaughter",
        "tier": "Engine",
        "why": "Indestructible group-slug payoff that makes opponents sacrifice creatures or lose life each upkeep, punishing the wide boards that goad creates and pressuring everyone every turn."
      },
      {
        "cardName": "Painful Quandary",
        "tier": "Engine",
        "why": "The midgame tax that hammers opponents for casting spells, forcing discards or life loss and synergizing with Sire of Insanity and Mogis, God of Slaughter to keep hands empty and life totals falling."
      },
      {
        "cardName": "Disrupt Decorum",
        "tier": "Finisher",
        "why": "The signature goad sweeper: it forces the entire table to attack each other, creates chaotic combat damage you did not take, and sets up treasure tokens, monarch-style politics and Profane Command-style finishes."
      },
      {
        "cardName": "Torment of Hailfire",
        "tier": "Finisher",
        "why": "The premier Rakdos mana sink that scales with Cabal Coffers and Crypt Ghast mana from swamps or Extort, forcing each opponent to sacrifice permanents, discard and lose life until they die."
      },
      {
        "cardName": "Phyrexian Arena",
        "tier": "Engine",
        "why": "Reliable card draw that costs life each upkeep, helping Rakdos refill after playing expensive slug enchantments and finding goad, removal and finishers while your opponents are busy fighting."
      },
      {
        "cardName": "Sire of Insanity",
        "tier": "Utility",
        "why": "The chaos lockpiece that makes each player discard their hand each upkeep, breaking combo and control plans, emptying hands for Mogis, God of Slaughter and Bloodchief Ascension, and forcing win-by-board rather than win-by-combo."
      }
    ],
    "mechanics": [
      {
        "name": "Donate and Forced Attack Restrictions",
        "reminder": "Xantcha, Sleeper Agent enters under the control of an opponent of your choice, attacks each combat if able, and cannot attack its owner or planeswalkers its owner controls. Choose the player whose creatures you most want pointed at someone else.",
        "gotcha": "You still control Xantcha's activated ability even though an opponent controls the creature, so you pay {3} on your turn to draw. Track who her owner is for combat restrictions and do not attack her owner with her.",
        "keyCards": [
          "Xantcha, Sleeper Agent",
          "Varchild, Betrayer of Kjeldor",
          "Gonti, Lord of Luxury"
        ]
      },
      {
        "name": "Goad, Vows and Forced Combat",
        "reminder": "Goaded creatures must attack a player other than the player who goaded them if able. Vows restrict or reward attacking players other than you, and Disrupt Decorum overloads goad to the whole table.",
        "gotcha": "Goad does not make a creature attack you, and restrictions like Vow of Lightning and Vow of Malice only apply while attached. If a creature cannot attack, goad is ignored, and goad effects expire at cleanup.",
        "keyCards": [
          "Disrupt Decorum",
          "Kardur, Doomscourge",
          "Karazikar, the Eye Tyrant",
          "Vow of Lightning",
          "Vow of Malice",
          "Shiny Impetus"
        ]
      },
      {
        "name": "Group Slug, Discard and Life Loss",
        "reminder": "Slug effects trigger on opponents casting spells, attacking, not attacking you, keeping hands full or ending their upkeep. Painful Quandary and Sire of Insanity force discard or life loss, while Mogis, God of Slaughter forces sacrifice or damage.",
        "gotcha": "Triggers apply to every opponent, not just Xantcha's controller, and replacement effects like Tainted Remedy change life gain into life loss only for opponents. Havoc Festival halving life totals to 1 in cleanup can end games unexpectedly.",
        "keyCards": [
          "Painful Quandary",
          "Mogis, God of Slaughter",
          "Sire of Insanity",
          "Havoc Festival",
          "Archfiend of Despair",
          "Sower of Discord",
          "Captive Audience",
          "Bloodchief Ascension"
        ]
      },
      {
        "name": "Curses, Politics and Profiting From Opponents Fighting",
        "reminder": "Curses attach to a player and pay you when that opponent acts. Curse of Opulence gives you a Treasure token when the cursed player attacks, Curse of Disturbance gives you a 2/2 Zombie token when they cast a spell, and Marchesa's Decree creates a trying-to-kill-you drain when you are attacked.",
        "gotcha": "Curses benefit you even though opponents control their own turns. Do not curse the player you donated Xantcha to if you need her controller losing life from her ability, and move curses to the player most likely to attack others.",
        "keyCards": [
          "Curse of Opulence",
          "Curse of Disturbance",
          "Marchesa's Decree",
          "Treasure Nabber",
          "Shiny Impetus"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3 lands with at least one Swamp and one Mountain source and access to Cabal Coffers or a fast mana rock, able to cast a 2-mana ramp spell on turn 2 and Xantcha, Sleeper Agent on turn 3.",
      "keepCriteria": [
        "You have Sol Ring, Rakdos Signet, Talisman of Indulgence, Arcane Signet or Fellwar Stone to accelerate into Xantcha, Sleeper Agent or a 3-mana slug enchantment.",
        "You have at least one early payoff such as Bloodchief Ascension, Curse of Opulence, Phyrexian Arena, Mogis, God of Slaughter or Painful Quandary to establish pressure before turn 4.",
        "You can survive early attacks with Crawlspace, Silent Arbiter, No Mercy, Rakdos Charm, Terminate or Bedevil while opponents are forced to fight each other.",
        "Your hand contains Demonic Tutor with enough lands or ramp to cast it and still play a spell the following turn."
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Demonic Tutor",
        "Bloodchief Ascension",
        "Mogis, God of Slaughter"
      ],
      "mulliganWarnings": [
        "No-decision hands with only expensive 5- to 8-mana slug threats and no ramp, lands or card draw will be too slow to affect the first rotations at the table.",
        "Do not keep a hand that needs Temple of the False God to function or that has only one land with two Rakdos Carnarium-style enters-tapped lands.",
        "Hands without any removal, protection or goad effect while you plan to donate Xantcha, Sleeper Agent to an aggressive player will get punished by that player's whole board."
      ],
      "firstThreeTurns": "Turn 1: Play a land and, with Bloodchief Ascension, Curse of Opulence or Sol Ring, get your cheapest payoff or ramp online. Turn 2: Cast Rakdos Signet, Talisman of Indulgence, Arcane Signet, Fellwar Stone, Curse of Disturbance or Phyrexian Arena. Turn 3: Cast Xantcha, Sleeper Agent donating her to the strongest or most chaotic opponent, activate her ability at least once, and leave mana open for Rakdos Charm or Terminate if someone attacks you."
    },
    "tutors": [
      {
        "tutorCard": "Demonic Tutor",
        "canFind": "Any nonland card in your library, searched at sorcery speed for 1 mana and 3 life, which in this deck means your slug enchantments, goad finishers, removal and big-mana X spells.",
        "topTargets": [
          {
            "cardName": "Torment of Hailfire",
            "situation": "Late game with Cabal Coffers or Crypt Ghast mana available and opponents still above 10 life, to end the game immediately."
          },
          {
            "cardName": "Mogis, God of Slaughter",
            "situation": "Early to midgame when you need a permanent indestructible slug engine and no Painful Quandary or Phyrexian Arena is in hand."
          },
          {
            "cardName": "Disrupt Decorum",
            "situation": "When the table has developed large boards and you need to redirect attacks away from you while creating a political combat step."
          }
        ]
      }
    ],
    "turnReminders": [
      "Activate Xantcha, Sleeper Agent's {3} ability every turn, even for 2 life to her controller, to keep drawing cards and remind the table who her owner is.",
      "Track goad and vow restrictions before combat: Disrupt Decorum, Kardur, Doomscourge, Karazikar, the Eye Tyrant, Vow of Lightning, Vow of Malice and Shiny Impetus must send attacks away from you.",
      "Count slug triggers aloud: Mogis, God of Slaughter, Painful Quandary, Marchesa's Decree, Bloodchief Ascension and Sower of Discord affect every opponent each turn.",
      "Pay life for card draw only when it advances the slug plan: Phyrexian Arena, Underworld Connections, Vilis, Broker of Blood and Gix, Yawgmoth Praetor trade life for cards while opponents lose theirs faster.",
      "Check Cabal Coffers and Crypt Ghast mana before deciding to tutor or cast Exsanguinate or Torment of Hailfire, and announce Havoc Festival or Archfiend of Despair life adjustments clearly."
    ],
    "tablePoliticsNote": "You are not the villain; Xantcha, Sleeper Agent does the attacking and her owner loses life to her ability while you draw cards, so frame deals as redirecting her latest owner toward the leader. Offer not to activate Xantcha against a player, to move Curse of Opulence or Curse of Disturbance, or to hold Disrupt Decorum in exchange for attacks elsewhere, but never promise to stop Painful Quandary, Mogis, God of Slaughter or Havoc Festival once they are in play. Expect the table to gang up on you after a successful Torment of Hailfire or Sire of Insanity, so keep Rakdos Charm, Chaos Warp, Terminate and Damnation available for self-defense."
  },
  "rakdosmidrange": {
    "deckId": "rakdosmidrange",
    "summary": "Classic Rakdos midrange: Thoughtseize away the threat, kill everything else cheap, then bury them under Sheoldred, Fable value, and card advantage from Liliana and Kroxa.",
    "gamePlan": {
      "early": "Turn 1 Thoughtseize to strip the best card. Turn 2 Bloodtithe Harvester or Misery's Shadow, or hold Fatal Push / Bonecrusher Giant // Stomp mana up. Trade efficiently, do not race early.",
      "mid": "Deploy Fable of the Mirror-Breaker // Reflection of Kiki-Jiki and Graveyard Trespasser // Graveyard Glutton on curve. Use Liliana of the Veil to shred hands and force discards. Keep killing the biggest threat each turn.",
      "late": "Stick Sheoldred, the Apocalypse, copy your best Goblin with Reflection of Kiki-Jiki, and escape Kroxa, Titan of Death's Hunger to drain. Finish with manlands Mutavault, Hive of the Eye Tyrant, and Den of the Bugbear."
    },
    "winConditions": [
      "Sheoldred, the Apocalypse punishing every draw while you out-value them",
      "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki copying a payoff and making Treasures",
      "Escaped Kroxa, Titan of Death's Hunger draining repeatedly",
      "Manland beats after the board is cleared"
    ],
    "ratings": {
      "overall": 7,
      "powerBracket": 3,
      "consistency": 4,
      "interaction": 5,
      "speed": 3,
      "resilience": 3,
      "complexity": 3
    },
    "bestCards": [
      {
        "cardName": "Thoughtseize",
        "tier": "MVP",
        "why": "Turn 1 information and removal of their best card. Never a dead keep with a land."
      },
      {
        "cardName": "Sheoldred, the Apocalypse",
        "tier": "Finisher",
        "why": "Turns their card draw into your lifegain and their damage. Must be answered or you run away with the game."
      },
      {
        "cardName": "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki",
        "tier": "Engine",
        "why": "Looting, Treasure ramp, then a token maker that copies your best creature. The late-game engine."
      },
      {
        "cardName": "Fatal Push",
        "tier": "Utility",
        "why": "Cheapest removal in the deck. Hold it for the opponent's best one- or two-drop, not the first random creature."
      },
      {
        "cardName": "Liliana of the Veil",
        "tier": "Engine",
        "why": "Pluses to strip a card, minuses to kill a creature. Wins the grind if unanswered."
      },
      {
        "cardName": "Bonecrusher Giant // Stomp",
        "tier": "Utility",
        "why": "Flexible creature and instant-speed damage that cannot be countered. Stomp face to finish games."
      }
    ],
    "mechanics": [
      {
        "name": "Discard and Hand Control",
        "reminder": "Thoughtseize and Liliana of the Veil plus each turn. Always make them discard the card that helps them most, not just cheapest.",
        "gotcha": "Liliana minusing can force you to discard if both have no cards. Do not ult into an empty hand race carelessly.",
        "keyCards": [
          "Thoughtseize",
          "Liliana of the Veil"
        ]
      },
      {
        "name": "Fable Looting",
        "reminder": "Chapter II lets you loot. Discard Kroxa, Titan of Death's Hunger or a land you do not need to set up escape and fix draws.",
        "gotcha": "The Treasure chapter is real ramp. Do not waste it looting when you are short on mana.",
        "keyCards": [
          "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki",
          "Kroxa, Titan of Death's Hunger"
        ]
      },
      {
        "name": "Revolt and Daybound",
        "reminder": "Fatal Push gets Revolt bonus after any permanent leaves play. Graveyard Trespasser // Graveyard Glutton flips at night if players pass with few spells.",
        "gotcha": "Do not break your own night plan by holding up cheap spells every turn if you need Trespasser flipped for Ward and lifegain.",
        "keyCards": [
          "Fatal Push",
          "Graveyard Trespasser // Graveyard Glutton"
        ]
      },
      {
        "name": "Escape Graveyard Setup",
        "reminder": "Bloodtithe Harvester creates a Blood token to sacrifice for loot and removal. Kroxa needs Escape fodder from discard and trades.",
        "gotcha": "Do not exile your whole graveyard with Graveyard Trespasser // Graveyard Glutton if you still need Kroxa escape fuel.",
        "keyCards": [
          "Kroxa, Titan of Death's Hunger",
          "Bloodtithe Harvester",
          "Graveyard Trespasser // Graveyard Glutton"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "2-3 lands with at least one source of each color by turn 2. Blood Crypt, Haunted Ridge, Sulfurous Springs, Blightstep Pathway // Searstep Pathway",
      "keepCriteria": [
        "Keep 2-3 lands, double black or double red available early",
        "Early interaction: Thoughtseize, Fatal Push, or Bonecrusher Giant // Stomp",
        "A turn 2 or 3 play: Bloodtithe Harvester, Misery's Shadow, Fable of the Mirror-Breaker // Reflection of Kiki-Jiki, or Graveyard Trespasser // Graveyard Glutton"
      ],
      "autoKeepCards": [
        "Thoughtseize",
        "Fatal Push",
        "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki",
        "Sheoldred, the Apocalypse"
      ],
      "mulliganWarnings": [
        "No colored source on turn 1-2 for Thoughtseize or removal",
        "Five lands and no low-cost interaction",
        "Only expensive threats with no way to survive turns 1-3"
      ],
      "firstThreeTurns": "Turn 1 land plus Thoughtseize if you have black, otherwise pass with Fatal Push mana. Turn 2 Bloodtithe Harvester or Misery's Shadow, or hold removal. Turn 3 Fable of the Mirror-Breaker // Reflection of Kiki-Jiki, Graveyard Trespasser // Graveyard Glutton, or Bonecrusher Giant // Stomp depending on the board. Prioritize hand control first."
    },
    "tutors": [],
    "turnReminders": [
      "Use Thoughtseize before committing to a plan",
      "Kill the biggest creature each turn, save Dreadbore for planeswalkers",
      "Loot away Kroxa, Titan of Death's Hunger with Fable",
      "Activate manlands only after removal is spent",
      "Stomp with Bonecrusher Giant // Stomp at end of turn or to face to close"
    ],
    "tablePoliticsNote": "In multiplayer-style thinking, be the quiet control deck: do not advertise Sheoldred, the Apocalypse as lethal until it sticks, and use removal on whoever is ahead, not on the player behind you."
  },
  "araumi": {
    "deckId": "araumi",
    "summary": "Pauper Commander Dimir encore combo-value: mill yourself fast with cheap cantrips, load the graveyard, then encore bombs like Gray Merchant of Asphodel, Mulldrifter, and Dinrova Horror for three opponents at once.",
    "gamePlan": {
      "early": "Turns 1-2: play a land and a mill cantrip - Thought Scour, Mental Note, Otherworldly Gaze, or Consider - or Mire Triton. Ramp with Arcane Signet / Dimir Signet while filling the graveyard.",
      "mid": "Keep milling and drawing. Sacrifice a cheap ETB creature with Village Rites or Corrupted Conviction to encore it the same turn. Protect your setup with Counterspell, Negate, Dive Down, and Shore Up.",
      "late": "Tap Araumi of the Dead Tide, exile cards equal to your opponents, and encore Gray Merchant of Asphodel for massive drain, Mulldrifter for a fistful of cards, or Dinrova Horror / Peregrine Drake for tempo and infinite mana loops. Close with Mirkwood Bats triggers."
    },
    "winConditions": [
      "Encore Gray Merchant of Asphodel draining all opponents for devotion to black",
      "Encore Mulldrifter / Peregrine Drake loops drawing and untapping into more encores",
      "Encore Dinrova Horror returning threats repeatedly while the table runs out of answers",
      "Mirkwood Bats / Vampire Sovereign draining from repeated ETB encores"
    ],
    "ratings": {
      "overall": 6,
      "powerBracket": 3,
      "consistency": 3,
      "interaction": 3,
      "speed": 3,
      "resilience": 3,
      "complexity": 4
    },
    "bestCards": [
      {
        "cardName": "Araumi of the Dead Tide",
        "tier": "MVP",
        "why": "The whole deck. Encore turns one mediocre creature into three copies against three opponents."
      },
      {
        "cardName": "Gray Merchant of Asphodel",
        "tier": "Finisher",
        "why": "The classic encore kill. Five devotion in three copies drains the table and gains you a mountain of life."
      },
      {
        "cardName": "Mulldrifter",
        "tier": "Engine",
        "why": "Evoke it for two cards, or encore it for six cards. Best refill in the deck."
      },
      {
        "cardName": "Peregrine Drake",
        "tier": "Engine",
        "why": "Untaps lands on ETB. Encore it with Crashing Drawbridge or another haste source to untap again and encore a second target."
      },
      {
        "cardName": "Thought Scour",
        "tier": "Engine",
        "why": "One mana, mill two and draw. Exactly what this deck wants on turn 1."
      },
      {
        "cardName": "Dinrova Horror",
        "tier": "Utility",
        "why": "Bounce a threat on ETB, encore for three bounces. Premium encore target late."
      },
      {
        "cardName": "Stinkweed Imp",
        "tier": "Engine",
        "why": "Dredge 5 lets you reload the graveyard any time you draw it. Deathtouch chump blocks too."
      },
      {
        "cardName": "Songs of the Damned",
        "tier": "Utility",
        "why": "Black ritual scaling with your graveyard size. Cast it after milling to pay encore costs."
      }
    ],
    "mechanics": [
      {
        "name": "Encore",
        "reminder": "Exile cards from your graveyard equal to the number of opponents, pay the creature's mana cost, get a token copy for each opponent with haste. Exile the original card and the tokens at end of turn.",
        "gotcha": "You need enough distinct cards to exile. With three opponents you must exile three cards, not just one big bomb. Do not encore before you have fodder.",
        "keyCards": [
          "Araumi of the Dead Tide",
          "Gray Merchant of Asphodel",
          "Mulldrifter"
        ]
      },
      {
        "name": "Mill Yourself First",
        "reminder": "Thought Scour, Mental Note, Otherworldly Gaze, Consider, and Mire Triton are not cantrips - they are setup. Mill before you cast Araumi.",
        "gotcha": "Mill yourself, not Bojuka Bog targets for opponents. Watch for graveyard hate and do not dump your only bomb before protecting it.",
        "keyCards": [
          "Thought Scour",
          "Otherworldly Gaze",
          "Mire Triton",
          "Stinkweed Imp"
        ]
      },
      {
        "name": "Evoke Mulldrifter",
        "reminder": "You can Evoke Mulldrifter for one blue instead of five mana, drawing two without ever casting it normally.",
        "gotcha": "Evoke sacrifice still triggers ETB, but the creature will not stay in play to encore from the battlefield - it goes to the graveyard instead, which is often what you want anyway.",
        "keyCards": [
          "Mulldrifter"
        ]
      },
      {
        "name": "Sacrifice Outlets",
        "reminder": "Village Rites and Corrupted Conviction sacrifice a cheap creature for cards and put it in the graveyard ready to encore immediately.",
        "gotcha": "Only sacrifice a creature you actually have in your encore plan. Do not sac a Peregrine Drake before you have Crashing Drawbridge or haste for the copies.",
        "keyCards": [
          "Village Rites",
          "Corrupted Conviction",
          "Peregrine Drake",
          "Crashing Drawbridge"
        ]
      },
      {
        "name": "Protection and Counters",
        "reminder": "Keep Counterspell / Negate up for graveyard hate and board wipes. Dive Down, Shore Up, and You See a Guard Approach protect Araumi herself.",
        "gotcha": "Araumi costs five. Do not tap out into removal without a counterspell or a protection spell in hand.",
        "keyCards": [
          "Counterspell",
          "Negate",
          "Dive Down",
          "Araumi of the Dead Tide"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3-4 lands split between Island and Swamp, ideally with an early mill spell. Dimir Aqueduct, Command Tower, Evolving Wilds",
      "keepCriteria": [
        "3+ lands with both colors available",
        "At least one turn 1-2 mill spell: Thought Scour, Mental Note, Otherworldly Gaze, Consider",
        "A payoff creature already in hand or graveyard plan: Gray Merchant of Asphodel, Mulldrifter, Dinrova Horror, Peregrine Drake",
        "Early ramp: Arcane Signet, Dimir Signet, Mind Stone"
      ],
      "autoKeepCards": [
        "Thought Scour",
        "Otherworldly Gaze",
        "Mire Triton",
        "Stinkweed Imp",
        "Arcane Signet"
      ],
      "mulliganWarnings": [
        "No Island or no Swamp by turn 3",
        "No mill spell and no way to fill the graveyard before Araumi",
        "Only expensive encore targets and no cheap setup",
        "One land hands - you will never cast Araumi of the Dead Tide on time"
      ],
      "firstThreeTurns": "Turn 1: land, pass or Thought Scour / Otherworldly Gaze. Turn 2: Mire Triton, Consider, or Arcane Signet / Dimir Signet. Turn 3: keep milling with Strategic Planning, Ransack the Lab, or Gorging Vulture, hold up Defile / Tragic Slip if threatened. Do not cast Araumi until you have at least one worthy graveyard target and protection."
    },
    "tutors": [
      {
        "tutorCard": "Evolving Wilds",
        "canFind": "Basic Island or Swamp to fix colors and thin the deck",
        "topTargets": [
          {
            "cardName": "Island",
            "situation": "You need blue for Mulldrifter, Counterspell, or Araumi"
          },
          {
            "cardName": "Swamp",
            "situation": "You need black for Gray Merchant of Asphodel devotion and rituals"
          }
        ]
      },
      {
        "tutorCard": "Ash Barrens",
        "canFind": "Basic Island or Swamp, or cycle it early to find a land drop",
        "topTargets": [
          {
            "cardName": "Island",
            "situation": "Early fixing while keeping a blue source untapped"
          },
          {
            "cardName": "Swamp",
            "situation": "You are black-heavy and need devotion sources"
          }
        ]
      },
      {
        "tutorCard": "Terramorphic Expanse",
        "canFind": "Basic Island or Swamp to fix colors and thin the deck",
        "topTargets": [
          {
            "cardName": "Island",
            "situation": "Default find when you need blue untapped next turn off a fetch timing"
          },
          {
            "cardName": "Swamp",
            "situation": "You need black mana for an encore payment this turn"
          }
        ]
      }
    ],
    "turnReminders": [
      "Mill yourself before casting Araumi of the Dead Tide",
      "Count exile fodder: one card per opponent",
      "Encore Mulldrifter to refill, Gray Merchant of Asphodel to finish",
      "Give encore tokens haste with Crashing Drawbridge if you need them to attack",
      "Hold a counterspell for Bojuka Bog and graveyard exile effects"
    ],
    "tablePoliticsNote": "You are the graveyard deck - everyone will watch your graveyard. Stay friendly, encore a small rat like Chittering Rats or Fleshbag Marauder first to look non-threatening, then go for the Gray Merchant of Asphodel encore when the table has tapped out."
  }
};
