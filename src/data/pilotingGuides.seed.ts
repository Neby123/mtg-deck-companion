import type { DeckPilotingGuide } from '../schema/deckSchema';

export const PILOTING_GUIDES_BY_ID: Record<string, DeckPilotingGuide> = {
  "alela": {
    "deckId": "alela",
    "summary": "Esper artifacts-and-enchantments tempo that turns cheap permanents into a wide flying Faerie board once Alela, Artful Provocateur hits the table. Stack taxing draw engines early, snowball tokens with anthems, and close in the air behind instant-speed protection.",
    "gamePlan": {
      "early": "Lead with Esper lands, fast mana like Sol Ring and signets, and a cheap value engine such as Esper Sentinel, Mystic Remora, Bitterblossom, or Rhystic Study. Look to land Alela around turn 4 (or turn 2-3 with Sol Ring plus a signet).",
      "mid": "Chain cheap artifacts and enchantments while Alela is out to flood the board with 1/1 flyers. Bitterblossom adds fresh bodies every upkeep, Smothering Tithe funds explosive multi-spell turns, and Anointed Procession doubles your output.",
      "late": "Convert the swarm into a lethal air strike with Cathars' Crusade, Dictate of Heliod, Force of Virtue, or Akroma's Will. Hold Teferi's Protection for an opponent's turn so your board phases back in ready to swing, or reset uneven boards with selective Farewell modes."
    },
    "winConditions": [
      "Swarm the air with flying Faerie tokens backed by stacked anthems and Akroma's Will.",
      "Pull far ahead on cards and mana with Rhystic Study, Mystic Remora, and Smothering Tithe.",
      "Phase through a wipe on an opponent's turn with Teferi's Protection, untap, and swing for lethal."
    ],
    "ratings": {
      "overall": 7,
      "powerBracket": 4,
      "consistency": 4,
      "interaction": 4,
      "speed": 3,
      "resilience": 3,
      "complexity": 3
    },
    "bestCards": [
      {
        "cardName": "Alela, Artful Provocateur",
        "tier": "MVP",
        "why": "Every artifact or enchantment you cast makes a 1/1 flying Faerie, and she buffs all your other flyers +1/+0."
      },
      {
        "cardName": "Rhystic Study",
        "tier": "Engine",
        "why": "The best draw engine in Esper. Opponents either slow down every turn or hand you fresh spells to trigger Alela."
      },
      {
        "cardName": "Bitterblossom",
        "tier": "Engine",
        "why": "Pumps out a flying Faerie every upkeep for 1 life, feeding anthems and Bident of Thassa draws even after a dry hand."
      },
      {
        "cardName": "Smothering Tithe",
        "tier": "Engine",
        "why": "Snowballs Treasures as opponents draw so you can deploy Alela, dump your hand, and still hold countermagic."
      },
      {
        "cardName": "Cathars' Crusade",
        "tier": "Finisher",
        "why": "Puts a +1/+1 counter on your entire team every time a Faerie enters, turning small swarms into massive threats."
      },
      {
        "cardName": "Anointed Procession",
        "tier": "Engine",
        "why": "Doubles every Faerie from Alela and Bitterblossom plus every Treasure from Smothering Tithe."
      },
      {
        "cardName": "Teferi's Protection",
        "tier": "Utility",
        "why": "Saves your whole board through wipes or lethal attacks so you untap untouched for the swing back."
      }
    ],
    "mechanics": [
      {
        "name": "Cast Triggers vs. Ongoing Token Makers",
        "reminder": "Alela checks when you cast an artifact or enchantment, so killing her or countering the spell still leaves you the Faerie token.",
        "gotcha": "Bitterblossom's upkeep trigger and Smothering Tithe's Treasures enter directly and do not re-trigger Alela after the initial cast.",
        "keyCards": [
          "Alela, Artful Provocateur",
          "Bitterblossom",
          "Smothering Tithe",
          "Anointed Procession"
        ]
      },
      {
        "name": "Anthem Math & Crusade Counters",
        "reminder": "Keep static anthems (Intangible Virtue, Dictate of Heliod, Force of Virtue) separate from Cathars' Crusade counters.",
        "gotcha": "Older tokens end up bigger than newly created ones under Cathars' Crusade, so track entry order in groups.",
        "keyCards": [
          "Cathars' Crusade",
          "Dictate of Heliod",
          "Force of Virtue",
          "Intangible Virtue"
        ]
      },
      {
        "name": "Taxing Draw Engines",
        "reminder": "Call out Rhystic Study on every opposing spell, Mystic Remora on noncreature spells, and Esper Sentinel on each opponent's first noncreature spell per turn.",
        "gotcha": "Buffing Esper Sentinel's power raises its tax. Stop paying Mystic Remora's cumulative upkeep once it slows your own board down.",
        "keyCards": [
          "Rhystic Study",
          "Esper Sentinel",
          "Mystic Remora",
          "Bident of Thassa"
        ]
      },
      {
        "name": "Phasing & Exile Wipes",
        "reminder": "Fire Teferi's Protection on an opponent's turn to dodge sweeps and phase back in before your untap step.",
        "gotcha": "Farewell exiles through indestructible and hits your own artifacts and enchantments if you pick those modes.",
        "keyCards": [
          "Teferi's Protection",
          "Farewell",
          "Flawless Maneuver",
          "Akroma's Will"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3 lands covering {W}{U}{B}, or 2 lands with Sol Ring or a two-mana rock.",
      "keepCriteria": [
        "Early ramp or a turn-1 tax piece (Sol Ring, Esper Sentinel, Mystic Remora).",
        "At least one engine to keep cards or tokens flowing past turn 3.",
        "Clean color access toward {1}{W}{U}{B} without awkward tapped sequencing.",
        "Cheap artifacts or enchantments ready to fire off after Alela lands."
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Rhystic Study",
        "Esper Sentinel",
        "Bitterblossom",
        "Mystical Tutor"
      ],
      "mulliganWarnings": [
        "Slow hands with zero ramp and zero card draw.",
        "6 lands and no plays before turn 4.",
        "Top-heavy anthems with no token producers or cheap triggers."
      ],
      "firstThreeTurns": "Ideal opening: Turn 1 land into Sol Ring plus a two-mana rock (or Esper Sentinel / Mystic Remora). Turn 2 land into Bitterblossom, a signet, or Alela ahead of curve with fast mana. Turn 3 land into Rhystic Study or Tocasia's Welcome, setting up Alela on turn 4 with cheap triggers lined up."
    },
    "tutors": [
      {
        "tutorCard": "Demonic Tutor",
        "canFind": "Any card to hand",
        "topTargets": [
          {
            "cardName": "Rhystic Study",
            "situation": "Early game when you want cards flowing for the rest of the match."
          },
          {
            "cardName": "Bitterblossom",
            "situation": "When you need a cheap, repeatable body source after a wipe."
          },
          {
            "cardName": "Cathars' Crusade",
            "situation": "Mid-to-late game when you are ready to turn new tokens into lethal power."
          }
        ]
      },
      {
        "tutorCard": "Mystical Tutor",
        "canFind": "Instant or sorcery to top of library",
        "topTargets": [
          {
            "cardName": "Teferi's Protection",
            "situation": "When a board wipe or lethal combat is coming before your next turn."
          },
          {
            "cardName": "Fierce Guardianship",
            "situation": "Free protection for Alela once she is out."
          },
          {
            "cardName": "Dovin's Veto",
            "situation": "Uncounterable answer to a combo piece or opposing wipe."
          }
        ]
      }
    ],
    "turnReminders": [
      "Call Rhystic Study, Mystic Remora, Esper Sentinel, and Smothering Tithe triggers every time.",
      "Force of Virtue can be flashed in free on an opponent's turn by exiling a white card.",
      "Keep Cathars' Crusade dice grouped by when batches of Faeries entered.",
      "Save Teferi's Protection for an opponent's turn so your board phases back in before you untap."
    ],
    "tablePoliticsNote": "Play low-profile while your taxes pile up cards and Treasures. Remind opponents they can pay the taxes at any time, then save your countermagic for the one turn you swing out to win."
  },
  "avacyn": {
    "deckId": "avacyn",
    "summary": "Mono-white Angel pillowfort and damage-prevention control. Lock down ground attacks with Moat and Crawlspace, keep land drops flowing with Land Tax and Weathered Wayfarer, then finish in the air with equipped Angels and Avacyn, Angel of Hope.",
    "gamePlan": {
      "early": "Aim for turn-1 Land Tax, Esper Sentinel, Mother of Runes, Giver of Runes, or Sol Ring, followed by Pearl Medallion (discounts white spells), Sensei's Divining Top, Wayfarer's Bauble, or Archaeomancer's Map to keep land drops flowing toward five-plus mana.",
      "mid": "Put up defensive walls (Moat, Magus of the Moat, Crawlspace, Silent Arbiter) and stick Smothering Tithe or Smuggler's Share. Land Avacyn, Guardian Angel once you have {2}{W}{W}{W} and mana to keep your best creatures or planeswalkers safe from red, green, or black damage.",
      "late": "Close behind Avacyn, Angel of Hope making your board indestructible, pair her with destroy-based wipes like Wrath of God or Hour of Revelation, recur fallen Angels with Emeria, the Sky Ruin and Emeria Shepherd, and suit up a flyer with Blackblade Reforged or Commander's Plate."
    },
    "winConditions": [
      "Close in the air with equipped Angels once Moat or Silent Arbiter shuts down ground attacks.",
      "Stick Avacyn, Angel of Hope and break symmetry with Wrath of God, Hour of Revelation, or Austere Command.",
      "Out-grind the table on recursive Emeria, the Sky Ruin / Emeria Shepherd value and Smothering Tithe mana."
    ],
    "ratings": {
      "overall": 6,
      "powerBracket": 3,
      "consistency": 3,
      "interaction": 3,
      "speed": 1,
      "resilience": 4,
      "complexity": 2
    },
    "bestCards": [
      {
        "cardName": "Avacyn, Guardian Angel",
        "tier": "MVP",
        "why": "Shields another creature for {1}{W}, or a player or planeswalker for {5}{W}{W}, against all damage from one color."
      },
      {
        "cardName": "Avacyn, Angel of Hope",
        "tier": "Finisher",
        "why": "Eight-mana flying closer that gives your whole board indestructible and turns destroy wipes one-sided."
      },
      {
        "cardName": "Moat",
        "tier": "Engine",
        "why": "Shuts down every ground attacker while letting your Angels swing freely overhead."
      },
      {
        "cardName": "Land Tax",
        "tier": "Engine",
        "why": "Guarantees every land drop and thins basics out of your deck whenever someone ramps ahead of you."
      },
      {
        "cardName": "Smothering Tithe",
        "tier": "Engine",
        "why": "Bridges the gap to your 7- and 8-mana Angels and fuels Avacyn's {5}{W}{W} activation."
      },
      {
        "cardName": "Teferi's Protection",
        "tier": "Utility",
        "why": "Emergency reset button that saves your permanents and life total until your next turn."
      },
      {
        "cardName": "Enlightened Tutor",
        "tier": "Utility",
        "why": "Instant-speed setup to grab Moat, Sensei's Divining Top, Lightning Greaves, or Smothering Tithe on end step."
      }
    ],
    "mechanics": [
      {
        "name": "Damage Prevention Nuances",
        "reminder": "Resolve prevention before damage is dealt. Prismatic Strands stops a whole color, while Comeuppance reflects damage aimed at you or your planeswalkers from sources you do not control (including colorless).",
        "gotcha": "Avacyn, Guardian Angel can only shield another creature (not herself) with {1}{W}, and neither she nor Prismatic Strands can name colorless.",
        "keyCards": [
          "Avacyn, Guardian Angel",
          "Prismatic Strands",
          "Comeuppance"
        ]
      },
      {
        "name": "Attack Locks & Bypass Rules",
        "reminder": "Moat and Magus of the Moat stop non-flyers; Crawlspace caps attacks against you at two; Silent Arbiter caps combat to one attacker and one blocker for everyone.",
        "gotcha": "Unblockable does not get around Moat, Arbiter, or Crawlspace. Flying beats Moat, and Silent Arbiter restricts your own Angels too.",
        "keyCards": [
          "Moat",
          "Magus of the Moat",
          "Silent Arbiter",
          "Crawlspace"
        ]
      },
      {
        "name": "Protection, Shroud & Indestructible",
        "reminder": "Commander's Plate gives Avacyn protection from black, blue, red, and green. Lightning Greaves grants shroud, Swiftfoot Boots grants hexproof, and Champion's Helm grants hexproof to a legendary creature.",
        "gotcha": "Shroud blocks your own Mother of Runes, Giver of Runes, and Avacyn's {1}{W} from targeting the equipped creature (her {5}{W}{W} still targets players or planeswalkers). Indestructible beats Wrath of God, not Solitude, Swords to Plowshares, Promise of Loyalty, or Tragic Arrogance.",
        "keyCards": [
          "Lightning Greaves",
          "Swiftfoot Boots",
          "Champion's Helm",
          "Commander's Plate"
        ]
      },
      {
        "name": "Emeria & Land-Flow Pieces",
        "reminder": "Land Tax, Weathered Wayfarer, and Endless Horizons feed lands to hand; Archaeomancer's Map drops extra lands from hand when opponents stay ahead.",
        "gotcha": "Emeria, the Sky Ruin checks for seven or more Plains on the battlefield at upkeep. Scrying Sheets only taps for {C}, and its {1}{S} snow-reveal won't hit non-snow Plains.",
        "keyCards": [
          "Land Tax",
          "Endless Horizons",
          "Weathered Wayfarer",
          "Archaeomancer's Map",
          "Emeria, the Sky Ruin",
          "Scrying Sheets"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3-4 lands heavy on white pips, or 2 lands plus Sol Ring / Land Tax / Wayfarer's Bauble.",
      "keepCriteria": [
        "At least two white sources and a plan to reach triple white smoothly.",
        "An early engine like Land Tax, Esper Sentinel, Mother of Runes, or Sensei's Divining Top.",
        "One cheap answer (Swords to Plowshares, Path to Exile, Blacksmith's Skill) for aggressive tables.",
        "Ramp or land flow to bridge into 5+ mana Angels."
      ],
      "autoKeepCards": [
        "Land Tax",
        "Esper Sentinel",
        "Mother of Runes",
        "Sol Ring",
        "Enlightened Tutor",
        "Swords to Plowshares"
      ],
      "mulliganWarnings": [
        "Colorless-heavy hands that stall on white pips.",
        "Multiple 6-to-8-mana Angels with no ramp, Land Tax, or early blockers.",
        "Equipment-only hands without creatures or card draw."
      ],
      "firstThreeTurns": "Ideal opening: Turn 1 Plains into Land Tax, Esper Sentinel, Mother of Runes, or Sol Ring. Turn 2 land into Pearl Medallion, Sensei's Divining Top, or Wayfarer's Bauble. Turn 3 land into Thaumatic Compass (holding Swords to Plowshares or Path to Exile), or Archaeomancer's Map / Crawlspace if you hit Sol Ring. That sets up Avacyn, Guardian Angel cleanly on turn 4-5 with protection."
    },
    "tutors": [
      {
        "tutorCard": "Enlightened Tutor",
        "canFind": "Artifact or enchantment to top of library",
        "topTargets": [
          {
            "cardName": "Sensei's Divining Top",
            "situation": "Early game to smooth out draws and pair with Land Tax shuffles."
          },
          {
            "cardName": "Lightning Greaves",
            "situation": "To suit up your next Angel with haste and shroud."
          },
          {
            "cardName": "Smuggler's Share",
            "situation": "Against ramp-heavy or wheeling tables to keep pace on mana and cards."
          }
        ]
      },
      {
        "tutorCard": "Steelshaper's Gift",
        "canFind": "Equipment card to hand",
        "topTargets": [
          {
            "cardName": "Commander's Plate",
            "situation": "Gives Avacyn +3/+3 and protection from every non-white color."
          },
          {
            "cardName": "Champion's Helm",
            "situation": "Hexproof for a legendary Angel without shutting off your own Rune givers."
          },
          {
            "cardName": "Blackblade Reforged",
            "situation": "Turns a big mono-white land count into a fast commander-damage clock."
          }
        ]
      },
      {
        "tutorCard": "Weathered Wayfarer",
        "canFind": "Any land card to hand (if an opponent has more lands)",
        "topTargets": [
          {
            "cardName": "Emeria, the Sky Ruin",
            "situation": "Mid-game recursion engine once you are climbing toward seven Plains."
          },
          {
            "cardName": "Maze of Ith",
            "situation": "Stops a single huge commander or voltron attacker every combat."
          },
          {
            "cardName": "Plains",
            "situation": "Keep white pips flowing when you miss natural land drops."
          }
        ]
      },
      {
        "tutorCard": "Land Tax",
        "canFind": "Up to 3 basic lands to hand at upkeep (if an opponent has more lands)",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "Guarantees every land drop and fuels Emeria, the Sky Ruin."
          }
        ]
      },
      {
        "tutorCard": "Endless Horizons",
        "canFind": "Plains cards exiled; 1 back to hand each upkeep",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "Banks future land drops while thinning basics off the top of your deck."
          }
        ]
      },
      {
        "tutorCard": "Archaeomancer's Map",
        "canFind": "Up to 2 basic Plains to hand on ETB",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "Feeds its ability to drop a land from hand whenever an opponent's land enters while they control more lands than you."
          }
        ]
      },
      {
        "tutorCard": "Burnished Hart",
        "canFind": "Up to 2 basic lands to battlefield tapped",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "Six total mana to jump two Plains toward Avacyn, Angel of Hope and Emeria."
          }
        ]
      }
    ],
    "turnReminders": [
      "Giver of Runes can name colorless; Mother of Runes cannot.",
      "Remember Lightning Greaves shroud blocks your own Mother of Runes and Avacyn abilities.",
      "Check upkeep count for Emeria, the Sky Ruin and Land Tax before drawing.",
      "Call out Smothering Tithe and Smuggler's Share triggers every turn."
    ],
    "tablePoliticsNote": "Offer Avacyn's {5}{W}{W} shield or Prismatic Strands as table saves to stop whoever is ahead, keeping attention off your slow march toward Avacyn, Angel of Hope. Comeuppance only covers you and your planeswalkers against sources you do not control."
  },
  "kaalia": {
    "deckId": "kaalia",
    "summary": "High-speed Mardu ambush deck built around dropping huge Angels, Demons, and Dragons straight from hand tapped and attacking whenever Kaalia of the Vast swings. Ramp into haste boots early, cheat out your deadliest threat before blockers, and back it up with tutors and Sneak Attack.",
    "gamePlan": {
      "early": "Look for Mardu colors, two-mana ramp or Sol Ring, haste/protection (Lightning Greaves, Swiftfoot Boots, Mother of Runes), and one bomb Angel, Demon, or Dragon. Dream curve puts Kaalia out swinging on turn 3 behind Greaves; normal curve swings on turn 4.",
      "mid": "Chain Kaalia attack triggers before blockers are declared. Pick creatures with killer ETB, combat-damage, or static payoffs (Rune-Scarred Demon, Burning-Rune Demon, Master of Cruelties, Ancient Copper Dragon, Gisela, Vilis). Multiply triggers with Isshin or Strionic Resonator.",
      "late": "Use tutors and Vilis card draw to refill, pivot to Sneak Attack if Kaalia gets taxed out, and finish cleanly with extra combats from a hard-cast Aurelia or Scourge of the Throne."
    },
    "winConditions": [
      "Drop Master of Cruelties with an unblocked Kaalia to knock a player to 1 and finish them with Kaalia's damage.",
      "Snowball combat with Gisela, Blade of Goldnight, Ancient Copper Dragon, and Isshin / Strionic Resonator.",
      "Close with extra combats once Aurelia, the Warleader or Scourge of the Throne is declared as an attacker."
    ],
    "ratings": {
      "overall": 8,
      "powerBracket": 4,
      "consistency": 4,
      "interaction": 4,
      "speed": 5,
      "resilience": 2,
      "complexity": 3
    },
    "bestCards": [
      {
        "cardName": "Kaalia of the Vast",
        "tier": "MVP",
        "why": "Every time she swings at an opponent, you drop an Angel, Demon, or Dragon from hand tapped and attacking for free."
      },
      {
        "cardName": "Master of Cruelties",
        "tier": "Finisher",
        "why": "Unblocked beside Kaalia, it drops that opponent to 1 life so Kaalia's combat damage finishes them on the spot."
      },
      {
        "cardName": "Gisela, Blade of Goldnight",
        "tier": "Finisher",
        "why": "Doubles all damage dealt to opponents and prevents half (rounded up) of incoming damage to you and your permanents."
      },
      {
        "cardName": "Ancient Copper Dragon",
        "tier": "Finisher",
        "why": "Rolls a d20 worth of Treasures on combat damage, funding your whole hand or Sneak Attack turns."
      },
      {
        "cardName": "Vilis, Broker of Blood",
        "tier": "Engine",
        "why": "Turns every life loss into fresh cards and doubles as removal plus draw for {B} and 2 life."
      },
      {
        "cardName": "Serra's Emissary",
        "tier": "Utility",
        "why": "Name creatures to make your board unblockable and damage-proof in combat, or instants/sorceries to dodge targeted removal."
      },
      {
        "cardName": "Sneak Attack",
        "tier": "Engine",
        "why": "Backup {R} cheat engine when Kaalia gets answered, putting a creature card from hand onto the battlefield with haste (sacrificed at the next end step)."
      }
    ],
    "mechanics": [
      {
        "name": "ETB vs. Attack Triggers",
        "reminder": "Kaalia's trigger resolves during declare-attackers before blockers. Creatures dropped in trigger their ETB abilities and Master of Cruelties still works.",
        "gotcha": "Creatures cheated onto the field attacking miss 'whenever this creature attacks' triggers (Aurelia and Scourge only fire on their first natural attack each turn, and Scourge must attack the life leader) and Varragoth's Boast cannot be activated.",
        "keyCards": [
          "Kaalia of the Vast",
          "Aurelia, the Warleader",
          "Scourge of the Throne",
          "Master of Cruelties"
        ]
      },
      {
        "name": "Trigger Multipliers & Master of Cruelties",
        "reminder": "Isshin gives an extra Kaalia trigger automatically, while Strionic Resonator copies a triggered ability you control for {2}, {T}. You can also copy a declared Aurelia or Scourge trigger for extra combats.",
        "gotcha": "When Master of Cruelties triggers and sets life to 1, it assigns no combat damage that combat; keep another source like unblocked Kaalia to deal the final 1 point.",
        "keyCards": [
          "Isshin, Two Heavens as One",
          "Strionic Resonator",
          "Aurelia, the Warleader",
          "Scourge of the Throne"
        ]
      },
      {
        "name": "Shroud vs. Hexproof on Kaalia",
        "reminder": "Lightning Greaves equips for {0} and grants haste immediately; Swiftfoot Boots keeps Kaalia targetable by your own protection.",
        "gotcha": "Greaves gives shroud, so Mother of Runes cannot target Kaalia while she is wearing them.",
        "keyCards": [
          "Lightning Greaves",
          "Swiftfoot Boots",
          "Mother of Runes"
        ]
      },
      {
        "name": "Tutor & Wipe Timing",
        "reminder": "Razaketh pays 2 life and sacrifices another creature to tutor straight to hand; Rune-Scarred and Burning-Rune trigger on ETB when cheated in.",
        "gotcha": "Avacyn and Flawless Maneuver stop Damnation and lethal damage, not Farewell's exile. Keep Sneak Attack in reserve against wipe-heavy tables.",
        "keyCards": [
          "Razaketh, the Foulblooded",
          "Rune-Scarred Demon",
          "Burning-Rune Demon",
          "Farewell"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3 lands making {R}{W}{B}, plus a ramp rock or Lightning Greaves.",
      "keepCriteria": [
        "Fast access to {1}{R}{W}{B} by turn 3 or 4.",
        "At least one Angel, Demon, or Dragon worth cheating in.",
        "Haste or protection so Kaalia gets to swing at least once.",
        "A tutor or card-draw bomb if your hand is light on threats."
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Lightning Greaves",
        "Mother of Runes",
        "Demonic Tutor",
        "Enlightened Tutor"
      ],
      "mulliganWarnings": [
        "All 7- and 8-drop bombs with no colored mana or ramp.",
        "Swap out the flagged banned fast mana (see banner above) before official Commander nights.",
        "Haste boots with no way to fix {R}{W}{B} early."
      ],
      "firstThreeTurns": "Dream opening: Turn 1 Command Tower into Sol Ring. Turn 2 Badlands into Lightning Greaves. Turn 3 Scrubland into Kaalia, equip Greaves for {0}, swing, and drop Rune-Scarred Demon (tutoring Master of Cruelties or Gisela) or Ancient Copper Dragon straight onto the board. Without Sol Ring, ramp or play Mother of Runes on turns 1-2 and land Kaalia turn 3-4."
    },
    "tutors": [
      {
        "tutorCard": "Demonic Tutor",
        "canFind": "Any card to hand",
        "topTargets": [
          {
            "cardName": "Master of Cruelties",
            "situation": "Instant knockout line when an opponent has no flyers or blockers."
          },
          {
            "cardName": "Gisela, Blade of Goldnight",
            "situation": "To double up an already lethal board."
          },
          {
            "cardName": "Sneak Attack",
            "situation": "Backup cheat engine once Kaalia's commander tax gets steep."
          }
        ]
      },
      {
        "tutorCard": "Vampiric Tutor",
        "canFind": "Any card to top of library (lose 2 life)",
        "topTargets": [
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "Queue up huge Treasure generation for your next Kaalia swing."
          },
          {
            "cardName": "Vilis, Broker of Blood",
            "situation": "Refill your hand off life-loss spells, lands, and activations."
          }
        ]
      },
      {
        "tutorCard": "Enlightened Tutor",
        "canFind": "Artifact or enchantment to top of library",
        "topTargets": [
          {
            "cardName": "Lightning Greaves",
            "situation": "Set up turn-ahead haste and shroud for Kaalia."
          },
          {
            "cardName": "Sneak Attack",
            "situation": "Build a wipe-resistant backup plan."
          },
          {
            "cardName": "Strionic Resonator",
            "situation": "Double up Kaalia attacks when you have mana to spare."
          }
        ]
      },
      {
        "tutorCard": "Burning-Rune Demon",
        "canFind": "2 differently named cards on ETB (opponent picks 1 to hand, 1 to grave)",
        "topTargets": [
          {
            "cardName": "Master of Cruelties",
            "situation": "Pair with another must-answer finisher so either card advances your clock."
          },
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "Strong second half in any pile when you want mana next turn."
          }
        ]
      },
      {
        "tutorCard": "Rune-Scarred Demon",
        "canFind": "Any card to hand on ETB",
        "topTargets": [
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "Chain into Treasures on the following combat."
          },
          {
            "cardName": "Gisela, Blade of Goldnight",
            "situation": "Lock down incoming damage while doubling your counterpunch."
          }
        ]
      },
      {
        "tutorCard": "Razaketh, the Foulblooded",
        "canFind": "Any card to hand (pay 2 life, sacrifice another creature)",
        "topTargets": [
          {
            "cardName": "Master of Cruelties",
            "situation": "Grab a quick knockout target once you have expendable bodies."
          },
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "Line up your next explosive turn through combat Treasures."
          }
        ]
      },
      {
        "tutorCard": "Varragoth, Bloodsky Sire",
        "canFind": "Boast {1}{B}: target player tutors to top of library",
        "topTargets": [
          {
            "cardName": "Vilis, Broker of Blood",
            "situation": "Stack Vilis on top after attacking with Varragoth naturally."
          },
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "Line up a bomb for next turn's Kaalia attack."
          }
        ]
      }
    ],
    "turnReminders": [
      "Pick your Kaalia drop before blockers are declared; ETBs fire, attack triggers do not.",
      "Pair unblocked Master of Cruelties with Kaalia or another damage source to close from 1 life.",
      "Hold Flawless Maneuver for destroy wipes and Sneak Attack in hand if Farewell is expected."
    ],
    "tablePoliticsNote": "The table treats Kaalia as public enemy number one the moment she hits the board. Hold protection before casting her into open mana, and swing early at whichever player threatens wipes or fast combo wins."
  },
  "kykar": {
    "deckId": "kykar",
    "summary": "Jeskai spells-into-Polymorph lottery deck. Land Kykar, Wind's Fury, spin noncreature spells into flying Spirit tokens, then cash in a Spirit with Polymorph, Transmogrify, Proteus Staff, or Mass Polymorph to flip straight into monsters like Avacyn, Gisela, Consecrated Sphinx, Blazing Archon, or Stormtide Leviathan.",
    "gamePlan": {
      "early": "Sculpt your hand and ramp hard on turns 1-3 with Sol Ring, Arcane Signet, signets, Ponder, and Brainstorm. Dig for Jeskai mana, one Polymorph spell, and cheap interaction so Kykar comes down turn 3 (with Sol Ring + rock) or turn 4 protected.",
      "mid": "Turn every noncreature spell into a 1/1 flying Spirit with Kykar. Once you have fodder ready, flip a Spirit with Polymorph, Transmogrify, or Proteus Staff while keeping Swan Song, Arcane Denial, or Fierce Guardianship up to protect the jackpot you hit.",
      "late": "Build a wide Spirit wall and cash it all in with Mass Polymorph or Synthetic Destiny to flood the board with game-ending threats at once, then lock the door behind Teferi's Protection or Flawless Maneuver."
    },
    "winConditions": [
      "Flip into Avacyn, Angel of Hope or Gisela, Blade of Goldnight and protect them with cheap countermagic.",
      "Shut down opposing combat with Blazing Archon or Stormtide Leviathan while closing in the air.",
      "Fire Mass Polymorph or Synthetic Destiny off a wide Spirit board to drop every remaining threat at once."
    ],
    "ratings": {
      "overall": 7,
      "powerBracket": 4,
      "consistency": 3,
      "interaction": 5,
      "speed": 3,
      "resilience": 3,
      "complexity": 4
    },
    "bestCards": [
      {
        "cardName": "Kykar, Wind's Fury",
        "tier": "MVP",
        "why": "Every noncreature spell you cast while he is out makes a flying Spirit that doubles as red mana or Polymorph fodder."
      },
      {
        "cardName": "Polymorph",
        "tier": "Engine",
        "why": "Four-mana ticket to spin any expendable Spirit straight into a top-end bomb from your library."
      },
      {
        "cardName": "Mass Polymorph",
        "tier": "Finisher",
        "why": "Turns a board of Spirits (plus Kykar) into that many massive creatures from your deck in one shot."
      },
      {
        "cardName": "Smothering Tithe",
        "tier": "Engine",
        "why": "Prints Treasures every time opponents draw without paying {2}, funding big Polymorph and counterspell turns."
      },
      {
        "cardName": "Consecrated Sphinx",
        "tier": "Engine",
        "why": "Buries the table in cards (draw 2 whenever an opponent draws) and is one of your best flips."
      },
      {
        "cardName": "Avacyn, Angel of Hope",
        "tier": "Finisher",
        "why": "Indestructible flying centerpiece that shields your whole board from destroy-based wipes."
      },
      {
        "cardName": "Teferi's Protection",
        "tier": "Utility",
        "why": "Saves your jackpot board and life total through lethal swings or exile wipes like Farewell."
      }
    ],
    "mechanics": [
      {
        "name": "Polymorph Targeting & Stack Order",
        "reminder": "Cast Polymorph or Transmogrify only after a Spirit (or other creature) is already on the board to target.",
        "gotcha": "The Spirit Kykar makes from casting Polymorph arrives too late to be its own target, though you can sac it for {R} afterward. Do not sac Polymorph's target before it resolves or the spell fizzles.",
        "keyCards": [
          "Kykar, Wind's Fury",
          "Polymorph",
          "Transmogrify",
          "Proteus Staff"
        ]
      },
      {
        "name": "Single vs. Mass Transformations",
        "reminder": "Polymorph destroys, Transmogrify exiles, Proteus Staff bottoms (sorcery speed), and Divergent Transformations exiles two targets. Reality Scramble hits any card sharing a type with the permanent you bottom.",
        "gotcha": "Mass Polymorph and Synthetic Destiny exile all your creatures including Kykar and any jackpots already out; Synthetic Destiny waits until the next end step to reveal.",
        "keyCards": [
          "Mass Polymorph",
          "Synthetic Destiny",
          "Divergent Transformations",
          "Reality Scramble",
          "Proteus Staff"
        ]
      },
      {
        "name": "Miracle Setup with Terminus",
        "reminder": "Terminus casts for {W} as a miracle when it is the first card you draw in a turn.",
        "gotcha": "Leave Terminus on top with Ponder for your next draw step, or put it on top with Brainstorm and draw it during an opponent's turn to miracle it at instant speed.",
        "keyCards": [
          "Terminus",
          "Ponder",
          "Brainstorm"
        ]
      },
      {
        "name": "Cashing Spirits for Red Mana",
        "reminder": "Sacrifice Spirits via Kykar for {R} to chain extra cantrips, cast Impact Tremors, or hit Transmogrify ahead of curve.",
        "gotcha": "Make the mana before putting Polymorph on the stack, and keep at least one separate body alive to target.",
        "keyCards": [
          "Kykar, Wind's Fury",
          "Impact Tremors",
          "Lazotep Plating"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3 Jeskai lands, or 2 lands with Sol Ring or Arcane Signet, plus a cantrip.",
      "keepCriteria": [
        "Early cantrips (Ponder, Brainstorm) or ramp to hit {1}{U}{R}{W} smoothly.",
        "A Polymorph effect or Mystical Tutor / Gamble to find one.",
        "Cheap interaction (Swan Song, Fierce Guardianship, Arcane Denial) for the big turn."
      ],
      "autoKeepCards": [
        "Ponder",
        "Brainstorm",
        "Sol Ring",
        "Arcane Signet",
        "Mystical Tutor"
      ],
      "mulliganWarnings": [
        "No ramp and no cantrips to sculpt your opening turns.",
        "Stranded 7- and 8-drop monsters clogging your hand without Polymorph.",
        "Lands missing blue, red, or white pips with no rock to fix them."
      ],
      "firstThreeTurns": "Ideal opening: Turn 1 land into Sol Ring or a one-mana cantrip (Ponder / Brainstorm) to line up colors and hunt for a Polymorph effect. Turn 2 land into Arcane Signet or a signet (or hold up Swan Song / Arcane Denial). Turn 3 land into Kykar ahead of schedule if you hit fast mana, otherwise drop Impact Tremors or keep sculpting for turn-4 Kykar plus immediate protection."
    },
    "tutors": [
      {
        "tutorCard": "Mystical Tutor",
        "canFind": "Instant or sorcery to top of library",
        "topTargets": [
          {
            "cardName": "Polymorph",
            "situation": "Line up your next draw when Kykar already has Spirit fodder waiting."
          },
          {
            "cardName": "Mass Polymorph",
            "situation": "Queue a board-wide flip once you have a wide Spirit army."
          },
          {
            "cardName": "Teferi's Protection",
            "situation": "Lock in protection after landing a game-winning bomb."
          }
        ]
      },
      {
        "tutorCard": "Gamble",
        "canFind": "Any card to hand (then discard 1 at random)",
        "topTargets": [
          {
            "cardName": "Smothering Tithe",
            "situation": "Early ramp jump while your hand is full enough to absorb the discard."
          },
          {
            "cardName": "Proteus Staff",
            "situation": "Repeatable flip engine that sticks around across creature wipes."
          },
          {
            "cardName": "Mass Polymorph",
            "situation": "Swing for the game once you have plenty of Spirits out."
          }
        ]
      }
    ],
    "turnReminders": [
      "Make sure a creature target is already on board before casting Polymorph or Transmogrify.",
      "Count how many jackpots are still left in your library before firing Mass Polymorph or Synthetic Destiny.",
      "Call out Smothering Tithe and Consecrated Sphinx triggers whenever opponents draw.",
      "Hold up cheap countermagic before protecting a freshly flipped bomb."
    ],
    "tablePoliticsNote": "Keep the mystery fun: frame each single Polymorph as a random lottery spin instead of advertising the best hit left in your deck, and save counterspells for the one flip that actually wins the table."
  },
  "marchesa": {
    "deckId": "marchesa",
    "summary": "Grixis theft-and-recursion engine centered on Marchesa, the Black Rose. Give your creatures +1/+1 counters via dethrone or Unspeakable Symbol, sacrifice them (and your opponents' best threats) at will, and watch them all return under your control at the next end step.",
    "gamePlan": {
      "early": "Open with a cheap sacrifice outlet (Carrion Feeder, Viscera Seer), mana rocks, or card draw (Rhystic Study, Necropotence). Aim to drop Marchesa on turn 4 with {1}{U}{B}{R} and a free sac outlet already online so she protects your whole board.",
      "mid": "Attack the life leader for dethrone counters, or pay life with Unspeakable Symbol to protect important creatures on demand. Steal threats with Sower of Temptation, Thalakos Deceiver, or Dack Fayden (artifacts), put a +1/+1 counter on Sower/Insurrection steals, and sacrifice them before control expires to keep them.",
      "late": "Grind the table out with Mikaeus, the Unhallowed undying loops, Sheoldred, Whispering One upkeep recursion, and Grave Titan Zombie tokens. End the game with an Insurrection alpha strike, sacrificing everyone's best countered creatures before end of turn."
    },
    "winConditions": [
      "Steal opponents' best non-commander creatures, counter them, and sacrifice them under Marchesa to keep them.",
      "Loop Grave Titan, River Kelpie, Glen Elendra Archmage, and Mikaeus, the Unhallowed through free sac outlets.",
      "Sweep combat with Insurrection, sacrificing any stolen threats with +1/+1 counters to keep the aftermath."
    ],
    "ratings": {
      "overall": 8,
      "powerBracket": 4,
      "consistency": 4,
      "interaction": 4,
      "speed": 3,
      "resilience": 5,
      "complexity": 5
    },
    "bestCards": [
      {
        "cardName": "Marchesa, the Black Rose",
        "tier": "MVP",
        "why": "Gives all your other creatures dethrone and brings back any creature you control that dies with a +1/+1 counter at the next end step."
      },
      {
        "cardName": "Mikaeus, the Unhallowed",
        "tier": "Engine",
        "why": "Gives your other non-Human creatures +1/+1 and undying, turning every sacrifice loop into absurd value."
      },
      {
        "cardName": "Grave Titan",
        "tier": "Finisher",
        "why": "Floods the board with Zombies every time it enters or attacks, giving endless bodies to sac and swing."
      },
      {
        "cardName": "Sheoldred, Whispering One",
        "tier": "Engine",
        "why": "Brings a creature back from your graveyard on your upkeep and forces every opponent to sac one on theirs."
      },
      {
        "cardName": "Insurrection",
        "tier": "Finisher",
        "why": "Steals every creature on the board for a lethal swing; sac the countered ones before end step to keep them."
      },
      {
        "cardName": "Ashnod's Altar",
        "tier": "Engine",
        "why": "Free tapless sac outlet that prints {C}{C} to fuel endless loops and big finishes."
      },
      {
        "cardName": "Demonic Tutor",
        "tier": "Utility",
        "why": "Patches whichever piece of your engine is missing: sac outlet, counter maker, theft, or finisher."
      }
    ],
    "mechanics": [
      {
        "name": "Dethrone & End-Step Return",
        "reminder": "Each creature with dethrone gets its own +1/+1 counter when attacking the player with the most life or tied for most life. Dead creatures with a +1/+1 counter come back under your control at the next end step.",
        "gotcha": "Exile effects dodge Marchesa, and tokens vanish instead of returning. If Marchesa herself has a +1/+1 counter when she dies, she brings herself back too.",
        "keyCards": [
          "Marchesa, the Black Rose",
          "Herald of Secret Streams",
          "Thalakos Deceiver",
          "Falkenrath Aristocrat"
        ]
      },
      {
        "name": "Undying, Persist & Mikaeus",
        "reminder": "Undying triggers when a creature dies with no +1/+1 counters; persist triggers with no -1/-1 counters. Sac a Glen Elendra Archmage or River Kelpie back and forth with dethrone or Unspeakable Symbol.",
        "gotcha": "Mikaeus only covers your other non-Human creatures (so he skips himself and Marchesa), and his +1/+1 boost is static, not a counter.",
        "keyCards": [
          "Mikaeus, the Unhallowed",
          "River Kelpie",
          "Glen Elendra Archmage",
          "Flayer of the Hatebound"
        ]
      },
      {
        "name": "Permanent Theft Tricks",
        "reminder": "Insurrection expires at end of turn and Sower of Temptation only lasts while Sower stays out. Sacrifice stolen threats bearing a +1/+1 counter while Marchesa is out to return them permanently under your control.",
        "gotcha": "Dack Fayden's -2 steals artifacts only, and Dack's Duplicate copies a creature instead of stealing it.",
        "keyCards": [
          "Sower of Temptation",
          "Thalakos Deceiver",
          "Insurrection",
          "Dack Fayden"
        ]
      },
      {
        "name": "Free Tapless Sac Outlets",
        "reminder": "Carrion Feeder, Viscera Seer, Goblin Bombardment, Ashnod's Altar, and Phyrexian Altar all work at instant speed without tapping.",
        "gotcha": "Keep your own life slightly behind the table leader if you want reliable dethrone triggers every turn.",
        "keyCards": [
          "Carrion Feeder",
          "Viscera Seer",
          "Goblin Bombardment",
          "Ashnod's Altar",
          "Phyrexian Altar"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3-4 lands covering {U}{B}{R} plus a 1-mana sac outlet, rock, or tutor.",
      "keepCriteria": [
        "An early sacrifice outlet (Carrion Feeder, Viscera Seer) or tutor to grab one.",
        "Smooth colors for {1}{U}{B}{R} and a bit of ramp.",
        "At least one counter generator, theft spell, or recursion piece."
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Carrion Feeder",
        "Viscera Seer",
        "Mystical Tutor",
        "Reanimate"
      ],
      "mulliganWarnings": [
        "No sac outlet and no tutor to find one.",
        "Theft spells without a counter maker or sac outlet to lock them down.",
        "All 6- and 7-drop finishers behind slow tapped lands."
      ],
      "firstThreeTurns": "Ideal opening: Turn 1 land into Carrion Feeder, Viscera Seer, or Sol Ring. Turn 2 land into a signet/rock or Demonic Tutor for your missing piece. Turn 3 land into Rhystic Study, Necropotence, or Unspeakable Symbol (or hold up Cyclonic Rift), setting up a protected Marchesa on turn 4."
    },
    "tutors": [
      {
        "tutorCard": "Demonic Tutor",
        "canFind": "Any card to hand",
        "topTargets": [
          {
            "cardName": "Mikaeus, the Unhallowed",
            "situation": "Unlock looping sacrifice value across every non-Human creature."
          },
          {
            "cardName": "Grave Titan",
            "situation": "Snowball bodies and pressure across every end step."
          },
          {
            "cardName": "Insurrection",
            "situation": "Set up a game-ending combat swing."
          }
        ]
      },
      {
        "tutorCard": "Diabolic Intent",
        "canFind": "Any card to hand (sacrifice a creature)",
        "topTargets": [
          {
            "cardName": "Ashnod's Altar",
            "situation": "Upgrade a single-use sac into an instant-speed mana engine."
          },
          {
            "cardName": "Sheoldred, Whispering One",
            "situation": "Close out a grindy match with upkeep recursion and edicts."
          }
        ]
      },
      {
        "tutorCard": "Mystical Tutor",
        "canFind": "Instant or sorcery to top of library",
        "topTargets": [
          {
            "cardName": "Demonic Tutor",
            "situation": "Chain into whichever permanent or artifact your board needs."
          },
          {
            "cardName": "Cyclonic Rift",
            "situation": "Clear blockers and hate pieces right before swinging out."
          },
          {
            "cardName": "Reanimate",
            "situation": "Pull the best dead creature from any graveyard onto your board."
          }
        ]
      },
      {
        "tutorCard": "Muddle the Mixture",
        "canFind": "Any MV 2 card via Transmute (sorcery speed)",
        "topTargets": [
          {
            "cardName": "Demonic Tutor",
            "situation": "Turn Transmute into any card in your deck."
          },
          {
            "cardName": "Diabolic Intent",
            "situation": "Pair with a countered creature to fetch a finisher for {1}{B} and get the body back at end step."
          },
          {
            "cardName": "Goblin Bombardment",
            "situation": "Lock in a free sac outlet that pings players and creatures."
          }
        ]
      },
      {
        "tutorCard": "Fabricate",
        "canFind": "Artifact card to hand",
        "topTargets": [
          {
            "cardName": "Ashnod's Altar",
            "situation": "Engine piece for big mana and instant sac triggers."
          },
          {
            "cardName": "Phyrexian Altar",
            "situation": "Fixes Grixis colors while looping creatures."
          },
          {
            "cardName": "Skullclamp",
            "situation": "Refills your hand every turn off sacrificed tokens or bodies."
          }
        ]
      },
      {
        "tutorCard": "Trinket Mage",
        "canFind": "Artifact card with MV 1 or less to hand",
        "topTargets": [
          {
            "cardName": "Sol Ring",
            "situation": "Accelerate toward Mikaeus, Sheoldred, or Insurrection."
          },
          {
            "cardName": "Sensei's Divining Top",
            "situation": "Pairs cleanly with Scroll Rack to smooth every draw."
          },
          {
            "cardName": "The Ozolith",
            "situation": "Banks counters whenever creatures leave so you can reload one attacker at combat."
          }
        ]
      },
      {
        "tutorCard": "Sidisi, Undead Vizier",
        "canFind": "Any card to hand (Exploit a creature)",
        "topTargets": [
          {
            "cardName": "Mikaeus, the Unhallowed",
            "situation": "Start chaining Sidisi back every turn for repeatable tutors."
          },
          {
            "cardName": "Grave Titan",
            "situation": "Flood the board with bodies to exploit and swing."
          },
          {
            "cardName": "Consecrated Sphinx",
            "situation": "Out-draw the entire table if combat stalls."
          }
        ]
      }
    ],
    "turnReminders": [
      "Check who holds the highest life total before declaring attacks so dethrone triggers fire.",
      "Sacrifice temporarily stolen creatures with counters before end of turn.",
      "Watch for exile removal and graveyard hate before sacrificing your last piece."
    ],
    "tablePoliticsNote": "Aim your early theft and dethrone swings at whoever holds the life lead. The rest of the table will usually leave you alone while you police the archenemy."
  },
  "willowdusk": {
    "deckId": "willowdusk",
    "summary": "Golgari life-swing deck that turns big single-turn bursts of life gain or life loss into stacks of +1/+1 counters via Willowdusk, Essence Seer. Pump flying or unblockable lifelinkers, drain the table with Vito and Sanguine Bond, or swing wide with Blossoming Bogbeast.",
    "gamePlan": {
      "early": "Ramp cleanly on turns 1-3 with Sol Ring, Arcane Signet, Rampant Growth, and Cultivate, while sticking cheap lifegain or drain threats like Dina, Soul Steeper, Creeping Bloodsucker, or Vampire Nighthawk. Drop Willowdusk on turn 3 ready to tap the following turn.",
      "mid": "Set up one big life swing each turn, either by paying life (Greed, Castle Locthwain, Bloodtracker, Reckless Spite, Toxic Deluge) or gaining it (Pulse of Murasa, Foods, Verdant Sun's Avatar), then tap Willowdusk at sorcery speed to pile counters onto an evasive lifelinker or Rogue's Passage target. Pair Alhammarret's Archive with Well of Lost Dreams to refill your hand.",
      "late": "Assemble Urborg, Tomb of Yawgmoth plus Cabal Coffers to power huge Tivash, Gloom Summoner, Defiant Bloodlord, Sanguine Bond, or Damnable Pact turns. Close with a massive Blossoming Bogbeast attack or reload the board with Revival Experiment."
    },
    "winConditions": [
      "Load Willowdusk counters onto Vampire Nighthawk, Bloodthirsty Aerialist, or an unblockable Rogue's Passage attacker.",
      "Trigger massive life-loss chains with Vito, Thorn of the Dusk Rose, Sanguine Bond, Defiant Bloodlord, and Dina.",
      "Swing wide with Blossoming Bogbeast after a huge lifegain turn for trampling lethal.",
      "Flood the air with Tivash, Gloom Summoner Demon tokens backed by Alhammarret's Archive."
    ],
    "ratings": {
      "overall": 5,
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
        "why": "Converts your biggest life-gain or life-loss turn into permanent +1/+1 counters on another creature."
      },
      {
        "cardName": "Sheoldred, the Apocalypse",
        "tier": "Engine",
        "why": "Gains you 2 life per draw while taxing opposing draws, feeding Willowdusk and every drain payoff."
      },
      {
        "cardName": "Dina, Soul Steeper",
        "tier": "Engine",
        "why": "Chips each opponent for 1 life on every lifegain event and threatens huge Dina combat swings late."
      },
      {
        "cardName": "Vito, Thorn of the Dusk Rose",
        "tier": "Finisher",
        "why": "Turns every point of life gained into direct life loss on an opponent, and grants team lifelink for {3}{B}{B}."
      },
      {
        "cardName": "Sanguine Bond",
        "tier": "Finisher",
        "why": "Redundant Vito trigger that converts lifegain spikes straight into lethal life loss."
      },
      {
        "cardName": "Alhammarret's Archive",
        "tier": "Engine",
        "why": "Doubles every lifegain event and every draw past your first card in each draw step."
      },
      {
        "cardName": "Blossoming Bogbeast",
        "tier": "Finisher",
        "why": "Gains 2 life on attack and pumps your entire board +X/+X with trample based on life gained that turn."
      }
    ],
    "mechanics": [
      {
        "name": "Life-Swing Tracking",
        "reminder": "Track life gained and life lost separately each turn. Willowdusk compares those totals at resolution and uses whichever number is bigger (not the net).",
        "gotcha": "Activate Willowdusk at sorcery speed on another creature (never herself) after you finish paying life for the turn.",
        "keyCards": [
          "Willowdusk, Essence Seer",
          "Vampire Nighthawk",
          "Bloodthirsty Aerialist",
          "Rogue's Passage"
        ]
      },
      {
        "name": "Drain Payoff Targeting",
        "reminder": "Dina and Epicure of Blood ping each opponent for 1 per lifegain event. Vito, Sanguine Bond, and Defiant Bloodlord hit one target opponent for the full amount gained.",
        "gotcha": "All five cause loss of life, not damage, so damage prevention will not stop them.",
        "keyCards": [
          "Dina, Soul Steeper",
          "Epicure of Blood",
          "Vito, Thorn of the Dusk Rose",
          "Sanguine Bond",
          "Defiant Bloodlord"
        ]
      },
      {
        "name": "Paying Life Before Willowdusk",
        "reminder": "Use Greed, Castle Locthwain, Bloodtracker, Reckless Spite, or Toxic Deluge before tapping Willowdusk so the lost life counts toward your counters.",
        "gotcha": "Toxic Deluge pays X life as an additional cost, so the loss still counts even if the wipe is countered.",
        "keyCards": [
          "Greed",
          "Castle Locthwain",
          "Bloodtracker",
          "Toxic Deluge",
          "Reckless Spite"
        ]
      },
      {
        "name": "Graveyard Value & Free Defense",
        "reminder": "Moldervine Reclamation gains 1 and draws whenever your creature dies; Veinwitch Coven buys creatures back to hand for {B} on lifegain.",
        "gotcha": "Deadly Rollick and Obscuring Haze are free with Willowdusk out. Boseiju Channel gets {1} cheaper per legendary creature you control.",
        "keyCards": [
          "Moldervine Reclamation",
          "Veinwitch Coven",
          "Revival Experiment",
          "Pulse of Murasa",
          "Deadly Rollick",
          "Obscuring Haze",
          "Boseiju, Who Endures"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3-4 lands covering {B}{G} plus early ramp or a cheap lifelink body.",
      "keepCriteria": [
        "Access to both {B} and {G} without stalling on colorless utility lands.",
        "An early body or payoff like Dina, Creeping Bloodsucker, or Vampire Nighthawk.",
        "A source of life gain or life loss to jump-start your first Willowdusk turn."
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Dina, Soul Steeper",
        "Vampire Nighthawk",
        "Worldly Tutor",
        "Deadly Rollick"
      ],
      "mulliganWarnings": [
        "Hands loaded with 5-to-7-mana payoffs and zero ramp.",
        "Cabal Coffers or Temple of the False God stranded early without Swamps or {B}/{G} sources.",
        "No creatures to catch Willowdusk's counters."
      ],
      "firstThreeTurns": "Ideal opening: Turn 1 land into Sol Ring (or hold Worldly Tutor for end step). Turn 2 land into Rampant Growth, Arcane Signet, Dina, Soul Steeper, or Creeping Bloodsucker. Turn 3 land into Willowdusk with a threat already down (or Cultivate / Vampire Nighthawk / Vito) so turn 4 kicks off your first big counter turn."
    },
    "tutors": [
      {
        "tutorCard": "Worldly Tutor",
        "canFind": "Creature card to top of library",
        "topTargets": [
          {
            "cardName": "Vito, Thorn of the Dusk Rose",
            "situation": "Turn a big lifegain burst into lethal life loss."
          },
          {
            "cardName": "Sheoldred, the Apocalypse",
            "situation": "Snowball draws and life swings every turn cycle."
          },
          {
            "cardName": "Blossoming Bogbeast",
            "situation": "Close out the match on a wide board with trampling lethal."
          }
        ]
      },
      {
        "tutorCard": "Rushed Rebirth",
        "canFind": "Creature with strictly lesser MV to battlefield tapped (on creature death)",
        "topTargets": [
          {
            "cardName": "Dina, Soul Steeper",
            "situation": "Trade off a 3+ mana creature to reload your cheapest drain engine."
          },
          {
            "cardName": "Creeping Bloodsucker",
            "situation": "Bring down free upkeep life swings when a 3+ mana creature dies."
          },
          {
            "cardName": "Vito, Thorn of the Dusk Rose",
            "situation": "Upgrade a dying 4+ mana creature straight into a table closer."
          }
        ]
      },
      {
        "tutorCard": "Cultivate",
        "canFind": "Up to 2 basic lands (1 tapped to board, 1 to hand)",
        "topTargets": [
          {
            "cardName": "Swamp",
            "situation": "Power up Cabal Coffers and black-pip finishers."
          },
          {
            "cardName": "Forest",
            "situation": "Smooth green mana early."
          }
        ]
      },
      {
        "tutorCard": "Rampant Growth",
        "canFind": "1 basic land to battlefield tapped",
        "topTargets": [
          {
            "cardName": "Swamp",
            "situation": "Fix double-black costs and grow Cabal Coffers."
          },
          {
            "cardName": "Forest",
            "situation": "Keep green mana flowing on curve."
          }
        ]
      },
      {
        "tutorCard": "Nissa's Renewal",
        "canFind": "Up to 3 basic lands tapped plus gain 7 life",
        "topTargets": [
          {
            "cardName": "Swamp",
            "situation": "Jump Coffers math while queueing 7+ life gained for Willowdusk."
          }
        ]
      }
    ],
    "turnReminders": [
      "Track life gained and life lost separately; Willowdusk uses whichever total is larger.",
      "Pay life first (Greed, Castle Locthwain, Toxic Deluge) before tapping Willowdusk.",
      "Watch for Urborg, Tomb of Yawgmoth plus Cabal Coffers to fund huge late turns.",
      "With Alhammarret's Archive out, double the amount of every life gain and every draw past your first card each draw step."
    ],
    "tablePoliticsNote": "Stay quiet early with small chip swings. Point Vito and Sanguine Bond triggers at the table leader, and keep free Obscuring Haze or Deadly Rollick tucked back for game-ending turns."
  },
  "xantcha": {
    "deckId": "xantcha",
    "summary": "Rakdos group-slug and forced-combat chaos. Hand Xantcha, Sleeper Agent to whichever opponent will swing her around the table, reward everyone else for brawling with goad and curses, and close with Cabal Coffers into Torment of Hailfire or Exsanguinate.",
    "gamePlan": {
      "early": "Lead with Bloodchief Ascension, Curse of Opulence, Sol Ring, or a two-mana Rakdos rock. Drop Xantcha on turn 3 onto the opponent most likely to keep attacking away from you, or hold up Terminate / Rakdos Charm if the table comes out fast.",
      "mid": "Keep combat pointed away from your face with Disrupt Decorum, Kardur, Doomscourge, Karazikar, and Shiny Impetus, while punishing normal Magic with Mogis, Painful Quandary, and Marchesa's Decree. Spend spare {3} chunks activating Xantcha to draw cards and bleed her controller.",
      "late": "Halve life totals with Havoc Festival, double every turn's bleed with Archfiend of Despair, strip hands with Sire of Insanity, and end the table off Cabal Coffers + Urborg + Crypt Ghast into a huge Torment of Hailfire or Exsanguinate."
    },
    "winConditions": [
      "Bleed the table out through Mogis, Painful Quandary, Havoc Festival, Archfiend of Despair, and Bloodchief Ascension.",
      "Force opponents to knock each other out with Disrupt Decorum, Kardur, Karazikar, and curses.",
      "Finish with Cabal Coffers mana into a lethal Torment of Hailfire or Exsanguinate."
    ],
    "ratings": {
      "overall": 5,
      "powerBracket": 3,
      "consistency": 2,
      "interaction": 4,
      "speed": 2,
      "resilience": 2,
      "complexity": 4
    },
    "bestCards": [
      {
        "cardName": "Xantcha, Sleeper Agent",
        "tier": "MVP",
        "why": "Enters under an opponent's control, attacks every combat away from you, and lets anyone pay {3} to draw while draining her controller 2."
      },
      {
        "cardName": "Mogis, God of Slaughter",
        "tier": "Engine",
        "why": "Hard-to-remove enchantment that taxes every opponent for 2 damage or a sacrificed creature each upkeep."
      },
      {
        "cardName": "Painful Quandary",
        "tier": "Engine",
        "why": "Forces opponents to pay 5 life or discard a card every time they cast a spell."
      },
      {
        "cardName": "Disrupt Decorum",
        "tier": "Finisher",
        "why": "Goads the whole table's boards until your next turn, opening up wide kills and dropping life totals fast."
      },
      {
        "cardName": "Torment of Hailfire",
        "tier": "Finisher",
        "why": "Turns Cabal Coffers mana into a brutal board-and-hand wipe that closes games cleanly."
      },
      {
        "cardName": "Phyrexian Arena",
        "tier": "Engine",
        "why": "Keeps cards flowing every upkeep so you never run out of disruption or late finishers."
      },
      {
        "cardName": "Sire of Insanity",
        "tier": "Utility",
        "why": "Wipes all hands at every end step, locking down combo and control players while your board engines keep ticking."
      }
    ],
    "mechanics": [
      {
        "name": "Xantcha Ownership vs. Control",
        "reminder": "You stay Xantcha's owner while the chosen opponent controls her, so she cannot swing at you or your planeswalkers. Anyone can pay {3} on any turn to draw a card and make her controller lose 2 life.",
        "gotcha": "Heartstone cuts the activation to {2} for everyone at the table. Xantcha enters donated automatically (no ETB trigger to counter).",
        "keyCards": [
          "Xantcha, Sleeper Agent",
          "Heartstone"
        ]
      },
      {
        "name": "Goad vs. Vows",
        "reminder": "Disrupt Decorum and Kardur force opposing creatures to attack away from you until your next turn; Shiny Impetus does the same while attached. Karazikar taps and goads whenever you swing at someone.",
        "gotcha": "Vow of Lightning and Vow of Malice only stop attacks at you (they do not force attacks). Silent Arbiter overrides big goad boards down to one attacker total.",
        "keyCards": [
          "Disrupt Decorum",
          "Kardur, Doomscourge",
          "Karazikar, the Eye Tyrant",
          "Shiny Impetus",
          "Vow of Lightning",
          "Vow of Malice",
          "Silent Arbiter"
        ]
      },
      {
        "name": "Curses & Gold vs. Treasure",
        "reminder": "Curse of Opulence and Curse of Disturbance trigger whenever the cursed player is attacked, rewarding both you and any opponent swinging at them.",
        "gotcha": "Opulence makes Gold (sac without tapping), whereas Shiny Impetus makes Treasure. Marchesa's Decree triggers once per creature swinging at you.",
        "keyCards": [
          "Curse of Opulence",
          "Curse of Disturbance",
          "Shiny Impetus",
          "Marchesa's Decree"
        ]
      },
      {
        "name": "Slug Timing & Captive Audience",
        "reminder": "Mogis hits opponents' upkeeps, Havoc Festival hits every player's upkeep (including yours), Sire of Insanity empties hands at every end step, and Archfiend of Despair repeats all life lost that turn at end step.",
        "gotcha": "Captive Audience enters under an opponent's control, so its Zombie mode gives five 2/2 Zombies to you and the other players.",
        "keyCards": [
          "Mogis, God of Slaughter",
          "Painful Quandary",
          "Havoc Festival",
          "Sire of Insanity",
          "Archfiend of Despair",
          "Captive Audience",
          "Bloodchief Ascension"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3 functional lands making {B}{R} plus Sol Ring or a two-mana rock (treat Cabal Coffers as late ramp).",
      "keepCriteria": [
        "Clean {B}{R} mana by turn 3.",
        "Ramp plus a cheap slug or setup piece (Bloodchief Ascension, Curse of Opulence, Phyrexian Arena).",
        "One piece of defense or removal (Terminate, Rakdos Charm, Crawlspace, No Mercy)."
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Demonic Tutor",
        "Bloodchief Ascension",
        "Curse of Opulence"
      ],
      "mulliganWarnings": [
        "Top-heavy hands of 5-to-8-mana enchantments with zero ramp.",
        "Hands leaning on Cabal Coffers without early Swamps or colored fixing.",
        "No defensive plan against early crackback."
      ],
      "firstThreeTurns": "Ideal opening: Turn 1 land into Sol Ring, Bloodchief Ascension, or Curse of Opulence. Turn 2 land into Rakdos Signet, Talisman of Indulgence, or Curse of Disturbance / Phyrexian Arena off Sol Ring. Turn 3 land into Xantcha onto the biggest board (or drop a slug enchantment and hold Terminate)."
    },
    "tutors": [
      {
        "tutorCard": "Demonic Tutor",
        "canFind": "Any card to hand",
        "topTargets": [
          {
            "cardName": "Torment of Hailfire",
            "situation": "End the table once Cabal Coffers or Crypt Ghast is online."
          },
          {
            "cardName": "Mogis, God of Slaughter",
            "situation": "Start ticking down creature-light or slow control decks early."
          },
          {
            "cardName": "Disrupt Decorum",
            "situation": "Turn everyone's crowded boards against each other for a lethal round."
          }
        ]
      }
    ],
    "turnReminders": [
      "Remind players they can pay {3} on any turn to draw off Xantcha and drain her controller.",
      "Count Swamps with Urborg, Tomb of Yawgmoth before firing Cabal Coffers.",
      "Track Havoc Festival halving life totals rounded up on your own upkeep too.",
      "Check Bloodchief Ascension quest counters at every single end step."
    ],
    "tablePoliticsNote": "Drop Xantcha onto whoever can afford to absorb 2 life at a time, and remind the table that anyone can draw a card off her. Use curses to steer attacks without painting yourself as the target."
  },
  "rakdosmidrange": {
    "deckId": "rakdosmidrange",
    "summary": "Classic 60-card Pioneer Rakdos Midrange. Tear apart your opponent's best plays with Thoughtseize and cheap removal, pull ahead on board with Fable of the Mirror-Breaker while grinding resources with Liliana of the Veil, then close behind Sheoldred, the Apocalypse, escaped Kroxa, and creature-lands.",
    "gamePlan": {
      "early": "Open turn 1 with Thoughtseize or hold Fatal Push. Turn 2 deploy Bloodtithe Harvester or Misery's Shadow, or answer threats cleanly with Dreadbore, Abrade, Stomp, or Spikefield Hazard.",
      "mid": "Land Fable of the Mirror-Breaker, Graveyard Trespasser, or Liliana of the Veil. Use Fable chapter II to bin Kroxa or extra lands while attacking with the Goblin Shaman for Treasures, and force bad trades with Liliana's +1 and -2.",
      "late": "Stick Sheoldred, the Apocalypse to flip the race in one or two draw steps, escape Kroxa for {B}{B}{R}{R} and five other graveyard cards, and finish through removal with Mutavault, Hive of the Eye Tyrant, or Den of the Bugbear."
    },
    "winConditions": [
      "Stick Sheoldred, the Apocalypse and let draw steps drain the opponent out while keeping your life padded.",
      "Out-resource your opponent with Fable of the Mirror-Breaker and Reflection copies of Bloodtithe Harvester or Graveyard Trespasser.",
      "Close grindy games with escaped Kroxa, Titan of Death's Hunger and creature-lands."
    ],
    "ratings": {
      "overall": 8,
      "powerBracket": 4,
      "consistency": 4,
      "interaction": 5,
      "speed": 3,
      "resilience": 4,
      "complexity": 3
    },
    "bestCards": [
      {
        "cardName": "Thoughtseize",
        "tier": "MVP",
        "why": "Peeks at their hand on turn 1, rips their best play, and maps out your whole sequence."
      },
      {
        "cardName": "Sheoldred, the Apocalypse",
        "tier": "Finisher",
        "why": "Gains 2 life per draw, hits them for 2 per draw, and walls ground threats with deathtouch."
      },
      {
        "cardName": "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki",
        "tier": "Engine",
        "why": "Ramp Goblin on I, card filtering on II, and a copy machine for nonlegendary creatures on III."
      },
      {
        "cardName": "Fatal Push",
        "tier": "Utility",
        "why": "One-mana answer for almost every early threat in Pioneer, reaching 4-drops with Blood/Harvester revolt."
      },
      {
        "cardName": "Liliana of the Veil",
        "tier": "Engine",
        "why": "Shrinks both players' hands while deleting solo finishers with her -2 edict."
      },
      {
        "cardName": "Bonecrusher Giant // Stomp",
        "tier": "Utility",
        "why": "Kills early creatures while shutting off damage prevention, then comes down as a 4/3 clock."
      }
    ],
    "mechanics": [
      {
        "name": "Revolt, Day/Night & Blood",
        "reminder": "Crack a Blood token, sac Bloodtithe Harvester, or flip Fable chapter III to turn on Fatal Push revolt for 4-drops.",
        "gotcha": "Day turns to night when a player casts zero spells on their own turn; night returns to day when a player casts two or more. Harvester's -X/-X activates only as a sorcery.",
        "keyCards": [
          "Fatal Push",
          "Graveyard Trespasser // Graveyard Glutton",
          "Bloodtithe Harvester",
          "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki"
        ]
      },
      {
        "name": "Reflection Copies & Kroxa Escape",
        "reminder": "Reflection of Kiki-Jiki copies nonlegendary threats like Bloodtithe Harvester or Graveyard Trespasser for end-step sacrifice value (and easy revolt).",
        "gotcha": "Reflection cannot target legendary Sheoldred or Kroxa. Reserve five other cards in your graveyard for Kroxa's escape before eating your own yard with Graveyard Trespasser.",
        "keyCards": [
          "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki",
          "Kroxa, Titan of Death's Hunger",
          "Sheoldred, the Apocalypse",
          "Hive of the Eye Tyrant"
        ]
      },
      {
        "name": "Discard vs. Edict & Adventure Timing",
        "reminder": "Liliana's +1 makes both players discard, while her -2 forces a target player to sacrifice a creature (bypassing hexproof and indestructible).",
        "gotcha": "If Stomp resolves, Bonecrusher Giant waits in exile to cast later; if countered, it goes to the graveyard. Stomp stops damage prevention but can still be countered.",
        "keyCards": [
          "Thoughtseize",
          "Liliana of the Veil",
          "Bonecrusher Giant // Stomp"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "2-3 lands with early black mana and red available by turn 2-3 (watch Blood Crypt shock math and Haunted Ridge sequencing).",
      "keepCriteria": [
        "An immediate black source for turn-1 Thoughtseize or Fatal Push.",
        "A proactive turn-2 or turn-3 play (Harvester, Shadow, Fable, Trespasser, or Liliana).",
        "Colors lined up for {1}{B}{B} Liliana or {2}{R} Fable."
      ],
      "autoKeepCards": [
        "Thoughtseize",
        "Fatal Push",
        "Bloodtithe Harvester",
        "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki"
      ],
      "mulliganWarnings": [
        "No turn-1 or turn-2 interaction against fast aggro or combo.",
        "Clunky hands packed with 4-drops and only two lands.",
        "5+ land hands with zero action."
      ],
      "firstThreeTurns": "Ideal opening: Turn 1 Blood Crypt or Swamp into Thoughtseize (or hold Fatal Push). Turn 2 land into Bloodtithe Harvester or Misery's Shadow, or hold Abrade / Stomp. Turn 3 land into Fable of the Mirror-Breaker, Graveyard Trespasser, or Liliana of the Veil based on what Thoughtseize revealed."
    },
    "tutors": [],
    "turnReminders": [
      "Play around your own Liliana +1 by casting or staging Kroxa to discard.",
      "Keep Blood tokens around until you need revolt or late topdeck filtering.",
      "Count cards left in your graveyard before exiling your own cards with Graveyard Trespasser if Kroxa is coming back.",
      "Save creature-lands for turns where tapping out won't walk into removal."
    ]
  },
  "araumi": {
    "deckId": "araumi",
    "summary": "Pauper Commander Dimir self-mill value deck led by Araumi of the Dead Tide ({1}{U}{B}). Stock your graveyard with cheap cantrips and millers, then tap Araumi to encore back bombs like Gray Merchant, Mulldrifter, Peregrine Drake, and Dinrova Horror, making one hasty copy per opponent.",
    "gamePlan": {
      "early": "Fill your graveyard fast on turns 1-3 with Thought Scour, Mental Note, Otherworldly Gaze, Consider, Strategic Planning, Ransack the Lab, and Mire Triton while fixing blue and black mana with Arcane Signet or Dimir Signet.",
      "mid": "Land Araumi once your yard has fuel and hold protection (Dive Down, Shore Up, Counterspell, Negate) so they survive until untap. Then encore a card-draw or disruption piece (Mulldrifter, Chittering Rats, Fleshbag Marauder) to bury opponents in value.",
      "late": "Finish the table with a triple Gray Merchant of Asphodel encore (recalculating devotion per token), stack Mirkwood Bats so every encore token drains 1 life entering and again when sacrificed at end step, or chain Dinrova Horror and Peregrine Drake encores to overwhelm the table."
    },
    "winConditions": [
      "Encore Gray Merchant of Asphodel to drain the whole table three separate times in one turn.",
      "Amplify every encore with Mirkwood Bats, making each opponent lose 1 life on token entry and again on end-step sacrifice.",
      "Chain card advantage and tempo through Mulldrifter, Peregrine Drake, Vampire Sovereign, and Dinrova Horror."
    ],
    "ratings": {
      "overall": 7,
      "powerBracket": 3,
      "consistency": 4,
      "interaction": 4,
      "speed": 3,
      "resilience": 3,
      "complexity": 4
    },
    "bestCards": [
      {
        "cardName": "Araumi of the Dead Tide",
        "tier": "MVP",
        "why": "Exiles fodder equal to your opponent count to grant a graveyard creature encore at its normal mana cost."
      },
      {
        "cardName": "Gray Merchant of Asphodel",
        "tier": "Finisher",
        "why": "Three tokens mean three separate devotion drains in one shot, swinging life totals wildly."
      },
      {
        "cardName": "Mulldrifter",
        "tier": "Engine",
        "why": "Evoke for {2}{U} early to draw 2 and bin itself, then encore for {4}{U} later to draw 6 across three tokens."
      },
      {
        "cardName": "Peregrine Drake",
        "tier": "Engine",
        "why": "Each encore token untaps up to five lands, refunding way more mana than you spent for a huge follow-up turn."
      },
      {
        "cardName": "Thought Scour",
        "tier": "Engine",
        "why": "One-mana cantrip that targets yourself to dump two fresh cards into the graveyard."
      },
      {
        "cardName": "Dinrova Horror",
        "tier": "Utility",
        "why": "Encore bounces three permanents and forces three discards across the table."
      },
      {
        "cardName": "Stinkweed Imp",
        "tier": "Engine",
        "why": "Dredge 5 fills your yard fast once binned, and flying plus destroy-on-combat-damage shuts down huge flyers."
      },
      {
        "cardName": "Songs of the Damned",
        "tier": "Utility",
        "why": "One-mana black ritual powered by your filled yard to cast Gary, Vampire Sovereign, or big follow-ups."
      }
    ],
    "mechanics": [
      {
        "name": "Two-Step Encore Flow",
        "reminder": "Tap Araumi and exile cards equal to your opponent count to grant encore until end of turn. Then pay the creature's mana cost and exile it from the yard at sorcery speed to create the hasty attacking copies.",
        "gotcha": "Tokens must attack their assigned opponent if able and are sacrificed (not exiled) at end step. Plan your mana for both Araumi setup and the full encore cost (Mulldrifter still costs {4}{U}, not evoke).",
        "keyCards": [
          "Araumi of the Dead Tide",
          "Gray Merchant of Asphodel",
          "Mulldrifter",
          "Peregrine Drake"
        ]
      },
      {
        "name": "Haste & Summoning Sickness",
        "reminder": "Encore tokens already have haste, so Crashing Drawbridge is really there to let a fresh Araumi tap the same turn they land.",
        "gotcha": "Peregrine Drake untaps lands, not Araumi, so plan one huge mana turn instead of expecting a second tap.",
        "keyCards": [
          "Araumi of the Dead Tide",
          "Crashing Drawbridge",
          "Peregrine Drake"
        ]
      },
      {
        "name": "Mirkwood Bats & Devotion Math",
        "reminder": "With three opponents, one encore triggers Mirkwood Bats three times on creation and three times again when tokens sacrifice at end step.",
        "gotcha": "Gray Merchant checks devotion fresh on each token trigger, so track changes if a token dies mid-stack. Vampire Sovereign can aim all three drains at the same player.",
        "keyCards": [
          "Mirkwood Bats",
          "Gray Merchant of Asphodel",
          "Vampire Sovereign"
        ]
      },
      {
        "name": "Protecting Your Yard & Commander",
        "reminder": "Hold Dive Down, Shore Up, or You See a Guard Approach for targeted removal on Araumi. Keep countermagic for spell-based graveyard hate.",
        "gotcha": "Counterspells cannot stop Bojuka Bog (it's a land). Shroud from Neurok Stealthsuit or Whispersilk Cloak also blocks your own Dive Down and Shore Up.",
        "keyCards": [
          "Counterspell",
          "Negate",
          "Arcane Denial",
          "Dive Down",
          "Shore Up",
          "Neurok Stealthsuit",
          "Whispersilk Cloak",
          "Bojuka Bog"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3 lands covering {U}{B} plus a cheap self-mill cantrip or two-mana rock.",
      "keepCriteria": [
        "Natural blue and black sources to cast Araumi on turn 3-4.",
        "At least one early miller or card selector (Thought Scour, Otherworldly Gaze, Strategic Planning, Mire Triton).",
        "One payoff or early interaction spell to stay ahead."
      ],
      "autoKeepCards": [
        "Thought Scour",
        "Otherworldly Gaze",
        "Mire Triton",
        "Arcane Signet",
        "Strategic Planning"
      ],
      "mulliganWarnings": [
        "Color-screwed hands missing {U} or {B} for Araumi.",
        "Heavy 5- and 6-mana encore targets with no early self-mill.",
        "One-land hands leaning on Thought Scour to hit drops."
      ],
      "firstThreeTurns": "Ideal opening: Turn 1 land into Thought Scour, Mental Note, Consider, or Otherworldly Gaze. Turn 2 land into Mire Triton, Strategic Planning, Ransack the Lab, or Arcane / Dimir Signet. Turn 3 land into Araumi (or Gorging Vulture / Crashing Drawbridge) so you can untap and encore a cheap threat on turn 4 (or a 5-mana bomb like Gray Merchant or Mulldrifter with a signet out)."
    },
    "tutors": [],
    "turnReminders": [
      "Count opponents and exile matching fodder before activating Araumi.",
      "Keep Songs of the Damned in hand for huge black mana spikes once your yard fills up.",
      "Remember Stinkweed Imp only dredges while sitting in your graveyard.",
      "Watch out for uncounterable Bojuka Bog before dumping your whole hand into self-mill."
    ],
    "tablePoliticsNote": "Your graveyard is public info, so wait to dump Gray Merchant until you are ready to encore it safely. Value encores like Chittering Rats or Fleshbag Marauder draw far less heat than showing lethal devotion early."
  }
};
