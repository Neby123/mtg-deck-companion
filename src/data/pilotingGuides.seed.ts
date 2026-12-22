import type { DeckPilotingGuide } from '../schema/deckSchema';

export const PILOTING_GUIDES_BY_ID: Record<string, DeckPilotingGuide> = {
  "alela": {
    "deckId": "alela",
    "summary": "Alela builds a wide evasive board by casting artifact and enchantment spells while she is on the battlefield, creating 1/1 blue Faerie tokens with flying. Recurring token engines, taxing draw effects, and stacked anthems develop that board into an aerial alpha strike supported by instant-speed protection.",
    "gamePlan": {
      "early": "Use turns 1-3 for lands, Sol Ring, signets, and cheap setup such as Esper Sentinel, Mystic Remora, Bitterblossom, or Rhystic Study. These early artifact and enchantment casts do not create Faeries unless fast mana has already put Alela onto the battlefield; she normally enters on turn 4.",
      "mid": "With Alela on the battlefield, cast cheap artifacts and enchantments to trigger her token production. Bitterblossom adds a Faerie during each of your upkeeps, Smothering Tithe creates Treasure when opponents draw without paying, and Anointed Procession doubles tokens created by your effects. Add anthems once a meaningful board exists.",
      "late": "Turn a wide flying board into an alpha strike with stacked anthems or Akroma's Will. Cast Teferi's Protection during an opponent's turn so your permanents phase in before your untap step, then attack on your turn. Choose Farewell modes carefully because it exiles the selected card types, including your own permanents."
    },
    "winConditions": [
      "Overwhelm opponents with flying Faerie tokens enhanced by stacked anthems",
      "Convert Smothering Tithe Treasure and repeated card draw into an overwhelming resource advantage",
      "Alpha strike with Akroma's Will or stacked anthems after protecting the board with Teferi's Protection during an opponent's turn"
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
        "why": "While she is on the battlefield, your artifact and enchantment spells create flying Faerie tokens when cast, and she gives your other creatures with flying +1/+0."
      },
      {
        "cardName": "Rhystic Study",
        "tier": "Engine",
        "why": "Draws cards whenever opponents cast spells unless they pay {1}, supplying resources while also functioning as an enchantment cast trigger for Alela."
      },
      {
        "cardName": "Bitterblossom",
        "tier": "Engine",
        "why": "Creates a flying Faerie Rogue token during each of your upkeeps for 1 life, with no further spell casts needed."
      },
      {
        "cardName": "Smothering Tithe",
        "tier": "Engine",
        "why": "Creates Treasure whenever an opponent draws a card and does not pay {2}, funding later turns without triggering Alela when those Treasure tokens enter."
      },
      {
        "cardName": "Cathars' Crusade",
        "tier": "Finisher",
        "why": "Whenever a creature you control enters, puts a +1/+1 counter on every creature you control, rapidly turning repeated token creation into lethal power."
      },
      {
        "cardName": "Anointed Procession",
        "tier": "Engine",
        "why": "Doubles tokens created by resolved Alela triggers, Bitterblossom, and your other token-producing effects."
      },
      {
        "cardName": "Teferi's Protection",
        "tier": "Utility",
        "why": "Protects your life total and phases out your permanents through an opponent's threatening turn; they phase in before your next untap step."
      }
    ],
    "mechanics": [
      {
        "name": "Artifact and enchantment cast triggers",
        "reminder": "While Alela is on the battlefield, each artifact or enchantment spell you cast creates a trigger that makes one 1/1 blue Faerie token with flying. Anointed Procession doubles that token creation.",
        "gotcha": "Alela must be on the battlefield when the spell is cast. Removing her afterward does not counter the trigger, and countering the original spell does not stop it. Instants, sorceries, and artifact or enchantment tokens entering do not trigger her.",
        "keyCards": [
          "Alela, Artful Provocateur",
          "Bitterblossom",
          "Smothering Tithe",
          "Rhystic Study",
          "Anointed Procession"
        ]
      },
      {
        "name": "Recurring tokens and anthem stacking",
        "reminder": "Bitterblossom triggers during your upkeep, while Smothering Tithe reacts to opponents drawing cards. Track static anthem bonuses separately from the +1/+1 counters created by Cathars' Crusade.",
        "gotcha": "Only casting Bitterblossom or Smothering Tithe triggers Alela; their later token production does not. Cathars' Crusade also puts counters on every creature you control whenever one creature enters, so older tokens can become much larger than newer ones.",
        "keyCards": [
          "Cathars' Crusade",
          "Dictate of Heliod",
          "Force of Virtue",
          "Intangible Virtue",
          "Bitterblossom"
        ]
      },
      {
        "name": "Taxing draw engines",
        "reminder": "Rhystic Study triggers on every opponent spell. Esper Sentinel triggers only on an opponent's first noncreature spell each turn, and its payment equals its current power. Mystic Remora triggers on opponents' noncreature spells unless they pay {4}.",
        "gotcha": "Mystic Remora receives an age counter during each of your upkeeps and must be sacrificed unless you pay its cumulative upkeep cost for every age counter.",
        "keyCards": [
          "Rhystic Study",
          "Esper Sentinel",
          "Mystic Remora",
          "Bident of Thassa"
        ]
      },
      {
        "name": "Protection, phasing, and exile",
        "reminder": "Use Teferi's Protection during an opponent's turn to preserve your board for your following turn. Farewell is a sorcery that exiles every permanent of each chosen type.",
        "gotcha": "Phased-out creatures cannot attack, so do not cast Teferi's Protection immediately before your intended alpha strike. Indestructible does not protect permanents from Farewell's exile.",
        "keyCards": [
          "Teferi's Protection",
          "Farewell",
          "Flawless Maneuver",
          "Akroma's Will"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "Three lands, or two lands with Sol Ring or a two-mana rock, with access to white, blue, and black by the time you want to cast Alela",
      "keepCriteria": [
        "A credible ramp or setup play during the first two turns",
        "At least one cheap draw engine, token engine, or interactive spell",
        "Enough colored sources to cast early white enchantments and eventually pay {1}{W}{U}{B} for Alela",
        "At least one artifact or enchantment worth casting after Alela reaches the battlefield"
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Rhystic Study",
        "Esper Sentinel",
        "Bitterblossom",
        "Mystical Tutor"
      ],
      "mulliganWarnings": [
        "No ramp, no cheap engine, and no meaningful interaction",
        "Six lands with no action before turn 4",
        "Only expensive anthems with no way to develop a token board",
        "Early artifacts and enchantments but insufficient mana to cast Alela in a reasonable timeframe"
      ],
      "firstThreeTurns": "Turn 1: play a land and lead with Sol Ring, Esper Sentinel, or Mystic Remora; Sol Ring can also enable a two-mana rock. Turn 2: play a land and deploy Bitterblossom, a signet, or another cheap setup permanent. With Sol Ring, additional fast mana, and the right colors, Alela can enter as early as turn 2, after which your subsequent artifact and enchantment casts trigger her. Turn 3: otherwise continue setting up with Rhystic Study, Tocasia's Welcome, or ramp so that Alela can normally be cast on turn 4."
    },
    "tutors": [
      {
        "tutorCard": "Demonic Tutor",
        "canFind": "Any card, putting it into your hand before you shuffle",
        "topTargets": [
          {
            "cardName": "Rhystic Study",
            "situation": "When you need sustained card advantage and have time to deploy an early engine"
          },
          {
            "cardName": "Bitterblossom",
            "situation": "When you want recurring token production during your upkeeps instead of relying only on spell casts"
          },
          {
            "cardName": "Cathars' Crusade",
            "situation": "When repeated token creation can produce enough counters to close the game"
          }
        ]
      },
      {
        "tutorCard": "Mystical Tutor",
        "canFind": "An instant or sorcery card, which you reveal and put on top of your library after shuffling",
        "topTargets": [
          {
            "cardName": "Teferi's Protection",
            "situation": "When you expect a board wipe or other major threat before your next turn"
          },
          {
            "cardName": "Fierce Guardianship",
            "situation": "When your commander is on the battlefield and you want a free noncreature counterspell"
          },
          {
            "cardName": "Dovin's Veto",
            "situation": "When you need an uncounterable answer to a major noncreature spell"
          }
        ]
      }
    ],
    "turnReminders": [
      "Alela triggers only when you cast an artifact or enchantment spell while she is already on the battlefield; removing her later does not counter that trigger",
      "Faerie tokens created during your first main phase cannot attack that combat unless they gain haste",
      "Announce Rhystic Study triggers for every opponent spell and Esper Sentinel only for each opponent's first noncreature spell each turn",
      "Dictate of Heliod and Force of Virtue have flash; Force of Virtue's alternative cost is available only when it is not your turn and requires exiling a white card from your hand",
      "Cast Teferi's Protection during an opponent's turn before your planned alpha strike, not immediately before your own combat",
      "Farewell is a sorcery and exiles the chosen permanent types; indestructible does not prevent that exile"
    ],
    "tablePoliticsNote": "Pitch yourself as a modest token deck, not an instant kill. Let opponents decide whether to pay Rhystic Study, Esper Sentinel, Mystic Remora, and Smothering Tithe taxes, track every trigger accurately, and save protection for the turn you can close the game."
  },
  "avacyn": {
    "deckId": "avacyn",
    "summary": "Avacyn, Guardian Angel is a 5-mana mono-white commander who prevents damage from sources of a chosen color to another creature, or to a player or planeswalker with her more expensive ability. The deck combines damage prevention, attack restrictions, land-based card flow, equipment, and board wipes. Avacyn, Angel of Hope is the separate 8-mana card that supplies indestructible; she improves destroy-based wipes but does not stop sacrifice or exile.",
    "gamePlan": {
      "early": "Use turns 1-3 for early creatures, Land Tax, Sensei's Divining Top, Sol Ring, Pearl Medallion, Wayfarer's Bauble, tutors, and cheap interaction. Build white sources and card flow without expecting Avacyn, Guardian Angel to be on the battlefield.",
      "mid": "Develop Moat, Magus of the Moat, Crawlspace, Silent Arbiter, Smothering Tithe, and equipment. Cast Avacyn, Guardian Angel when you can pay {2}{W}{W}{W}, ideally with protection or sufficient mana to use her abilities, and tutor for the piece that addresses the current threat.",
      "late": "Deploy Avacyn, Angel of Hope for flying, vigilance, and indestructible while giving your other permanents indestructible. Use destroy-based wipes selectively, recur threats with Emeria Shepherd or Emeria, the Sky Ruin, and win through evasive, equipped Angels."
    },
    "winConditions": [
      "Win combat with flying Angels, led by Avacyn, Angel of Hope or supported by equipment such as Blackblade Reforged",
      "Use Avacyn, Angel of Hope to make destroy-based board wipes one-sided while remembering that sacrifice and exile still work",
      "Restrict ground attacks, prevent important damage, and out-resource opponents through repeated land drops, card draw, and recursion"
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
        "why": "For {1}{W}, she prevents all damage from sources of one chosen color that would be dealt to another target creature this turn. For {5}{W}{W}, she does so for a target player or planeswalker. She neither has nor grants indestructible."
      },
      {
        "cardName": "Avacyn, Angel of Hope",
        "tier": "Finisher",
        "why": "This 8-mana Angel has flying, vigilance, and indestructible and gives your other permanents indestructible. She enables one-sided destroy effects, but exile and forced sacrifices still remove permanents."
      },
      {
        "cardName": "Teferi's Protection",
        "tier": "Utility",
        "why": "Until your next turn, your life total cannot change and you gain protection from everything, while all permanents you control phase out. You do not phase out, and Teferi's Protection exiles itself after its other effects."
      },
      {
        "cardName": "Moat",
        "tier": "Engine",
        "why": "Creatures without flying cannot attack, while your flying Angels can continue attacking. Flying creatures and attack-limiting effects still need separate consideration."
      },
      {
        "cardName": "Land Tax",
        "tier": "Engine",
        "why": "At your upkeep, if an opponent controls more lands than you, it puts up to three basic land cards from your library into your hand. It provides consistent land drops not direct ramp onto the battlefield."
      },
      {
        "cardName": "Smothering Tithe",
        "tier": "Engine",
        "why": "Whenever an opponent draws a card, that player may pay {2}; if they do not, you create a Treasure token. This can fund the deck's expensive Angels, equipment, and activated abilities."
      },
      {
        "cardName": "Enlightened Tutor",
        "tier": "Utility",
        "why": "At instant speed, it finds an artifact or enchantment, reveals it, and puts it on top of your library not into your hand."
      }
    ],
    "mechanics": [
      {
        "name": "Damage prevention",
        "reminder": "Avacyn, Guardian Angel prevents damage from a chosen color only to her ability's target. Prismatic Strands prevents all damage from sources of a chosen color. Comeuppance chooses no color and prevents damage to you and your planeswalkers from sources you do not control, with a reflexive damage effect for prevented damage.",
        "gotcha": "Cast or activate prevention early enough for it to resolve before damage; damage already dealt is unaffected. Avacyn, Guardian Angel and Prismatic Strands cannot choose colorless, but Comeuppance can prevent colorless damage from sources you do not control. Prevention does not stop destruction, exile, or sacrifice.",
        "keyCards": [
          "Avacyn, Guardian Angel",
          "Prismatic Strands",
          "Comeuppance"
        ]
      },
      {
        "name": "Pillowfort attack restriction",
        "reminder": "Moat and Magus of the Moat stop every creature without flying from attacking. Silent Arbiter permits no more than one attacking creature and one blocking creature each combat. Crawlspace permits no more than two creatures to attack you each combat.",
        "gotcha": "Flying bypasses Moat and Magus of the Moat, but being unblockable does not bypass any of these attack restrictions. Crawlspace does not limit attacks against your opponents, and Silent Arbiter also restricts your own attacks and blocks.",
        "keyCards": [
          "Moat",
          "Magus of the Moat",
          "Silent Arbiter",
          "Crawlspace"
        ]
      },
      {
        "name": "Land searching and card flow",
        "reminder": "Land Tax and Endless Horizons provide lands to your hand over time. Weathered Wayfarer finds any land when an opponent controls more lands. Archaeomancer's Map first finds up to two basic Plains and can later put lands from your hand onto the battlefield under its stated condition. Burnished Hart sacrifices itself to put up to two basic lands onto the battlefield tapped.",
        "gotcha": "Land Tax and Weathered Wayfarer do not directly ramp lands onto the battlefield. Emeria, the Sky Ruin requires seven or more Plains on the battlefield, not Plains held in hand. Scrying Sheets still taps for colorless, but all 28 Plains are non-snow and it is the only snow card in the deck, so do not rely on its snow-mana ability.",
        "keyCards": [
          "Land Tax",
          "Endless Horizons",
          "Weathered Wayfarer",
          "Archaeomancer's Map",
          "Scrying Sheets",
          "Emeria, the Sky Ruin"
        ]
      },
      {
        "name": "Equipment protection",
        "reminder": "Equip only as a sorcery and attach protection before expecting removal. Swiftfoot Boots grants hexproof against opponents' targeting. Lightning Greaves grants shroud, which also prevents your own spells and abilities from targeting the equipped creature. Commander's Plate gives Avacyn, Guardian Angel protection from black, blue, red, and green.",
        "gotcha": "Summoning sickness does not prevent equipping or require reattachment. If an equipped creature leaves the battlefield, the equipment normally remains behind unattached. Protection, hexproof, and shroud do not make a creature indestructible or prevent its controller from sacrificing it.",
        "keyCards": [
          "Lightning Greaves",
          "Swiftfoot Boots",
          "Champion's Helm",
          "Commander's Plate"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "Two to four lands with enough white sources for early spells and eventual triple-white costs, plus an early ramp, draw, protection, tutor, or interaction spell",
      "keepCriteria": [
        "At least two usable lands, or a credible early sequence involving Sol Ring or Wayfarer's Bauble",
        "An early card-flow piece such as Land Tax, Esper Sentinel, or Sensei's Divining Top",
        "Cheap interaction such as Swords to Plowshares, Path to Exile, or Blacksmith's Skill when you need an early answer",
        "A realistic route to {2}{W}{W}{W} for Avacyn, Guardian Angel around turns 5-6"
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
        "Too many colorless utility lands can delay the three white mana required by Avacyn, Guardian Angel",
        "One-land hands without a credible way to find or play additional lands",
        "Multiple expensive Angels without lands, ramp, or early interaction",
        "Expensive equipment and mana artifacts without early creatures, draw, or a plan for surviving the first turns"
      ],
      "firstThreeTurns": "Turn 1: play a land and cast Esper Sentinel, Land Tax, Mother of Runes, Giver of Runes, or Sol Ring. Turn 2: play a land and develop Pearl Medallion, Sensei's Divining Top, Wayfarer's Bauble, or another early piece; Enlightened Tutor is instant-speed, while Steelshaper's Gift must be cast as a sorcery. Turn 3: play a land and deploy Archaeomancer's Map, Crawlspace, or Thaumatic Compass, or hold up Swords to Plowshares or Path to Exile. Avacyn, Guardian Angel is not part of the expected turns 1-3 curve; plan for {2}{W}{W}{W} around turns 5-6 unless your actual acceleration allows otherwise."
    },
    "tutors": [
      {
        "tutorCard": "Enlightened Tutor",
        "canFind": "Non-land tutor (instant): search for an artifact or enchantment, reveal it, and put it on top of your library",
        "topTargets": [
          {
            "cardName": "Lightning Greaves",
            "situation": "Draw and cast it, then equip at sorcery speed; remember that shroud also stops your own targeting"
          },
          {
            "cardName": "Sensei's Divining Top",
            "situation": "To arrange the top cards of your library and improve slow draws"
          },
          {
            "cardName": "Smuggler's Share",
            "situation": "To convert opponents' repeated card draw or multiple land drops into cards and Treasure"
          }
        ]
      },
      {
        "tutorCard": "Steelshaper's Gift",
        "canFind": "Non-land tutor (sorcery): search for an Equipment card, reveal it, and put it into your hand",
        "topTargets": [
          {
            "cardName": "Champion's Helm",
            "situation": "To give a legendary equipped creature hexproof and +2/+2"
          },
          {
            "cardName": "Commander's Plate",
            "situation": "To give Avacyn, Guardian Angel +3/+3 and protection from black, blue, red, and green"
          },
          {
            "cardName": "Blackblade Reforged",
            "situation": "To give an equipped creature +1/+1 for each land you control and build a large attacker"
          }
        ]
      },
      {
        "tutorCard": "Weathered Wayfarer",
        "canFind": "Land searcher: any land card to your hand, but only when an opponent controls more lands than you",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "To secure a white-producing land drop; searching for it does not trigger Land Tax"
          },
          {
            "cardName": "Maze of Ith",
            "situation": "To untap an attacking creature and prevent combat damage to and from that creature"
          },
          {
            "cardName": "Emeria, the Sky Ruin",
            "situation": "To prepare for creature recursion once you will control seven or more Plains at your upkeep"
          }
        ]
      },
      {
        "tutorCard": "Burnished Hart",
        "canFind": "Land searcher: pay {3} and sacrifice Burnished Hart to put up to two basic lands onto the battlefield tapped",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "Find up to two copies to increase future land count; casting and activating Burnished Hart costs six mana in total"
          }
        ]
      },
      {
        "tutorCard": "Land Tax",
        "canFind": "Land searcher: at your upkeep, up to three basic land cards to your hand if an opponent controls more lands than you",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "Maintain future land drops and work toward seven Plains on the battlefield for Emeria, the Sky Ruin; Land Tax does not put them onto the battlefield"
          }
        ]
      },
      {
        "tutorCard": "Endless Horizons",
        "canFind": "Land searcher: exile any number of Plains cards when it enters, then put one exiled card into your hand at each of your upkeeps",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "Store long-term land-drop card flow not immediate mana ramp"
          }
        ]
      },
      {
        "tutorCard": "Archaeomancer's Map",
        "canFind": "Land searcher: up to two basic Plains to your hand on entry, with a later triggered ability that can put a land from your hand onto the battlefield",
        "topTargets": [
          {
            "cardName": "Plains",
            "situation": "Stock your hand for land drops and for the triggered ability when an opponent's land enters while that player controls more lands than you"
          }
        ]
      }
    ],
    "turnReminders": [
      "Cast or activate damage prevention and let it resolve before damage; Avacyn, Guardian Angel cannot target herself with her creature ability",
      "Mother of Runes and Giver of Runes must be untapped and able to tap; Giver of Runes targets another creature and can choose colorless, while Mother of Runes cannot",
      "Equip only as a sorcery, and account for Lightning Greaves stopping your own Mother of Runes or Giver of Runes from targeting the equipped creature",
      "Avacyn, Angel of Hope protects against destruction but not Promise of Loyalty, Tragic Arrogance, or exile effects",
      "Comeuppance protects only you and planeswalkers you control from sources you do not control; it does not use a chosen color and cannot shield another player",
      "Teferi's Protection phases out your permanents, not you; your life total cannot change and you gain protection from everything"
    ],
    "tablePoliticsNote": "Avacyn, Guardian Angel can use her {5}{W}{W} ability to protect another willing player or a planeswalker, and Prismatic Strands can reduce damage across the table from a problematic color. Comeuppance cannot protect other players. Present Moat and the other attack restrictions as defenses against the current aggressor, while acknowledging that flying threats and Silent Arbiter's global restrictions still affect political outcomes."
  },
  "kaalia": {
    "deckId": "kaalia",
    "summary": "Legality first: Mana Crypt, Jeweled Lotus, and Dockside Extortionist are banned in Commander as of September 2024 and must be removed before this is a legal Commander deck. Kaalia of the Vast is a four-mana attack-trigger deck. When she is declared attacking an opponent and her trigger resolves, you may put an Angel, Demon, or Dragon creature card from your hand onto the battlefield tapped and attacking that opponent. ETB abilities happen, but ordinary attack triggers of the dropped creature do not.",
    "gamePlan": {
      "early": "Use legal fast mana and two-mana ramp to cast Kaalia of the Vast from the command zone on turn 3 with a specific Sol Ring and zero-equip start, or more commonly on turn 4. Keep a qualifying creature in hand and look first for Lightning Greaves, Swiftfoot Boots, or Mother of Runes for haste and protection.",
      "mid": "Resolve Kaalia's attack trigger before blockers and choose the creature whose ETB, unblocked, combat-damage, or continuing battlefield effect best fits the situation. Use Isshin, Two Heavens as One or Strionic Resonator for additional Kaalia triggers. Declare Aurelia, the Warleader or Scourge of the Throne as an attacker when seeking an extra combat; dropping either with Kaalia does not trigger its attack ability.",
      "late": "Use the full tutor suite to find a cheat target, protection, or Sneak Attack as a backup outlet. Convert life loss into cards with Vilis, Broker of Blood, generate Treasures through combat damage with Ancient Copper Dragon, and preserve enough resources to rebuild after removal or a wipe."
    },
    "winConditions": [
      "Put Master of Cruelties onto the battlefield attacking with Kaalia of the Vast and leave it unblocked to set that player's life total to 1; an unblocked Kaalia or another damage source must then finish the player because Master of Cruelties assigns no combat damage.",
      "Declare Aurelia, the Warleader as an attacker for an extra combat, or declare Scourge of the Throne against a player with the most or tied for the most life while satisfying its condition. Their first-attack-each-turn limits still apply.",
      "Accumulate overwhelming advantage through repeated Kaalia attacks, Ancient Copper Dragon Treasure generation, and Vilis, Broker of Blood card draw whenever you lose life."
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
        "why": "Her declare-attackers trigger puts a qualifying creature from hand onto the battlefield tapped and attacking without paying its mana cost. Combat damage is not required for this trigger."
      },
      {
        "cardName": "Master of Cruelties",
        "tier": "Finisher",
        "why": "If it attacks a player and is not blocked, that player's life total becomes 1 and it assigns no combat damage that combat. Its attack-alone restriction does not prohibit Kaalia from putting it onto the battlefield attacking alongside her."
      },
      {
        "cardName": "Gisela, Blade of Goldnight",
        "tier": "Finisher",
        "why": "She doubles damage dealt to opponents and permanents they control, while preventing half the damage dealt to you and permanents you control, rounded up."
      },
      {
        "cardName": "Ancient Copper Dragon",
        "tier": "Finisher",
        "why": "When it deals combat damage to a player, it creates Treasure tokens equal to a d20 roll. This is a combat-damage trigger, not an ETB or attack trigger."
      },
      {
        "cardName": "Vilis, Broker of Blood",
        "tier": "Engine",
        "why": "Whenever you lose life, Vilis draws that many cards. His activated ability also converts black mana and life into both a -1/-1 effect and card draw."
      },
      {
        "cardName": "Serra's Emissary",
        "tier": "Utility",
        "why": "As it enters, choose a card type. You and creatures you control have protection from that type, which can stop targeting, damage, and blocking as applicable but does not stop untargeted wipes or exile."
      },
      {
        "cardName": "Sneak Attack",
        "tier": "Engine",
        "why": "For {R}, it puts any creature card from hand onto the battlefield with haste, then sacrifices that creature at the beginning of the next end step. ETB abilities still trigger."
      }
    ],
    "mechanics": [
      {
        "name": "Attack-trigger cheat",
        "reminder": "Declare Kaalia of the Vast attacking an opponent. Her trigger goes on the stack during the declare-attackers step and resolves before blockers are declared. On resolution, choose an Angel, Demon, or Dragon creature card from hand and put it onto the battlefield tapped and attacking that same opponent. ETB abilities trigger, but abilities that require the creature to be declared as an attacker do not.",
        "gotcha": "Haste is unnecessary for the dropped creature to attack in that combat, though you will want it on later turns. Lightning Greaves grants shroud, preventing Mother of Runes from targeting equipped Kaalia; Swiftfoot Boots grants hexproof and does not prevent your own targeting. Master of Cruelties is a special case whose attacks-and-isn't-blocked ability is checked around the declare-blockers step and works when dropped by Kaalia.",
        "keyCards": [
          "Kaalia of the Vast",
          "Lightning Greaves",
          "Swiftfoot Boots",
          "Mother of Runes"
        ]
      },
      {
        "name": "Extra combat steps",
        "reminder": "Aurelia, the Warleader untaps all creatures you control, while Scourge of the Throne untaps all attacking creatures and requires its highest-life condition. Each triggers only the first time that creature attacks each turn. Isshin, Two Heavens as One causes qualifying attack abilities to trigger an additional time; Strionic Resonator copies a triggered ability.",
        "gotcha": "Aurelia or Scourge put onto the battlefield attacking by Kaalia was never declared as an attacker, so its attack ability does not trigger and that entrance creates no extra combat. Declare it as an attacker in a later combat or have it already on the battlefield for the initial attack.",
        "keyCards": [
          "Aurelia, the Warleader",
          "Scourge of the Throne",
          "Isshin, Two Heavens as One",
          "Strionic Resonator"
        ]
      },
      {
        "name": "Tutors and combat timing",
        "reminder": "Razaketh, the Foulblooded requires paying 2 life and sacrificing another creature to search a card into hand. Varragoth, Bloodsky Sire has no sacrifice ability; its Boast costs {1}{B}, requires Varragoth to have attacked that turn, works only once each turn, and puts the searched card on top of the target player's library.",
        "gotcha": "A Varragoth dropped by Kaalia did not attack and cannot Boast that turn. Rune-Scarred Demon and Burning-Rune Demon are ETB tutors and do trigger when cheated onto the battlefield. Vilis, Broker of Blood is a card-draw engine, not a tutor.",
        "keyCards": [
          "Razaketh, the Foulblooded",
          "Varragoth, Bloodsky Sire",
          "Rune-Scarred Demon",
          "Burning-Rune Demon"
        ]
      },
      {
        "name": "Board wipe recovery",
        "reminder": "Avacyn, Angel of Hope and Flawless Maneuver provide indestructible against appropriate destruction and lethal-damage effects. Avacyn affects other permanents you control; Flawless Maneuver affects only creatures you control. Farewell exiles its selected card types and ignores indestructible.",
        "gotcha": "No timing allows Avacyn or Flawless Maneuver to protect against Farewell. After a wipe, holding a cheat target helps only if Kaalia of the Vast, Sneak Attack, or another way to deploy that target remains available.",
        "keyCards": [
          "Damnation",
          "Farewell",
          "Avacyn, Angel of Hope",
          "Flawless Maneuver"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "Three lands that together can produce {R}, {W}, and {B}, plus Sol Ring and Lightning Greaves for a legal turn-three Kaalia attack; otherwise focus on colored mana and ramp for a turn-four attack.",
      "keepCriteria": [
        "Enough colored sources and legal ramp to cast Kaalia of the Vast from the command zone by turn 3 or 4",
        "At least one Angel, Demon, or Dragon creature card suitable for Kaalia's trigger",
        "Haste or protection that can realistically be deployed before attacking",
        "A draw or tutoring plan if the opening hand lacks a suitable cheat target"
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Lightning Greaves",
        "Mother of Runes",
        "Demonic Tutor",
        "Enlightened Tutor"
      ],
      "mulliganWarnings": [
        "Mana Crypt, Jeweled Lotus, and Dockside Extortionist are banned in Commander and cannot be part of a legal keep or ramp plan",
        "Kaalia of the Vast needs no slot in the opening hand because she begins in the command zone",
        "Multiple seven- and eight-mana creatures without a cheat target plan or sufficient ramp",
        "Sneak Attack is not an automatic keep by itself because it costs four mana and needs a worthwhile creature in hand",
        "Haste or protection without the colored mana needed to cast Kaalia of the Vast"
      ],
      "firstThreeTurns": "Turn 1: play Command Tower and cast Sol Ring. Turn 2: play Badlands and spend Sol Ring's two colorless mana to cast Lightning Greaves. Turn 3: play Scrubland; tap Command Tower, Badlands, Scrubland, and Sol Ring to cast Kaalia of the Vast, then equip Lightning Greaves for {0}. Attack immediately, resolve Kaalia's trigger before blockers, and put a held Rune-Scarred Demon onto the battlefield tapped and attacking; its ETB tutor then searches a card into hand."
    },
    "tutors": [
      {
        "tutorCard": "Demonic Tutor",
        "canFind": "Any card from your library into your hand, followed by a shuffle. It is a sorcery, so cast it before combat when preparing an immediate Kaalia target.",
        "topTargets": [
          {
            "cardName": "Master of Cruelties",
            "situation": "Before attacking, when Kaalia of the Vast and Master of Cruelties can both remain unblocked to reduce the player to 1 and then deal lethal damage"
          },
          {
            "cardName": "Gisela, Blade of Goldnight",
            "situation": "When a large unblocked attack becomes lethal through doubled damage"
          },
          {
            "cardName": "Sneak Attack",
            "situation": "When Kaalia of the Vast has been removed and a backup way to deploy creatures from hand is needed"
          }
        ]
      },
      {
        "tutorCard": "Vampiric Tutor",
        "canFind": "Any card onto the top of your library after shuffling, at instant speed, with a loss of 2 life. It does not put the card into your hand, so arrange a draw before it is needed.",
        "topTargets": [
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "When your next draw can prepare a combat-damage Treasure engine for a later Kaalia attack"
          },
          {
            "cardName": "Vilis, Broker of Blood",
            "situation": "When you can deploy Vilis and then convert subsequent life loss into cards"
          }
        ]
      },
      {
        "tutorCard": "Enlightened Tutor",
        "canFind": "An artifact or enchantment card, revealed and put on top of your library after shuffling. It does not put the card into your hand.",
        "topTargets": [
          {
            "cardName": "Lightning Greaves",
            "situation": "When you can draw, cast, and equip it before attacking to give Kaalia of the Vast haste and shroud"
          },
          {
            "cardName": "Sneak Attack",
            "situation": "When your next draw can establish a backup cheat outlet"
          },
          {
            "cardName": "Strionic Resonator",
            "situation": "When you can draw and deploy it before Kaalia attacks, leaving {2} and a tap available to copy her trigger"
          }
        ]
      },
      {
        "tutorCard": "Burning-Rune Demon",
        "canFind": "On ETB, exactly two cards with different names and not named Burning-Rune Demon. Reveal them; an opponent chooses one for your hand, the other goes to your graveyard, and then you shuffle.",
        "topTargets": [
          {
            "cardName": "Master of Cruelties",
            "situation": "Offer it alongside another useful card when either opponent-selected outcome advances your plan, remembering that only one card reaches your hand"
          },
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "Offer it as a future Treasure-producing Kaalia target while accounting for the opponent's choice"
          }
        ]
      },
      {
        "tutorCard": "Rune-Scarred Demon",
        "canFind": "Any card from your library into your hand on ETB, followed by a shuffle. The ETB ability works when Kaalia of the Vast or Sneak Attack puts it onto the battlefield.",
        "topTargets": [
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "To prepare a Treasure-producing Dragon for a subsequent Kaalia attack"
          },
          {
            "cardName": "Gisela, Blade of Goldnight",
            "situation": "To prepare a damage-doubling finisher for a later attack"
          }
        ]
      },
      {
        "tutorCard": "Razaketh, the Foulblooded",
        "canFind": "Any card into your hand by paying 2 life and sacrificing another creature, followed by a shuffle. Razaketh cannot be sacrificed to pay for its own ability.",
        "topTargets": [
          {
            "cardName": "Master of Cruelties",
            "situation": "To place a finisher in hand for a later Kaalia trigger or Sneak Attack activation"
          },
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "Put Treasure generation in hand for a future attack; Razaketh does not deploy the Dragon itself."
          }
        ]
      },
      {
        "tutorCard": "Varragoth, Bloodsky Sire",
        "canFind": "Through Boast for {1}{B}, target player searches their library for a card, shuffles, and puts it on top. Activate only if Varragoth attacked that turn and only once each turn.",
        "topTargets": [
          {
            "cardName": "Vilis, Broker of Blood",
            "situation": "To place Vilis on top for your next draw after Varragoth has actually been declared as an attacker"
          },
          {
            "cardName": "Ancient Copper Dragon",
            "situation": "To queue a future Kaalia target on top; Varragoth cannot do this on the turn Kaalia puts him onto the battlefield attacking"
          }
        ]
      }
    ],
    "turnReminders": [
      "Kaalia of the Vast triggers when declared attacking and that trigger resolves before blockers; she does not need to connect or deal combat damage.",
      "Master of Cruelties assigns no combat damage when its ability sets a player's life total to 1, so preserve another unblocked damage source to finish that player.",
      "Demonic Tutor, Rune-Scarred Demon, and Razaketh, the Foulblooded put cards into hand; Vampiric Tutor, Enlightened Tutor, and Varragoth, Bloodsky Sire put cards on top and require a draw.",
      "Avacyn, Angel of Hope and Flawless Maneuver do not protect against Farewell because exile ignores indestructible."
    ],
    "tablePoliticsNote": "You may become the archenemy as soon as Kaalia of the Vast attacks with a dangerous creature in hand, even if she never deals damage. Negotiate over attack targets and blockers honestly, but expect opponents to aim removal straight at Kaalia or stop her attack trigger."
  },
  "kykar": {
    "deckId": "kykar",
    "summary": "Kykar, Wind's Fury is a Polymorph deck built around casting noncreature spells while he is on the battlefield to create Spirit tokens. Those tokens can become red mana or targets for transformation effects that reveal creature cards from the library and put them directly onto the battlefield. He does not create Spirits for spells cast before he resolves, and Mass Polymorph effects require careful timing because they exile every creature you control.",
    "gamePlan": {
      "early": "Use turns 1-3 for Ponder, Brainstorm, Sol Ring, signets, and other setup. Ponder is a sorcery and Brainstorm is an instant. Do not expect Spirits from spells cast before Kykar resolves; line up the mana and colors for his {1}{U}{R}{W} cost first.",
      "mid": "Resolve Kykar, then cast noncreature spells to create Spirits. Use an existing creature as Polymorph fodder: Polymorph destroys its target, Transmogrify exiles its target, and Proteus Staff puts its target on the bottom of its owner's library at sorcery speed. Treat Mass Polymorph and Synthetic Destiny as full-board transformations that also exile Kykar.",
      "late": "Protect an established jackpot with counterspells, Flawless Maneuver, Lazotep Plating, or Teferi's Protection. Use another transformation only after checking which creatures remain in the library and whether exiling the current board would actually improve it."
    },
    "winConditions": [
      "Reveal Avacyn, Angel of Hope or Gisela, Blade of Goldnight with a transformation effect and protect the resulting battlefield",
      "Restrict combat with Blazing Archon or Stormtide Leviathan while attacking with flying creatures",
      "Use Mass Polymorph when the number of creatures you control justifies exiling that entire board, then reveal until that many creature cards and put them onto the battlefield"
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
        "why": "While he is on the battlefield, casting a noncreature spell triggers the creation of a 1/1 white Spirit with flying. His sacrifice ability can later turn a Spirit into {R}."
      },
      {
        "cardName": "Polymorph",
        "tier": "Engine",
        "why": "Destroys a target creature without allowing regeneration, then has its controller reveal cards until finding a creature card and put that card onto the battlefield. The target must exist when Polymorph is cast."
      },
      {
        "cardName": "Mass Polymorph",
        "tier": "Finisher",
        "why": "Exiles all creatures you control, including Kykar, then reveals until that many creature cards have been revealed and puts those creatures onto the battlefield."
      },
      {
        "cardName": "Smothering Tithe",
        "tier": "Engine",
        "why": "Whenever an opponent draws a card, that opponent may pay {2}; if they do not, you create a Treasure token that can help fund later turns."
      },
      {
        "cardName": "Consecrated Sphinx",
        "tier": "Engine",
        "why": "Whenever an opponent draws a card, you may draw two cards. It supplies substantial card advantage and is itself a possible transformation result."
      },
      {
        "cardName": "Avacyn, Angel of Hope",
        "tier": "Finisher",
        "why": "A flying, vigilant, indestructible jackpot that gives other permanents you control indestructible. This does not protect them from exile, sacrifice, or return-to-hand effects."
      },
      {
        "cardName": "Teferi's Protection",
        "tier": "Utility",
        "why": "Gives you protection from everything, prevents your life total from changing, and phases out all permanents you control until your next turn. Cast it to protect an established board, not to phase out a creature currently targeted by your own unresolved Polymorph."
      }
    ],
    "mechanics": [
      {
        "name": "Noncreature spell to Spirit",
        "reminder": "While Kykar is on the battlefield, casting any noncreature spell triggers him. After that trigger resolves, the Spirit exists while the original noncreature spell is still on the stack, but that Spirit was not present when the original spell's targets were chosen.",
        "gotcha": "You may sacrifice the newly created Spirit for {R} after Kykar's trigger resolves, even while the original spell remains on the stack. You cannot retroactively choose that Spirit as the target of an already-cast Polymorph.",
        "keyCards": [
          "Kykar, Wind's Fury",
          "Polymorph",
          "Transmogrify",
          "Proteus Staff"
        ]
      },
      {
        "name": "Polymorph mass transformation",
        "reminder": "Mass Polymorph exiles all creatures you control and performs its reveal immediately. Synthetic Destiny is an instant that also exiles all creatures you control immediately, but its reveal occurs at the beginning of the next end step. Divergent Transformations instead exiles exactly two target creatures.",
        "gotcha": "Mass Polymorph and Synthetic Destiny include Kykar and every existing jackpot creature. Reality Scramble puts a target permanent you own on the bottom of your library and finds a card sharing a card type with it, which need not be a creature. Proteus Staff activates only as a sorcery.",
        "keyCards": [
          "Mass Polymorph",
          "Synthetic Destiny",
          "Divergent Transformations",
          "Reality Scramble",
          "Proteus Staff"
        ]
      },
      {
        "name": "Miracle timing",
        "reminder": "Terminus can be cast for its {W} miracle cost when you draw it as the first card you drew that turn. Ponder is a sorcery, whereas Brainstorm is an instant and can enable a draw during another player's turn.",
        "gotcha": "On a normal main phase you already drew for your turn, so Ponder cannot trigger miracle right away. Instead, leave Terminus on top for your next draw step, or cast Brainstorm during an opponent's turn to trigger miracle there. Shuffling randomizes the library and does not specifically bury Terminus.",
        "keyCards": [
          "Terminus",
          "Ponder",
          "Brainstorm"
        ]
      },
      {
        "name": "Spirit sacrifice mana",
        "reminder": "Sacrifice a Spirit to Kykar's mana ability to add {R}. Produce the mana before paying Polymorph's cost if it is needed to cast that spell, and retain a separate existing creature if that Spirit was intended to be Polymorph's target.",
        "gotcha": "Sacrificing Polymorph's only target before it resolves causes the spell to fail to resolve for lack of a legal target. Sacrificing your last Spirit does not prevent a later noncreature spell from creating another one.",
        "keyCards": [
          "Kykar, Wind's Fury",
          "Impact Tremors",
          "Lazotep Plating"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "Three lands, or two lands with early artifact ramp, providing the colors needed for Kykar plus a one-mana cantrip or another setup spell",
      "keepCriteria": [
        "Ponder or Brainstorm for early card selection, remembering that Ponder is a sorcery",
        "Sol Ring or a two-mana artifact such as Arcane Signet to accelerate Kykar",
        "Interaction such as Swan Song or Fierce Guardianship for the first important transformation",
        "A realistic plan to resolve Kykar or another token source before expecting Polymorph fodder"
      ],
      "autoKeepCards": [
        "Ponder",
        "Brainstorm",
        "Sol Ring",
        "Arcane Signet",
        "Mystical Tutor"
      ],
      "mulliganWarnings": [
        "No cantrips and no ramp",
        "Only expensive creatures with no transformation effect or token-producing plan",
        "Polymorph without a realistic way to establish a creature target",
        "Hands that cannot produce {1}{U}{R}{W} for Kykar in a reasonable timeframe"
      ],
      "firstThreeTurns": "Turn 1: play a land and cast Ponder or Sol Ring. Turn 2: play a land and cast Arcane Signet or another two-mana artifact, or continue setting up with a cantrip. Turn 3: with three lands and a mana artifact that together supply four mana including {U}, {R}, and {W}, cast Kykar; otherwise keep developing. These early spells create no Spirits before Kykar resolves. On a later turn, cast a noncreature spell with Kykar present, let his trigger create a Spirit, and only then cast Polymorph with an existing legal target."
    },
    "tutors": [
      {
        "tutorCard": "Mystical Tutor",
        "canFind": "Instant: search for an instant or sorcery card, reveal it, shuffle, and put it on top of your library.",
        "topTargets": [
          {
            "cardName": "Polymorph",
            "situation": "Set up your next draw when Kykar or another creature is ready to be transformed."
          },
          {
            "cardName": "Mass Polymorph",
            "situation": "Queue a board-wide flip once you have enough fodder creatures to justify exiling Kykar too."
          },
          {
            "cardName": "Teferi's Protection",
            "situation": "Protect an established jackpot board before an opponent's sweep or lethal attack."
          }
        ]
      },
      {
        "tutorCard": "Gamble",
        "canFind": "Sorcery: search for any card and put it into your hand, shuffle, then discard a card at random (which can hit the card you just found).",
        "topTargets": [
          {
            "cardName": "Smothering Tithe",
            "situation": "Jump ahead on mana when your hand has extra cards to absorb the random discard risk."
          },
          {
            "cardName": "Proteus Staff",
            "situation": "Find repeatable sorcery-speed transformation that can stay useful after a wipe."
          },
          {
            "cardName": "Mass Polymorph",
            "situation": "Fetch a closing board flip when you already have a wide Spirit board."
          }
        ]
      }
    ],
    "turnReminders": [
      "Choose Polymorph's target when casting it; the Spirit created by casting that same Polymorph arrives too late to be its target",
      "Polymorph destroys its target, Transmogrify exiles its target, and Mass Polymorph exiles every creature you control including Kykar",
      "Do not sacrifice Polymorph's only target before it resolves",
      "Proteus Staff can be activated only as a sorcery, while Synthetic Destiny's reveal waits until the next end step",
      "Hold counterspell mana when possible to protect the creature revealed by your transformation",
      "Track how many creature cards remain in your library before committing the whole board to Mass Polymorph or Synthetic Destiny"
    ],
    "tablePoliticsNote": "Call each transformation a random top-of-library flip instead of promising a specific jackpot, and keep countermagic ready for the creature that actually changes the game."
  },
  "marchesa": {
    "deckId": "marchesa",
    "summary": "This deck steals, sacrifices, and recurs creatures to keep stolen cards under your control while dethrone supplies +1/+1 counters. Its central loop requires Marchesa, the Black Rose to be present when a counter-bearing creature dies and returns that card at the beginning of the next end step. It wins through recursive value, Grave Titan tokens, or a decisive Insurrection combat.",
    "gamePlan": {
      "early": "Use turns 1-3 to establish a sacrifice outlet, mana, and card selection. Cast Marchesa, the Black Rose for {1}{U}{B}{R} on turn 4 on a normal curve; she needs haste to attack the turn she enters.",
      "mid": "Steal a creature and give it a +1/+1 counter through dethrone or Unspeakable Symbol. While Marchesa, the Black Rose is on the battlefield, sacrifice that creature before its control effect expires; it returns under your control at the beginning of the next end step.",
      "late": "Recur threats with Sheoldred, Whispering One during your upkeep, overwhelm opponents with Grave Titan and its Zombie tokens, or cast Insurrection and convert counter-bearing stolen creatures into lasting control by sacrificing them before the turn ends."
    },
    "winConditions": [
      "Keep stolen creatures under your control by sacrificing them with +1/+1 counters while Marchesa, the Black Rose is on the battlefield",
      "Win one combat with Insurrection by untapping all creatures, gaining control of them, and giving them haste",
      "Out-value opponents with recursive Grave Titan tokens and the undying package provided by Mikaeus, the Unhallowed"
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
        "why": "Gives your other creatures dethrone and returns each creature you control that dies with a +1/+1 counter to the battlefield under your control at the beginning of the next end step."
      },
      {
        "cardName": "Mikaeus, the Unhallowed",
        "tier": "Engine",
        "why": "Gives other non-Human creatures you control a static +1/+1 bonus and undying; he does not grant either ability to himself."
      },
      {
        "cardName": "Grave Titan",
        "tier": "Finisher",
        "why": "Creates two Zombie tokens whenever it enters or attacks, supplying sacrifice targets, attackers, and a growing battlefield presence."
      },
      {
        "cardName": "Sheoldred, Whispering One",
        "tier": "Engine",
        "why": "At the beginning of your upkeep, returns a target creature card from your graveyard to the battlefield; at each opponent's upkeep, that opponent sacrifices a creature."
      },
      {
        "cardName": "Insurrection",
        "tier": "Finisher",
        "why": "Untaps all creatures, gives you control of them, and grants them haste until end of turn; sacrifice stolen creatures bearing +1/+1 counters while Marchesa, the Black Rose is present to return the best cards under your control at the next end step."
      },
      {
        "cardName": "Ashnod's Altar",
        "tier": "Engine",
        "why": "Sacrifices creatures for {C}{C} without tapping, enabling theft, recursion, and mana-producing loops."
      },
      {
        "cardName": "Demonic Tutor",
        "tier": "Utility",
        "why": "Finds any missing sacrifice outlet, theft effect, recursion piece, or finisher and puts it into your hand."
      }
    ],
    "mechanics": [
      {
        "name": "Dethrone counters",
        "reminder": "When declaring attackers, each creature with dethrone that attacks the player with the most life or tied for the most life triggers and receives its own +1/+1 counter.",
        "gotcha": "Dethrone checks life totals when the creature attacks. One qualifying attacker does not put counters on the rest of your team.",
        "keyCards": [
          "Marchesa, the Black Rose",
          "Herald of Secret Streams",
          "Thalakos Deceiver",
          "Falkenrath Aristocrat"
        ]
      },
      {
        "name": "Persist, undying, and Marchesa recursion",
        "reminder": "Marchesa, the Black Rose returns a creature you control that dies with a +1/+1 counter at the beginning of the next end step. Undying requires the dying creature to have no +1/+1 counters, while persist requires no -1/-1 counters.",
        "gotcha": "Mikaeus, the Unhallowed gives only other non-Human creatures +1/+1 and undying. He does not grant undying to himself or to Marchesa, the Black Rose, and his +1/+1 bonus is not a counter.",
        "keyCards": [
          "Mikaeus, the Unhallowed",
          "River Kelpie",
          "Glen Elendra Archmage",
          "Flayer of the Hatebound"
        ]
      },
      {
        "name": "Sacrifice outlets",
        "reminder": "Before temporary theft expires, sacrifice a stolen creature with a +1/+1 counter while Marchesa, the Black Rose is on the battlefield. Its card returns under your control at the beginning of the next end step.",
        "gotcha": "Tokens cease to exist after being sacrificed and are not cards that Marchesa, the Black Rose can return. Exiling a creature also does not cause it to die.",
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
        "reminder": "Insurrection ends at end of turn, Thalakos Deceiver's control effect lasts indefinitely, and Sower of Temptation's control effect lasts only while Sower of Temptation remains on the battlefield.",
        "gotcha": "Dack Fayden's -2 ability targets only an artifact. If a stolen creature is no longer under your control when it dies, Marchesa, the Black Rose cannot use that death to return its card under your control.",
        "keyCards": [
          "Sower of Temptation",
          "Thalakos Deceiver",
          "Insurrection",
          "Dack Fayden"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "3-4 lands with a one-mana sacrifice outlet, early mana acceleration, or a tutor",
      "keepCriteria": [
        "Carrion Feeder or Viscera Seer",
        "Enough colored mana and ramp to cast Marchesa, the Black Rose",
        "At least one theft or recursion piece",
        "Interaction or evasion that lets your creatures keep attacking."
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Carrion Feeder",
        "Viscera Seer",
        "Mystical Tutor",
        "Reanimate"
      ],
      "mulliganWarnings": [
        "No sacrifice outlet and no tutor",
        "Only theft effects with no way to add a counter or sacrifice the stolen creature",
        "All high-cost finishers with slow or incorrectly colored lands"
      ],
      "firstThreeTurns": "Turn 1: play a land and cast Carrion Feeder, Viscera Seer, or Sol Ring. Turn 2: play a land and cast a two-mana artifact or Demonic Tutor. Turn 3: play a land and develop Rhystic Study, Necropotence, or Unspeakable Symbol, or hold up Cyclonic Rift. On a normal curve, cast Marchesa, the Black Rose on turn 4 and attack the life leader on a later turn unless she has haste."
    },
    "tutors": [
      {
        "tutorCard": "Demonic Tutor",
        "canFind": "Any card, put into your hand",
        "topTargets": [
          {
            "cardName": "Mikaeus, the Unhallowed",
            "situation": "To give other non-Human creatures undying and support recursive sacrifice loops"
          },
          {
            "cardName": "Grave Titan",
            "situation": "To build a recursive token engine"
          },
          {
            "cardName": "Insurrection",
            "situation": "To set up a decisive combat"
          }
        ]
      },
      {
        "tutorCard": "Diabolic Intent",
        "canFind": "Any card, put into your hand after sacrificing a creature as an additional cost",
        "topTargets": [
          {
            "cardName": "Ashnod's Altar",
            "situation": "When you need a repeatable sacrifice outlet immediately"
          },
          {
            "cardName": "Sheoldred, Whispering One",
            "situation": "To establish upkeep recursion from your graveyard"
          }
        ]
      },
      {
        "tutorCard": "Mystical Tutor",
        "canFind": "An instant or sorcery card, revealed and put on top of your library",
        "topTargets": [
          {
            "cardName": "Demonic Tutor",
            "situation": "To chain into any missing card on a later draw"
          },
          {
            "cardName": "Cyclonic Rift",
            "situation": "To clear nonland permanents before a decisive combat"
          },
          {
            "cardName": "Reanimate",
            "situation": "To put a creature card from a graveyard directly onto the battlefield under your control"
          }
        ]
      },
      {
        "tutorCard": "Muddle the Mixture",
        "canFind": "Any card with mana value 2 through Transmute, which can be activated only as a sorcery; as a spell, it counters an instant or sorcery",
        "topTargets": [
          {
            "cardName": "Demonic Tutor",
            "situation": "To find any missing piece"
          },
          {
            "cardName": "Diabolic Intent",
            "situation": "To convert a creature into an unrestricted tutor"
          },
          {
            "cardName": "Goblin Bombardment",
            "situation": "To find a two-mana sacrifice outlet that also deals damage"
          }
        ]
      },
      {
        "tutorCard": "Fabricate",
        "canFind": "An artifact card, revealed and put into your hand",
        "topTargets": [
          {
            "cardName": "Ashnod's Altar",
            "situation": "To enable repeatable sacrifice loops"
          },
          {
            "cardName": "Phyrexian Altar",
            "situation": "To sacrifice creatures while producing colored mana"
          },
          {
            "cardName": "Skullclamp",
            "situation": "To draw cards when equipped creatures die"
          }
        ]
      },
      {
        "tutorCard": "Trinket Mage",
        "canFind": "An artifact card with mana value 1 or less, revealed and put into your hand when Trinket Mage enters",
        "topTargets": [
          {
            "cardName": "Sol Ring",
            "situation": "To accelerate your mana"
          },
          {
            "cardName": "Sensei's Divining Top",
            "situation": "Arrange the top three cards of your library and set up draws."
          },
          {
            "cardName": "The Ozolith",
            "situation": "To store counters from creatures that leave the battlefield and later move all of them onto one target creature"
          }
        ]
      },
      {
        "tutorCard": "Sidisi, Undead Vizier",
        "canFind": "Any card, put into your hand when Sidisi, Undead Vizier exploits a creature",
        "topTargets": [
          {
            "cardName": "Mikaeus, the Unhallowed",
            "situation": "To establish an undying package for your other non-Human creatures"
          },
          {
            "cardName": "Grave Titan",
            "situation": "To create a durable sacrifice and token engine"
          },
          {
            "cardName": "Consecrated Sphinx",
            "situation": "To draw cards whenever opponents draw"
          }
        ]
      }
    ],
    "turnReminders": [
      "When declaring attackers, check which opponents have the most or are tied for the most life; each qualifying attacker with dethrone gets its own +1/+1 counter.",
      "Sacrifice temporarily stolen creatures before their control effects expire.",
      "Carrion Feeder, Viscera Seer, Goblin Bombardment, Ashnod's Altar, and Phyrexian Altar have sacrifice abilities that do not require tapping.",
      "Marchesa, the Black Rose must be present when a creature you control with a +1/+1 counter dies; that card returns under your control at the beginning of the next end step.",
      "Track +1/+1 and -1/-1 counters and whether removal causes creatures to die; exile does not trigger Marchesa, the Black Rose."
    ],
    "tablePoliticsNote": "Use theft as pressure against the life leader, and be explicit about which control effects expire and which stolen creatures you intend to sacrifice for the return trigger of Marchesa, the Black Rose. Opponents can negotiate around combat targets and life totals."
  },
  "willowdusk": {
    "deckId": "willowdusk",
    "summary": "A Golgari life-swing deck built around turning big single-turn life gain or life loss into +1/+1 counters with Willowdusk, Essence Seer. It wins by putting those counters on an evasive or lifelink creature, draining the table with Vito, Sanguine Bond, and Dina, or finishing with Blossoming Bogbeast.",
    "gamePlan": {
      "early": "On turns 1-3, deploy ramp (Sol Ring, Arcane Signet, Rampant Growth, Cultivate), early lifegain or drain pieces like Dina, Soul Steeper, Creeping Bloodsucker, or Vampire Nighthawk, and set up a colored mana base for {1}{B}{G}. Willowdusk normally enters on turn 3 and has summoning sickness, so do not expect her tap ability on the same turn she enters.",
      "mid": "Build a turn where you either lose a chunk of life on purpose (Greed, Castle Locthwain, Bloodtracker, Reckless Spite, Toxic Deluge) or gain life in bursts (Pulse of Murasa, Radiant Fountain, Food tokens, Verdant Sun's Avatar), then activate Willowdusk at sorcery speed on another creature with flying, lifelink, or unblockable access from Rogue's Passage. Pair Alhammarret's Archive or Well of Lost Dreams to turn lifegain into card draw.",
      "late": "Assemble Urborg, Tomb of Yawgmoth with Cabal Coffers to fund huge turns with Tivash, Gloom Summoner, Defiant Bloodlord, Sanguine Bond, or Damnable Pact. Blossoming Bogbeast turns a big lifegain turn into a trampling team kill, and Revival Experiment can rebuild multiple permanent types while setting up a massive Willowdusk life-loss activation."
    },
    "winConditions": [
      "Pump an evasive or lifelink creature (Vampire Nighthawk, Bloodthirsty Aerialist, or anything backed by Rogue's Passage) with Willowdusk, Essence Seer.",
      "Stack lifegain bursts with Vito, Thorn of the Dusk Rose, Sanguine Bond, Defiant Bloodlord, Dina, Soul Steeper, and Epicure of Blood.",
      "Attack with Blossoming Bogbeast after gaining a large amount of life to give your team trample and +X/+X.",
      "Snowball tokens and life with Tivash, Gloom Summoner, Trudge Garden, and Alhammarret's Archive while protecting your main threats with Gyome, Master Chef or Obscuring Haze."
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
        "why": "For {1} and {T} at sorcery speed, puts +1/+1 counters on another target creature equal to your life gained or lost this turn, whichever is higher."
      },
      {
        "cardName": "Sheoldred, the Apocalypse",
        "tier": "Engine",
        "why": "Gains you 2 life on each card you draw and makes opponents lose 2 life on each card they draw, feeding both Willowdusk and drain payoffs."
      },
      {
        "cardName": "Dina, Soul Steeper",
        "tier": "Engine",
        "why": "Causes each opponent to lose 1 life every time you gain life. Her {1}, sacrifice-a-creature ability only buffs Dina's power; it is not a pay-life outlet."
      },
      {
        "cardName": "Vito, Thorn of the Dusk Rose",
        "tier": "Finisher",
        "why": "Whenever you gain life, target opponent loses that much life. His {3}{B}{B} activation grants lifelink to your whole team for massive combat swings."
      },
      {
        "cardName": "Sanguine Bond",
        "tier": "Finisher",
        "why": "Redundant life-loss trigger matching Vito: whenever you gain life, target opponent loses that much life. It causes life loss, not damage."
      },
      {
        "cardName": "Alhammarret's Archive",
        "tier": "Engine",
        "why": "Doubles all lifegain and doubles every card you draw except the first card in each of your draw steps. Huge alongside Well of Lost Dreams, Sheoldred, and Greed."
      },
      {
        "cardName": "Blossoming Bogbeast",
        "tier": "Finisher",
        "why": "Gains 2 life on attack, then gives all your creatures trample and +X/+X until end of turn where X is the total life you gained this turn."
      }
    ],
    "mechanics": [
      {
        "name": "Life-Swing Counters",
        "reminder": "Track total life gained and total life lost separately each turn. Willowdusk compares those two totals when her ability resolves and uses the larger number, not the net change.",
        "gotcha": "Willowdusk costs {1}{B}{G}, activates only as a sorcery, obeys summoning sickness, and must target another creature (never herself). Past turns do not count.",
        "keyCards": [
          "Willowdusk, Essence Seer",
          "Vampire Nighthawk",
          "Bloodthirsty Aerialist",
          "Rogue's Passage"
        ]
      },
      {
        "name": "Each Opponent vs. Target Opponent Drain",
        "reminder": "Dina, Soul Steeper and Epicure of Blood make each opponent lose 1 life per lifegain event regardless of the amount gained. Vito, Thorn of the Dusk Rose, Sanguine Bond, and Defiant Bloodlord make one target opponent lose life equal to the amount gained.",
        "gotcha": "All five cause loss of life, not damage, so damage prevention will not stop them. Gaining 5 life in one spell triggers Dina once (1 life each), not five times.",
        "keyCards": [
          "Dina, Soul Steeper",
          "Epicure of Blood",
          "Vito, Thorn of the Dusk Rose",
          "Sanguine Bond",
          "Defiant Bloodlord"
        ]
      },
      {
        "name": "Pay-Life Setup Before Willowdusk",
        "reminder": "Activate pay-life abilities and cast life-loss spells before activating Willowdusk so the life lost is already counted on your turn total when her ability resolves.",
        "gotcha": "Toxic Deluge pays X life as an additional cost, so that life loss still counts even if the spell gets countered. Castle Locthwain costs life equal to your hand size after drawing the card.",
        "keyCards": [
          "Greed",
          "Castle Locthwain",
          "Bloodtracker",
          "Toxic Deluge",
          "Reckless Spite"
        ]
      },
      {
        "name": "Graveyard Value and Free Commander Spells",
        "reminder": "Moldervine Reclamation gains 1 life and draws a card whenever a creature you control dies. Veinwitch Coven lets you pay {B} on each lifegain event to return a creature card from your graveyard to hand.",
        "gotcha": "Deadly Rollick (exiles a creature) and Obscuring Haze (prevents damage from opponents' creatures) are free only while you control your commander. Boseiju, Who Endures uses Channel, making it hard to counter, and gets {1} cheaper per legendary creature you control.",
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
      "idealLands": "3-4 lands with both black and green sources, plus one early play or ramp piece.",
      "keepCriteria": [
        "At least 3 lands (or 2 lands plus Sol Ring or Rampant Growth) with both {B} and {G}.",
        "An early body or engine such as Dina, Soul Steeper, Creeping Bloodsucker, Vampire Nighthawk, or Leyline Prowler.",
        "A way to trigger a real life swing once Willowdusk is ready to tap.",
        "Interaction or card draw so you do not fold to the first removal spell on Willowdusk."
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Dina, Soul Steeper",
        "Vampire Nighthawk",
        "Worldly Tutor",
        "Deadly Rollick"
      ],
      "mulliganWarnings": [
        "Hands full of 5-to-7-mana payoffs without ramp or early plays.",
        "Colorless-heavy hands (Cabal Coffers, Temple of the False God, Radiant Fountain) lacking black and green sources.",
        "Keeping Worldly Tutor expecting to grab Sanguine Bond (it only finds creatures and puts them on top)."
      ],
      "firstThreeTurns": "Turn 1: play a land and cast Sol Ring or hold up Worldly Tutor for an opponent's end step. Turn 2: play a land and cast Rampant Growth, Arcane Signet, Talisman of Resilience, Dina, Soul Steeper, or Creeping Bloodsucker. Turn 3: cast Willowdusk, Essence Seer if you have {1}{B}{G} and a follow-up creature, or deploy Cultivate, Vampire Nighthawk, or Vito, Thorn of the Dusk Rose. Remember Willowdusk must wait a turn cycle before tapping."
    },
    "tutors": [
      {
        "tutorCard": "Worldly Tutor",
        "canFind": "Non-land tutor (instant): search for a creature card only, reveal it, shuffle, and put it on top of your library. It cannot find Sanguine Bond or go straight to hand.",
        "topTargets": [
          {
            "cardName": "Vito, Thorn of the Dusk Rose",
            "situation": "When you have a lifegain burst coming and want to turn it into targeted life loss or team lifelink."
          },
          {
            "cardName": "Sheoldred, the Apocalypse",
            "situation": "When you want recurring lifegain on every draw while taxing opponents who draw cards."
          },
          {
            "cardName": "Blossoming Bogbeast",
            "situation": "When you have a wide board and want a trampling alpha strike on a big lifegain turn."
          }
        ]
      },
      {
        "tutorCard": "Rushed Rebirth",
        "canFind": "Non-land tutor (instant): choose target creature; when it dies this turn, search for a creature card with strictly lesser mana value and put it onto the battlefield tapped.",
        "topTargets": [
          {
            "cardName": "Dina, Soul Steeper",
            "situation": "When a 3+ mana creature dies and you need your cheapest drain payoff back on board."
          },
          {
            "cardName": "Creeping Bloodsucker",
            "situation": "When a 3+ mana creature dies and you want free upkeep life swings every turn."
          },
          {
            "cardName": "Vito, Thorn of the Dusk Rose",
            "situation": "When a 4+ mana creature dies and you are ready to push targeted life loss from lifegain."
          }
        ]
      },
      {
        "tutorCard": "Cultivate",
        "canFind": "Land searcher (sorcery): up to two basic lands; one enters tapped and the other goes to your hand.",
        "topTargets": [
          {
            "cardName": "Swamp",
            "situation": "Count toward Cabal Coffers while guaranteeing black mana for Greed, Vito, and Sheoldred."
          },
          {
            "cardName": "Forest",
            "situation": "Fix green mana for Willowdusk, Cultivate follow-ups, and Gingerbread Cabin checks."
          }
        ]
      },
      {
        "tutorCard": "Rampant Growth",
        "canFind": "Land searcher (sorcery): one basic land onto the battlefield tapped.",
        "topTargets": [
          {
            "cardName": "Swamp",
            "situation": "Fix double-black costs early and boost Cabal Coffers."
          },
          {
            "cardName": "Forest",
            "situation": "Fix green sources for early ramp or Worldly Tutor."
          }
        ]
      },
      {
        "tutorCard": "Nissa's Renewal",
        "canFind": "Land searcher (sorcery): up to three basic lands onto the battlefield tapped, and you gain 7 life.",
        "topTargets": [
          {
            "cardName": "Swamp",
            "situation": "Jump Swamp count for Cabal Coffers while putting at least 7 life gained on the turn counter for Willowdusk."
          }
        ]
      }
    ],
    "turnReminders": [
      "Track life gained and life lost separately each turn; Willowdusk uses the larger total, not the net.",
      "Pay life (Greed, Castle Locthwain, Bloodtracker, Toxic Deluge) before activating Willowdusk at sorcery speed.",
      "Worldly Tutor finds only a creature and puts it on top of your library; Rushed Rebirth enters tapped with strictly lesser mana value.",
      "Check whether each payoff hits target opponent (Vito, Sanguine Bond, Defiant Bloodlord) or each opponent (Dina, Epicure of Blood).",
      "Pair Urborg, Tomb of Yawgmoth with Cabal Coffers before spending big mana on Tivash, Well of Lost Dreams, or Damnable Pact.",
      "With Alhammarret's Archive out, every draw after your first draw-step card doubles, and every lifegain event doubles too."
    ],
    "tablePoliticsNote": "Early on you look harmless while chipping in small life swings. Point Vito and Sanguine Bond triggers at the table leader, and keep instant-speed answers like Obscuring Haze and Deadly Rollick held back until someone tries to end the game or remove Willowdusk before a big pump turn."
  },
  "xantcha": {
    "deckId": "xantcha",
    "summary": "Rakdos Commander group-slug and forced-combat deck. Xantcha, Sleeper Agent enters directly under a chosen opponent's control while you remain her owner. Any player can pay {3} to make Xantcha's current controller lose 2 life and make the activating player draw a card. Goad, attack restrictions, curses, conditional slug triggers, and Rakdos big-mana spells pressure the table without relying on a single combo.",
    "gamePlan": {
      "early": "Develop black and red sources, cast inexpensive ramp or Bloodchief Ascension and Curse of Opulence, and use Sol Ring to enable three-mana plays ahead of schedule. Cast Xantcha, Sleeper Agent for {1}{B}{R} when you can choose an opponent whose combat development benefits from being forced to attack; she enters under that opponent's control without a separate donation trigger.",
      "mid": "Use Disrupt Decorum, Kardur, Doomscourge, Karazikar, the Eye Tyrant, and Shiny Impetus to impose attack requirements, while Vow of Lightning and Vow of Malice only prevent their enchanted creatures from attacking you or your planeswalkers. Establish Mogis, God of Slaughter, Painful Quandary, Phyrexian Arena, or Marchesa's Decree according to the table's actions. Activate Xantcha when spending {3} for one card and 2 life lost by her controller is worthwhile, remembering that every other player may activate her too.",
      "late": "Convert Swamp-based mana from Cabal Coffers, Urborg, Tomb of Yawgmoth, and Crypt Ghast into Exsanguinate or Torment of Hailfire. Havoc Festival halves life totals through upkeep-triggered life loss, Archfiend of Despair punishes opponents again at each end step for life they lost that turn, and Sire of Insanity discards everyone's hand at each end step. Captive Audience is controlled by the chosen opponent and gives that player a new unchosen mode at each of their upkeeps."
    },
    "winConditions": [
      "Conditional group-slug attrition: Mogis, God of Slaughter deals damage unless opponents sacrifice creatures, Painful Quandary taxes opposing spells, Havoc Festival causes upkeep life loss, and Archfiend of Despair repeats life loss at each end step based on life already lost that turn.",
      "Forced combat and defensive restrictions: Disrupt Decorum, Kardur, Doomscourge, and Shiny Impetus require attacks away from you when able, while Kardur drains opponents whenever an attacking creature dies and Karazikar rewards opponents attacking other opponents.",
      "Repeated Xantcha activations: each activation makes her current controller lose 2 life and lets the activating player draw, with Heartstone reducing the activation's generic cost from {3} to {2}.",
      "Swamp-powered Exsanguinate or sufficiently large Torment of Hailfire, using Cabal Coffers and Crypt Ghast while accounting for opponents' ability to discard or sacrifice permanents to Torment."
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
        "why": "She enters under an opponent's control, must attack each combat if able, and cannot attack you or your planeswalkers. Any player may activate her {3} ability; Xantcha's controller loses 2 life and the activating player draws a card."
      },
      {
        "cardName": "Mogis, God of Slaughter",
        "tier": "Engine",
        "why": "At each opponent's upkeep, Mogis deals 2 damage to that player unless they sacrifice a creature. Indestructible makes the enchantment difficult to remove, although Mogis is not always a creature."
      },
      {
        "cardName": "Painful Quandary",
        "tier": "Engine",
        "why": "Whenever an opponent casts a spell, that opponent chooses between discarding a card and losing 5 life. Empty-handed opponents cannot choose the discard option."
      },
      {
        "cardName": "Disrupt Decorum",
        "tier": "Finisher",
        "why": "For four mana, it goads every creature you do not control until your next turn. Those creatures attack each combat if able and attack a player other than you if able."
      },
      {
        "cardName": "Torment of Hailfire",
        "tier": "Finisher",
        "why": "Each of X repetitions gives every opponent a choice among losing 3 life, sacrificing a nonland permanent, or discarding a card. Enough Swamp-based mana can exhaust those resources and finish the table."
      },
      {
        "cardName": "Phyrexian Arena",
        "tier": "Engine",
        "why": "At the beginning of your upkeep only, you draw a card and lose 1 life, keeping cards flowing toward answers and finishers."
      },
      {
        "cardName": "Sire of Insanity",
        "tier": "Utility",
        "why": "At the beginning of each end step, every player discards their hand. This disrupts stored resources but leaves each player free to use cards drawn during the following turn before that turn's end step."
      }
    ],
    "mechanics": [
      {
        "name": "Xantcha Ownership, Control, and Activation",
        "reminder": "Xantcha enters under a chosen opponent's control, but you remain her owner. She cannot attack her owner or planeswalkers her owner controls. Any player may activate {3}: Xantcha's controller loses 2 life and the activating player draws a card.",
        "gotcha": "The word 'you' in the activated ability refers to the player activating it, not automatically Xantcha's owner. There is no persistent donation trigger to counter, and you cannot activate her for free merely because she is your commander. Heartstone reduces the activation to {2}.",
        "keyCards": [
          "Xantcha, Sleeper Agent",
          "Heartstone"
        ]
      },
      {
        "name": "Goad, Attack Requirements, and Attack Restrictions",
        "reminder": "Disrupt Decorum affects all creatures you do not control until your next turn. Kardur affects opponents' creatures until your next turn, and Karazikar taps and goads a defending player's creature when you attack that player. Shiny Impetus goads only its enchanted creature.",
        "gotcha": "Vow of Lightning and Vow of Malice do not goad or force attacks; they only prohibit attacking you or your planeswalkers. Goad does not override an inability to attack, and Silent Arbiter limits the entire combat to one attacker.",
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
        "name": "Curses and Attack Triggers",
        "reminder": "Curse of Opulence and Curse of Disturbance trigger whenever the enchanted player is attacked. Opulence creates a Gold token for you and for each opponent attacking that player; Disturbance similarly creates 2/2 Zombies. Shiny Impetus instead creates a Treasure when its enchanted creature attacks.",
        "gotcha": "Gold and Treasure are different tokens: Gold sacrifices without tapping to add one mana of any color, while Treasure taps and sacrifices. Marchesa's Decree triggers once per creature attacking you or your planeswalkers, not merely once per combat.",
        "keyCards": [
          "Curse of Opulence",
          "Curse of Disturbance",
          "Shiny Impetus",
          "Marchesa's Decree"
        ]
      },
      {
        "name": "Slug Timing and Life Loss",
        "reminder": "Mogis triggers at opponents' upkeeps, Painful Quandary triggers when opponents cast spells, Havoc Festival triggers at every player's upkeep, Sire of Insanity triggers at every end step, and Archfiend of Despair checks life lost during the turn at every end step.",
        "gotcha": "Mogis deals damage instead of directly causing life loss, while Archfiend counts life lost from any source. Havoc Festival stops life gain and makes its controller lose half their life rounded up on their own upkeep just like everyone else.",
        "keyCards": [
          "Mogis, God of Slaughter",
          "Painful Quandary",
          "Havoc Festival",
          "Sire of Insanity",
          "Archfiend of Despair",
          "Bloodchief Ascension"
        ]
      },
      {
        "name": "Opponent-Controlled Captive Audience",
        "reminder": "Captive Audience enters under an opponent's control. Its upkeep trigger therefore uses 'your' to mean that opponent. On each of their upkeeps they choose a mode that has not yet been chosen.",
        "gotcha": "Setting the controller's life total to 4 can help or hurt them depending on their current total. The Zombie mode gives five Zombies to each of that controller's opponents, which normally includes you.",
        "keyCards": [
          "Captive Audience",
          "Havoc Festival"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "Three functional lands with access to both black and red, plus either Sol Ring or a two-mana artifact and an inexpensive early play. Do not treat Cabal Coffers or Temple of the False God as reliable early colored mana.",
      "keepCriteria": [
        "You can produce black and red by turn 3 without relying on a land that enters tapped at every relevant step.",
        "You have Sol Ring, Rakdos Signet, Talisman of Indulgence, Arcane Signet, or Fellwar Stone and a reasonable spell to cast with the acceleration.",
        "An early play like Bloodchief Ascension, Curse of Opulence, or Phyrexian Arena instead of only expensive finishers.",
        "You have interaction or a defensive card appropriate to the expected early pressure, such as Terminate, Rakdos Charm, Crawlspace, or No Mercy."
      ],
      "autoKeepCards": [
        "Sol Ring",
        "Demonic Tutor",
        "Bloodchief Ascension",
        "Curse of Opulence"
      ],
      "mulliganWarnings": [
        "Hands containing only five- to eight-mana permanents without sufficient acceleration will not affect the early table.",
        "Cabal Coffers needs {2} and a tap activation and is strongest only after several Swamps are already available.",
        "Keeping a one-land hand because it contains Xantcha is unreliable without a very specific fast-mana sequence.",
        "A hand that can cast Xantcha but has no plan for the opponent-controlled creature or opposing counterattacks still needs interaction or defensive development."
      ],
      "firstThreeTurns": "Turn 1: Play a land and cast Sol Ring, Bloodchief Ascension, or Curse of Opulence if available. Turn 2: Play a land and cast a two-mana rock; with Sol Ring acceleration, Curse of Disturbance or Phyrexian Arena is also possible. Turn 3: Play a land and cast Xantcha, Sleeper Agent if you have {1}{B}{R}, otherwise continue developing with a three-mana enchantment or interaction. Casting Xantcha and activating her once requires six total mana, and holding up Rakdos Charm or Terminate takes two more."
    },
    "tutors": [
      {
        "tutorCard": "Demonic Tutor",
        "canFind": "Any card in your library. It costs {1}{B}, is cast as a sorcery, puts the chosen card into your hand, and requires no life payment.",
        "topTargets": [
          {
            "cardName": "Torment of Hailfire",
            "situation": "You have enough Swamp-based mana for a large X and have assessed how many discards and nonland sacrifices each opponent can make."
          },
          {
            "cardName": "Mogis, God of Slaughter",
            "situation": "You need an indestructible upkeep engine against opponents with few creatures or limited ability to absorb repeated damage."
          },
          {
            "cardName": "Disrupt Decorum",
            "situation": "Opponents have built up boards and forcing attacks away from you beats immediate life loss."
          }
        ]
      }
    ],
    "turnReminders": [
      "Announce Xantcha's current controller separately from her owner, and remember that any player may activate her ability on any player's turn.",
      "Track each goad duration separately; Disrupt Decorum, Kardur, and Karazikar last until your next turn not at cleanup.",
      "Do not treat the Vows as goad effects, and check Silent Arbiter before assuming every goaded creature can attack.",
      "Announce the actual trigger conditions for Mogis, Painful Quandary, Marchesa's Decree, Bloodchief Ascension, Havoc Festival, and Archfiend of Despair not as unconditional upkeep drains.",
      "Count Swamps before activating Cabal Coffers and remember that Urborg, Tomb of Yawgmoth makes additional lands Swamps and Crypt Ghast adds mana only when you tap a Swamp.",
      "At each end step with Sire of Insanity, every player discards; Captive Audience instead triggers on its opponent-controller's upkeep."
    ],
    "tablePoliticsNote": "Deals should use precise language: Xantcha's controller, not her owner, loses 2 life, and any opponent can activate her to draw a card while making that controller lose life. You can agree not to spend your own mana activating her, but you cannot promise that nobody else will. Curses reward attacks against their enchanted players, while goad only imposes its stated attack requirements when those creatures are able to attack."
  },
  "rakdosmidrange": {
    "deckId": "rakdosmidrange",
    "summary": "Sixty-card one-on-one Pioneer Rakdos midrange with an eight-card sideboard, no commander, and a normal 20 starting life total. Thoughtseize and Liliana of the Veil disrupt resources, cheap removal clears the way, and Fable of the Mirror-Breaker // Reflection of Kiki-Jiki, Sheoldred, the Apocalypse, Kroxa, Titan of Death's Hunger, and creature-lands provide the late advantage.",
    "gamePlan": {
      "early": "Use a black source on turn 1 for Thoughtseize or hold Fatal Push. On turn 2, deploy Bloodtithe Harvester or Misery's Shadow, cast Dreadbore only at sorcery speed, or keep mana available for Fatal Push, Abrade, Spikefield Hazard // Spikefield Cave, or the Stomp half of Bonecrusher Giant // Stomp.",
      "mid": "Cast Fable of the Mirror-Breaker // Reflection of Kiki-Jiki, Graveyard Trespasser // Graveyard Glutton, or Liliana of the Veil according to your colors and the matchup. Use Fable's chapter II to discard Kroxa or unwanted lands, but remember that Treasure comes from the chapter-I Goblin attacking. Liliana's +1 also makes you discard, while her -2 makes a target player sacrifice a creature.",
      "late": "Resolve Sheoldred, the Apocalypse to gain 2 life from each card you draw and make each opponent lose 2 life per card they draw. Escape Kroxa for {B}{B}{R}{R} while exiling five other graveyard cards, and use Mutavault, Hive of the Eye Tyrant, or Den of the Bugbear when animating a land will not expose you to an inefficient removal exchange."
    },
    "winConditions": [
      "Sheoldred, the Apocalypse creates a life swing from ordinary draw steps and punishes opposing additional card draw with life loss.",
      "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki provides filtering, an attacking Treasure producer, and temporary copies of another nonlegendary creature.",
      "Escaped Kroxa, Titan of Death's Hunger repeatedly attacks while forcing discard and conditional 3-point life loss without requiring the non-escaped version to remain on the battlefield.",
      "Mutavault, Hive of the Eye Tyrant, and Den of the Bugbear close games after opposing removal and blockers have been managed."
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
        "why": "For {B} and 2 life, you inspect a target player's hand and make them discard a nonland card of your choice, giving information before you choose a line."
      },
      {
        "cardName": "Sheoldred, the Apocalypse",
        "tier": "Finisher",
        "why": "Each card you draw gains you 2 life, and each card an opponent draws makes that opponent lose 2 life. Deathtouch also makes Sheoldred difficult to attack into profitably."
      },
      {
        "cardName": "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki",
        "tier": "Engine",
        "why": "Chapter I creates an attacking Treasure producer, chapter II filters up to two cards, and chapter III transforms the Saga into a copy engine for another nonlegendary creature."
      },
      {
        "cardName": "Fatal Push",
        "tier": "Utility",
        "why": "It destroys a creature with mana value 2 or less, or mana value 4 or less when a permanent left the battlefield under your control that turn."
      },
      {
        "cardName": "Liliana of the Veil",
        "tier": "Engine",
        "why": "Her +1 makes each player discard, her -2 makes a target player sacrifice a creature, and her ultimate divides a target player's permanents before they choose which pile to keep."
      },
      {
        "cardName": "Bonecrusher Giant // Stomp",
        "tier": "Utility",
        "why": "Stomp is an instant that deals 2 damage to any target and prevents damage prevention that turn, while Bonecrusher Giant supplies a body that punishes opposing spells targeting it."
      }
    ],
    "mechanics": [
      {
        "name": "Discard and Sacrifice Are Different",
        "reminder": "Thoughtseize and Liliana's +1 affect hands. Liliana's -2 instead targets a player, who chooses and sacrifices a creature. Sacrifice gets around indestructible but is not destruction.",
        "gotcha": "Liliana's +1 can make you discard even when you activate it primarily to attack an opponent's hand. A player with no cards simply discards nothing. Her -2 never causes a discard.",
        "keyCards": [
          "Thoughtseize",
          "Liliana of the Veil"
        ]
      },
      {
        "name": "Fable Chapters and Reflection Copies",
        "reminder": "Chapter I creates a 2/2 Goblin Shaman whose attack trigger creates a Treasure. Chapter II optionally discards up to two cards and draws that many. Chapter III exiles the Saga and returns it transformed.",
        "gotcha": "Reflection of Kiki-Jiki targets another nonlegendary creature you control, so Sheoldred and Kroxa are illegal targets. The token copy has haste and is sacrificed at the beginning of the next end step.",
        "keyCards": [
          "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki",
          "Kroxa, Titan of Death's Hunger",
          "Sheoldred, the Apocalypse"
        ]
      },
      {
        "name": "Revolt, Daybound, and Nightbound",
        "reminder": "Fatal Push's revolt condition requires a permanent to have left the battlefield under your control that turn. Blood-token sacrifices, Bloodtithe Harvester's sacrifice ability, and Fable's chapter III can enable it. Graveyard Trespasser transforms through the stated day/night rules.",
        "gotcha": "An opponent losing a permanent does not enable your revolt. Daybound checks for zero spells during a player's own turn; Nightbound checks for at least two spells during a player's own turn.",
        "keyCards": [
          "Fatal Push",
          "Graveyard Trespasser // Graveyard Glutton",
          "Bloodtithe Harvester",
          "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki"
        ]
      },
      {
        "name": "Kroxa Escape and Graveyard Competition",
        "reminder": "A non-escaped Kroxa is sacrificed when it enters, but its enters-or-attacks trigger still resolves. Escape costs {B}{B}{R}{R} plus exiling five other cards from your graveyard. Each opponent discards and then loses 3 life only if they did not discard a nonland card.",
        "gotcha": "Discarding a land still causes the 3 life loss, and an opponent with no cards also fails to discard a nonland card. Graveyard Trespasser, Graveyard Glutton, and Hive of the Eye Tyrant can remove cards you intended to use for escape.",
        "keyCards": [
          "Kroxa, Titan of Death's Hunger",
          "Graveyard Trespasser // Graveyard Glutton",
          "Hive of the Eye Tyrant",
          "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki"
        ]
      },
      {
        "name": "Blood Tokens and Adventure Timing",
        "reminder": "Bloodtithe Harvester's Blood token costs {1}, a tap, a discard, and sacrificing the token to draw. Harvester's own tap-and-sacrifice removal ability gives a creature -X/-X, where X is twice your Blood-token count, and activates only as a sorcery.",
        "gotcha": "Stomp is an instant but can be countered; only damage prevention is prohibited. After a non-countered Stomp resolves, exile it as the Adventure resolves so you can later cast Bonecrusher Giant from exile.",
        "keyCards": [
          "Bloodtithe Harvester",
          "Bonecrusher Giant // Stomp"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "Two or three lands with black available immediately and a realistic route to red by turn 2 or 3. Account for Blood Crypt's 2-life untap option and Haunted Ridge entering untapped only when you control two or more other lands.",
      "keepCriteria": [
        "An immediate black source for Thoughtseize or Fatal Push.",
        "You have a turn-2 play such as Bloodtithe Harvester or Misery's Shadow, or inexpensive interaction worth holding.",
        "Your lands support the relevant turn-3 cost: {1}{B}{B} for Liliana, {2}{B} for Graveyard Trespasser, or {2}{R} for Fable or Bonecrusher Giant.",
        "You have a credible route to four mana before relying on Sheoldred as the hand's primary payoff."
      ],
      "autoKeepCards": [
        "Thoughtseize",
        "Fatal Push",
        "Bloodtithe Harvester",
        "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki"
      ],
      "mulliganWarnings": [
        "A single nonblack land does not make Thoughtseize a functional turn-1 keep.",
        "Multiple four-mana cards without enough lands or early interaction leave the deck unable to execute its midrange plan.",
        "Five or more lands with no pressure or interaction will not recover just on topdecks.",
        "Do not keep a hand whose double-black turn-3 spell is unsupported by its actual land sequence."
      ],
      "firstThreeTurns": "Turn 1: Play a black-producing land and cast Thoughtseize if appropriate, or keep {B} available for Fatal Push. Turn 2: Cast Bloodtithe Harvester or Misery's Shadow, use Dreadbore at sorcery speed if necessary, or hold instant interaction. Turn 3: Cast Fable of the Mirror-Breaker // Reflection of Kiki-Jiki, Graveyard Trespasser // Graveyard Glutton, Bonecrusher Giant, or Liliana of the Veil only if your sources support its cost. Thoughtseize information should determine which line best protects your development."
    },
    "tutors": [],
    "turnReminders": [
      "Sheoldred triggers once per card drawn: your draws gain you life and opponents' draws cause them to lose life.",
      "Liliana's +1 affects both players; her -2 is targeted player sacrifice, not destruction or discard.",
      "Check revolt using only permanents that left the battlefield under your control this turn.",
      "Bloodtithe Harvester's removal ability is sorcery-only, while Fatal Push, Abrade, Stomp, and Spikefield Hazard are instants.",
      "Dreadbore is a sorcery even though it can destroy either a creature or a planeswalker.",
      "Reflection of Kiki-Jiki cannot copy legendary Sheoldred or Kroxa.",
      "Before exiling graveyard cards with Graveyard Trespasser or Hive of the Eye Tyrant, reserve five other cards plus the colored mana needed for Kroxa's escape."
    ],
    "tablePoliticsNote": "This is a 1v1 Pioneer deck, not Commander. Start at 20 life, use Thoughtseize information to plan your turns, and sideboard directly for the opponent's deck."
  },
  "araumi": {
    "deckId": "araumi",
    "summary": "Pauper Commander Dimir Ghost Ship Armada value deck built around milling your own library and using Araumi of the Dead Tide to grant creature cards encore. Araumi costs {1}{U}{B}. Their tap ability supplies the fodder-exile and encore grant, after which you separately exile the target and pay its full mana cost at sorcery speed to create one attacking token copy per opponent.",
    "gamePlan": {
      "early": "Use Thought Scour, Mental Note, Otherworldly Gaze, Consider, Strategic Planning, Ransack the Lab, or Mire Triton to develop the graveyard while making land drops. Arcane Signet, Dimir Signet, Mind Stone, and the other mana artifacts provide fixing or acceleration but do not replace encore's colored mana requirements.",
      "mid": "Cast Araumi of the Dead Tide only when the graveyard and mana support a useful follow-up, while respecting that Araumi normally cannot tap on the turn they enter. Once Araumi is ready, tap them and exile cards equal to your current number of opponents to grant one graveyard creature encore until end of turn, then separately pay that creature's mana cost and exile it at sorcery speed. Keep Counterspell, Negate, Dive Down, Shore Up, or You See a Guard Approach for appropriate threats.",
      "late": "Choose Gray Merchant of Asphodel for repeated devotion triggers, Mulldrifter for two cards per token, Dinrova Horror for one bounce-and-discard trigger per token, or Peregrine Drake to untap up to five lands per token. These are powerful single encore activations, not automatic infinite loops. Mirkwood Bats adds life loss when encore tokens are created and again when they are sacrificed if Bats remains on the battlefield."
    },
    "winConditions": [
      "Gray Merchant of Asphodel encore produces one ETB trigger per token; each trigger makes every opponent lose life equal to your devotion to black at that trigger's resolution and gains you the total life lost.",
      "Mulldrifter encore draws two cards per token, while Peregrine Drake untaps up to five lands per token to fund further spells without claiming an unsupported infinite loop.",
      "Dinrova Horror encore creates one targeted bounce-and-discard ETB trigger per token, exhausting opposing boards and hands across that activation.",
      "Mirkwood Bats causes each opponent to lose 1 life whenever you create or sacrifice a token, and Vampire Sovereign gives one targeted 3-life-loss and 3-life-gain trigger per encore token."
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
        "why": "For the cost of tapping Araumi and exiling cards equal to your opponent count, Araumi grants a graveyard creature encore until end of turn. You then pay the creature's mana cost and exile it to create the tokens."
      },
      {
        "cardName": "Gray Merchant of Asphodel",
        "tier": "Finisher",
        "why": "Each encore token makes its own ETB trigger. Devotion is counted fresh on each resolution, based on your actual black mana symbols at that moment."
      },
      {
        "cardName": "Mulldrifter",
        "tier": "Engine",
        "why": "Evoke costs {2}{U} and still produces the two-card ETB trigger before Mulldrifter goes to the graveyard. Encore later costs its full {4}{U} and draws two cards per token."
      },
      {
        "cardName": "Peregrine Drake",
        "tier": "Engine",
        "why": "Every encore token untaps up to five lands when it enters. This can generate substantial working mana, but it does not untap Araumi or create an inherent infinite loop."
      },
      {
        "cardName": "Thought Scour",
        "tier": "Engine",
        "why": "For {U}, it mills two cards from a target player and then draws you a card. Target yourself when the immediate graveyard setup is more useful than milling an opponent."
      },
      {
        "cardName": "Dinrova Horror",
        "tier": "Utility",
        "why": "Each token's ETB trigger returns a target permanent to its owner's hand and then makes that permanent's owner discard a card."
      },
      {
        "cardName": "Stinkweed Imp",
        "tier": "Engine",
        "why": "While it is in your graveyard, Dredge 5 can replace a draw by milling five cards and returning it to your hand. It has flying and a combat-damage destruction trigger, not deathtouch."
      },
      {
        "cardName": "Songs of the Damned",
        "tier": "Utility",
        "why": "It adds one {B} per creature card in your graveyard. That mana can pay generic and black portions of encore costs but cannot pay blue mana symbols."
      }
    ],
    "mechanics": [
      {
        "name": "The Two Activations of Encore",
        "reminder": "First activate Araumi by tapping them and exiling cards from your graveyard equal to your current number of opponents. A target creature card gains encore until end of turn. Then, only as a sorcery, activate encore by exiling that creature card and paying its mana cost.",
        "gotcha": "Araumi's first activation does not itself create tokens. Encore creates one token per opponent, each required to attack its associated opponent that turn if able, and gives the tokens haste. Declare them as attackers normally; they are not created already attacking. Sacrifice the tokens at the beginning of the next end step.",
        "keyCards": [
          "Araumi of the Dead Tide",
          "Gray Merchant of Asphodel",
          "Mulldrifter",
          "Peregrine Drake"
        ]
      },
      {
        "name": "Summoning Sickness and Haste",
        "reminder": "Araumi's ability includes the tap symbol, so Araumi normally must begin your turn under your control before activating it. Encore tokens independently gain haste as part of encore.",
        "gotcha": "Crashing Drawbridge can help give Araumi haste for their tap ability, but it is redundant for the encore tokens' ability to attack. Peregrine Drake untaps lands, not Araumi.",
        "keyCards": [
          "Araumi of the Dead Tide",
          "Crashing Drawbridge",
          "Peregrine Drake"
        ]
      },
      {
        "name": "Evoke and Sacrifice Setup",
        "reminder": "Evoke Mulldrifter for {2}{U}, resolve its two-card ETB trigger, and sacrifice it to its evoke trigger. Village Rites and Corrupted Conviction each sacrifice a creature as an additional cost and draw two cards, putting that creature into the graveyard before Araumi targets it.",
        "gotcha": "Evoke does not reduce a later encore cost: Mulldrifter's encore cost remains {4}{U}. Sacrificing Peregrine Drake does not require a haste source, but you still need a ready Araumi, fodder, and {4}{U} to encore it.",
        "keyCards": [
          "Mulldrifter",
          "Village Rites",
          "Corrupted Conviction",
          "Peregrine Drake"
        ]
      },
      {
        "name": "Mill and Dredge",
        "reminder": "Thought Scour and Mental Note mill two, Otherworldly Gaze surveils 3, Consider surveils 1, and Mire Triton mills two on entry. Strategic Planning and Ransack the Lab put one of the top three cards into your hand and the rest into your graveyard.",
        "gotcha": "Stinkweed Imp must already be in your graveyard for Dredge 5 to replace a draw. Its combat-damage ability destroys a creature it deals combat damage to, but it does not have deathtouch.",
        "keyCards": [
          "Thought Scour",
          "Mental Note",
          "Otherworldly Gaze",
          "Consider",
          "Mire Triton",
          "Stinkweed Imp"
        ]
      },
      {
        "name": "Protection and Graveyard Hate",
        "reminder": "Dive Down, Shore Up, and the Hide mode of You See a Guard Approach grant hexproof against opposing targeted spells and abilities. Counterspell, Negate, Arcane Denial, and Lose Focus answer spells within their individual targeting restrictions.",
        "gotcha": "Those counterspells cannot counter Bojuka Bog, the playing of that land, or its ETB triggered ability. Neurok Stealthsuit and Whispersilk Cloak grant shroud, which also prevents you from targeting the equipped creature with your own Dive Down, Shore Up, or Hide mode.",
        "keyCards": [
          "Counterspell",
          "Negate",
          "Arcane Denial",
          "Dive Down",
          "Shore Up",
          "You See a Guard Approach",
          "Neurok Stealthsuit",
          "Whispersilk Cloak",
          "Bojuka Bog"
        ]
      },
      {
        "name": "Token Payoffs",
        "reminder": "Mirkwood Bats triggers whenever you create or sacrifice a token. With three opponents, a normal encore creates three tokens and later sacrifices three tokens, producing separate Bats triggers at both points if Bats is present and sees those events.",
        "gotcha": "The tokens' end-step sacrifice is not exile. Gray Merchant calculates devotion separately per trigger, while Vampire Sovereign's triggers each target one opponent and can target the same opponent repeatedly.",
        "keyCards": [
          "Mirkwood Bats",
          "Gray Merchant of Asphodel",
          "Vampire Sovereign",
          "Araumi of the Dead Tide"
        ]
      }
    ],
    "mulligan": {
      "idealLands": "About three lands with both blue and black available by turn 3, plus an inexpensive mill, selection, or ramp spell. Command Tower, Ice Tunnel, and Contaminated Aquifer provide both colors but the latter two enter tapped.",
      "keepCriteria": [
        "Your land sequence can produce {1}{U}{B} for Araumi by turn 3 or 4 without depending entirely on colorless artifacts.",
        "You have at least one early setup spell such as Thought Scour, Mental Note, Otherworldly Gaze, Consider, Strategic Planning, or Ransack the Lab.",
        "You have a reasonable payoff or a way to find one among the top cards of your library, without needing to treat those selection spells as unrestricted tutors.",
        "Early ramp or interaction that matches your colored mana, not a hand full of expensive encore targets."
      ],
      "autoKeepCards": [
        "Thought Scour",
        "Otherworldly Gaze",
        "Mire Triton",
        "Arcane Signet",
        "Strategic Planning"
      ],
      "mulliganWarnings": [
        "A hand without both colors can be unable to cast Araumi even if it contains several mana artifacts.",
        "Multiple five- and six-mana encore targets without setup or sufficient lands are too slow to constitute a functional hand.",
        "A single land with Thought Scour does not guarantee additional land drops and is not a reliable keep by itself.",
        "Do not count Evolving Wilds, Terramorphic Expanse, Ash Barrens, or Wayfarer's Bauble as ways to find Mulldrifter or Gray Merchant; they find only basic lands."
      ],
      "firstThreeTurns": "Turn 1: Play a land and cast Thought Scour, Mental Note, Consider, or Otherworldly Gaze if useful. Turn 2: Play a land and cast Mire Triton, Strategic Planning, Ransack the Lab, Arcane Signet, or Dimir Signet. Turn 3: Play a land and either cast Araumi of the Dead Tide with both colors available, develop with Gorging Vulture, or hold appropriate interaction. A newly cast Araumi normally cannot tap until your next turn, so do not plan an immediate encore without first granting Araumi haste."
    },
    "tutors": [],
    "turnReminders": [
      "Count opponents before activating Araumi and exile exactly that many cards as the first ability's cost.",
      "After Araumi grants encore, separately exile the target and pay its full mana cost at sorcery speed before the granted encore expires at end of turn.",
      "Encore tokens already have haste and must attack their associated opponents if able; Crashing Drawbridge is unnecessary for that purpose.",
      "The original encore card is exiled when encore is activated, while the tokens are sacrificed at the beginning of the next end step.",
      "Peregrine Drake untaps up to five lands per token but does not untap Araumi or automatically permit another encore.",
      "Mulldrifter's evoke cost is {2}{U}; its encore cost is {4}{U}.",
      "Do not try to counter Bojuka Bog or its triggered ability with Counterspell, Negate, Arcane Denial, or Lose Focus.",
      "Remember Mirkwood Bats triggers on both token creation and token sacrifice, and that Stinkweed Imp's Dredge 5 replaces a draw only while the Imp is in your graveyard."
    ],
    "tablePoliticsNote": "The graveyard is publicly trackable, so opponents can count your available fodder and likely encore targets. Early encores of Chittering Rats or Fleshbag Marauder provide disruption without threatening the same life swing as Gray Merchant of Asphodel. Before committing, account for graveyard exile that cannot be answered by your counterspells, especially Bojuka Bog, and do not describe Peregrine Drake or Mulldrifter as an automatic infinite loop."
  }
};
