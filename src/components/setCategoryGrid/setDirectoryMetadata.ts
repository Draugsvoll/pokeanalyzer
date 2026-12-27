export type SetDirectoryMetadata = {
  cardCount?: number;
  collector_guide?: Record<string, unknown>;
  era?: string;
  releaseYear?: number;
};

const SET_DIRECTORY_METADATA_BY_NAME: Readonly<
  Record<string, SetDirectoryMetadata>
> = {
  "Alternate Art Promos": {
    collector_guide: {},
    era: "Promo",
  },
  Aquapolis: {
    collector_guide: {
      set_snapshot: {
        name: "Aquapolis",
        series: "e-Card Series",
        release_date: "2003-01-15",
        main_set_count: 147,
        secret_rare_count: 3,
        total_card_count: 186,
        master_set_count: 337,
        key_features: [
          "Crystal Pokémon",
          "H1–H32 holos",
          "e-Reader a/b pairs",
          "Espeon & Umbreon",
        ],
        summary: [
          "Aquapolis moves from a port city’s clock tower to ruins beneath the sea. Wizards of the Coast combined two Japanese sets for the second English e-Card expansion. Its 186 numbered cards made it the largest English Pokémon set at launch, despite the 147 printed on most cards.",
        ],
        expansion_type: "Standard Expansion",
        subsets: [
          {
            name: "Rare Holos (H1/H32–H32/H32)",
            card_count: 32,
          },
          {
            name: "Crystal Pokémon (148/147–150/147)",
            card_count: 3,
          },
        ],
      },
      what_defines_this_set: [
        {
          title: "The first Crystal Pokémon",
          description:
            "Aquapolis introduced Crystal Pokémon. Each starts out Colorless. Attach a basic Energy card of one of the three listed types from your hand, and the Pokémon takes on that type until the turn ends.",
        },
        {
          title: "Holos get their own numbering",
          description:
            "Aquapolis was the first English expansion to give regular holos a separate H-numbered checklist. All 32 illustrations also appear in the standard run, so art collectors can get every scene in non-holo. Skyridge kept the H numbering.",
        },
        {
          title: "How to spot each card’s Japanese origin",
          description:
            "Check the small ID below the artwork. C identifies The Town on No Map and D identifies Wind from the Sea. All 182 Japanese numbers have English counterparts. Four split into a/b pairs carrying different Game Boy Advance e-Reader data.",
        },
      ],
      key_chase_cards: [
        {
          name: "Lugia",
          number: "149/147",
          description:
            "Naoyo Kimura sets Lugia’s white wings against deep blue foil. While Kingdra and Nidoking both have other illustrations in Aquapolis, the Crystal is Lugia’s only appearance on the checklist.",
        },
        {
          name: "Umbreon",
          number: "H29/H32",
          description:
            "Mitsuhiro Arita frames Umbreon against an orange moon above the rooftops. His companion piece, Japanese McDonald’s promo 025/P, shows the city in daylight. English Aquapolis includes only the night scene.",
        },
        {
          name: "Kingdra",
          number: "148/147",
          description:
            "Mikio Menjo traces Kingdra’s silhouette in pale blue light. Pair this still, upright portrait with Atsuko Nishida’s headlong dive on Kingdra H14/H32.",
        },
        {
          name: "Nidoking",
          number: "150/147",
          description:
            "Look below Hironobu Yoshida’s illustration for a telling regional difference. The English Crystal Type text mistakenly lists Fire. The correction specifies Fighting, matching Japanese 088/087 and the Rolling Thunder attack.",
        },
        {
          name: "Espeon",
          number: "H9/H32",
          description:
            "Kyoko Umemoto draws Espeon looking straight up at the viewer. The foil catches between the blue mosaic shapes underfoot, a detail that stands out beside non-holo 11/147.",
        },
        {
          name: "Tyranitar",
          number: "H28/H32",
          description:
            "Naoyo Kimura places the viewer among the leaves, looking up at Tyranitar in a thunderstorm. On non-holo 40/147, you can trace the lightning behind the ruins more easily.",
        },
      ],
      hidden_gems: [
        {
          name: "Horsea",
          number: "84/147",
          description:
            "Hisao Nakamura draws Horsea asleep on a distinctly unhappy Shellder. Cameo collectors can easily miss Shellder because it has no card of its own in Aquapolis.",
        },
        {
          name: "Pokémon Park",
          number: "131/147",
          description:
            "Look past Pikachu, Chikorita and Cyndaquil to the clock tower. Pair this Stadium with Eevee 75/147 and Umbreon 41/147 for three views of the same landmark.",
        },
        {
          name: "Psyduck",
          number: "104/147",
          description:
            "Keiko Fukuyama gives Psyduck a moment of bliss on a swing. Pair it with her Wooper 117/147, where two Wooper float in an upturned yellow umbrella.",
        },
        {
          name: "Golduck",
          number: "50a/147, 50b/147",
          description:
            "The non-holos look nearly identical. Scan 50a for a map in the e-Reader game Construction: Action, or 50b for the hidden attack Spiral Damage.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 147 standard slots yield 151 cards when you keep both letters of Golduck 50, Drowzee 74, Mr. Mime 95 and Porygon 103. Add 32 H holos and three Crystals for 186 unique numbers. The 151 reverse holos bring the booster master set to 337.",
          "Check the number in listing photos. The Darkness-type Houndoom 15/147 shares its artwork with H11/H32. The Fire-type Houndoom 14/147 has a different illustration.",
        ],
        variants: [
          "All 151 standard entries, including both letters of each split number, come in non-holo and reverse holo.",
          "The 32 H cards and three Crystals appear only as holos in Aquapolis.",
        ],
        pull_rates: [
          {
            rarity: "Reverse holo",
            rate: "PSA reports one per nine-card booster.",
          },
          {
            rarity: "H-numbered Rare Holo",
            rate: "About 1 in 3 packs, by PSA’s estimate.",
          },
          {
            rarity: "Crystal Pokémon",
            rate: "Collectors cited by PSA reported roughly 1–3 per 36-pack box across all three Crystals. This is an unofficial estimate with no guaranteed minimum.",
          },
        ],
        pull_rates_sources: [
          {
            title:
              "PSA — Aquapolis pack contents and collector-reported pull rates",
            url: "https://www.psacard.com/articles/articleview/9721/psa-set-registry-collecting-2003-poke-mon-aquapolis-its-appeal-crystal-clear",
          },
        ],
        completion_difficulty:
          "The non-holo run is the most accessible route to the art. The three Crystals make the numbered set demanding. Four boxes yield just 144 reverse holos before duplicates, so singles are the practical route to all 151.",
        suggested_goals: [
          "Start with one card per number from 1 to 147, choosing either letter at the four split slots.",
          "Fill a nine-pocket page with Houndoom (15, H11), Tyranitar (40, H28) and Umbreon (41, H29). Give each a row showing the non-holo, reverse holo and H holo.",
          "For the master set, allow 38 nine-pocket binder sides and track the 151 reverses separately.",
        ],
        product_notes:
          "English boxes held 36 nine-card packs and one oversized topper. Entei, Espeon, Scizor and Suicune are numbered 05/12–08/12 in a separate series and sit outside the booster count. The theme decks were Abyss and Rock Garden.",
      },
      interesting_trivia: [
        {
          title: "The Crystals keep their Japanese order in small print",
          description:
            "The IDs D-72 Nidoking, D-73 Kingdra and D-74 Lugia follow Japanese numbers 088/087 through 090/087. The English checklist rearranges the trio alphabetically.",
        },
        {
          title: "Crystal Energy cannot trigger Crystal Type",
          description:
            "Despite its name, Crystal Energy 146/147 is a Special Energy card. Crystal Type requires a basic Energy card attached from the hand.",
        },
        {
          title: "A shared European checklist",
          description:
            "German, French and Italian Aquapolis follow the English numbering, including the H cards. Both Japanese source sets have 1st Edition and unlimited printings.",
        },
      ],
      collector_verdict:
        "Aquapolis rewards collectors who follow a setting across different artists’ work. Start with the non-holos for clear views of the city and coastline, then choose the scenes where foil adds the most. Game Boy Advance fans can capture what made this era unusual with just the eight lettered non-holos.",
      related_expansions: [
        {
          name: "The Town on No Map",
          reason:
            "This 92-card Japanese set includes the clock-tower scenes and all four cards that split into English a/b pairs.",
        },
        {
          name: "Wind from the Sea",
          reason:
            "This 90-card Japanese set pairs the undersea ruins with the first three Crystals, numbered 088/087 to 090/087.",
        },
        {
          name: "Expedition Base Set",
          reason:
            "The first English e-Card expansion numbers its 32 holos within the main set, before Aquapolis introduced the H prefix.",
        },
        {
          name: "Skyridge",
          reason:
            "The last Wizards of the Coast expansion adds six more Crystals, completing a nine-pocket page with the Aquapolis trio.",
        },
      ],
      sources: [
        {
          title:
            "Wizards of the Coast — Aquapolis launch announcement, archived by Pojo",
          url: "https://www.pojo.com/Features/Jan2003/AquapolisTCGPressRelease.htm",
        },
        {
          title: "Bulbapedia — Aquapolis and both Japanese set lists",
          url: "https://bulbapedia.bulbagarden.net/wiki/Aquapolis_(TCG)",
        },
        {
          title:
            "Bulbapedia — English and Japanese card numbers by e-Reader ID",
          url: "https://bulbapedia.bulbagarden.net/wiki/List_of_TCG_cards_by_e-Reader_card_ID",
        },
        {
          title: "PSA Set Registry — 151 Aquapolis reverse holos",
          url: "https://www.psacard.com/psasetregistry/tcg/company-sets/2003-pokemon-aquapolis-reverse-holofoils/16386",
        },
      ],
      errors: null,
    },
    cardCount: 182,
    era: "e-Card",
    releaseYear: 2003,
  },
  Arceus: {
    collector_guide: {},
    cardCount: 111,
    era: "Platinum",
    releaseYear: 2009,
  },
  "Ash vs Team Rocket Deck Kit (JP Exclusive)": {
    collector_guide: {},
    cardCount: 26,
    era: "Sun & Moon",
    releaseYear: 2017,
  },
  "Base Set": {
    collector_guide: {},
    cardCount: 102,
    era: "Base",
    releaseYear: 1999,
  },
  "Base Set (Shadowless)": {
    collector_guide: {},
    cardCount: 102,
    era: "Base",
    releaseYear: 1999,
  },
  "Base Set 2": {
    collector_guide: {},
    cardCount: 130,
    era: "Base",
    releaseYear: 2000,
  },
  "Battle Academy": {
    collector_guide: {},
    era: "Sword & Shield",
    releaseYear: 2020,
  },
  "Battle Academy 2022": {
    collector_guide: {},
    era: "Sword & Shield",
    releaseYear: 2022,
  },
  "Battle Academy 2024": {
    collector_guide: {},
    cardCount: 66,
    era: "Scarlet & Violet",
    releaseYear: 2024,
  },
  "Best of Promos": {
    collector_guide: {},
    cardCount: 9,
    era: "Other",
    releaseYear: 2002,
  },
  "Black and White": {
    collector_guide: {},
    cardCount: 115,
    era: "Black & White",
    releaseYear: 2011,
  },
  "Black and White Promos": {
    collector_guide: {},
    cardCount: 101,
    era: "Black & White",
    releaseYear: 2011,
  },
  "Blister Exclusives": {
    collector_guide: {},
    era: "Promo",
  },
  "Boundaries Crossed": {
    collector_guide: {},
    cardCount: 153,
    era: "Black & White",
    releaseYear: 2012,
  },
  "Burger King Promos": {
    collector_guide: {},
    era: "Promo",
    releaseYear: 1999,
  },
  "BW Trainer Kit: Excadrill & Zoroark": {
    collector_guide: {},
    era: "Black & White",
    releaseYear: 2011,
  },
  "Call of Legends": {
    collector_guide: {},
    cardCount: 106,
    era: "HeartGold & SoulSilver",
    releaseYear: 2011,
  },
  Celebrations: {
    collector_guide: {},
    cardCount: 25,
    era: "Sword & Shield",
    releaseYear: 2021,
  },
  "Celebrations: Classic Collection": {
    collector_guide: {},
    cardCount: 25,
    era: "Sword & Shield",
    releaseYear: 2021,
  },
  "Champion's Path": {
    collector_guide: {},
    cardCount: 80,
    era: "Sword & Shield",
    releaseYear: 2020,
  },
  "Countdown Calendar Promos": {
    collector_guide: {},
    era: "Promo",
  },
  "Dark Explorers": {
    collector_guide: {},
    cardCount: 111,
    era: "Black & White",
    releaseYear: 2012,
  },
  "Deck Exclusives": {
    collector_guide: {},
    era: "Promo",
  },
  Deoxys: {
    collector_guide: {},
    cardCount: 108,
    era: "EX",
    releaseYear: 2005,
  },
  "Detective Pikachu": {
    collector_guide: {},
    cardCount: 18,
    era: "Sun & Moon",
    releaseYear: 2019,
  },
  "Diamond and Pearl": {
    collector_guide: {},
    cardCount: 130,
    era: "Diamond & Pearl",
    releaseYear: 2007,
  },
  "Diamond and Pearl Promos": {
    collector_guide: {},
    cardCount: 56,
    era: "Diamond & Pearl",
    releaseYear: 2007,
  },
  "Double Crisis": {
    collector_guide: {},
    cardCount: 34,
    era: "XY",
    releaseYear: 2015,
  },
  "DP Trainer Kit: Manaphy & Lucario": {
    collector_guide: {},
    era: "Diamond & Pearl",
    releaseYear: 2007,
  },
  "Dragon Majesty": {
    collector_guide: {},
    cardCount: 80,
    era: "Sun & Moon",
    releaseYear: 2018,
  },
  "Dragon Vault": {
    collector_guide: {},
    cardCount: 21,
    era: "Black & White",
    releaseYear: 2012,
  },
  "Dragons Exalted": {
    collector_guide: {},
    cardCount: 128,
    era: "Black & White",
    releaseYear: 2012,
  },
  "e-Reader Sample Cards": {
    collector_guide: {},
    era: "e-Card",
    releaseYear: 2002,
  },
  "Emerging Powers": {
    collector_guide: {},
    cardCount: 98,
    era: "Black & White",
    releaseYear: 2011,
  },
  "EX Battle Stadium": {
    collector_guide: {},
    era: "EX",
    releaseYear: 2004,
  },
  "EX Crystal Guardians": {
    collector_guide: {},
    cardCount: 100,
    era: "EX",
    releaseYear: 2006,
  },
  "EX Delta Species": {
    collector_guide: {},
    cardCount: 114,
    era: "EX",
    releaseYear: 2005,
  },
  "EX Deoxys": {
    collector_guide: {},
    cardCount: 108,
    era: "EX",
    releaseYear: 2005,
  },
  "EX Dragon": {
    collector_guide: {},
    cardCount: 100,
    era: "EX",
    releaseYear: 2003,
  },
  "EX Dragon Frontiers": {
    collector_guide: {},
    cardCount: 101,
    era: "EX",
    releaseYear: 2006,
  },
  "EX Emerald": {
    collector_guide: {},
    cardCount: 107,
    era: "EX",
    releaseYear: 2005,
  },
  "EX FireRed & LeafGreen": {
    collector_guide: {},
    cardCount: 116,
    era: "EX",
    releaseYear: 2004,
  },
  "EX Hidden Legends": {
    collector_guide: {},
    cardCount: 102,
    era: "EX",
    releaseYear: 2004,
  },
  "EX Holon Phantoms": {
    collector_guide: {},
    cardCount: 111,
    era: "EX",
    releaseYear: 2006,
  },
  "EX Legend Maker": {
    collector_guide: {},
    cardCount: 93,
    era: "EX",
    releaseYear: 2006,
  },
  "EX Power Keepers": {
    collector_guide: {},
    cardCount: 108,
    era: "EX",
    releaseYear: 2007,
  },
  "EX Ruby and Sapphire": {
    collector_guide: {},
    cardCount: 109,
    era: "EX",
    releaseYear: 2003,
  },
  "EX Sandstorm": {
    collector_guide: {},
    cardCount: 100,
    era: "EX",
    releaseYear: 2003,
  },
  "EX Team Magma vs Team Aqua": {
    collector_guide: {},
    cardCount: 97,
    era: "EX",
    releaseYear: 2004,
  },
  "EX Team Rocket Returns": {
    collector_guide: {},
    cardCount: 111,
    era: "EX",
    releaseYear: 2004,
  },
  "EX Trainer Kit 1: Latias & Latios": {
    collector_guide: {},
    cardCount: 20,
    era: "EX",
    releaseYear: 2004,
  },
  "EX Trainer Kit 2: Plusle & Minun": {
    collector_guide: {},
    cardCount: 24,
    era: "EX",
    releaseYear: 2006,
  },
  "EX Unseen Forces": {
    collector_guide: {},
    cardCount: 145,
    era: "EX",
    releaseYear: 2005,
  },
  Expedition: {
    collector_guide: {},
    cardCount: 165,
    era: "e-Card",
    releaseYear: 2002,
  },
  "First Partner Pack": {
    collector_guide: {},
    era: "Sword & Shield",
    releaseYear: 2019,
  },
  Fossil: {
    collector_guide: {},
    cardCount: 62,
    era: "Base",
    releaseYear: 1999,
  },
  Generations: {
    collector_guide: {},
    cardCount: 83,
    era: "XY",
    releaseYear: 2016,
  },
  "Generations: Radiant Collection": {
    collector_guide: {},
    cardCount: 32,
    era: "XY",
    releaseYear: 2016,
  },
  "Great Encounters": {
    collector_guide: {},
    cardCount: 106,
    era: "Diamond & Pearl",
    releaseYear: 2008,
  },
  "Gym Challenge": {
    collector_guide: {},
    cardCount: 132,
    era: "Gym",
    releaseYear: 2000,
  },
  "Gym Heroes": {
    collector_guide: {},
    cardCount: 132,
    era: "Gym",
    releaseYear: 2000,
  },
  "HeartGold SoulSilver": {
    collector_guide: {},
    cardCount: 124,
    era: "HeartGold & SoulSilver",
    releaseYear: 2010,
  },
  "HGSS Promos": {
    collector_guide: {},
    cardCount: 25,
    era: "HeartGold & SoulSilver",
    releaseYear: 2010,
  },
  "HGSS Trainer Kit: Gyarados & Raichu": {
    collector_guide: {},
    era: "HeartGold & SoulSilver",
    releaseYear: 2010,
  },
  "Hidden Fates": {
    collector_guide: {},
    cardCount: 69,
    era: "Sun & Moon",
    releaseYear: 2019,
  },
  "Hidden Fates: Shiny Vault": {
    collector_guide: {},
    cardCount: 94,
    era: "Sun & Moon",
    releaseYear: 2019,
  },
  "Holon Phantoms": {
    collector_guide: {},
    cardCount: 111,
    era: "EX",
    releaseYear: 2006,
  },
  "Jumbo Cards": {
    collector_guide: {},
    era: "Promo",
  },
  Jungle: {
    collector_guide: {},
    cardCount: 64,
    era: "Base",
    releaseYear: 1999,
  },
  "Kalos Starter Set": {
    collector_guide: {},
    cardCount: 39,
    era: "XY",
    releaseYear: 2013,
  },
  "Kids WB Promos": {
    collector_guide: {},
    era: "Promo",
    releaseYear: 1999,
  },
  "League & Championship Cards": {
    collector_guide: {},
    era: "Promo",
  },
  "Legend Maker": {
    collector_guide: {},
    cardCount: 93,
    era: "EX",
    releaseYear: 2006,
  },
  "Legendary Collection": {
    collector_guide: {},
    cardCount: 110,
    era: "Other",
    releaseYear: 2002,
  },
  "Legendary Treasures": {
    collector_guide: {},
    cardCount: 115,
    era: "Black & White",
    releaseYear: 2013,
  },
  "Legendary Treasures: Radiant Collection": {
    collector_guide: {},
    cardCount: 25,
    era: "Black & White",
    releaseYear: 2013,
  },
  "Legends Awakened": {
    collector_guide: {},
    cardCount: 146,
    era: "Diamond & Pearl",
    releaseYear: 2008,
  },
  "Majestic Dawn": {
    collector_guide: {},
    cardCount: 100,
    era: "Diamond & Pearl",
    releaseYear: 2008,
  },
  "McDonald's 25th Anniversary Promos": {
    collector_guide: {},
    cardCount: 25,
    era: "Other",
    releaseYear: 2021,
  },
  "McDonald's Promos 2011": {
    collector_guide: {},
    cardCount: 12,
    era: "Other",
    releaseYear: 2011,
  },
  "McDonald's Promos 2012": {
    collector_guide: {},
    cardCount: 12,
    era: "Other",
    releaseYear: 2012,
  },
  "McDonald's Promos 2014": {
    collector_guide: {},
    cardCount: 12,
    era: "Other",
    releaseYear: 2014,
  },
  "McDonald's Promos 2015": {
    collector_guide: {},
    cardCount: 12,
    era: "Other",
    releaseYear: 2015,
  },
  "McDonald's Promos 2016": {
    collector_guide: {},
    cardCount: 12,
    era: "Other",
    releaseYear: 2016,
  },
  "McDonald's Promos 2017": {
    collector_guide: {},
    cardCount: 12,
    era: "Other",
    releaseYear: 2017,
  },
  "McDonald's Promos 2018": {
    collector_guide: {},
    cardCount: 12,
    era: "Other",
    releaseYear: 2018,
  },
  "McDonald's Promos 2019": {
    collector_guide: {},
    cardCount: 12,
    era: "Other",
    releaseYear: 2019,
  },
  "McDonald's Promos 2022": {
    collector_guide: {},
    cardCount: 15,
    era: "Other",
    releaseYear: 2022,
  },
  "McDonald's Promos 2023": {
    collector_guide: {},
    cardCount: 15,
    era: "Other",
    releaseYear: 2023,
  },
  "McDonald's Promos 2024": {
    collector_guide: {},
    cardCount: 15,
    era: "Other",
    releaseYear: 2024,
  },
  "ME: 30th Celebration": {
    collector_guide: {},
    cardCount: 161,
    era: "Mega Evolution",
    releaseYear: 2026,
  },
  "ME: 30th Celebration Classic Collection": {
    collector_guide: {},
    cardCount: 30,
    era: "Mega Evolution",
    releaseYear: 2026,
  },
  "ME: Ascended Heroes": {
    collector_guide: {},
    cardCount: 295,
    era: "Mega Evolution",
    releaseYear: 2026,
  },
  "ME: Mega Evolution Promo": {
    collector_guide: {},
    cardCount: 89,
    era: "Mega Evolution",
    releaseYear: 2025,
  },
  "ME01: Mega Evolution": {
    collector_guide: {},
    cardCount: 188,
    era: "Mega Evolution",
    releaseYear: 2025,
  },
  "ME02: Phantasmal Flames": {
    collector_guide: {},
    cardCount: 130,
    era: "Mega Evolution",
    releaseYear: 2025,
  },
  "ME03: Perfect Order": {
    collector_guide: {},
    cardCount: 124,
    era: "Mega Evolution",
    releaseYear: 2026,
  },
  "ME04: Chaos Rising": {
    collector_guide: {},
    cardCount: 122,
    era: "Mega Evolution",
    releaseYear: 2026,
  },
  "ME05: Pitch Black": {
    collector_guide: {},
    cardCount: 120,
    era: "Mega Evolution",
    releaseYear: 2026,
  },
  "MEE: Mega Evolution Energies": {
    collector_guide: {},
    cardCount: 8,
    era: "Mega Evolution",
    releaseYear: 2025,
  },
  "Miscellaneous Cards & Products": {
    collector_guide: {},
    era: "Other",
  },
  "My First Battle": {
    collector_guide: {},
    cardCount: 34,
    era: "Scarlet & Violet",
    releaseYear: 2023,
  },
  "Mysterious Treasures": {
    collector_guide: {},
    cardCount: 124,
    era: "Diamond & Pearl",
    releaseYear: 2007,
  },
  "Neo Destiny": {
    collector_guide: {},
    cardCount: 113,
    era: "Neo",
    releaseYear: 2002,
  },
  "Neo Discovery": {
    collector_guide: {},
    cardCount: 75,
    era: "Neo",
    releaseYear: 2001,
  },
  "Neo Genesis": {
    collector_guide: {},
    cardCount: 111,
    era: "Neo",
    releaseYear: 2000,
  },
  "Neo Revelation": {
    collector_guide: {},
    cardCount: 66,
    era: "Neo",
    releaseYear: 2001,
  },
  "Next Destinies": {
    collector_guide: {},
    cardCount: 103,
    era: "Black & White",
    releaseYear: 2012,
  },
  "Nintendo Promos": {
    collector_guide: {},
    cardCount: 40,
    era: "NP",
    releaseYear: 2003,
  },
  "Noble Victories": {
    collector_guide: {},
    cardCount: 102,
    era: "Black & White",
    releaseYear: 2011,
  },
  "Pikachu World Collection Promos": {
    collector_guide: {},
    cardCount: 9,
    era: "Promo",
    releaseYear: 2002,
  },
  "Plasma Blast": {
    collector_guide: {},
    cardCount: 105,
    era: "Black & White",
    releaseYear: 2013,
  },
  "Plasma Freeze": {
    collector_guide: {},
    cardCount: 122,
    era: "Black & White",
    releaseYear: 2013,
  },
  "Plasma Storm": {
    collector_guide: {},
    cardCount: 138,
    era: "Black & White",
    releaseYear: 2013,
  },
  Platinum: {
    collector_guide: {},
    cardCount: 133,
    era: "Platinum",
    releaseYear: 2009,
  },
  "Player Placement Trainer Promos": {
    collector_guide: {},
    era: "Promo",
  },
  "Pokemon GO": {
    collector_guide: {},
    cardCount: 88,
    era: "Sword & Shield",
    releaseYear: 2022,
  },
  "POP Series 1": {
    collector_guide: {},
    cardCount: 17,
    era: "POP",
    releaseYear: 2004,
  },
  "POP Series 2": {
    collector_guide: {},
    cardCount: 17,
    era: "POP",
    releaseYear: 2005,
  },
  "POP Series 3": {
    collector_guide: {},
    cardCount: 17,
    era: "POP",
    releaseYear: 2006,
  },
  "POP Series 4": {
    collector_guide: {},
    cardCount: 17,
    era: "POP",
    releaseYear: 2006,
  },
  "POP Series 5": {
    collector_guide: {},
    cardCount: 17,
    era: "POP",
    releaseYear: 2007,
  },
  "POP Series 6": {
    collector_guide: {},
    cardCount: 17,
    era: "POP",
    releaseYear: 2007,
  },
  "POP Series 7": {
    collector_guide: {},
    cardCount: 17,
    era: "POP",
    releaseYear: 2008,
  },
  "POP Series 8": {
    collector_guide: {},
    cardCount: 17,
    era: "POP",
    releaseYear: 2008,
  },
  "POP Series 9": {
    collector_guide: {},
    cardCount: 17,
    era: "POP",
    releaseYear: 2009,
  },
  "Prize Pack Series Cards": {
    collector_guide: {},
    era: "Promo",
  },
  "Professor Program Promos": {
    collector_guide: {},
    era: "Promo",
  },
  "Rising Rivals": {
    collector_guide: {},
    cardCount: 120,
    era: "Platinum",
    releaseYear: 2009,
  },
  Rumble: {
    collector_guide: {},
    cardCount: 16,
    era: "Other",
    releaseYear: 2009,
  },
  "Secret Wonders": {
    collector_guide: {},
    cardCount: 132,
    era: "Diamond & Pearl",
    releaseYear: 2007,
  },
  "Shining Fates": {
    collector_guide: {},
    cardCount: 73,
    era: "Sword & Shield",
    releaseYear: 2021,
  },
  "Shining Fates: Shiny Vault": {
    collector_guide: {},
    cardCount: 122,
    era: "Sword & Shield",
    releaseYear: 2021,
  },
  "Shining Legends": {
    collector_guide: {},
    cardCount: 81,
    era: "Sun & Moon",
    releaseYear: 2017,
  },
  Skyridge: {
    collector_guide: {},
    cardCount: 182,
    era: "e-Card",
    releaseYear: 2003,
  },
  "SM - Burning Shadows": {
    collector_guide: {},
    cardCount: 177,
    era: "Sun & Moon",
    releaseYear: 2017,
  },
  "SM - Celestial Storm": {
    collector_guide: {},
    cardCount: 187,
    era: "Sun & Moon",
    releaseYear: 2018,
  },
  "SM - Cosmic Eclipse": {
    collector_guide: {},
    cardCount: 272,
    era: "Sun & Moon",
    releaseYear: 2019,
  },
  "SM - Crimson Invasion": {
    collector_guide: {},
    cardCount: 126,
    era: "Sun & Moon",
    releaseYear: 2017,
  },
  "SM - Forbidden Light": {
    collector_guide: {},
    cardCount: 150,
    era: "Sun & Moon",
    releaseYear: 2018,
  },
  "SM - Guardians Rising": {
    collector_guide: {},
    cardCount: 180,
    era: "Sun & Moon",
    releaseYear: 2017,
  },
  "SM - Lost Thunder": {
    collector_guide: {},
    cardCount: 240,
    era: "Sun & Moon",
    releaseYear: 2018,
  },
  "SM - Team Up": {
    collector_guide: {},
    cardCount: 198,
    era: "Sun & Moon",
    releaseYear: 2019,
  },
  "SM - Ultra Prism": {
    collector_guide: {},
    cardCount: 178,
    era: "Sun & Moon",
    releaseYear: 2018,
  },
  "SM - Unbroken Bonds": {
    collector_guide: {},
    cardCount: 234,
    era: "Sun & Moon",
    releaseYear: 2019,
  },
  "SM - Unified Minds": {
    collector_guide: {},
    cardCount: 260,
    era: "Sun & Moon",
    releaseYear: 2019,
  },
  "SM Base Set": {
    collector_guide: {},
    cardCount: 173,
    era: "Sun & Moon",
    releaseYear: 2017,
  },
  "SM Promos": {
    collector_guide: {},
    cardCount: 250,
    era: "Sun & Moon",
    releaseYear: 2017,
  },
  "SM Trainer Kit: Alolan Sandslash & Alolan Ninetales": {
    collector_guide: {},
    era: "Sun & Moon",
    releaseYear: 2017,
  },
  "SM Trainer Kit: Lycanroc & Alolan Raichu": {
    collector_guide: {},
    era: "Sun & Moon",
    releaseYear: 2018,
  },
  "Southeast Asia Exclusives": {
    collector_guide: {},
    era: "Promo",
  },
  "Southern Islands": {
    collector_guide: {},
    cardCount: 18,
    era: "Other",
    releaseYear: 2001,
  },
  Stormfront: {
    collector_guide: {},
    cardCount: 106,
    era: "Diamond & Pearl",
    releaseYear: 2008,
  },
  "Supreme Victors": {
    collector_guide: {},
    cardCount: 153,
    era: "Platinum",
    releaseYear: 2009,
  },
  "SV: Black Bolt": {
    collector_guide: {},
    cardCount: 172,
    era: "Scarlet & Violet",
    releaseYear: 2025,
  },
  "SV: Paldean Fates": {
    collector_guide: {},
    cardCount: 245,
    era: "Scarlet & Violet",
    releaseYear: 2024,
  },
  "SV: Prismatic Evolutions": {
    collector_guide: {},
    cardCount: 180,
    era: "Scarlet & Violet",
    releaseYear: 2025,
  },
  "SV: Scarlet & Violet 151": {
    collector_guide: {},
    cardCount: 207,
    era: "Scarlet & Violet",
    releaseYear: 2023,
  },
  "SV: Scarlet & Violet Promo Cards": {
    collector_guide: {},
    cardCount: 226,
    era: "Scarlet & Violet",
    releaseYear: 2023,
  },
  "SV: Shrouded Fable": {
    collector_guide: {},
    cardCount: 99,
    era: "Scarlet & Violet",
    releaseYear: 2024,
  },
  "SV: White Flare": {
    collector_guide: {},
    cardCount: 173,
    era: "Scarlet & Violet",
    releaseYear: 2025,
  },
  "SV01: Scarlet & Violet Base Set": {
    collector_guide: {},
    cardCount: 258,
    era: "Scarlet & Violet",
    releaseYear: 2023,
  },
  "SV02: Paldea Evolved": {
    collector_guide: {},
    cardCount: 279,
    era: "Scarlet & Violet",
    releaseYear: 2023,
  },
  "SV03: Obsidian Flames": {
    collector_guide: {},
    cardCount: 230,
    era: "Scarlet & Violet",
    releaseYear: 2023,
  },
  "SV04: Paradox Rift": {
    collector_guide: {},
    cardCount: 266,
    era: "Scarlet & Violet",
    releaseYear: 2023,
  },
  "SV05: Temporal Forces": {
    collector_guide: {},
    cardCount: 218,
    era: "Scarlet & Violet",
    releaseYear: 2024,
  },
  "SV06: Twilight Masquerade": {
    collector_guide: {},
    cardCount: 226,
    era: "Scarlet & Violet",
    releaseYear: 2024,
  },
  "SV07: Stellar Crown": {
    collector_guide: {},
    cardCount: 175,
    era: "Scarlet & Violet",
    releaseYear: 2024,
  },
  "SV08: Surging Sparks": {
    collector_guide: {},
    cardCount: 252,
    era: "Scarlet & Violet",
    releaseYear: 2024,
  },
  "SV09: Journey Together": {
    collector_guide: {},
    cardCount: 190,
    era: "Scarlet & Violet",
    releaseYear: 2025,
  },
  "SV10: Destined Rivals": {
    collector_guide: {},
    cardCount: 244,
    era: "Scarlet & Violet",
    releaseYear: 2025,
  },
  "SVE: Scarlet & Violet Energies": {
    collector_guide: {},
    cardCount: 8,
    era: "Scarlet & Violet",
    releaseYear: 2023,
  },
  "SWSH: Crown Zenith": {
    collector_guide: {},
    cardCount: 160,
    era: "Sword & Shield",
    releaseYear: 2023,
  },
  "SWSH: Crown Zenith: Galarian Gallery": {
    collector_guide: {},
    cardCount: 70,
    era: "Sword & Shield",
    releaseYear: 2023,
  },
  "SWSH: Sword & Shield Promo Cards": {
    collector_guide: {},
    cardCount: 307,
    era: "Sword & Shield",
    releaseYear: 2019,
  },
  "SWSH01: Sword & Shield Base Set": {
    collector_guide: {},
    cardCount: 216,
    era: "Sword & Shield",
    releaseYear: 2020,
  },
  "SWSH02: Rebel Clash": {
    collector_guide: {},
    cardCount: 209,
    era: "Sword & Shield",
    releaseYear: 2020,
  },
  "SWSH03: Darkness Ablaze": {
    collector_guide: {},
    cardCount: 201,
    era: "Sword & Shield",
    releaseYear: 2020,
  },
  "SWSH04: Vivid Voltage": {
    collector_guide: {},
    cardCount: 203,
    era: "Sword & Shield",
    releaseYear: 2020,
  },
  "SWSH05: Battle Styles": {
    collector_guide: {},
    cardCount: 183,
    era: "Sword & Shield",
    releaseYear: 2021,
  },
  "SWSH06: Chilling Reign": {
    collector_guide: {},
    cardCount: 233,
    era: "Sword & Shield",
    releaseYear: 2021,
  },
  "SWSH07: Evolving Skies": {
    collector_guide: {},
    cardCount: 237,
    era: "Sword & Shield",
    releaseYear: 2021,
  },
  "SWSH08: Fusion Strike": {
    collector_guide: {},
    cardCount: 284,
    era: "Sword & Shield",
    releaseYear: 2021,
  },
  "SWSH09: Brilliant Stars": {
    collector_guide: {},
    cardCount: 186,
    era: "Sword & Shield",
    releaseYear: 2022,
  },
  "SWSH09: Brilliant Stars Trainer Gallery": {
    collector_guide: {},
    cardCount: 30,
    era: "Sword & Shield",
    releaseYear: 2022,
  },
  "SWSH10: Astral Radiance": {
    collector_guide: {},
    cardCount: 216,
    era: "Sword & Shield",
    releaseYear: 2022,
  },
  "SWSH10: Astral Radiance Trainer Gallery": {
    collector_guide: {},
    cardCount: 30,
    era: "Sword & Shield",
    releaseYear: 2022,
  },
  "SWSH11: Lost Origin": {
    collector_guide: {},
    cardCount: 217,
    era: "Sword & Shield",
    releaseYear: 2022,
  },
  "SWSH11: Lost Origin Trainer Gallery": {
    collector_guide: {},
    cardCount: 30,
    era: "Sword & Shield",
    releaseYear: 2022,
  },
  "SWSH12: Silver Tempest": {
    collector_guide: {},
    cardCount: 215,
    era: "Sword & Shield",
    releaseYear: 2022,
  },
  "SWSH12: Silver Tempest Trainer Gallery": {
    collector_guide: {},
    cardCount: 30,
    era: "Sword & Shield",
    releaseYear: 2022,
  },
  "Team Rocket": {
    collector_guide: {},
    cardCount: 83,
    era: "Base",
    releaseYear: 2000,
  },
  "Team Rocket Returns": {
    collector_guide: {},
    cardCount: 111,
    era: "EX",
    releaseYear: 2004,
  },
  "Trading Card Game Classic": {
    collector_guide: {},
    cardCount: 102,
    era: "Sword & Shield",
    releaseYear: 2023,
  },
  "Trick or Trade BOOster Bundle": {
    collector_guide: {},
    cardCount: 30,
    era: "Sword & Shield",
    releaseYear: 2022,
  },
  "Trick or Trade BOOster Bundle 2023": {
    collector_guide: {},
    cardCount: 30,
    era: "Scarlet & Violet",
    releaseYear: 2023,
  },
  "Trick or Trade BOOster Bundle 2024": {
    collector_guide: {},
    cardCount: 30,
    era: "Scarlet & Violet",
    releaseYear: 2024,
  },
  Triumphant: {
    collector_guide: {},
    cardCount: 103,
    era: "HeartGold & SoulSilver",
    releaseYear: 2010,
  },
  Undaunted: {
    collector_guide: {},
    cardCount: 91,
    era: "HeartGold & SoulSilver",
    releaseYear: 2010,
  },
  Unleashed: {
    collector_guide: {},
    cardCount: 96,
    era: "HeartGold & SoulSilver",
    releaseYear: 2010,
  },
  "World Championship Decks": {
    collector_guide: {},
    era: "Other",
  },
  "WoTC Promo": {
    collector_guide: {},
    cardCount: 53,
    era: "Base",
    releaseYear: 1999,
  },
  "XY - Ancient Origins": {
    collector_guide: {},
    cardCount: 100,
    era: "XY",
    releaseYear: 2015,
  },
  "XY - BREAKpoint": {
    collector_guide: {},
    cardCount: 126,
    era: "XY",
    releaseYear: 2016,
  },
  "XY - BREAKthrough": {
    collector_guide: {},
    cardCount: 165,
    era: "XY",
    releaseYear: 2015,
  },
  "XY - Evolutions": {
    collector_guide: {},
    cardCount: 113,
    era: "XY",
    releaseYear: 2016,
  },
  "XY - Fates Collide": {
    collector_guide: {},
    cardCount: 129,
    era: "XY",
    releaseYear: 2016,
  },
  "XY - Flashfire": {
    collector_guide: {},
    cardCount: 110,
    era: "XY",
    releaseYear: 2014,
  },
  "XY - Furious Fists": {
    collector_guide: {},
    cardCount: 114,
    era: "XY",
    releaseYear: 2014,
  },
  "XY - Phantom Forces": {
    collector_guide: {},
    cardCount: 124,
    era: "XY",
    releaseYear: 2014,
  },
  "XY - Primal Clash": {
    collector_guide: {},
    cardCount: 164,
    era: "XY",
    releaseYear: 2015,
  },
  "XY - Roaring Skies": {
    collector_guide: {},
    cardCount: 112,
    era: "XY",
    releaseYear: 2015,
  },
  "XY - Steam Siege": {
    collector_guide: {},
    cardCount: 116,
    era: "XY",
    releaseYear: 2016,
  },
  "XY Base Set": {
    collector_guide: {},
    cardCount: 146,
    era: "XY",
    releaseYear: 2014,
  },
  "XY Promos": {
    collector_guide: {},
    cardCount: 216,
    era: "XY",
    releaseYear: 2013,
  },
  "XY Trainer Kit: Bisharp & Wigglytuff": {
    collector_guide: {},
    era: "XY",
    releaseYear: 2014,
  },
  "XY Trainer Kit: Latias & Latios": {
    collector_guide: {},
    era: "XY",
    releaseYear: 2015,
  },
  "XY Trainer Kit: Pikachu Libre & Suicune": {
    collector_guide: {},
    era: "XY",
    releaseYear: 2016,
  },
  "XY Trainer Kit: Sylveon & Noivern": {
    collector_guide: {},
    era: "XY",
    releaseYear: 2016,
  },
};

export function getSetDirectoryMetadata(
  setName: string,
): SetDirectoryMetadata | null {
  return SET_DIRECTORY_METADATA_BY_NAME[setName] ?? null;
}

export function getAllSetDirectoryMetadata() {
  return SET_DIRECTORY_METADATA_BY_NAME;
}
