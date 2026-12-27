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
          "H-numbered holos",
          "e-Reader dot codes",
          "Eeveelutions",
          "Puzzle Continent",
        ],
        summary: [
          "Aquapolis was the second English e-Card expansion and the first to number regular holos separately. Wizards of the Coast combined two Japanese sets into a journey from a port city to sunken ruins.",
        ],
        expansion_type: "Standard Expansion",
        subsets: [
          {
            name: "H-numbered holo rares",
            card_count: 32,
          },
          {
            name: "Crystal Pokémon",
            card_count: 3,
          },
        ],
      },
      what_defines_this_set: [
        {
          title: "A region built for the cards",
          description:
            "The port and ruins belong to the Puzzle Continent, a region created for the TCG. The tower behind Eevee and the columns around Kingdra reappear in the wider views on Stadium cards.",
        },
        {
          title: "Crystal Type debuts",
          description:
            "The three Crystal Pokémon start out Colorless. Attaching one of three specified basic Energy types from your hand changes the Pokémon’s type to match until the turn ends.",
        },
        {
          title: "Matching art, different e-Reader data",
          description:
            "Golduck 50, Drowzee 74, Mr. Mime 95 and Porygon 103 each have an ‘a’ and a ‘b’ printing. Each non-holo pair shares artwork and attacks but carries different data for the Game Boy Advance e-Reader.",
        },
      ],
      key_chase_cards: [
        {
          name: "Lugia",
          number: "149/147",
          description:
            "Naoyo Kimura’s white Lugia cuts across a deep blue field of foil. Of the three Crystal Pokémon, Lugia alone has no other card in Aquapolis.",
        },
        {
          name: "Umbreon",
          number: "H29/H32",
          description:
            "Mitsuhiro Arita sets Umbreon on a rooftop beneath an orange moon. Compare the glittering sky on H29 with the sharper skyline on non-holo 41/147.",
        },
        {
          name: "Espeon",
          number: "H9/H32",
          description:
            "Kyoko Umemoto looks down on Espeon crossing a blue-and-white mosaic. The bright overhead view makes a natural daytime companion to Arita’s rooftop Umbreon.",
        },
        {
          name: "Kingdra",
          number: "148/147",
          description:
            "Mikio Menjo outlines Kingdra in pale light against dark water. Pair it with Atsuko Nishida’s 19/147 for a brighter view among the ruins.",
        },
        {
          name: "Nidoking",
          number: "150/147",
          description:
            "Compare its Crystal Type text with Japan’s 088/087. The English print shows Fire in place of Fighting. The published correction matches the Fighting cost of Rolling Thunder.",
        },
        {
          name: "Houndoom",
          number: "H11/H32",
          description:
            "Hajime Kusajima frames Houndoom between bare branches against a red sky. The same scene appears on 15/147. Check the number carefully, as 14/147 is a separate Fire-type card.",
        },
      ],
      hidden_gems: [
        {
          name: "Pokémon Park",
          number: "131/147",
          description:
            "Pikachu, Chikorita and Cyndaquil play below the clock tower. None has a card of its own in Aquapolis, so a name search misses all three.",
        },
        {
          name: "Undersea Ruins",
          number: "138/147",
          description:
            "Place Midori Harada’s overhead view of the stone terraces between Kingdra 19/147 and Lanturn 20/147 for three perspectives on the ruins.",
        },
        {
          name: "Porygon",
          number: "103b/147",
          description:
            "The non-holo’s dot code reveals Miracle Beam, an attack absent from the printed text. The otherwise identical 103a supplies a game map.",
        },
      ],
      collecting_notes: {
        summary: [
          "The printed run has 147 positions. Four a/b splits bring it to 151 distinct cards. Add H1/H32 through H32/H32 and secrets 148/147 through 150/147 for 186 unique numbers. The 151 reverses bring the booster master set to 337.",
          "Check suffixes in listing photos, even on reverses. Ask for angled shots of the foil and close-ups of the top-right and bottom-left corners, where collectors have reported factory nicks.",
        ],
        variants: [
          "Every main-run card, including each a/b version, comes in non-holo and reverse holo.",
          "H-numbered cards and Crystal rares are holo only.",
        ],
        pull_rates: [
          {
            rarity: "Reverse holo",
            rate: "1 per nine-card pack, as reported by PSA.",
            source: {
              title: "PSA — Aquapolis booster breakdown",
              url: "https://www.psacard.com/articles/articleview/9721/psa-set-registry-collecting-2003-poke-mon-aquapolis-its-appeal-crystal-clear",
            },
          },
          {
            rarity: "Regular holo rare",
            rate: "About 1 in 3 packs, an unofficial estimate from PSA.",
            source: {
              title: "PSA — Aquapolis booster breakdown",
              url: "https://www.psacard.com/articles/articleview/9721/psa-set-registry-collecting-2003-poke-mon-aquapolis-its-appeal-crystal-clear",
            },
          },
          {
            rarity: "Crystal Pokémon",
            rate: "In a seven-box collector sample, four boxes held none, two held two each and one held three. These are unofficial observations.",
            source: {
              title: "Elite Fourum — Aquapolis box observations",
              url: "https://www.elitefourum.com/t/the-english-pokemon-card-rarity-guide/39762/33",
            },
          },
        ],
        completion_difficulty:
          "High for 186 numbers and very high for 337 printings. Even without duplicates, four booster boxes yield only 144 of the 151 reverses.",
        suggested_goals: [
          "Start with the three-card Undersea Ruins scene.",
          "Fill nine pockets with both finishes of Eevee 75, Espeon 11 and Umbreon 41, then add H9, H29 and Pokémon Park.",
          "For a master set, pair each non-holo with its reverse and reserve 35 pockets for the H cards and Crystals.",
        ],
        product_notes:
          "English boxes contained 36 nine-card packs and one oversized topper featuring Entei, Espeon, Scizor or Suicune. Toppers fall outside the booster count. The theme decks were Abyss and Rock Garden.",
      },
      interesting_trivia: [
        {
          title: "Dream Eater needs both Drowzee cards",
          description:
            "Scan non-holos 11, 16, 18, 61, 74a, 74b and 95a to play as Drowzee trying to put Primeape to sleep without being spotted.",
        },
        {
          title: "Umbreon in daylight",
          description:
            "Japan’s McDonald’s promo 025/P shows Arita’s Umbreon on a sunlit green roof. That alternate illustration never appeared in English Aquapolis.",
        },
        {
          title: "Two sets in one symbol",
          description:
            "Look inside the water drop at the lower right. The tiny skyline echoes The Town on No Map, while the drop evokes Wind from the Sea.",
        },
      ],
      collector_verdict:
        "Aquapolis suits art collectors who enjoy tracing the same landmarks across different illustrators’ work. For a more ambitious project, its three Crystals and Skyridge’s six fill a nine-pocket page with every original Crystal Pokémon.",
      related_expansions: [
        {
          name: "The Town on No Map",
          reason:
            "This 92-card Japanese set supplied Espeon and Umbreon. Each English a/b pair shares a single Japanese number.",
        },
        {
          name: "Wind from the Sea",
          reason:
            "Its 90 cards complete the Japanese sources. The three Crystals run from 088/087 to 090/087 in the order Nidoking, Kingdra, Lugia.",
        },
        {
          name: "Expedition Base Set",
          reason:
            "The preceding English e-Card set puts all 32 holos at numbers 1–32 within its main checklist.",
        },
        {
          name: "Skyridge",
          reason:
            "The next English set kept H numbering and offered its six Crystals in both holo and reverse holo.",
        },
      ],
      sources: [
        {
          title: "Bulbapedia — Aquapolis English and Japanese checklists",
          url: "https://bulbapedia.bulbagarden.net/wiki/Aquapolis_(TCG)",
        },
        {
          title: "PSA Set Registry — 151 Aquapolis reverse holos",
          url: "https://www.psacard.com/psasetregistry/tcg/company-sets/2003-pokemon-aquapolis-reverse-holofoils/16386",
        },
        {
          title: "Pokémon Card Game — Japanese e-Card release history",
          url: "https://www.pokemon-card.com/ex/25th/chronicle/",
        },
      ],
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
