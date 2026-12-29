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
    collector_guide: {
      set_snapshot: {
        name: "Alternate Art Promos",
        series: "XY and Sun & Moon",
        release_date: "2017-05-19",
        main_set_count: null,
        secret_rare_count: 0,
        total_card_count: 79,
        master_set_count: null,
        key_features: [
          "Yellow A Alternates",
          "Lettered Card Numbers",
          "Full Art Trainers",
          "Mega Pokémon-EX",
          "Shiny Pokémon-GX",
          "TAG TEAM Pokémon-GX",
          "Championship Promos",
        ],
        summary: [
          "Alternate Art Promos brings together English Pokémon cards distinguished by a yellow A symbol and artwork different from their original releases. Spanning the XY and Sun & Moon eras, these reprints preserve the original cards’ expansion identities while offering everything from intimate Trainer illustrations to elaborate full-art Legendary Pokémon.",
          "The first four appeared in the Mega Powers Collection on May 19, 2017. The documented range continued through November 2020, encompassing 79 lettered promotional cards. Distributed through collection boxes, decks, blisters and organized play, these cards have no independent main-set numbering or dedicated secret-rare series.",
        ],
        expansion_type: "Promotional Set",
        subsets: [],
      },
      what_defines_this_set: [
        {
          title: "A numbering system designed around tournament legality",
          description:
            "The yellow A identified alternate illustrations that retained their original expansion symbol and card number, with an additional lowercase letter. This prevented promotional reprints from independently extending a card’s Standard-format eligibility. English releases subsequently adopted regulation marks with Sword & Shield.",
        },
        {
          title: "A collection spanning 25 original card groups",
          description:
            "The 79-card checklist draws from 23 expansions and two Black Star Promo series. Guardians Rising contributes 11 cards and Burning Shadows contributes eight. This makes the collection particularly rewarding for collectors expanding existing binders with artwork missing from conventional booster checklists.",
        },
        {
          title: "Japanese artwork redistributed internationally",
          description:
            "Many illustrations originated in Japanese products such as The Best of XY, GX Ultra Shiny and Tag All Stars. Their English distribution was spread across several years and product types, making these promos an important destination for collectors seeking English equivalents of Japanese exclusive-looking artwork.",
        },
        {
          title: "Promotional artwork beyond premium rarities",
          description:
            "The alternate treatment extends to ordinary Pokémon, Items and Supporters alongside elaborate full-art cards. Even familiar competitive staples received new illustrations, giving collectors an opportunity to explore artwork that rarely attracts the attention given to Pokémon-EX and Pokémon-GX.",
        },
      ],
      key_chase_cards: [
        {
          name: "Shaymin-EX",
          number: "77a/108",
          description:
            "TOKIYA depicts Sky Forme Shaymin sweeping across the foreground with Mega Rayquaza behind it. The pairing recalls Roaring Skies, where both Pokémon appeared, and Shaymin’s influential Set Up Ability made it a defining competitive card of the XY era. The illustration gives this former tournament staple an especially fitting collector edition.",
        },
        {
          name: "Jirachi",
          number: "XY67a",
          description:
            "Naoki Saito surrounds a joyful Jirachi with shooting stars and luminous rainbow trails. Its full-art illustration originally appeared on Japanese promotional card 235/XY-P, distributed with Premium Champion Pack booster-box purchases. The English version offers an appealing intersection of Mythical Pokémon collecting and Japanese promotional history.",
        },
        {
          name: "Togepi & Cleffa & Igglybuff-GX",
          number: "143a/236",
          description:
            "Illustrator 0313 places the three baby Pokémon among colorful fruit and Poké Balls, creating an unusually playful TAG TEAM composition. Originally released as 186/173 in Japan’s Tag All Stars, the artwork reached English collectors through the Small but Mighty Premium Collection in November 2020.",
        },
        {
          name: "Yveltal-EX",
          number: "XY150a",
          description:
            "Hasuno brings Yveltal and Xerneas together in a dramatic collision of red and blue. Featuring both Pokémon X and Y mascots on a single card gives the illustration particular significance for Kalos collectors. Its numbering also preserves the connection to the earlier Shiny Kalos Tins promo.",
        },
        {
          name: "Rayquaza-GX",
          number: "177a/168",
          description:
            "The black coloration of Shiny Rayquaza stands out against a pale background filled with golden starbursts. This English counterpart to GX Ultra Shiny 240/150 was distributed through Hidden Fates premium products. It is especially desirable for collectors assembling the Shiny artwork omitted from the English Shiny Vault checklist.",
        },
      ],
      hidden_gems: [
        {
          name: "Delinquent",
          number: "98a/122",
          description:
            "Megumi Mizutani depicts the usually intimidating Trainer struggling to give a delighted Poochyena a bath. The scene gains another dimension when displayed beside the full-art 98b/122, where Delinquent appears with Poochyena’s evolution, Mightyena. Together they form an unusually charming two-card character study.",
        },
        {
          name: "Tate & Liza",
          number: "148a/168",
          description:
            "You Iribi shows the Mossdeep Gym Leaders relaxing outdoors alongside Solrock and Lunatone. The quiet scene offers a different perspective on the twins compared with their original battle-ready Celestial Storm illustration. It is an excellent addition to a Hoenn-themed binder or Pokémon cameo collection.",
        },
        {
          name: "Alolan Sandshrew",
          number: "19a/145",
          description:
            "Hideki Ishikawa’s snowy mountain landscape emphasizes the icy adaptation of Alolan Sandshrew. The artwork originated in Japan’s 2017 Lawson Blue Campaign before appearing internationally in Ultra Prism single-pack blisters. Its promotional history makes an interesting companion piece to Alolan Vulpix 21a/145.",
        },
        {
          name: "Charmander",
          number: "18a/147",
          description:
            "Masakazu Fukuda’s alternate illustration offers an accessible introduction to finish collecting. Both the Charmander Sidekick Collection and the General Mills Let’s Go, Kanto! promotion used this artwork and number, producing two distinguishable holographic treatments.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 79-card total follows Bulbapedia’s English Yellow A Alternate promotional checklist, counting each distinct combination of original expansion and lettered card number once. It comprises 22 XY-era and 57 Sun & Moon-era cards. Commercial databases sometimes use narrower definitions of Alternate Art Promos.",
          "Of these 79 entries, 53 came through retail products and 26 through organized play. Collecting one example of each numbered printing provides a practical completion target. A conventional booster-based master-set count is inapplicable because the collection consists of promotional releases.",
          "Track the original expansion alongside the printed number. Sightseer from Lost Thunder and Welder from Unbroken Bonds both carry 189a/214, demonstrating why card numbers alone cannot reliably identify every entry.",
        ],
        variants: [
          "Look for the yellow A beside the expansion symbol and a lowercase suffix in the collector number. For example, M Lucario-EX changes from 55/111 to 55a/111.",
          "Delinquent 98a/122 and 98b/122 have different illustrations and count separately. The former also exists in non-holographic and Sheen Holofoil versions from different Battle Arena Decks.",
          "Charmander 18a/147 exists with Cosmos Holofoil and Sequin Holofoil finishes. Both share the same artwork and collector number.",
          "Choice Band 121a/145 has four regional International Championships distributions, each with participation, Staff, Top 8 and Champion versions. These 16 documented stamp combinations represent one numbered checklist entry.",
          "Hidden Fates Shiny Vault cards also carry the yellow A symbol. Their independent SV numbering places them outside this lettered promotional checklist.",
          "Oversized promotional cards should be tracked separately from standard-sized copies.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "High for the complete numbered collection and exceptionally high when including every tournament stamp. Several expensive full-art Pokémon share a single discontinued premium product, while organized-play cards introduce regional and competitive distribution restrictions. Smaller artwork-focused collections remain considerably more accessible.",
        suggested_goals: [
          {
            title: "Alola’s snowy pair",
            description:
              "Collect Alolan Sandshrew 19a/145 and Alolan Vulpix 21a/145. Both combine Guardians Rising numbering with winter landscapes and Ultra Prism blister distribution. Two widely distributed promotional singles make this a manageable starting point.",
            difficulty: 12,
          },
          {
            title: "The two faces of Delinquent",
            description:
              "Pair 98a/122 with 98b/122 to showcase Poochyena and Mightyena alongside their Trainer. The standard illustration is relatively approachable, while the full-art version from the Premium Trainer’s XY Collection raises the acquisition cost.",
            difficulty: 29,
          },
          {
            title: "The original Mega Powers quartet",
            description:
              "Assemble M Lucario-EX, M Manectric-EX, Jolteon-EX and Zygarde-EX from the inaugural release. All four were guaranteed inclusions, but their age, full-art treatment and character popularity make obtaining clean ungraded copies moderately challenging.",
            difficulty: 44,
          },
          {
            title: "Premium Trainer’s XY Collection",
            description:
              "Reconstruct the complete group of 14 full-art promos, including Shaymin-EX, Yveltal-EX, Jirachi, N and Hex Maniac. The limited checklist is appealing, but several individually expensive cards and the concentration of desirable artwork in one discontinued product create a substantial financial challenge.",
            difficulty: 76,
          },
          {
            title: "All 79 numbered promotional cards",
            description:
              "Collect one standard-sized example of every lettered entry, accepting any corresponding tournament stamp or foil finish. This combines expensive flagship cards with 26 organized-play releases, requiring careful identification and sustained sourcing across multiple distribution channels.",
            difficulty: 89,
          },
          {
            title: "Every International Championships Choice Band",
            description:
              "Collect all 16 documented versions of Choice Band 121a/145 across Latin America, Oceania, Europe and North America. The Champion and Top 8 stamps were restricted to qualifying competitors, making this exceptionally difficult despite the relatively small number of cards.",
            difficulty: 98,
          },
        ],
        product_notes:
          "There were no dedicated Alternate Art Promos booster boxes. The Mega Powers Collection included four standard-sized full-art promos, while the Premium Trainer’s XY Collection included 14. Other releases appeared in Battle Arena Decks, collection boxes, tins, blisters and tournament distributions. The accompanying booster packs have their own separate checklists. Purchasing identified singles is the most direct approach to completion.",
      },
      interesting_trivia: [
        {
          title: "The B appeared before the A",
          description:
            "Delinquent 98b/122 reached English collectors in 2017 through the Premium Trainer’s XY Collection. Its 98a/122 counterpart followed in September 2018 through the Mega Charizard X and Mega Blastoise Battle Arena Decks.",
        },
        {
          title: "Only three cards use a B suffix",
          description:
            "Of the 79 documented entries, 76 carry an A suffix. The three lowercase B exceptions are Delinquent 98b/122, Pokémon Communication 152b/181 and Pokégear 3.0 182b/214.",
        },
        {
          title: "Three numbers exceed their original set sizes",
          description:
            "Zoroark-GX 77a/73, Metagross-GX 157a/145 and Rayquaza-GX 177a/168 inherit numbering from secret rares in their original expansions. Their unusual fractions can mislead collectors into counting them as additional booster-pack secret rares.",
        },
        {
          title: "A Japanese collection split between two English products",
          description:
            "The 17 cards numbered 172/171 through 188/171 in Japan’s The Best of XY were distributed across the English Mega Powers Collection and Premium Trainer’s XY Collection. The latter also added Jirachi, whose full-art illustration originated in a separate Japanese promotion.",
        },
      ],
      collector_verdict:
        "Alternate Art Promos rewards collectors who enjoy tracing artwork across languages, products and competitive history. Its strongest illustrations capture memorable Pokémon partnerships and familiar Trainers in unexpected settings, while inexpensive deck and blister promos offer accessible entry points. Completing every numbered card is a substantial undertaking, and pursuing every championship stamp turns the collection into a specialist project.",
      related_expansions: [
        {
          name: "The Best of XY",
          reason:
            "This Japanese 2017 subset supplied the 17 premium illustrations distributed across the first two major English alternate-art collections. It provides a particularly rewarding opportunity to match Japanese secret-numbered cards with their English promotional counterparts.",
        },
        {
          name: "Hidden Fates",
          reason:
            "Several premium products contained Yellow A promos outside the 94-card Shiny Vault, including Shiny Rayquaza-GX, Metagross-GX and Zoroark-GX. These cards help extend a Hidden Fates collection beyond its booster checklist.",
        },
        {
          name: "GX Ultra Shiny",
          reason:
            "The Japanese source of numerous Shiny Pokémon illustrations subsequently distributed through Hidden Fates. Comparing the two releases reveals which cards became English product exclusives, including Rayquaza-GX 240/150 and its English counterpart 177a/168.",
        },
        {
          name: "Tag All Stars",
          reason:
            "This Japanese high-class subset supplied the special illustration of Togepi & Cleffa & Igglybuff-GX and the full-art Jirachi-GX released internationally in November 2020. Both illustrate how selected Japanese premium cards reached English collectors after the Sun & Moon expansion series had concluded.",
        },
      ],
      sources: [
        {
          title: "Pokémon — Mega Powers Collection",
          url: "https://www.pokemon.com/uk/pokemon-tcg/product-gallery/mega-powers-collection",
        },
        {
          title: "Pokémon — Premium Trainer’s XY Collection",
          url: "https://www.pokemon.com/us/pokemon-tcg/product-gallery/premium-trainers-xy-collection",
        },
        {
          title: "Pokémon — Hidden Fates Ultra-Premium Collection",
          url: "https://www.pokemon.com/us/pokemon-tcg/product-gallery/hidden-fates-ultra-premium-collection",
        },
        {
          title:
            "Bulbapedia — Yellow A Alternate Cards Checklist and Distribution History",
          url: "https://bulbapedia.bulbagarden.net/wiki/Yellow_A_Alternate_cards_(TCG)",
        },
      ],
      errors: null,
    },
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
          "H-Series Holos",
          "Nintendo e-Reader",
          "Lettered Variants",
          "Eeveelutions",
          "Reverse Holos",
        ],
        summary: [
          "Aquapolis brings the Pokémon TCG to a mysterious coastal city, combining two Japanese expansions into the second English e-Card release. Published by Wizards of the Coast between Expedition and Skyridge, it was the largest Pokémon expansion released at the time and introduced the celebrated Crystal Pokémon.",
          "Released on January 15, 2003, Aquapolis contains 147 standard numbered positions, four additional lettered variants, 32 separately numbered holographic cards and three Crystal secret rares. Its 186 distinct cards also showcase an unusual collaboration between physical collecting and video games, with printed codes unlocking content through Nintendo’s Game Boy Advance e-Reader.",
        ],
        expansion_type: "Standard Expansion",
        subsets: [
          {
            name: "H-Series Holographic Cards",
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
          title: "The debut of Crystal Pokémon",
          description:
            "Crystal Pokémon begin as Colorless Pokémon. Attaching one of three specified basic Energy types from your hand changes their type until the end of the turn. Their distinctive multicolored backgrounds reflect this mechanic. Aquapolis and Skyridge together introduced just nine original Crystal Pokémon cards, giving collectors a particularly focused vintage collection to pursue.",
        },
        {
          title: "An independent holographic checklist",
          description:
            "Aquapolis was the first English expansion to assign its regular holographic cards a separate numbering sequence, H1/H32 through H32/H32. Each has a corresponding non-holographic rare in the main numbering. This makes it possible to collect the artwork in several finishes while also treating the 32 holos as a self-contained collection.",
        },
        {
          title: "Collectible software hidden in the borders",
          description:
            "The oversized yellow borders accommodate Dot Code strips readable by Nintendo’s e-Reader. Individual cards can provide Pokédex entries, hidden attacks or portions of playable minigames. Four Pokémon received separately numbered versions carrying different data, making the software itself part of the English checklist.",
        },
        {
          title: "A complete family of Technical Machines",
          description:
            "Eight Cube 01 Trainer cards represent Grass, Fire, Water, Lightning, Psychic, Fighting, Darkness and Metal. Each temporarily gives a matching Pokémon an additional attack before being discarded at the end of the turn. Their coordinated illustrations and type-specific backgrounds make them an unusually cohesive group among vintage Trainer cards.",
        },
      ],
      key_chase_cards: [
        {
          name: "Lugia",
          number: "149/147",
          description:
            "Naoyo Kimura’s luminous white Lugia cuts diagonally across a deep blue holographic background. The contrast gives the artwork an exceptional sense of movement and depth. As the legendary centerpiece of the original Crystal trio, it combines Johto nostalgia with one of the defining design innovations of the e-Card era.",
        },
        {
          name: "Umbreon",
          number: "H29/H32",
          description:
            "Mitsuhiro Arita places Umbreon above a city beneath an enormous orange moon. Its bright rings echo the surrounding light, while the rooftop setting gives the Moonlight Pokémon a convincing urban habitat. The non-holo 41/147 reveals additional skyline detail, making the two particularly rewarding to display together.",
        },
        {
          name: "Houndoom",
          number: "H11/H32",
          description:
            "Hajime Kusajima silhouettes Houndoom on a rocky summit framed by twisted trees and a fiery sky. The holographic treatment creates a dramatic celestial backdrop. Aquapolis also contains a completely different Fire-type Houndoom, making this Darkness-type illustration part of a particularly strong species collection.",
        },
        {
          name: "Kingdra",
          number: "148/147",
          description:
            "Mikio Menjo’s shadowed Kingdra emerges from a field of blue light, with its illuminated outline suggesting the depths of the ocean. It opens the English Crystal sequence and offers a striking comparison with Atsuko Nishida’s more naturalistic underwater Kingdra elsewhere in the set.",
        },
        {
          name: "Nidoking",
          number: "150/147",
          description:
            "Hironobu Yoshida’s bold outlines and purple coloring give Nidoking a distinctly different appearance from the other two Crystals. The final numbered card also carries a documented English printing error in its Crystal Type Poké-Body, adding historical interest for collectors of unusual card text.",
        },
      ],
      hidden_gems: [
        {
          name: "Horsea",
          number: "84/147",
          description:
            "Hisao Nakamura depicts a sleeping Horsea using a visibly uncomfortable Shellder as a pillow. The tiny sweat drop on Shellder completes the joke. Display it beside Atsuko Nishida’s 85/147 for two radically different interpretations of the same underwater Pokémon.",
        },
        {
          name: "Hitmontop",
          number: "82/147",
          description:
            "Look beyond Tomokazu Komiya’s upside-down Hitmontop to the tiny boxing ring in the background, where Hitmonchan and Tyrogue appear. All three have Komiya illustrations in Aquapolis, and their cards also contribute data to the Punching Bags e-Reader minigame.",
        },
        {
          name: "Mr. Mime",
          number: "95b/147",
          description:
            "This version conceals two differences from 95a. Its long Dot Code supplies sound data for Construction: Melody Box, and its Energy Barrier text refers to the effect as “this ability” where 95a repeats the name Energy Barrier. The wording provides a useful identification clue without an e-Reader.",
        },
        {
          name: "Town Volunteers",
          number: "136/147",
          description:
            "Ken Sugimori illustrates volunteers caring for Squirtle, Bulbasaur, Hoothoot and Wooper. The combination of Kanto and Johto Pokémon makes this a charming snapshot of the era, particularly for collectors looking for appearances of the original starters outside their own numbered cards.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 147 printed positions expand to 151 distinct main-set cards when both versions of all four lettered positions are included. Adding 32 H-series holos and three Crystal Pokémon produces the complete 186-card numbered set.",
          "The booster-pack master set adds 151 reverse holos, bringing the total to 337 cards. A standard 360-pocket binder accommodates the entire collection with 23 spaces remaining, excluding oversized cards and other product exclusives.",
        ],
        variants: [
          "The four lettered pairs are Golduck 50a/147 and 50b/147, Drowzee 74a/147 and 74b/147, Mr. Mime 95a/147 and 95b/147, and Porygon 103a/147 and 103b/147. Check the suffix beside the collector number and the corresponding card ID beneath the artwork.",
          "All 151 main-set cards have reverse-holographic versions, including both prints of each lettered pair. Reverse holos have reflective surfaces surrounding the illustration, while regular holos feature foil within the artwork.",
          "The 32 H-series cards and three Crystal secret rares have no Aquapolis reverse-holographic counterparts. For example, reverse-holographic Umbreon is numbered 41/147, while its regular holographic counterpart is H29/H32.",
          "The English 30th Celebration Classic Collection reprint of Lugia retains 149/147. Its glittering gold border and anniversary Pikachu logo distinguish it from the original yellow-bordered Aquapolis release.",
        ],
        pull_rates: [
          {
            rarity: "Premium card",
            rate: "Approximately 1 in 27 cards, equivalent to 1 in 3 nine-card booster packs, according to the original English blister packaging. No separate official Crystal Pokémon pull rate was specified.",
          },
        ],
        pull_rates_sources: [
          {
            title:
              "Wizards of the Coast — Original Aquapolis blister packaging, reverse photograph archived by Don Diego Trading",
            url: "https://www.dondiegotrading.com/products/aquapolis-blister-pack-arcanine-art",
          },
        ],
        completion_difficulty:
          "Very high. Even the non-holographic checklist includes desirable vintage rares, particularly the Eeveelutions. The 32 holos and three Crystals account for much of the financial challenge, while the 151 reverse holos introduce a substantial sourcing challenge. Inspect raw cards under angled light for foil scratches and check the wide borders for wear from e-Reader use. Collectors prioritizing artwork can substantially reduce costs by choosing non-holographic versions.",
        suggested_goals: [
          {
            title: "Jumping Doduo",
            description:
              "Collect non-holographic Doduo 73/147 and Dodrio 46/147. Together their Dot Codes contain the complete Jumping Doduo minigame. A common and an uncommon make this an accessible introduction to the set’s interactive history.",
            difficulty: 12,
          },
          {
            title: "The eight Technical Machines",
            description:
              "Arrange the eight Cube 01 cards around Rainbow Energy 144/147 on a nine-pocket page. The coordinated designs create a visual guide to the era’s Energy types. The Cubes are uncommons, keeping acquisition relatively straightforward in non-holographic condition.",
            difficulty: 19,
          },
          {
            title: "Reassemble Dream Eater",
            description:
              "Find the non-holographic Espeon 11/147, Hypno 16/147, Jynx 18/147, Smoochum 61/147, both Drowzee prints and Mr. Mime 95a/147. These seven cards supply the complete Dream Eater minigame. Espeon and the specific lettered prints make this a moderately challenging project.",
            difficulty: 46,
          },
          {
            title: "The complete H-series",
            description:
              "Collect H1/H32 through H32/H32 to own the first separately numbered English holo collection. The defined 32-card checklist is manageable in size, but Umbreon, Houndoom, Espeon and other sought-after holos make it an expensive undertaking even with ungraded singles.",
            difficulty: 88,
          },
          {
            title: "A nine-card Crystal showcase",
            description:
              "Place Crystal Lugia in the center, surrounded by the four Aquapolis versions each of Kingdra and Nidoking. Each species has a regular rare, reverse holo, H-series holo and Crystal secret rare. The resulting page captures every major finish in the expansion, although acquiring all three Crystals makes it exceptionally demanding.",
            difficulty: 92,
          },
          {
            title: "Complete the 337-card master set",
            description:
              "Collect every numbered card and eligible reverse holo, including all eight lettered prints in both finishes. Combining the Crystal trio, 32 holos and 151 individual reverse holos creates an exceptionally difficult vintage project requiring substantial spending and patient sourcing.",
            difficulty: 99,
          },
        ],
        product_notes:
          "Aquapolis was distributed in nine-card booster packs, 36-pack booster boxes and two theme decks, Abyss and Rock Garden. Booster boxes also included one of four oversized reverse-holographic box toppers featuring Entei, Espeon, Scizor or Suicune. These belong to a separate 12-card e-Card box topper collection and are excluded from the master-set count.",
      },
      interesting_trivia: [
        {
          title: "The expansion symbol tells its origin story",
          description:
            "The city skyline inside a water droplet visually combines the themes of the two Japanese source expansions, The Town on No Map and Wind from the Sea.",
        },
        {
          title: "Nidoking received an official correction",
          description:
            "Crystal Nidoking’s English Poké-Body lists Grass, Lightning and Fire Energy. Wizards clarified that Fighting should replace Fire, matching the attack requirements and original Japanese card.",
        },
        {
          title: "Crystal Energy cannot activate Crystal Type",
          description:
            "Despite its name, Crystal Energy 146/147 is a Special Energy card. Crystal Type specifically requires an eligible basic Energy attachment, making the similarly named cards an unexpected mechanical mismatch.",
        },
        {
          title: "The Crystal cards preserve their Japanese order",
          description:
            "The small identification codes beneath the artwork run D-72 for Nidoking, D-73 for Kingdra and D-74 for Lugia. This follows their original Japanese sequence, even though the English collector numbers place Kingdra first and Nidoking last.",
        },
      ],
      collector_verdict:
        "Aquapolis rewards collectors who enjoy discovering connections between artwork, card design and Nintendo hardware. Its non-holographic rares, illustrated Trainers and e-Reader combinations offer substantial appeal beyond the expensive Crystal trio. Completionists face one of the most demanding Wizards-era checklists, but the independent holo sequence and numerous related illustrations make smaller collections especially satisfying.",
      related_expansions: [
        {
          name: "The Town on No Map",
          reason:
            "Released in Japan on March 8, 2002, this 92-card expansion supplied Aquapolis with its urban themes, Umbreon, Espeon and eight Cube Technical Machines. Its four dual-code Pokémon share their respective Japanese collector numbers, whereas the English release distinguishes them with lettered suffixes.",
        },
        {
          name: "Wind from the Sea",
          reason:
            "Released in Japan on May 24, 2002, this expansion supplied the coastal imagery and all three original Crystal Pokémon. Its 87 standard positions are followed by Nidoking 088/087, Kingdra 089/087 and Lugia 090/087, offering a direct Japanese counterpart to the English Crystal trio.",
        },
        {
          name: "Expedition Base Set",
          reason:
            "The preceding English expansion introduced the e-Card layout and Nintendo e-Reader functionality. Comparing its holographic numbering and reverse-holo structure with Aquapolis reveals how Wizards reorganized the collecting experience between releases.",
        },
        {
          name: "Skyridge",
          reason:
            "The final Wizards of the Coast expansion continued the separate 32-card holo sequence and introduced six additional Crystal Pokémon. Unlike Aquapolis, its Crystals also received reverse-holographic versions, an important distinction when planning a complete Crystal collection.",
        },
      ],
      sources: [
        {
          title:
            "Wizards of the Coast — Original Aquapolis release announcement archived by Pojo",
          url: "https://www.pojo.com/Features/Jan2003/AquapolisTCGPressRelease.htm",
        },
        {
          title: "PSA — Collecting the 2003 Pokémon Aquapolis Set",
          url: "https://www.psacard.com/articles/articleview/9721/psa-set-registry-collecting-2003-poke-mon-aquapolis-its-appeal-crystal-clear",
        },
        {
          title:
            "Bulbapedia — Aquapolis English and Japanese checklists, mechanics and card references",
          url: "https://bulbapedia.bulbagarden.net/wiki/Aquapolis_(TCG)",
        },
        {
          title:
            "TCG Collector — Aquapolis 186-card gallery and individual card details",
          url: "https://www.tcgcollector.com/sets/1114/aquapolis",
        },
      ],
      errors: null,
    },
    cardCount: 182,
    era: "e-Card",
    releaseYear: 2003,
  },
  Arceus: {
    collector_guide: {
      set_snapshot: {
        name: "Arceus",
        series: "Platinum",
        release_date: "2009-11-04",
        main_set_count: 99,
        secret_rare_count: 0,
        total_card_count: 111,
        master_set_count: 204,
        key_features: [
          "Arceus TCG Debut",
          "Nine Arceus Types",
          "Connecting Holo Patterns",
          "Pokémon LV.X",
          "Shiny Pokémon",
          "Solar Eclipse Artwork",
        ],
        summary: [
          "Platinum—Arceus closed the Platinum Series with the English TCG debut of Sinnoh's mythical creator Pokémon. Arceus appeared in all nine Pokémon types available at the time, with coordinated foil patterns that make its dedicated subset particularly rewarding to display together.",
          "Released on November 4, 2009, the expansion contains 99 conventionally numbered cards, including six Pokémon LV.X. Nine separately numbered Arceus cards and three Shiny Pokémon bring the total to 111, with no conventional secret rares. The expansion also concludes the SH-numbered Shiny Pokémon collection that began in Diamond & Pearl—Stormfront.",
        ],
        expansion_type: "Standard Expansion",
        subsets: [
          {
            name: "Arceus (AR1–AR9)",
            card_count: 9,
          },
          {
            name: "Shiny Pokémon (SH10–SH12)",
            card_count: 3,
          },
        ],
      },
      what_defines_this_set: [
        {
          title: "Nine types, one Pokémon",
          description:
            "The nine Basic Arceus cards represent Darkness, Grass, Fire, Water, Colorless, Lightning, Psychic, Fighting and Metal. Each has distinct artwork and attacks, while interconnected ripple patterns extend across their text boxes. Their numbering places the Colorless Arceus at the center of a nine-pocket binder page.",
        },
        {
          title: "An exception to the four-card rule",
          description:
            "Arceus cards explicitly permit unlimited copies in a deck. The Colorless version's Ripple Swell attack rewards having six differently typed Arceus in play by distributing up to six basic Energy cards. The mechanic gives the seemingly extravagant number of different Arceus cards a practical purpose.",
        },
        {
          title: "The closing chapter of Pokémon LV.X",
          description:
            "Arceus was the final main expansion of the original LV.X era. These cards levelled up an Active Pokémon while retaining its earlier attacks and abilities. All three Arceus LV.X cards feature Multitype, allowing them to inherit the type of the underlying Arceus.",
        },
        {
          title: "Shiny Pokémon with matching counterparts",
          description:
            "Bagon, Ponyta and Shinx complete the twelve-card SH sequence spanning four expansions. Each has a corresponding regular card in this set illustrated by the same artist. All three Shinies share Star Barrier, which removes their Weakness while they have Energy attached.",
        },
        {
          title: "A recurring solar eclipse",
          description:
            "Solar eclipses appear throughout the artwork, including on Mothim, Cherrim, Omastar and several Arceus cards. The motif connects otherwise unrelated Pokémon and echoes the eclipse featured in the contemporary film Arceus and the Jewel of Life.",
        },
      ],
      key_chase_cards: [
        {
          name: "Gengar LV.X",
          number: "97/99",
          description:
            "Shizurow's dramatically foreshortened Gengar lunges beyond the illustration frame, its red eyes and enormous grin dominating the silver-bordered card. Its Level-Down Poké-Power could strip opposing Pokémon of their LV.X cards, making it a particularly memorable counter to the era's signature mechanic.",
        },
        {
          name: "Ponyta",
          number: "SH11",
          description:
            "Kanako Eo's blue-flamed Ponyta gallops through a flower-lined woodland. Its striking coloration is reinforced by the attack Blue Fire. Display it beside Ponyta 46/99, where the same illustrator depicts its familiar orange flames against remarkably similar scenery.",
        },
        {
          name: "Shinx",
          number: "SH12",
          description:
            "Illustrator sui surrounds the golden Shinx with warm sunlight filtering through woodland. The complementary blue Shinx at 74/99 makes an especially attractive pairing. SH12 also occupies the final numbered position in the original SH collection.",
        },
        {
          name: "Arceus LV.X",
          number: "94/99",
          description:
            "Shizurow depicts Arceus surging through the card frame against a cosmic background. This is the only one of the expansion's three Arceus LV.X cards with Omniscient, allowing it to borrow attacks from every Arceus in play. It captures the entire subset's gameplay concept in one card.",
        },
        {
          name: "Charizard",
          number: "1/99",
          description:
            "Kagemaru Himeno's backlit Charizard opens the numbered set with a dramatic aerial composition. Fire Formation increases its attack damage for every Fire Pokémon on the Bench. Collectors can also complete its entire evolutionary line within the expansion using Charmander 59/99 and Charmeleon 35/99.",
        },
      ],
      hidden_gems: [
        {
          name: "Cherrim",
          number: "15/99",
          description:
            "Midori Harada depicts Cherrim in its closed Overcast Form beneath a solar eclipse. The darkened landscape, withdrawn petals and appropriately named Cloudy Sky Poké-Body make this an unusually cohesive piece of visual storytelling.",
        },
        {
          name: "Mothim",
          number: "6/99",
          description:
            "Kagemaru Himeno places Mothim against the brilliant edge of an eclipse. Look closely at the evolution portrait to find all three Burmy cloaks together. Its Cloak Party attack also searches for Burmy and Wormadam, tying the artwork and gameplay to the complete evolutionary family.",
        },
        {
          name: "Snorunt",
          number: "75/99",
          description:
            "Yuka Morii's clay Snorunt sits among rounded stones in front of a waterfall. The physical model and natural surroundings give this common remarkable depth. Cherubi 60/99 offers a second miniature nature scene by Morii within the same expansion.",
        },
        {
          name: "Ultimate Zone",
          number: "91/99",
          description:
            "Yusuke Ishikawa's Stadium depicts Energy symbols converging through a luminous space, illustrating its ability to move Energy from Benched Pokémon to an Active Arceus. Japanese promo 048/DPt-P offers an intriguing companion featuring different artwork by Kent Kanetsuna that never received an English release.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 99-card main set contains 12 traditional holographic rares, 20 non-holographic rares, 29 uncommons, 32 commons and six Pokémon LV.X. Adding AR1–AR9 and SH10–SH12 produces the complete 111-card numbered collection.",
          "The booster-exclusive master set requires another 93 reverse holos, bringing the total to 204. The official checklist confirms that the six LV.X cards and both separately numbered subsets each have only one booster-pack finish.",
          "For binder planning, the main set occupies exactly eleven nine-pocket pages. The Arceus subset fills the twelfth perfectly, leaving the three Shinies to begin a thirteenth page alongside their regular counterparts.",
        ],
        variants: [
          "Cards 1/99–12/99 exist as traditional holographic rares and reverse holos. Traditional holos concentrate the foil within the illustration, while reverse holos feature reflective card backgrounds surrounding the artwork.",
          "Cards 13/99–93/99 exist as standard non-holographic cards and reverse holos.",
          "Cards 94/99–99/99 are exclusively LV.X holos with metallic silver borders and artwork extending beyond the illustration frame.",
          "AR1–AR9 have distinctive reflective ripple patterns. SH10–SH12 have reverse-holographic finishes and feature Shiny coloration. Neither subset requires an additional parallel version.",
          "Product-exclusive finishes include Cracked Ice Charizard 1/99 and non-holographic Luxray 5/99, Swalot 9/99 and Tangrowth 10/99. These are excluded from the 204-card booster master set.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "High. Gengar LV.X represents a substantial acquisition cost, and completing all three Shinies adds another significant expense. The master set introduces a different challenge through 93 individual reverse holos whose reflective surfaces readily reveal scratches. When purchasing ungraded singles, request angled photographs of the foil and inspect the silver edges of LV.X cards for wear.",
        suggested_goals: [
          {
            title: "The solar eclipse trio",
            description:
              "Collect Mothim 6/99, Cherrim 15/99 and Omastar 23/99 to compare three illustrators' interpretations of the eclipse. One traditional holo and two ordinary rares make this an accessible introduction to the expansion's visual identity.",
            difficulty: 15,
          },
          {
            title: "The complete Burmy family",
            description:
              "Combine Burmy 56/99–58/99, Wormadam 49/99–51/99 and Mothim 6/99. The seven cards cover all three cloaks and both evolutionary branches. Six are commons or uncommons, keeping acquisition costs relatively modest.",
            difficulty: 18,
          },
          {
            title: "Nine forms of Arceus",
            description:
              "Arrange AR1–AR9 in numerical order on a nine-pocket page, with Mitsuhiro Arita's Colorless Arceus at the center. Nine individually collectible vintage holos require a meaningful budget, but each has only one eligible finish.",
            difficulty: 52,
          },
          {
            title: "Three Shiny comparison pairs",
            description:
              "Pair Bagon 52/99 with SH10, Ponyta 46/99 with SH11 and Shinx 74/99 with SH12. The regular cards are inexpensive, but acquiring all three Shiny counterparts in comparable condition makes this six-card project deceptively challenging.",
            difficulty: 62,
          },
          {
            title: "Complete the 99-card main set",
            description:
              "Collect one standard printing of every card from Charizard through Tangrowth LV.X. The six LV.X cards, particularly Gengar, account for much of the difficulty. This goal captures the final numbered lineup of the Platinum era without requiring either specialty subset.",
            difficulty: 76,
          },
          {
            title: "Complete all 111 numbered cards",
            description:
              "Add the nine Arceus cards and three Shinies to the main set. These twelve additional cards introduce substantial acquisition costs while completing the expansion's central theme and its contribution to the wider SH collection.",
            difficulty: 83,
          },
          {
            title: "204-card booster master set",
            description:
              "Acquire every eligible regular, holographic and reverse-holographic printing. Finding all 93 reverse holos in consistent condition across a 2009 expansion adds considerable sourcing time, particularly for popular Pokémon and overlooked Trainer cards.",
            difficulty: 90,
          },
        ],
        product_notes:
          "Arceus received conventional booster packs and booster boxes alongside the Flamemaster and Stormshaper theme decks. Flamemaster features Fire-type Arceus, while Stormshaper features Lightning-type Arceus. The decks also introduced exclusive non-holographic versions of certain regular holo rares. Collectors pursuing booster-only completion should distinguish these from the standard pack releases and exclude prerelease, League and Black Star promotional cards.",
      },
      interesting_trivia: [
        {
          title: "Nine Arceus, eight illustrators",
          description:
            "Wataru Kawahara illustrated both Fire-type AR3 and Lightning-type AR6. Each of the remaining seven Arceus cards has a different illustrator.",
        },
        {
          title: "Two complete illustrator-led evolution lines",
          description:
            "Mitsuhiro Arita illustrated Gastly 64/99, Haunter 42/99 and Gengar 17/99. Kouki Saitou illustrated Treecko 79/99, Grovyle 39/99 and Sceptile 31/99. Both lines originated in Japanese Arceus LV.X decks.",
        },
        {
          title: "Three LV.X cards with the same name",
          description:
            "Arceus LV.X 94/99, 95/99 and 96/99 all have 120 HP and Multitype. Their distinguishing features are Omniscient, Meteor Blast and Psychic Bolt respectively, making the card number particularly important when buying singles.",
        },
        {
          title: "Arceus shared its packaging artist with its centerpiece",
          description:
            "Mitsuhiro Arita illustrated the English expansion's packaging as well as AR5, the Colorless Arceus positioned at the center of the nine-card subset.",
        },
      ],
      collector_verdict:
        "Arceus offers an unusually satisfying collection for Sinnoh enthusiasts because its nine-card centerpiece combines visual continuity, mechanical depth and a significant Pokémon debut. Art-focused collectors can explore the eclipse motif and coordinated evolution lines without committing to expensive chase cards. Completionists face a substantially greater challenge, particularly when pursuing Gengar LV.X, the Shiny trio and consistently clean reverse holos.",
      related_expansions: [
        {
          name: "Advent of Arceus",
          reason:
            "The 90-card Japanese source expansion launched on July 8, 2009. It contains five of the nine Basic Arceus designs and one Arceus LV.X. The remaining four Basic designs and two LV.X cards originated in Japan's Grass & Fire and Lightning & Psychic decks, making all three products relevant to Japanese counterpart collectors.",
        },
        {
          name: "Platinum—Supreme Victors",
          reason:
            "Milotic SH7, Relicanth SH8 and Yanma SH9 immediately precede the Arceus Shiny trio. France also received AR1–AR9 within its version of Supreme Victors because Arceus never received a standalone French expansion.",
        },
        {
          name: "Diamond & Pearl—Stormfront",
          reason:
            "Stormfront introduced the SH numbering sequence with Drifloon SH1, Duskull SH2 and Voltorb SH3. Together with Platinum, Supreme Victors and Arceus, it forms a twelve-card Shiny collection spanning two TCG series.",
        },
        {
          name: "Platinum—Rising Rivals",
          reason:
            "Its RT1–RT6 subset combines five appliance forms of Rotom with the Trainer card Charon's Choice. Collectors interested in separately numbered groups exploring one Pokémon's transformations will find it a natural companion to the Arceus subset.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon — Platinum Arceus Official Checklist and Foil Variants",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/pl4_web_cardlist_en.pdf",
        },
        {
          title: "Pokémon — Platinum Arceus Card-Dex and Illustrator Credits",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/Arceus.pdf",
        },
        {
          title: "Pokémon — Platinum Arceus Rulebook and Production Credits",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/rulebooks/Arceus_Rulebook.pdf",
        },
        {
          title: "Pokémon France — Supreme Victors Checklist Including AR1–AR9",
          url: "https://assets.pokemon.com/assets/cms2-fr-fr/pdf/trading-card-game/checklist/pl3_web_cardlist_fr.pdf",
        },
      ],
      errors: null,
    },
    cardCount: 111,
    era: "Platinum",
    releaseYear: 2009,
  },
  "Ash vs Team Rocket Deck Kit (JP Exclusive)": {
    collector_guide: {
      set_snapshot: {
        name: "Ash vs Team Rocket Deck Kit (JP Exclusive)",
        series: "Sun & Moon",
        release_date: "2017-04-21",
        main_set_count: 26,
        secret_rare_count: 0,
        total_card_count: 26,
        master_set_count: 26,
        key_features: [
          "Ash's Pikachu-GX",
          "Team Rocket's Mimikyu-GX",
          "Anime Illustrations",
          "Deck-Specific Symbols",
          "Japanese Exclusive",
          "Fixed Deck Contents",
        ],
        summary: [
          "The Ash vs Team Rocket Deck Kit brings the rivalry from Pokémon the Series: Sun & Moon into the Japanese TCG through two opposing 30-card decks. Original anime-style illustrations capture Ash's adventures in Alola, including encounters with his classmates' Pokémon and Team Rocket's increasingly chaotic exploits.",
          "Released on April 21, 2017, the kit contains 26 numbered cards and no secret rares. Two exclusive Pokémon-GX headline the release, while distinctive Pikachu and Team Rocket symbols identify each deck's cards. Its appeal extends well beyond the GX pair, with several ordinary Pokémon cards featuring character interactions unavailable in English.",
        ],
        expansion_type: "Preconstructed Deck Kit",
        subsets: [],
      },
      what_defines_this_set: [
        {
          title: "The Alola anime in card form",
          description:
            "Specially drawn illustrations recreate scenes from the animated series, with contributions from artists including Satoshi Nakano, Shuhei Yasuda and Daiki Tomiyasu. Familiar expressions, costumes and character interactions give the collection a visual identity distinct from contemporary Sun & Moon booster expansions.",
        },
        {
          title: "Two opposing teams sharing one checklist",
          description:
            "A yellow Pikachu silhouette identifies Ash's cards, while a red R identifies Team Rocket's. These symbols appear even on Trainer and Basic Energy cards. Each side features nine distinct Pokémon, making the two teams particularly well suited to facing nine-pocket binder pages.",
        },
        {
          title: "Character relationships expressed through gameplay",
          description:
            "The two exclusive Supporters reflect their characters' personalities. Ash's Friendship rewards having his partner Pokémon in play with additional card draws, while Team Rocket's Harassment disrupts both players by making them shuffle their hands into their decks and draw five cards.",
        },
      ],
      key_chase_cards: [
        {
          name: "Ash's Pikachu-GX",
          number: "005/026",
          description:
            "Satoshi Nakano depicts Pikachu surrounded by electricity, with Ash commanding it from behind. Quick Attack, Electro Ball and the 200-damage Thunderbolt-GX recreate familiar anime attacks. The explicit connection to Ash in the card's name makes this a particularly distinctive addition to a Pikachu collection.",
        },
        {
          name: "Team Rocket's Mimikyu-GX",
          number: "010/026",
          description:
            "Shuhei Yasuda's illustration surrounds Mimikyu with dark, slashing energy while Jessie, James and Meowth watch from the background. Its Disguise-GX attack deals 100 damage and protects Mimikyu from opposing attacks during the following turn, echoing its signature ability in the video games.",
        },
        {
          name: "Rowlet",
          number: "001/026",
          description:
            "Daiki Tomiyasu captures Rowlet peeking out of Ash's backpack, one of its most recognizable habits from the Alola anime. The intimate composition and prominent appearance of Ash make this an unusually character-rich opening card for a numbered set.",
        },
        {
          name: "Ash's Friendship",
          number: "025/026",
          description:
            "An uncommon opportunity to collect Ash himself as a named Supporter. The card draws two cards and another two when Ash's Pikachu-GX is in play, creating a direct mechanical connection between the two cards that makes them especially rewarding to display together.",
        },
        {
          name: "Team Rocket's Harassment",
          number: "026/026",
          description:
            "Jessie and James stand back-to-back, with James holding a blue rose. Satoshi Nakano's composition captures the theatrical confidence of their anime introductions. It closes the numbered checklist and forms a natural counterpart to Ash's Friendship.",
        },
      ],
      hidden_gems: [
        {
          name: "Togedemaru",
          number: "006/026",
          description:
            "Shuhei Yasuda illustrates an exuberant Togedemaru sprawled across a visibly overwhelmed Pikachu. The prominent Pikachu cameo makes this an easy card to miss when building a collection through card-name searches alone.",
        },
        {
          name: "Tauros",
          number: "014/026",
          description:
            "Ash desperately clings to a charging Tauros while Pikachu hangs on behind him. The illustration captures Alola's Ride Pokémon culture and offers another substantial Pikachu appearance outside a Pikachu-named card.",
        },
        {
          name: "Bewear",
          number: "018/026",
          description:
            "Bewear carries Jessie, James, Meowth and Wobbuffet away together through the forest. This illustration preserves one of the Sun & Moon anime's recurring jokes, making it a particularly memorable group portrait for Team Rocket collectors.",
        },
        {
          name: "Mareanie",
          number: "002/026",
          description:
            "A cheerful Mareanie appears beside a dramatically discolored James, capturing the comedy of its poisonous displays of affection. Satoshi Nakano turns a relatively ordinary Basic Pokémon card into a recognizable scene from James's relationship with his Alolan partner.",
        },
      ],
      collecting_notes: {
        summary: [
          "The numbered checklist comprises 18 Pokémon, six Items and two Supporters. All 26 positions are included in a single complete kit, with no secret rares or additional booster-pack variants. The main, total and master counts therefore remain 26 under the stated counting rules.",
          "The official Japanese card database lists 32 distinct entries. These comprise the 26 numbered positions, two additional deck-symbol variations and four unnumbered Basic Energy cards. Collectors seeking every physical printing should use this expanded 32-card checklist.",
          "Reconstructing both original decks requires 60 physical cards, including duplicates and 24 Basic Energy cards. A complete collection of individual designs and a complete playable product are therefore separate collecting goals.",
        ],
        variants: [
          "Switch 022/026 exists with either Ash's yellow Pikachu silhouette or Team Rocket's red R. Both versions share the same illustration and collector number.",
          "Poké Ball 024/026 also exists with both deck symbols. Check the lower-right corner of the card's text area when purchasing singles.",
          "The four unnumbered Basic Energy cards carry corresponding deck symbols. Lightning and Fighting belong to Ash, while Water and Psychic belong to Team Rocket.",
          "Ash's Pikachu-GX and Team Rocket's Mimikyu-GX are holographic cards. There is no randomized reverse-holo parallel set.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Moderately challenging to complete through ungraded singles. Every original kit contained the same cards, eliminating randomized acquisition. However, its Japanese distribution, the cost of the two GX cards and collector interest in anime illustrations make completion more demanding than the small checklist suggests. Identifying both versions of the shared Items adds another practical challenge.",
        suggested_goals: [
          {
            title: "Collect both deck symbols",
            description:
              "Acquire both versions of Switch and Poké Ball. These four cards illustrate the kit's distinctive presentation at relatively modest cost. The principal difficulty is finding sellers who photograph or identify the correct symbol.",
            difficulty: 19,
          },
          {
            title: "Team Rocket's anime adventures",
            description:
              "Collect Mareanie, Wobbuffet, Meowth and Bewear. Together they capture the group's personalities and recurring comedy. Four non-GX singles keep the checklist manageable, although the character-rich artwork attracts collectors beyond those completing the set.",
            difficulty: 35,
          },
          {
            title: "Ash and Team Rocket's signature quartet",
            description:
              "Pair both Pokémon-GX with Ash's Friendship and Team Rocket's Harassment. These four cards express the central rivalry through their names, illustrations and effects. The small checklist is offset by the considerable acquisition cost of the two exclusive GX cards.",
            difficulty: 52,
          },
          {
            title: "Complete the numbered SMD set",
            description:
              "Collect one copy of every position from 001/026 through 026/026. This captures all 18 Pokémon and eight Trainers. The absence of secret rares helps, although sourcing the GX pair, desirable anime cards and less frequently listed Trainer singles makes this a substantial project.",
            difficulty: 63,
          },
          {
            title: "Complete all 32 distinct printings",
            description:
              "Expand the numbered collection with the second versions of Switch and Poké Ball and all four deck-marked Basic Energy cards. The additional expense can be modest, but identifying the exact printings and locating matching Energy cards requires greater patience and attention to listing photographs.",
            difficulty: 68,
          },
        ],
        product_notes:
          "The original kit retailed for ¥1,650 before tax and contained two fixed 30-card decks, two GX markers, damage counters, condition markers, an anime-illustrated playmat, a Rotom Pokédex coin, instructions and a player's guide. No booster packs or booster boxes were produced for this release. When purchasing an opened kit, check the accessories and duplicate card quantities separately.",
      },
      interesting_trivia: [
        {
          title: "An additional Litten was distributed separately",
          description:
            "Beginning April 21, 2017, participating Japanese Pokémon Centers, Pokémon Stores and Pokémon Center Online offered Litten 059/SM-P with qualifying kit purchases while supplies lasted. Its artwork shows Ash approaching Litten in the rain. The card belongs to the SM-P promotional series and falls outside the numbered kit.",
        },
        {
          title: "The two GX cards are remarkably symmetrical",
          description:
            "Both featured Pokémon-GX are Basic Pokémon with 170 HP. Pikachu's Thunderbolt-GX delivers 200 damage at the cost of all its attached Energy, while Mimikyu's Disguise-GX exchanges immediate damage for protection during the following turn.",
        },
        {
          title: "Two artists, four very different Pikachu appearances",
          description:
            "Satoshi Nakano illustrated Ash's Pikachu-GX, while Shuhei Yasuda illustrated both Togedemaru and Tauros, each featuring Pikachu in a comedic situation. Yasuda also illustrated Team Rocket's Mimikyu-GX, whose disguise imitates Pikachu's appearance.",
        },
        {
          title: "Lycanroc received a Pokémon Center reprint",
          description:
            "The artwork from Lycanroc 012/026 reappeared on Japanese promotional card 115/SM-P. The promotional printing carries a circular Pokémon Center logo at the lower-right edge of the illustration, offering a distinctive companion piece for variant collectors.",
        },
      ],
      collector_verdict:
        "Ash vs Team Rocket is especially rewarding for collectors who grew up with the anime or specialize in Pikachu, Mimikyu and Team Rocket memorabilia. Its greatest strength is the storytelling found throughout the ordinary Pokémon and Supporter cards. Fixed contents and a compact checklist make completion straightforward to plan, although the most desirable singles can make a full collection expensive. Budget-conscious collectors can build a coherent display around selected character interactions or the distinctive deck symbols.",
      related_expansions: [
        {
          name: "SM-P Promotional Cards",
          reason:
            "The strongest direct connection comes from the separately distributed Litten 059/SM-P and the Pokémon Center-stamped Lycanroc 115/SM-P. Both extend the collecting experience while retaining their own promotional numbering.",
        },
        {
          name: "Sun & Moon—Burning Shadows",
          reason:
            "English Lycanroc 76/147 shares the Japanese kit's Lycanroc attacks, HP and illustrator, Masakazu Fukuda, but uses different artwork. The comparison illustrates how individual cards crossed into English releases while the kit's two named Pokémon-GX and exclusive Supporters remained unavailable in English.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon Card Game Japan — Official Ash vs Team Rocket product overview",
          url: "https://www.pokemon-card.com/products/sm/smd.html",
        },
        {
          title:
            "Pokémon Card Game Japan — Complete SMD card gallery and variants",
          url: "https://www.pokemon-card.com/card-search/index.php?mode=statuslist&pg=516",
        },
        {
          title:
            "Pokémon Card Game Japan — Litten promotional distribution announcement",
          url: "https://www.pokemon-card.com/info/2017/20170414_000690.html",
        },
        {
          title:
            "The Pokémon Company International — Burning Shadows Lycanroc 76/147",
          url: "https://www.pokemon.com/us/pokemon-tcg/pokemon-cards/sm-series/sm3/76/",
        },
      ],
      errors: null,
    },
    cardCount: 26,
    era: "Sun & Moon",
    releaseYear: 2017,
  },
  "Base Set": {
    collector_guide: {
      set_snapshot: {
        name: "Base Set",
        series: "Original Series",
        release_date: "1999-01-09",
        main_set_count: 102,
        secret_rare_count: 0,
        total_card_count: 102,
        master_set_count: null,
        key_features: [
          "Original Kanto Pokémon",
          "1st Edition",
          "Shadowless",
          "16 Holo Rares",
          "Pokémon Powers",
          "Red Cheeks Pikachu",
        ],
        summary: [
          "Base Set introduced the Pokémon Trading Card Game to North America through Wizards of the Coast, translating the original Kanto adventure into collectible cards. Its yellow borders, holographic artwork and distinctive early printings established a visual identity that remains central to vintage Pokémon collecting. Just four illustrators contributed to its entire checklist.",
          "Released on January 9, 1999, the English expansion contains 102 numbered cards, including 16 holographic rares and no secret rares. Pokémon Powers, evolutionary chains and Energy management formed the foundations of gameplay, while multiple printings created collecting opportunities extending well beyond the numbered set.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The original English card design",
          description:
            "Base Set established the familiar yellow border, illustrated character window and rarity symbols used throughout the early English expansions. It carries no expansion symbol, making the printed denominator of 102 particularly useful when identifying cards alongside later reprints.",
        },
        {
          title: "Four artists shaped an entire generation",
          description:
            "Ken Sugimori illustrated 44 cards, Keiji Kinebuchi 38, Mitsuhiro Arita 19 and Tomoaki Imakuni one. Their contrasting approaches range from traditional character illustrations and atmospheric landscapes to early computer-generated imagery. The small creative team makes collecting an illustrator's complete contribution unusually manageable.",
        },
        {
          title: "Pokémon Powers established enduring strategies",
          description:
            "Pokémon Powers allowed certain Pokémon to influence play independently of attacking, including from the Bench. Alakazam's Damage Swap could redistribute damage across teammates, making Chansey's unusually generous 120 HP a strategic resource. Collecting these combinations reveals how the original cards were designed to work together.",
        },
        {
          title: "An unusually powerful Trainer lineup",
          description:
            "The original rules permitted multiple Trainer cards per turn. Professor Oak replaced an entire hand with seven cards, while Computer Search could retrieve any card from the deck. These effects explain why seemingly ordinary Trainer cards occupy such an important place in the game's competitive history.",
        },
        {
          title: "A compact holographic checklist",
          description:
            "The first 16 numbered positions are reserved for holographic Pokémon. The remaining rares comprise six non-holographic Pokémon and ten Trainers. Unlike Jungle and Fossil, Base Set did not assign separate numbers to non-holographic versions of its holo rares.",
        },
      ],
      key_chase_cards: [
        {
          name: "Charizard",
          number: "4/102",
          description:
            "Mitsuhiro Arita's roaring Charizard, framed by outstretched wings and fiery holographic highlights, became the defining image of the English game's launch. Its 120 HP and 100-damage Fire Spin reinforced that impression of extraordinary power. The stamped 1st Edition printing remains the centerpiece of many vintage collections.",
        },
        {
          name: "Blastoise",
          number: "2/102",
          description:
            "Ken Sugimori's cannon-equipped Blastoise combines the familiarity of Pokémon Blue's mascot with genuine competitive importance. Rain Dance allowed repeated Water Energy attachments to Water Pokémon, bypassing the usual once-per-turn restriction and establishing one of the earliest recognizable deck strategies.",
        },
        {
          name: "Venusaur",
          number: "15/102",
          description:
            "Arita's low, imposing composition contrasts Venusaur's enormous orange flower against a deep green holographic background. Its Energy Trans power could repeatedly redistribute Grass Energy, enabling clever combinations with healing cards. It completes the original trio of fully evolved Kanto starters.",
        },
        {
          name: "Pikachu",
          number: "58/102",
          description:
            "Arita's round-bodied Pikachu standing in a sunlit forest captures the character's early design. Red-cheeked and yellow-cheeked versions exist within both 1st Edition and Shadowless printings, turning an otherwise common card into one of the most recognizable variant pursuits in Pokémon collecting.",
        },
      ],
      hidden_gems: [
        {
          name: "Porygon",
          number: "39/102",
          description:
            "Tomoaki Imakuni's sole illustration in Base Set places the polygonal Pokémon among angular mountains and geometric trees. The deliberately digital landscape complements Porygon's artificial origins, making this uncommon an especially interesting example of early computer-generated Pokémon artwork.",
        },
        {
          name: "Impostor Professor Oak",
          number: "73/102",
          description:
            "Display this rare Trainer beside Professor Oak 88/102. Ken Sugimori reverses the direction of Oak's shadow and replaces his serious expression with a sinister grin. The effects mirror each other too, with the impostor forcing the opponent to refresh their hand.",
        },
        {
          name: "Clefairy Doll",
          number: "70/102",
          description:
            "Keiji Kinebuchi's brightly colored toy is a Trainer with 10 HP that enters play as a Basic Pokémon and yields no Prize when Knocked Out. Its unusual design translates the distracting Poké Doll item from the original video games into a disposable defensive substitute.",
        },
        {
          name: "Vulpix",
          number: "68/102",
          description:
            "Earlier English printings display the reversed wording 'HP 50' in the upper-right corner. The later 1999–2000 printing corrects this to '50 HP.' Collecting both provides an accessible demonstration of how the set evolved during production.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 102-card checklist comprises 69 Pokémon, 26 Trainers and seven Energy cards. By rarity, it contains 16 holo rares, 16 non-holo rares, 32 uncommons, 32 commons and six basic Energy cards.",
          "The main and complete numbered sets both contain 102 cards. There are no secret rares, separately numbered subsets or reverse holos. Machamp 8/102 occupies a numbered position despite being distributed exclusively through starter products.",
          "A broader master-set total depends on which printing differences and recurring production variants qualify. PSA's complete 1st Edition checklist recognizes 103 entries by including both Pikachu cheek colors. Collectors pursuing every English printing should establish their variant boundaries before purchasing duplicates.",
        ],
        variants: [
          "1st Edition — Look for the circular EDITION 1 stamp below the artwork on Pokémon cards, near the bottom left on Trainers or at the top right on Energy cards. Standard English 1st Edition Pokémon have no drop shadow beside the illustration.",
          "Shadowless — These early unstamped cards retain the thinner HP lettering and lack the dark shadow along the right edge of the illustration frame. They represent a distinct collecting category between 1st Edition and conventional Unlimited cards.",
          "Unlimited — The familiar later printing features a noticeable illustration-frame shadow and thicker HP lettering. Its greater availability makes it the most practical starting point for a complete vintage binder.",
          "1999–2000 Unlimited — Often called the fourth print, this version carries an updated Wizards copyright date along the bottom. It also includes corrected text on certain cards, notably Vulpix.",
          "Pikachu cheek colors — Both red and yellow cheeks occur on 1st Edition and Shadowless Pikachu. Conventional Unlimited copies have yellow cheeks.",
          "Machamp exception — Both shadowless and shadowed starter-set Machamp holos carry the 1st Edition stamp. The stamp alone therefore cannot establish which printing you own. The later Cosmos holofoil version is a separate product exclusive.",
          "Production errors — Recognized examples include Shadowless Ninetales missing the 80 damage from Fire Blast and Wartortle displaying itself in its evolution box. These are specialist additions whose inclusion substantially increases completion difficulty.",
        ],
        pull_rates: [
          {
            rarity: "Holo Rare",
            rate: "Approximately 1 in 3 booster packs. Wizards of the Coast published odds of roughly 1 holographic card per 33 cards, with 11 cards per booster. Individual packs and boxes can vary.",
          },
        ],
        pull_rates_sources: [
          {
            title:
              "Wizards of the Coast — Original Booster Pack Contents and Holographic Odds",
            url: "https://web.archive.org/web/19991128072255/http://www.wizards.com:80/pokemon/Booster.asp",
          },
        ],
        completion_difficulty:
          "Moderately challenging for an Unlimited collection and exceptionally difficult for a complete 1st Edition collection. Charizard, Blastoise and Venusaur account for much of the acquisition burden. Holographic scratches, edge whitening and surface wear make consistently clean copies considerably harder to assemble. Accepting lightly played singles can make a substantial difference.",
        suggested_goals: [
          {
            title: "Four illustrators in nine consecutive cards",
            description:
              "Collect Unlimited cards 39/102 through 47/102, from Porygon to Diglett. These nine cards fill a standard binder page and represent all four Base Set illustrators. Every card is common or uncommon, keeping acquisition costs and scarcity relatively low.",
            difficulty: 12,
          },
          {
            title: "The original five deck holos",
            description:
              "Collect Gyarados, Hitmonchan, Machamp, Mewtwo and Ninetales, representing the four original theme decks and the 2-Player Starter Set. Their distribution through preconstructed products makes this an approachable vintage holo collection, although finding five attractive surfaces requires patience.",
            difficulty: 32,
          },
          {
            title: "The three complete starter families",
            description:
              "Build a nine-card page featuring Bulbasaur, Charmander and Squirtle alongside their respective evolutions. Six common and uncommon cards make the project easy to begin, while the three iconic Unlimited holographic final evolutions create a substantial financial hurdle.",
            difficulty: 58,
          },
          {
            title: "Complete Unlimited Base Set",
            description:
              "Assemble all 102 numbered positions using conventional Unlimited cards and the corresponding shadowed, stamped Machamp. Most supporting cards are readily obtainable, but completing all 16 holos in comparable condition requires a meaningful budget and careful selection.",
            difficulty: 69,
          },
          {
            title: "Complete 1st Edition with both Pikachu variants",
            description:
              "Follow the 103-entry PSA checklist, including both cheek colors and the shadowless starter-set Machamp. The limited availability of authentic early holos, especially Charizard, creates an exceptional challenge even when buying ungraded copies and accepting moderate wear.",
            difficulty: 96,
          },
        ],
        product_notes:
          "The original product range included 11-card boosters, 36-pack booster boxes, the 2-Player Starter Set and four 60-card theme decks named Blackout, Brushfire, Overgrowth and Zap! Machamp was unavailable in ordinary Base Set boosters, so opening packs alone could never complete the numbered checklist. Loose vintage boosters can also be weighed, making singles a more predictable route to completion.",
      },
      interesting_trivia: [
        {
          title: "Charizard was equally rare by design",
          description:
            "Wizards of the Coast's 1999 FAQ explained that holographic cards were equally rare, while acknowledging that popularity made certain cards harder to obtain through trading. Charizard's extraordinary collector demand illustrates that distinction.",
        },
        {
          title: "The Ghost Stamp Pikachu",
          description:
            "Some Pikachu cards distributed through early Zap! theme decks received only part of the 1st Edition stamp. Collectors call these distinctive incomplete impressions Ghost Stamps.",
        },
        {
          title: "Alakazam came first for a reason",
          description:
            "The English checklist groups cards by category and rarity, then alphabetically within those groups. Alakazam occupies 1/102 because it comes first alphabetically among the holographic Pokémon. Bulbasaur, the first Pokémon in the Pokédex, appears at 44/102.",
        },
        {
          title: "Pikachu arrived on four wheels",
          description:
            "Wizards of the Coast's January 1999 launch celebrations included three Volkswagen Beetles customized to resemble Pikachu, collectively called the Pokémon Patrol.",
        },
      ],
      collector_verdict:
        "Base Set has exceptional appeal for collectors interested in Pokémon's early artwork, competitive history and printing variations. Its compact checklist makes an Unlimited binder a realistic long-term project, although the three fully evolved starters create a significant cost barrier. Budget-conscious collectors can capture much of the set's artistic identity through inexpensive commons and uncommons, while specialist collectors have decades of documented printing differences to explore.",
      related_expansions: [
        {
          name: "Expansion Pack (Japanese Base Set)",
          reason:
            "Released on October 20, 1996, this 102-card Japanese expansion supplied the original English set's designs. Early Japanese No Rarity cards lack rarity symbols, offering a different approach to collecting the earliest printings. Japanese cards also follow a different ordering system.",
        },
        {
          name: "Jungle",
          reason:
            "The next English expansion introduced Pokémon missing from Base Set, including Butterfree and Pidgeot, completing two existing evolutionary families. Its separately numbered holographic and non-holographic rares demonstrate how quickly the original collecting format changed.",
        },
        {
          name: "Fossil",
          reason:
            "Fossil supplies several missing Kanto evolutions, including Dragonite and Gengar, which complete the Dratini and Gastly families begun in Base Set. Together with Jungle, it extends a vintage collection across the original 150 non-mythical Pokémon.",
        },
        {
          name: "Base Set 2",
          reason:
            "This 130-card English reprint expansion combines selections from Base Set and Jungle with a distinctive expansion symbol and Cosmos holofoil. Eight original Base Set cards were omitted, including Machamp, Porygon and Clefairy Doll, making it an interesting comparison for collectors studying early reprints.",
        },
      ],
      sources: [
        {
          title:
            "Wizards of the Coast — Original North American Launch Announcement",
          url: "https://web.archive.org/web/19990508204418/http://www.wizards.com:80/Corporate_Info/News_Releases/Other/Pokemon.html",
        },
        {
          title: "Wizards of the Coast — 1999 Pokémon Trading Card Game FAQ",
          url: "https://web.archive.org/web/19991128144500/http://www.wizards.com:80/pokemon/faq.asp",
        },
        {
          title: "PSA Set Registry — Complete 1st Edition Base Set Checklist",
          url: "https://www.psacard.com/psasetregistry/tcg/english-company-sets/1999-pokemon-base-set-complete-1st-edition/composition/7782",
        },
        {
          title: "CGC Grading — Pokémon Base Set Printing Variants and Errors",
          url: "https://www.cgcgrading.com/news/articles/pokemon-variants-LVgyPfC5KQ5dcQeg14B5I/",
        },
      ],
      errors: null,
    },
    cardCount: 102,
    era: "Base",
    releaseYear: 1999,
  },
  "Base Set (Shadowless)": {
    collector_guide: {
      set_snapshot: {
        name: "Base Set (Shadowless)",
        series: "Original Series",
        release_date: null,
        main_set_count: 102,
        secret_rare_count: 0,
        total_card_count: 102,
        master_set_count: null,
        key_features: [
          "Shadowless Borders",
          "Original 151 Pokémon Era",
          "16 Holographic Rares",
          "Red & Yellow Cheeks Pikachu",
          "Pokémon Powers",
          "Kanto Starter Evolutions",
        ],
        summary: [
          "Shadowless is the collector designation for an early English printing of Base Set, the expansion that introduced the Pokémon Trading Card Game to North America in 1999. Published by Wizards of the Coast, these cards retain the distinctive artwork frames and thinner typography associated with First Edition, generally without its identifying stamp.",
          "The original English Base Set launched on January 9, 1999. A separate release date for the Shadowless printing remains unverified. Its 102 numbered cards include 16 holographic rares, no secret rares and the original Pokémon Powers, which established some of the game's earliest strategic archetypes.",
        ],
        expansion_type: "Standard Expansion",
        subsets: [],
      },
      what_defines_this_set: [
        {
          title: "The original English card design",
          description:
            "Shadowless Pokémon cards lack the dark drop shadow along the right edge of the illustration frame. Their thinner HP lettering and attack text further distinguish them from later Unlimited copies. These details preserve the original English design and allow collectors to study how Wizards of the Coast refined the game's presentation.",
        },
        {
          title: "An English-exclusive printing distinction",
          description:
            "The Shadowless classification is specific to English Base Set. Other languages generally received First Edition cards using the later shadowed layout. This makes Shadowless particularly interesting to collectors documenting regional differences and the early international production of Pokémon cards.",
        },
        {
          title: "A remarkably small group of illustrators",
          description:
            "Mitsuhiro Arita, Ken Sugimori, Keiji Kinebuchi and Tomoaki Imakuni account for the set's artwork. Their contrasting approaches range from expressive natural environments and character portraits to early computer-generated imagery. The limited artist roster gives the expansion a recognizable visual identity and makes illustrator-based collecting especially rewarding.",
        },
        {
          title: "The foundations of competitive Pokémon",
          description:
            "Pokémon Powers introduced repeatable effects that could move Energy, redistribute damage or accelerate Energy attachment. Trainer cards such as Professor Oak and Bill provided powerful draw effects. Collecting these cards together reveals how early decks developed around interactions between individual cards rather than attack damage alone.",
        },
        {
          title: "A single, clearly structured checklist",
          description:
            "The set contains 16 holographic rares, 16 non-holographic rares, 32 uncommons, 32 commons and six basic Energy cards. There are no reverse holos or separately numbered subsets. The English numbering groups cards by category and rarity, placing all 16 holographics together at the beginning of the checklist.",
        },
      ],
      key_chase_cards: [
        {
          name: "Charizard",
          number: "4/102",
          description:
            "Mitsuhiro Arita's fire-breathing Charizard remains the defining image of early English Pokémon collecting. The explosive background, outstretched wings and holographic finish complement its formidable 120 HP and 100-damage Fire Spin. Arita also illustrated Charmander and Charmeleon, making the complete evolution line an unusually cohesive three-card display.",
        },
        {
          name: "Blastoise",
          number: "2/102",
          description:
            "Ken Sugimori's cannon-bearing Blastoise combines an instantly recognizable character portrait with genuine competitive history. Rain Dance allowed players to attach multiple Water Energy cards to Water Pokémon during a single turn, overcoming one of the game's fundamental restrictions and establishing an influential early deck strategy.",
        },
        {
          name: "Venusaur",
          number: "15/102",
          description:
            "Arita's low, imposing composition lets Venusaur's enormous flower dominate the holographic artwork. Its Energy Trans power allowed Grass Energy to move freely between Pokémon, enabling combinations with healing cards. Together with Charizard and Blastoise, it completes the original Kanto starter trio, whose Base Set designs were revisited in Pokémon Trading Card Game Classic.",
        },
        {
          name: "Pikachu",
          number: "58/102",
          description:
            "The red-cheeked version of Arita's original Pikachu is among the most recognizable non-holographic variations in Pokémon collecting. Both red and yellow cheeks exist in Shadowless, while regular Unlimited copies feature yellow cheeks. Displaying the two together captures a significant artwork revision without needing another numbered card.",
        },
        {
          name: "Alakazam",
          number: "1/102",
          description:
            "The first numbered card in the English Pokémon TCG features Ken Sugimori's Alakazam. Its Damage Swap power allowed players to redistribute damage counters between their Pokémon, creating defensive strategies involving high-HP Pokémon and healing Trainers. Its checklist position and gameplay significance give it particular appeal beyond the starter trio.",
        },
      ],
      hidden_gems: [
        {
          name: "Porygon",
          number: "39/102",
          description:
            "The only Base Set card illustrated by Tomoaki Imakuni. Its angular Pokémon, geometric trees and triangular mountains create an entire environment that mirrors Porygon's digital construction. Neither attack deals damage, with Conversion 1 and Conversion 2 instead manipulating Weakness and Resistance.",
        },
        {
          name: "Clefairy Doll",
          number: "70/102",
          description:
            "Keiji Kinebuchi's computer-rendered toy is a Trainer card with 10 HP that enters play as a Basic Pokémon. Its defeat does not award the opponent a Prize. Pairing it with holographic Clefairy illustrates how the original game translated a familiar video-game item into an unusual defensive mechanic.",
        },
        {
          name: "Pokémon Center",
          number: "85/102",
          description:
            "The artwork depicts three Poké Balls on a futuristic healing platform. Its effect removes damage from your Pokémon at the cost of their attached Energy. Combining it with Venusaur's Energy Trans allows players to move Grass Energy away from damaged Pokémon before healing them, making this understated Trainer a particularly meaningful companion card.",
        },
        {
          name: "Bulbasaur",
          number: "44/102",
          description:
            "Arita surrounds Bulbasaur with flowers and dense vegetation, creating a miniature habitat that stands apart from the simpler character portraits elsewhere in the set. Examine the biography underneath the artwork for an early printing quirk that labels its 15-pound weight as a second length measurement.",
        },
      ],
      collecting_notes: {
        summary: [
          "The numbered checklist consists of 69 Pokémon, 26 Trainers and seven Energy cards. A complete one-per-number collection contains 102 cards, including the specially distributed Machamp at 8/102.",
          "PSA's Shadowless registry recognizes 103 entries because it includes both Pikachu cheek colors and the stamped Shadowless Machamp. This is a useful collector benchmark. A definitive master-set count restricted to confirmed booster-pack variants cannot be established from the available official documentation.",
          "For ungraded singles, request photographs under angled lighting to reveal holographic scratches, surface impressions and creases that straight-on photographs can conceal. Check the reverse for edge whitening and establish a consistent condition target before purchasing the most expensive cards.",
        ],
        variants: [
          "Shadowless Pokémon cards have no drop shadow along the right side of the artwork, thinner HP lettering and generally no First Edition stamp.",
          "First Edition English Base Set cards share the shadowless design but carry a First Edition stamp. On Pokémon cards, this appears beneath the illustration on the left.",
          "For Trainer and Energy cards, inspect the Nintendo copyright sequence. Shadowless copies include 1995, 96, 98, 99, while regular Unlimited copies omit the final 99 from that sequence. Check for the absence of a First Edition stamp as well.",
          "Pikachu 58/102 exists with red or yellow cheeks. Both are recognized Shadowless variations. Gold-stamped E3 promotional copies belong outside the standard checklist.",
          "Machamp 8/102 is the exception to the usual stamp rule. Its commercially released English Base Set copies carry a First Edition stamp. The Shadowless version can be distinguished from later stamped copies by examining the artwork frame.",
          "Ninetales 12/102 has a documented Shadowless printing error missing the 80 damage value beside Fire Blast. Copies have been found in Brushfire theme decks. Treat this as a specialist error-card goal.",
          "The original Shadowless printing has no reverse-holographic parallels.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Very high. The 86 non-holographic positions provide a manageable starting point, although identifying the correct printing requires care. The largest financial and condition-related obstacles are concentrated among the 16 holographics, particularly Charizard, Blastoise and Venusaur. Accepting lightly or moderately played cards makes completion considerably more realistic. Requiring uniformly near-mint copies increases the challenge substantially.",
        suggested_goals: [
          {
            title: "The four original illustrators",
            description:
              "Collect Charmander 46/102, Ivysaur 30/102, Kakuna 33/102 and Porygon 39/102 to represent Arita, Sugimori, Kinebuchi and Imakuni respectively. All four are commons or uncommons, keeping acquisition relatively accessible while showcasing the expansion's full range of illustration styles.",
            difficulty: 18,
          },
          {
            title: "The six non-holographic starters",
            description:
              "Collect Bulbasaur, Charmander and Squirtle alongside Ivysaur, Charmeleon and Wartortle. These six cards capture the original starter evolution lines before their expensive holographic stages. Their popularity and the need to verify Shadowless copies create a modest challenge despite their lower rarities.",
            difficulty: 28,
          },
          {
            title: "Both Pikachu cheek variations",
            description:
              "Find unstamped Shadowless examples of both red-cheeked and yellow-cheeked Pikachu. The pair makes an immediately understandable display of an early artwork change. Only two cards are required, but demand for the character and the need to distinguish several similar printings increase the difficulty.",
            difficulty: 38,
          },
          {
            title: "The complete non-holographic checklist",
            description:
              "Collect one example of every numbered card from 17/102 through 102/102. The 86-card collection includes all 16 non-holographic rares, the complete Trainer lineup and every Energy card. Individual purchases are generally more accessible than holographics, but assembling the correct printing across so many positions requires sustained effort.",
            difficulty: 56,
          },
          {
            title: "The original starter evolution page",
            description:
              "Complete all three Kanto starter families across nine cards, arranged as three rows progressing from Basic Pokémon to Stage 2. This creates a complete nine-pocket binder page anchored by Charizard, Blastoise and Venusaur. Those three holographics account for most of the acquisition difficulty, even when purchasing played copies.",
            difficulty: 76,
          },
          {
            title: "The 103-card PSA registry checklist",
            description:
              "Complete every numbered position, include the stamped Shadowless Machamp and acquire both Pikachu cheek variations. This combines the entire original checklist with its most widely recognized artwork variation. The cost of the major holographics, the number of individual purchases and the need to verify every printing make this a demanding long-term project.",
            difficulty: 89,
          },
        ],
        product_notes:
          "Shadowless cards appeared in early Base Set booster products, theme decks and starter products. Machamp 8/102 came from the 2-Player Starter Set and cannot be pulled from ordinary Base Set boosters. Sealed packaging can provide clues about the printing inside, but similar wrappers were used across production changes. Purchasing individually verified singles is the most reliable approach for completing a Shadowless binder.",
      },
      interesting_trivia: [
        {
          title: "Two Pokémon measured in pounds",
          description:
            "Bulbasaur 44/102 and Kakuna 33/102 both incorrectly label their weight as length in First Edition and Shadowless printings. Their respective second length measurements are 15 lbs and 22 lbs. Later corrected copies make an inexpensive printing comparison.",
        },
        {
          title: "Pikachu's original cheeks were yellow",
          description:
            "The Japanese original featured yellow cheeks, representing the glow of an electrical discharge. The red-cheeked English variation introduced a visible change to Arita's illustration before yellow cheeks became standard again.",
        },
        {
          title: "One artist illustrated Charizard's entire family",
          description:
            "Mitsuhiro Arita illustrated Charmander, Charmeleon and Charizard. The other two starter families divide their artwork between Arita and Ken Sugimori, making the Fire-type evolution line unique among the three.",
        },
        {
          title: "Several evolution families end prematurely",
          description:
            "Base Set includes Dratini and Dragonair without Dragonite, Gastly and Haunter without Gengar, and Caterpie and Metapod without Butterfree. Completing these families requires cards from later expansions, giving collectors a natural route into Jungle and Fossil.",
        },
      ],
      collector_verdict:
        "Shadowless offers the original English Base Set aesthetic with a particularly rewarding emphasis on printing history and visual identification. Its commons and uncommons provide accessible entry points for nostalgic collectors and illustration enthusiasts, while the major holographics make full completion a substantial undertaking. Collectors who enjoy comparing production differences will find considerable depth even after completing the numbered checklist.",
      related_expansions: [
        {
          name: "Expansion Pack (Japanese Base Set)",
          reason:
            "Released on October 20, 1996, the original Japanese expansion supplied the foundation for English Base Set. Its early No Rarity printing offers a parallel collecting interest, with missing rarity symbols serving as the distinguishing feature. Japanese cards use a different numbering and presentation system.",
        },
        {
          name: "Jungle",
          reason:
            "The second English expansion completes several Base Set evolution families through cards such as Butterfree, Pidgeot and Clefable. Its separately numbered holographic and non-holographic rares also demonstrate how the English checklist structure evolved immediately after Base Set.",
        },
        {
          name: "Fossil",
          reason:
            "Dragonite and Gengar complete two of Base Set's most recognizable unfinished evolution families. The expansion provides both holographic and non-holographic versions of these Pokémon, allowing collectors to choose between matching finishes and more accessible alternatives.",
        },
        {
          name: "Celebrations",
          reason:
            "The 25th-anniversary Classic Collection revisits Base Set Blastoise, Charizard, Venusaur and Imposter Professor Oak using their original collector numbers. Anniversary stamps, textured surfaces and updated holographic treatments make these particularly interesting companions to the 1999 originals.",
        },
      ],
      sources: [
        {
          title:
            "PSA Set Registry – 1999 Pokémon Base Set Shadowless Checklist",
          url: "https://www.psacard.com/psasetregistry/non-sports/company-sets/1999-pokemon-complete-shadowless/composition/13976",
        },
        {
          title: "PSA Set Registry – Complete Shadowless Card Image Gallery",
          url: "https://www.psacard.com/psasetregistry/tcg/pokemon-sets/1999-pokemon-game-shadowless/imagegallery/366987",
        },
        {
          title:
            "PSA – Original Base Set History, Rarities and Printing Differences",
          url: "https://www.psacard.com/articles/articleview/8911/psa-set-registry-collecting-1999-poke-mon-1st-edition-gaming-card-base-series-started-all",
        },
        {
          title:
            "CGC Grading – Identifying First Edition, Shadowless and Unlimited Cards",
          url: "https://www.cgcgrading.com/news/articles/pokemon-first-editions-3RuIuDcH5mM8koeRHgmzrx/",
        },
      ],
      errors: null,
    },
    cardCount: 102,
    era: "Base",
    releaseYear: 1999,
  },
  "Base Set 2": {
    collector_guide: {
      set_snapshot: {
        name: "Base Set 2",
        series: "Base",
        release_date: "2000-02-24",
        main_set_count: 130,
        secret_rare_count: 0,
        total_card_count: 130,
        master_set_count: 130,
        key_features: [
          "Base Set and Jungle Reprints",
          "Cosmos Holofoil Debut",
          "20 Holo Rares",
          "Original Kanto Starters",
          "English Exclusive",
          "Unlimited Only",
        ],
        summary: [
          "Released by Wizards of the Coast between Fossil and Team Rocket, Base Set 2 brought together 94 cards from Base Set and 36 from Jungle. The fourth English Pokémon TCG expansion gave collectors and players another opportunity to acquire popular early cards while introducing a distinctive new holographic finish.",
          "Released on February 24, 2000, the expansion contains 130 numbered cards, including 20 holographic rares and no secret rares. Its debut of Cosmos Holofoil distinguishes familiar illustrations from their earlier English printings. Base Set 2 was released exclusively in English, without a 1st Edition printing or corresponding Japanese expansion.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The arrival of Cosmos Holofoil",
          description:
            "Base Set 2 introduced Cosmos Holofoil to English expansions, replacing the starburst pattern used in Base Set, Jungle and Fossil with reflective circles and clusters of smaller dots. The pattern remained a defining feature of Pokémon cards for more than a decade. Occasionally, a visible spiral appears within the artwork, giving collectors an additional visual detail to seek.",
        },
        {
          title: "A deliberately curated reprint set",
          description:
            "Wizards selected 94 of the original Base Set's 102 cards and added 36 Jungle cards. The selection brought previously separated evolutionary families together. Caterpie and Metapod could finally share an expansion with Butterfree, while Pidgey and Pidgeotto appeared alongside Pidgeot. These connections make the set particularly rewarding to arrange by evolution.",
        },
        {
          title: "A different approach to Jungle rares",
          description:
            "Jungle offered its 16 rare Pokémon in both holographic and non-holographic forms. Base Set 2 retained 11 of those Pokémon in a single finish each, with five holographic and six non-holographic. Wizards explained that this allowed more distinct rares to return while maintaining its established rarity distribution.",
        },
        {
          title: "An expansion designed around accessibility",
          description:
            "Wizards released Base Set 2 to address demand for increasingly difficult-to-find cards from its earliest expansions. Its selection also complemented Fossil and the forthcoming Team Rocket set, which together were intended to keep all 150 original Pokémon available. This explains several otherwise surprising omissions, including Eevee and its original evolutions.",
        },
      ],
      key_chase_cards: [
        {
          name: "Charizard",
          number: "4/130",
          description:
            "Mitsuhiro Arita's fire-breathing Charizard returns with its original 120 HP, Energy Burn Pokémon Power and 100-damage Fire Spin. The dark background makes the Cosmos foil particularly prominent, and copies with a swirl near the open mouth have distinctive display appeal. It remains the principal financial obstacle to completing the set.",
        },
        {
          name: "Blastoise",
          number: "2/130",
          description:
            "Ken Sugimori's imposing Blastoise stands against a deep blue background that complements the circular foil pattern. Its Rain Dance Pokémon Power allowed repeated Water Energy attachments during a turn, making the card central to one of the earliest recognizable competitive deck strategies.",
        },
        {
          name: "Venusaur",
          number: "18/130",
          description:
            "Mitsuhiro Arita's low, head-on perspective emphasizes Venusaur's enormous flower, with orange petals standing out against the dark green foil. Its Energy Trans Pokémon Power allowed players to redistribute Grass Energy between Pokémon, giving the final member of the original starter trio a distinctive strategic identity.",
        },
        {
          name: "Scyther",
          number: "17/130",
          description:
            "Ken Sugimori's sharply angled green Scyther is surrounded by an unusually generous area of dark holographic background. The composition showcases Cosmos foil particularly well. Its free Retreat Cost and Slash attack requiring only Colorless Energy also recall its versatility in early competitive decks.",
        },
      ],
      hidden_gems: [
        {
          name: "Pokémon Trader",
          number: "106/130",
          description:
            "Ken Sugimori depicts a formally dressed trader accompanied by Farfetch'd. The illustration recalls the Vermilion City trade in Pokémon Red and Blue, where players exchanged a Spearow for a Farfetch'd nicknamed DUX. Both Pokémon appear in Base Set 2, making this Trainer an excellent centerpiece for a three-card display.",
        },
        {
          name: "Butterfree",
          number: "34/130",
          description:
            "Kagemaru Himeno's delicate illustration places Butterfree above pink flowers beneath a luminous blue sky. Originally released in Jungle, it completes the Caterpie and Metapod line within a single English expansion for the first time. All three cards are available at common or uncommon rarity.",
        },
        {
          name: "Cubone",
          number: "70/130",
          description:
            "Mitsuhiro Arita portrays Cubone looking toward a star-filled purple sky, isolated on a rocky outcrop. The restrained composition captures the character's loneliness, while its Snivel and Rage attacks reinforce that emotional reading. It offers a particularly expressive example of Arita's early work at common rarity.",
        },
        {
          name: "Switch",
          number: "123/130",
          description:
            "Keiji Kinebuchi's early computer-rendered illustration shows Magnemite and Kakuna emerging from opposing Poké Balls. The parallel beams of light visualize the card's switching effect. Pairing it with Magnemite and Kakuna reveals a small illustration connection easily missed when Trainers are filed separately.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set, complete numbered set and booster-exclusive master set each contain 130 cards. The checklist comprises 100 Pokémon, 23 Trainers and seven Energy cards.",
          "The rarity breakdown is 20 holographic rares, 20 non-holographic rares, 42 uncommons, 42 commons and six basic Energy cards without rarity symbols. Double Colorless Energy accounts for the seventh Energy card and is classified as uncommon.",
          "The first 20 numbered positions contain every holographic rare. Collectors can therefore complete the remaining 110 cards independently before tackling the most expensive portion of the checklist.",
        ],
        variants: [
          "Base Set 2 was printed exclusively in English as Unlimited. There are no official 1st Edition, Shadowless or reverse-holographic versions of the set.",
          "Look for the stylized numeral 2 incorporating a Poké Ball beneath the artwork and the /130 collector number. Original Base Set cards are numbered out of 102, while Jungle cards are numbered out of 64.",
          "Cosmos foil placement varies between individual copies. Visible swirls are desirable to some collectors but do not constitute separate checklist variants.",
          "Wartortle 63/130 received a gold W-stamped promotional printing distributed with the March 2000 issue of TopDeck magazine. It is an optional addition excluded from the booster-exclusive master set.",
        ],
        pull_rates: [
          {
            rarity: "Holo Rare",
            rate: "Approximately 1 in 3 booster packs (33.3%).",
          },
          {
            rarity: "Specific Holo Rare",
            rate: "Approximately 1 in 60 booster packs (1.67%), based on 20 equally distributed holographic rares. Wizards specifically confirmed this estimate for Charizard.",
          },
        ],
        pull_rates_sources: [
          {
            title:
              "Wizards of the Coast — March 30, 2000 Pokémon Online Help transcript, question 101",
            url: "https://web.archive.org/web/20030319061121/http://www.wizards.com/chat/logs/mar00_301.doc",
          },
          {
            title:
              "Wizards of the Coast — Original booster odds Q&A reproduced by Elite Fourum",
            url: "https://www.elitefourum.com/t/wotc-chat-logs-from-feb-2000-to-nov-2000-q-a-w-employees/16872/1",
          },
        ],
        completion_difficulty:
          "Moderate to challenging for collectors purchasing ungraded singles. The absence of parallel printings simplifies completion considerably, but the original starter trio accounts for a substantial share of the acquisition cost. Condition becomes the main additional challenge when collecting vintage holos. Request angled photographs to check for surface scratches, print lines and edge wear before purchasing higher-value cards.",
        suggested_goals: [
          {
            title: "Nine-card Pokémon cameo page",
            description:
              "Arrange Spearow, Pokémon Trader and Farfetch'd in the first row. Place Scoop Up, Weedle and Gust of Wind in the second, followed by Magnemite, Switch and Kakuna. The page connects an in-game trade with several Trainer illustrations. Five commons, two uncommons and two non-holographic rares keep acquisition costs comparatively low.",
            difficulty: 10,
          },
          {
            title: "The two Nidoran families",
            description:
              "Collect Nidoran♀, Nidorina and Nidoqueen alongside Nidoran♂, Nidorino and Nidoking. The female line originated in Jungle and the male line in Base Set. Four inexpensive supporting cards make the project approachable, while the two final-stage holographic rares introduce a meaningful cost and condition challenge.",
            difficulty: 27,
          },
          {
            title: "Original starter evolution page",
            description:
              "Build a nine-pocket page containing all three stages of the Bulbasaur, Charmander and Squirtle families. The six earlier evolutions are comparatively accessible, but acquiring Charizard, Blastoise and Venusaur together makes this a substantial project despite its small size.",
            difficulty: 56,
          },
          {
            title: "Complete Cosmos holo collection",
            description:
              "Collect all 20 holographic rares from Alakazam 1/130 through Zapdos 20/130. The selection combines 15 Base Set and five Jungle designs. Finding consistent condition across 20 vintage holos, including the three starter evolutions, requires considerable patience and expenditure.",
            difficulty: 66,
          },
          {
            title: "Complete 130-card master set",
            description:
              "Acquire one standard copy of every numbered card, including all Trainers and basic Energy cards. The 110 non-holographic positions add considerable sourcing work beyond the holo collection, although the absence of secret rares, reverse holos and 1st Edition counterparts keeps the task manageable compared with more elaborate master sets.",
            difficulty: 72,
          },
        ],
        product_notes:
          "Base Set 2 was distributed through 11-card booster packs, 36-pack booster boxes, four preconstructed theme decks and a two-player starter set. Grass Chopper included Clefairy, Hot Water included Poliwrath, Lightning Bug included Chansey and Psych Out included Wigglytuff. These four holos consequently had an additional guaranteed distribution route. Buying individual cards is the more predictable approach to completing the set.",
      },
      interesting_trivia: [
        {
          title: "The foil change had a manufacturing explanation",
          description:
            "Wizards explained in its original Base Set 2 FAQ that rapid production growth required multiple printers, which used different foil patterns. The distinctive Cosmos finish emerged from these manufacturing circumstances.",
        },
        {
          title:
            "Machamp appeared in the starter set without joining the expansion",
          description:
            "The two-player CD-ROM starter set included a holographic Machamp retaining its original Base Set number, 8/102. Some copies even feature Cosmos foil. This creates an unusual connection between the two releases without adding a 131st card to Base Set 2.",
        },
        {
          title: "The Nidoran families occupy consecutive pairs",
          description:
            "The two Nidoran appear at 82/130 and 83/130, their intermediate evolutions at 53/130 and 54/130, and their final evolutions at 11/130 and 12/130. The alphabetical ordering reverses the families' positions at the final stage.",
        },
        {
          title: "A familiar Vulpix printing quirk survived",
          description:
            "Vulpix 99/130 retains the unusual HP 50 formatting found on earlier Base Set printings. The ordering differs from the standard 50 HP presentation and is a normal characteristic of this card, rather than a scarce individual misprint.",
        },
      ],
      collector_verdict:
        "Base Set 2 is particularly rewarding for collectors who appreciate original Kanto artwork, early competitive cards and distinctive holographic finishes. Its limited checklist and absence of parallel printings make completion straightforward to plan, although the starter holos remain a considerable expense. Collectors prioritizing original artwork or debut appearances will find less new material here, while those interested in printing history have a compelling reason to own these illustrations again.",
      related_expansions: [
        {
          name: "Base Set",
          reason:
            "Supplied 94 of the 130 cards and 15 holographic designs. Its Japanese counterpart is commonly known as Expansion Pack. Comparing matching English holos reveals the transition from Starlight to Cosmos foil, while Machamp, Porygon and six other original cards remain absent from Base Set 2.",
        },
        {
          name: "Jungle",
          reason:
            "Contributed 36 cards, including five holos and the Poké Ball Trainer. Originally released in Japan as Pokémon Jungle, the expansion offers collectors the original versions of these illustrations, alongside omitted favorites such as Eevee, Flareon, Jolteon and Vaporeon.",
        },
        {
          name: "Team Rocket",
          reason:
            "The next English expansion continued using Cosmos Holofoil and restored several Pokémon missing from Base Set 2, including Eevee and its three Dark evolutions. Its introduction of Dark Pokémon provides an interesting alternative interpretation of familiar Kanto species.",
        },
        {
          name: "Legendary Collection",
          reason:
            "This 2002 English reprint expansion revisited cards from Base Set, Jungle, Fossil and Team Rocket while introducing fireworks-pattern reverse holos. Collectors can compare familiar illustrations across three particularly distinctive early English foil treatments.",
        },
      ],
      sources: [
        {
          title:
            "Wizards of the Coast — Official Base Set 2 checklist and rarities",
          url: "https://web.archive.org/web/20021226011109/http://www.wizards.com/default.asp?x=pokemon/bs2checklists",
        },
        {
          title:
            "Wizards of the Coast — Base Set 2 production and distribution FAQ",
          url: "https://web.archive.org/web/20021226005213/http://www.wizards.com/default.asp?x=pokemon/bs2faq",
        },
        {
          title:
            "Bulbapedia — Base Set 2 release history, omissions and promotional printings",
          url: "https://bulbapedia.bulbagarden.net/wiki/Base_Set_2_(TCG)",
        },
        {
          title:
            "TCG Collector — Base Set 2 card scans, illustrator credits and market data",
          url: "https://www.tcgcollector.com/sets/114/base-set-2",
        },
      ],
      errors: null,
    },
    cardCount: 130,
    era: "Base",
    releaseYear: 2000,
  },
  "Battle Academy": {
    collector_guide: {
      set_snapshot: {
        name: "Battle Academy",
        series: "Sword & Shield",
        release_date: "2020-07-31",
        main_set_count: null,
        secret_rare_count: 0,
        total_card_count: null,
        master_set_count: null,
        key_features: [
          "Pokémon-GX",
          "Numbered Deck Stamps",
          "Exclusive Non-Holo Variants",
          "Hidden Fates Reprints",
          "Preconstructed Decks",
        ],
        summary: [
          "The original English Battle Academy was the first official board-game adaptation of the Pokémon TCG. Released during the Sword & Shield era, it brought together Sun & Moon cards in three preconstructed decks designed to teach beginners. Distinctive Pokémon silhouettes and numbered stamps give these familiar cards a separate collecting identity.",
          "Released worldwide on July 31, 2020, Battle Academy contains 180 cards across three 60-card decks featuring Charizard-GX, Raichu-GX and Mewtwo-GX. Counting distinct deck markings produces 137 collectible prints. The product has no independent expansion numbering, secret rares or randomized booster packs.",
        ],
        expansion_type: "Preconstructed Deck Kit",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "A numbering system designed for teaching",
          description:
            "Every card carries a colored silhouette identifying its deck. The Charizard and Pikachu decks also feature individual numbers from 1 to 60, allowing players to restore the exact order required by the tutorials. Consequently, identical artwork and collector numbers can appear on several distinguishable variants.",
        },
        {
          title: "Three decks with different collecting structures",
          description:
            "The two tutorial decks contain 120 individually numbered prints between them. The Mewtwo deck introduces more independent play and uses an unnumbered purple silhouette, resulting in only 17 distinct prints across its 60 cards. This difference explains why completing the product requires fewer than 180 unique cards.",
        },
        {
          title: "Sun & Moon mechanics in the Sword & Shield era",
          description:
            "Battle Academy retained Pokémon-GX after Pokémon V had entered the main expansion series. Each player could use one GX attack per game, and knocking out a Pokémon-GX awarded two Prize cards. The product preserves an accessible example of the previous generation's defining battle mechanic.",
        },
        {
          title: "The beginning of a new introductory product line",
          description:
            "Battle Academy combined full-sized decks, guided matches and a two-player game board in a single teaching product. Its success established a format that returned in 2022 with Pokémon V and subsequently in 2024 with Pokémon ex, making the original release a natural starting point for collecting the series.",
        },
      ],
      key_chase_cards: [
        {
          name: "Charizard-GX",
          number: "9/68",
          description:
            "The flagship Charizard carries a red silhouette and deck number 60. Illustrated by aky CG Works, it depicts Charizard breathing fire against a bright mountainous backdrop. Its 300-damage Flare Blitz-GX gives the artwork an appropriately dramatic counterpart. The stamp distinguishes this printing from the original Hidden Fates card.",
        },
        {
          name: "Charizard",
          number: "3/70",
          description:
            "Ryota Murayama's fiery Dragon Majesty illustration received an exclusive non-holographic printing with the Charizard deck's number 39 stamp. The combination of a different finish and a product-specific marking makes this particularly rewarding for collectors pursuing every English Charizard variation.",
        },
        {
          name: "Mewtwo-GX",
          number: "31/68",
          description:
            "Aky CG Works places Mewtwo against streaks of blue and purple energy, with its outstretched hand emphasizing its psychic power. The unnumbered Mewtwo silhouette distinguishes this printing from Hidden Fates and visually separates it from the two numbered GX cards. Its Psycrush-GX attack also introduces Energy disruption to the beginner experience.",
        },
        {
          name: "Pikachu",
          number: "19/68",
          description:
            "Kagemaru Himeno's cheerful illustration of Pikachu running through floating bubbles appears with four different Pikachu deck numbers, 2, 15, 30 and 55. Collecting all four creates a compact illustration-focused project that demonstrates exactly how Battle Academy's variant system works.",
        },
        {
          name: "Raichu-GX",
          number: "20/68",
          description:
            "Illustrated by 5ban Graphics, Raichu charges through a grassy landscape surrounded by yellow electricity. Its number 60 Pikachu stamp creates an interesting evolutionary connection and makes it the matching counterpart to Charizard-GX at the end of the opposing tutorial deck.",
        },
      ],
      hidden_gems: [
        {
          name: "Alolan Raichu",
          number: "SM65",
          description:
            "This surfing Alolan Raichu originally appeared as a holographic Black Star Promo. Battle Academy introduced exclusive non-holographic versions carrying Pikachu deck numbers 25 and 56. Both retain the original promotional numbering, making them easy to overlook when assembling a comprehensive SM Promo collection.",
        },
        {
          name: "Eevee",
          number: "49/68",
          description:
            "Hitoshi Ariga's woodland Eevee connects two different evolutionary paths within the product. Charizard deck copies carry numbers 26 and 36 and evolve into Flareon, while the unnumbered Mewtwo version accompanies Espeon. The three distinct prints make a particularly coherent miniature collection for Eeveelution enthusiasts.",
        },
        {
          name: "Mew",
          number: "32/68",
          description:
            "Atsuko Nishida's soft pink illustration captures Mew floating playfully against a luminous background. The purple Mewtwo silhouette adds a fitting connection between the genetically related Pokémon. Its original Hidden Fates number also immediately follows Mewtwo-GX, making the two especially satisfying binder companions.",
        },
        {
          name: "Cynthia",
          number: "119/156",
          description:
            "The original Ultra Prism illustration appears in seven distinct Battle Academy variants. The Charizard deck contains numbers 21, 50 and 59, the Pikachu deck contains 24, 50 and 59, and the Mewtwo deck supplies an unnumbered version. This is an unusually detailed collecting challenge hidden within an ordinary Supporter card.",
        },
      ],
      collecting_notes: {
        summary: [
          "The box contains 180 physical cards representing 40 different underlying card identities, including three basic Energy types. Accounting for the individual deck stamps produces 137 distinct collectible prints, consisting of 60 Charizard, 60 Pikachu and 17 Mewtwo variants.",
          "Excluding basic Energy leaves 100 distinct Pokémon and Trainer prints. This offers a practical alternative for collectors who want every illustrated card variation without collecting individually numbered Energy cards.",
          "Conventional main-set, complete-set and booster-based master-set counts are inapplicable because Battle Academy retains existing expansion and promotional card numbers. The 137-print checklist is a product-specific collecting goal.",
        ],
        variants: [
          "Charizard deck cards feature a red Charizard silhouette and an individual number from 1 to 60 near the lower-right corner.",
          "Pikachu deck cards feature a yellow Pikachu silhouette and an individual number from 1 to 60.",
          "Mewtwo deck cards feature a purple Mewtwo silhouette without a tutorial number. Repeated copies of the same card generally represent identical printings.",
          "Charizard 3/70 and Alolan Raichu SM65 received exclusive non-holographic versions. Check both the finish and the deck marking when purchasing singles.",
          "The three Pokémon-GX are holographic. There is no parallel reverse-holographic collection to complete.",
          "The original collector number identifies the source card, while the silhouette and tutorial number identify the Battle Academy variant. Record both when maintaining a checklist.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Low for the featured Pokémon and moderate for every stamped variation. The fixed distribution eliminates booster-pack uncertainty, and one complete original box supplies every intended printing. When purchasing individual cards, the main challenge is locating correctly identified copies of inexpensive Trainers and Energy cards, particularly where sellers group several stamp numbers under one listing.",
        suggested_goals: [
          {
            title: "The three Pokémon-GX",
            description:
              "Collect the stamped Charizard-GX, Raichu-GX and Mewtwo-GX. These three cards represent every deck and the product's central mechanic. Each was guaranteed in the original box, keeping acquisition straightforward, although Charizard attracts additional collector interest.",
            difficulty: 8,
          },
          {
            title: "The complete Charizard evolution page",
            description:
              "Fill a nine-pocket binder page with Charmander stamps 1, 16, 42 and 56, Charmeleon stamps 15, 30 and 51, Charizard stamp 39 and Charizard-GX stamp 60. The nine cards capture an entire evolutionary family across three source expansions. Identifying every individual stamp and obtaining both Charizards adds some difficulty.",
            difficulty: 15,
          },
          {
            title: "Every Pokémon and Trainer variation",
            description:
              "Collect the 100 distinct non-Energy prints. This preserves every Pokémon illustration, Trainer and meaningful deck variation while removing 37 Energy prints. Most individual cards are accessible, but finding specific numbered duplicates across multiple sellers requires careful organization.",
            difficulty: 26,
          },
          {
            title: "All 137 distinct Battle Academy prints",
            description:
              "Complete both numbered tutorial decks and obtain one example of each Mewtwo deck printing, including basic Energy. The fixed distribution keeps the goal achievable, but sourcing 37 distinct Energy prints alongside the Pokémon and Trainers can require numerous individual purchases and detailed verification.",
            difficulty: 34,
          },
        ],
        product_notes:
          "The original 2020 box includes three 60-card decks, three deck boxes, two tutorial guides, a rulebook, a two-player game board, a metallic coin, damage counters and a Pokémon TCG Online code card. There are no booster boxes or randomized packs. When buying an opened copy, check both numbered decks for missing positions and verify the Mewtwo deck against its original quantities. The 2022 and 2024 editions contain different cards.",
      },
      interesting_trivia: [
        {
          title: "An earlier American release",
          description:
            "Although the worldwide launch was July 31, 2020, Target offered Battle Academy exclusively in the United States beginning June 21, 2020, giving American collectors access 40 days earlier.",
        },
        {
          title: "Six Japanese GX cards became three",
          description:
            "The Japanese Sun & Moon Family Pokémon Card Game, released March 15, 2019, included six Pokémon-GX. Its international adaptation retained Charizard-GX, Raichu-GX and Mewtwo-GX while omitting Pinsir-GX, Wigglytuff-GX and Gyarados-GX.",
        },
        {
          title: "Two number 60 cards",
          description:
            "Both Charizard-GX and Raichu-GX occupy position 60 in their respective tutorial decks. Their original collector numbers remain 9/68 and 20/68, creating two different numbering systems on each card.",
        },
        {
          title: "An award-winning Pokémon product",
          description:
            "Battle Academy received Game of the Year at The Toy Association's 2021 Toy of the Year Awards, giving the original edition historical significance beyond its individual cards.",
        },
      ],
      collector_verdict:
        "Battle Academy is especially rewarding for Charizard, Pikachu, Eeveelution and stamped-variant collectors who appreciate subtle differences between printings. Its fixed contents make the headline cards accessible, while the numbered duplicates provide completionists with an unusually detailed checklist. Collectors primarily seeking original artwork or elaborate foil treatments will find fewer reasons to pursue the entire product, although the exclusive non-holographic cards remain worthwhile additions to character collections.",
      related_expansions: [
        {
          name: "Hidden Fates",
          reason:
            "The source of all three featured Pokémon-GX, alongside Pikachu, Charmeleon, Eevee, Mew, Chansey and Snorlax. Comparing the original cards with their stamped counterparts is the most direct way to appreciate Battle Academy's distinctive print variations.",
        },
        {
          name: "Dragon Majesty",
          reason:
            "Supplied Charizard 3/70 and Kangaskhan 55/70. The exclusive non-holographic Charizard makes Battle Academy particularly relevant to collectors documenting Dragon Majesty's additional product printings.",
        },
        {
          name: "Sun & Moon Family Pokémon Card Game",
          reason:
            "The Japanese predecessor introduced the three-deck family teaching format and the original artwork for the featured Pokémon-GX. Its six GX cards, Japanese numbering and different deck compositions offer a meaningful regional comparison.",
        },
        {
          name: "Battle Academy 2022",
          reason:
            "The direct successor retained the three-deck teaching structure and distinctive deck markings while introducing Cinderace V, Pikachu V and Eevee V. Collecting both editions documents the transition between Pokémon-GX and Pokémon V in introductory products.",
        },
      ],
      sources: [
        {
          title:
            "The Pokémon Company International — Battle Academy Launch and Release Dates",
          url: "https://press.pokemon.com/en/Pokemon-Debuts-New-Board-Game-with-Pokemon-Trading-Card-Game-Battle-Ac",
        },
        {
          title: "Pokémon Card Game Japan — Original Family Pokémon Card Game",
          url: "https://www.pokemon-card.com/ex/article/family-pokeca/",
        },
        {
          title: "Pokémon — Hidden Fates Card Text and Illustrator Credits",
          url: "https://assets.pokemon.com/assets/cms2-ru-ru/pdf/trading-card-game/tcg_sun_moon_11-5_card_translation.pdf",
        },
        {
          title:
            "The Pokémon Company International — Battle Academy Award and 2022 Successor",
          url: "https://press.pokemon.com/en/releases/New-Pokemon-Trading-Card-Game-Sword-ShieldFusion-Strike-Expansion-and-",
        },
      ],
      errors: null,
    },
    era: "Sword & Shield",
    releaseYear: 2020,
  },
  "Battle Academy 2022": {
    collector_guide: {
      set_snapshot: {
        name: "Battle Academy 2022",
        series: "Sword & Shield",
        release_date: "2022-03-25",
        main_set_count: null,
        secret_rare_count: 0,
        total_card_count: 41,
        master_set_count: null,
        key_features: [
          "Pokémon V",
          "Deck Silhouette Stamps",
          "Numbered Tutorial Cards",
          "Black Star Promos",
          "Fixed Decks",
        ],
        summary: [
          "Battle Academy 2022 brought Pokémon V to the second edition of Pokémon's introductory trading card board game. Released during the Sword & Shield era, it features Pikachu V, Cinderace V and Eevee V across three ready-to-play decks. Its distinctive collecting appeal comes from the miniature Pokémon silhouettes and tutorial numbers printed on otherwise familiar cards.",
          "Released on March 25, 2022, the box contains 180 cards across three 60-card decks. These represent 41 distinct collector numbers and 138 identifiable stamped versions when basic Energy cards are included. There is no independent expansion numbering, booster distribution or secret-rare tier.",
        ],
        expansion_type: "Preconstructed Deck Kit",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "A numbering system designed for teaching",
          description:
            "Every card carries a colored silhouette identifying its deck. The Cinderace and Pikachu decks also feature individual numbers from 1 to 60, allowing players to restore the scripted tutorial order. Consequently, multiple copies of the same card can represent distinct collectible printings, even when their artwork and original collector numbers are identical.",
        },
        {
          title: "Three decks with two different collecting conventions",
          description:
            "The Eevee deck introduces more independent play and carries silhouette stamps without tutorial numbers. Its repeated cards are therefore interchangeable from a variant-collecting perspective. Understanding this distinction prevents collectors from unnecessarily purchasing duplicates when assembling a complete stamped collection.",
        },
        {
          title: "The transition from Pokémon-GX to Pokémon V",
          description:
            "The original 2020 Battle Academy featured Charizard-GX, Raichu-GX and Mewtwo-GX. The 2022 edition updated the format for the Sword & Shield generation with Pokémon V, which surrender two Prize cards when Knocked Out. Collecting successive editions documents how Pokémon adapted its introductory products to changing gameplay mechanics.",
        },
        {
          title: "A cross-section of eight expansions",
          description:
            "The decks draw numbered cards from eight Sword & Shield expansions alongside two Black Star Promos. Fusion Strike contributes 18 of the 41 distinct collector numbers, making it the largest contributor. The combination creates an unusual collection of alternate printings spanning several years of releases.",
        },
      ],
      key_chase_cards: [
        {
          name: "Galarian Obstagoon",
          number: "SWSH193",
          description:
            "The most historically distinctive card in the box. Megumi Higuchi's illustration captures Galarian Obstagoon lunging forward against a dramatic blue background. This Black Star Promo was introduced through Battle Academy, with two non-holo copies bearing the Eevee silhouette. Its exclusion from the 2022 World Championships over regional distribution gives it an unusual competitive history.",
        },
        {
          name: "Pikachu V",
          number: "043/185",
          description:
            "Saki Hayashiro depicts Pikachu charging toward the viewer through branching lightning. Originally released in Vivid Voltage, this holofoil printing carries a yellow Pikachu silhouette and tutorial number 60. It offers Pikachu specialists a distinctive product-exclusive variation of an established illustration.",
        },
        {
          name: "Eevee V",
          number: "SWSH065",
          description:
            "Kagemaru Himeno's cheerful illustration shows Eevee bounding through a sunlit landscape surrounded by flowers. The artwork originally appeared in the 2020 V Powers Tins. The Battle Academy printing retains the promo number and adds an unnumbered Eevee silhouette, making the two versions particularly rewarding to display together.",
        },
        {
          name: "Cinderace V",
          number: "043/264",
          description:
            "The sweeping trail of fire and airborne kicking pose in 5ban Graphics' illustration emphasize Cinderace's football-inspired design. Its numbered Cinderace stamp occupies tutorial position 60. The artwork also connects the English product to Japan's 2021 Sword & Shield Family Pokémon Card Game, where this card originally appeared.",
        },
      ],
      hidden_gems: [
        {
          name: "Piers",
          number: "165/189",
          description:
            "The Eevee-stamped version of this Darkness Ablaze Supporter has an especially fitting home. Piers can search for a Darkness Pokémon and an Energy card, including the deck's Galarian Obstagoon, his signature partner in the video games. Displaying the two together captures a deliberate connection between character, gameplay and Pokémon lore.",
        },
        {
          name: "Boss's Orders",
          number: "154/192",
          description:
            "The Giovanni illustration from Rebel Clash appears here as a non-holo card bearing Pikachu's number 44 stamp. The combination of an alternative finish and a product-specific marking makes it a worthwhile discovery for collectors documenting the many printings of this influential competitive Supporter.",
        },
        {
          name: "Victini",
          number: "007/073",
          description:
            "Victini's bright aerial illustration originated in Champion's Path. Battle Academy supplies two separately identifiable versions, numbered 4 and 53 in the Cinderace deck. The pair offers a compact example of how the tutorial system created additional collectible variants from a single illustration.",
        },
      ],
      collecting_notes: {
        summary: [
          "There are three useful ways to measure completion. The box contains 180 physical cards, representing 41 distinct printed collector numbers plus three unnumbered basic Energy types. Counting one of each identifiable stamped printing produces a 138-card checklist.",
          "The 138-card figure consists of 60 numbered Cinderace cards, 60 numbered Pikachu cards and 18 distinct Eevee-stamped cards. It includes 37 distinguishable basic Energy printings. Collectors excluding basic Energy can therefore complete a 101-card stamped collection.",
          "The 41-card total counts original expansion and promo numbers once each. Battle Academy has no independent main-set sequence, and its product-exclusive printings fall outside the conventional booster-based master-set definition.",
        ],
        variants: [
          "Cinderace deck cards feature a red-orange Cinderace silhouette with a tutorial number from 1 to 60.",
          "Pikachu deck cards feature a yellow Pikachu silhouette with a tutorial number from 1 to 60.",
          "Eevee deck cards feature an Eevee silhouette without a tutorial number. Repeated copies of the same card share the same marking.",
          "Pikachu V, Cinderace V and Eevee V are the three holofoil deck leaders. The remaining deck cards are non-holo, including Galarian Obstagoon SWSH193.",
          "There is no parallel reverse-holo collection. Check the original collector number, deck silhouette and tutorial position when identifying singles.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Low for the featured cards and moderate for a complete stamped collection assembled from singles. Every box contains the same cards. The principal challenge is finding correctly catalogued tutorial numbers, particularly on common Trainers and basic Energy cards that sellers may group together.",
        suggested_goals: [
          {
            title: "The three Pokémon V deck leaders",
            description:
              "Collect the stamped Pikachu V, Cinderace V and Eevee V. These three guaranteed holofoils represent the entire product's featured lineup. Only three singles are required, and their prominent deck markings make identification straightforward.",
            difficulty: 6,
          },
          {
            title: "Galarian Obstagoon and its evolution family",
            description:
              "Combine Eevee-stamped Galarian Zigzagoon 035/073, Galarian Linoone 036/073 and Galarian Obstagoon SWSH193 with Piers 165/189. The four cards connect the evolution family with its associated Gym Leader. All occur in the same fixed deck, although sourcing correctly stamped commons requires some attention.",
            difficulty: 8,
          },
          {
            title: "A nine-pocket Great Ball variant page",
            description:
              "Collect all nine stamped versions of Great Ball 164/202. Cinderace provides numbers 33, 43, 48 and 55, Pikachu provides 29, 38, 49 and 57, and Eevee supplies one unnumbered version. The cards fill a standard nine-pocket binder page and illustrate the entire stamping system. Matching eight specific tutorial numbers creates most of the difficulty.",
            difficulty: 16,
          },
          {
            title: "Every distinct stamped printing",
            description:
              "Assemble all 138 identifiable variants, including the numbered basic Energy cards. Every version is guaranteed within a complete box, keeping scarcity relatively low. Purchasing individual ungraded cards requires considerably more organization because sellers may omit tutorial positions or use photographs of ordinary expansion printings.",
            difficulty: 32,
          },
        ],
        product_notes:
          "The original box includes three decks, three deck boxes, a two-player game board, tutorial materials, a rulebook, an oversized metallic coin, damage counters and a digital code card. When purchasing a used copy, verify both numbered sequences and the Eevee deck's quantities. A complete 138-variant binder still requires 42 additional duplicate cards to reconstruct all three original decks.",
      },
      interesting_trivia: [
        {
          title: "A beginner's promo was excluded from Worlds",
          description:
            "Galarian Obstagoon SWSH193 appeared on the official list of cards prohibited at the 2022 Pokémon TCG World Championships because they had not received worldwide distribution. It shared that list with Special Delivery Pikachu and Special Delivery Charizard.",
        },
        {
          title: "Both tutorial leaders share two numbers",
          description:
            "Pikachu V and Cinderace V both carry tutorial number 60 and original collector number 043. Their expansion denominators distinguish them, with 043/185 belonging to Vivid Voltage and 043/264 to Fusion Strike.",
        },
        {
          title: "Japan had a different third deck",
          description:
            "Japan's July 2021 Sword & Shield Family Pokémon Card Game featured Cinderace V, Pikachu V and Tyranitar V. All three Japanese headline cards subsequently appeared in English Fusion Strike. Battle Academy retained that Cinderace V, selected a different Pikachu V and introduced Eevee V as its third leader.",
        },
      ],
      collector_verdict:
        "Battle Academy 2022 is particularly rewarding for stamped-card specialists, Black Star Promo collectors and anyone documenting the Sword & Shield era. Its fixed distribution makes the featured cards accessible, while the numbered tutorial printings give completionists a surprisingly detailed project. Collectors primarily interested in original artwork may prefer a smaller selection centered on Galarian Obstagoon and the three Pokémon V.",
      related_expansions: [
        {
          name: "Sword & Shield—Fusion Strike",
          reason:
            "The largest source of Battle Academy's numbered cards, including Cinderace V and the Shinx, Luxio and Luxray evolution line. Its Pikachu V 086/264 and Tyranitar V 158/264 also complete the original Japanese Family Pokémon Card Game headline trio alongside Cinderace V.",
        },
        {
          name: "Sword & Shield—Vivid Voltage",
          reason:
            "Supplies Pikachu V 043/185, Blitzle and Zebstrika. The original Pikachu V and its Battle Academy printing make a natural comparison for collectors following the artwork from Japan's Amazing Volt Tackle expansion.",
        },
        {
          name: "Champion's Path",
          reason:
            "Contributes Victini, Galarian Zigzagoon and Galarian Linoone. The latter two form a complete stamped evolution line when combined with Battle Academy's Galarian Obstagoon promo.",
        },
        {
          name: "Sword & Shield Black Star Promos",
          reason:
            "Both Eevee V SWSH065 and Galarian Obstagoon SWSH193 belong to this promotional collection. Their different release histories demonstrate how Battle Academy combined a stamped reissue of an existing promo with a newly introduced promotional card.",
        },
      ],
      sources: [
        {
          title:
            "The Pokémon Company International — Battle Academy 2022 release date",
          url: "https://press.pokemon.com/en/products/Pokemon-TCG-Battle-Academy-2022",
        },
        {
          title:
            "The Pokémon Company International — Updated Battle Academy and Pokémon V announcement",
          url: "https://press.pokemon.com/en/releases/New-Pokemon-Trading-Card-Game-Sword-ShieldFusion-Strike-Expansion-and-",
        },
        {
          title: "Pokémon — 2022 World Championships card restrictions",
          url: "https://www.pokemon.com/us/pokemon-news/2022-pokemon-tcg-world-championships-card-restrictions-and-2023-rotation-information/",
        },
        {
          title:
            "Pokémon Card Game Japan — Sword & Shield Family Pokémon Card Game",
          url: "https://www.pokemon-card.com/ex/sh/",
        },
      ],
      errors: null,
    },
    era: "Sword & Shield",
    releaseYear: 2022,
  },
  "Battle Academy 2024": {
    collector_guide: {
      set_snapshot: {
        name: "Battle Academy 2024",
        series: "Scarlet & Violet",
        release_date: "2024-06-21",
        main_set_count: null,
        secret_rare_count: null,
        total_card_count: 43,
        master_set_count: null,
        key_features: [
          "Pokémon ex",
          "Deck Silhouette Stamps",
          "Numbered Tutorial Cards",
          "Black Star Promos",
          "Evolution Families",
        ],
        summary: [
          "Battle Academy 2024 is the third English edition of Pokémon's introductory trading card game collection, bringing the Scarlet & Violet era's Pokémon ex mechanic to the format. Its three decks feature Pikachu ex, Armarouge ex and Darkrai ex, with distinctive Pokémon silhouettes identifying each card's original deck.",
          "Released on June 21, 2024, the collection contains 180 physical cards representing 43 distinct collector numbers, including 11 Scarlet & Violet Black Star Promos. Accounting for deck symbols and tutorial numbering produces 139 distinguishable printings. Fixed deck contents eliminate secret rares and randomized pulls, making variant identification the collection's most interesting challenge.",
        ],
        expansion_type: "Preconstructed Deck Kit",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "A new generation of Battle Academy",
          description:
            "The 2020 edition featured Pokémon-GX, followed by Pokémon V in 2022 and Pokémon ex in 2024. Together, these releases document how Pokémon adapted its signature mechanics for beginners across three consecutive TCG eras.",
        },
        {
          title: "Tutorial numbers create collectible variants",
          description:
            "The Pikachu and Armarouge decks carry numbered silhouettes corresponding to their prescribed playing order. Even identical copies of a common Pokémon or Basic Energy can therefore represent different collectible printings. The Darkrai deck uses an unnumbered silhouette because it is designed for independent play.",
        },
        {
          title: "A substantial Black Star Promo collection",
          description:
            "The product contains 11 distinct promotional cards numbered SVP 105–114 and SVP 148. Particularly appealing are the complete Mareep and Pawniard evolution families, an unusual opportunity to collect two three-stage evolution lines within a single promotional release.",
        },
        {
          title: "An international redesign",
          description:
            "Japan's original Battle Academy contained four decks with two Pokémon ex apiece. The English edition reorganized selected cards into three decks with one Pokémon ex each, supplemented by existing Scarlet & Violet expansion cards. This creates meaningful differences for collectors comparing regional releases.",
        },
      ],
      key_chase_cards: [
        {
          name: "Pikachu ex",
          number: "106",
          description:
            "Illustrator takuyoa depicts Pikachu charging toward the viewer, with branching electricity and scattered rocks extending beyond the illustration frame. Its Pikachu silhouette numbered 60 identifies the final card in the tutorial sequence. The combination of mascot appeal, energetic artwork and product-specific numbering makes this the natural centerpiece.",
        },
        {
          name: "Darkrai ex",
          number: "110",
          description:
            "5ban Graphics places a concentrated sphere of crimson energy between Darkrai's outstretched claws, contrasting sharply with the dark teal background. Its unnumbered Darkrai silhouette distinguishes it from the other two featured Pokémon ex and reflects its role as the advanced deck's centerpiece.",
        },
        {
          name: "Armarouge ex",
          number: "105",
          description:
            "PLANETA Tsuji uses dramatic perspective to bring Armarouge's enormous cannon into the foreground, with flames sweeping across the card. Its 200-damage Armor Cannon attack reinforces the illustration's subject. The Armarouge 60 stamp makes it a particularly satisfying companion to Pikachu ex.",
        },
      ],
      hidden_gems: [
        {
          name: "Miraidon",
          number: "148",
          description:
            "The easily overlooked outlier in the promotional checklist. Illustrator hncl depicts Miraidon reaching toward a brilliant sphere of energy against a deep blue sky. Its English Pikachu deck stamp is 23, coincidentally matching the Japanese card's collector number, 023/066.",
        },
        {
          name: "Picnicker",
          number: "114",
          description:
            "Susumu Maeya's cheerful woodland illustration conceals one of the product's most interesting variant challenges. Six physical copies yield five distinct stamped printings across the three decks. An additional unstamped version distributed through Twilight Masquerade Build & Battle Boxes gives dedicated Trainer collectors another comparison piece.",
        },
        {
          name: "Ampharos",
          number: "109",
          description:
            "The final stage of a consecutively numbered promotional evolution family beginning with Mareep 107 and Flaaffy 108. Ampharos appears with Pikachu stamps 28 and 47. Collecting every numbered printing across the family produces exactly nine cards, enough to fill a standard nine-pocket binder page.",
        },
        {
          name: "Skeledirge",
          number: "038/198",
          description:
            "Its Armarouge 36 stamp connects three different expansion checklists through one evolution family. The deck combines Fuecoco from Paradox Rift, Crocalor from Paldea Evolved and Skeledirge from Scarlet & Violet. Displaying them together illustrates how Battle Academy assembled its decks from existing releases.",
        },
      ],
      collecting_notes: {
        summary: [
          "The three 60-card decks contain 43 distinct collector-number identities, comprising 29 expansion cards, 11 Black Star Promos and three Basic Energy cards. The product has no independent numbered expansion checklist.",
          "Counting every distinct deck marking produces 139 collectible printings. Armarouge and Pikachu contribute 60 numbered cards each, while Darkrai contributes 19 distinct unnumbered printings. Reconstructing the original decks requires all 180 physical cards, including duplicates.",
          "The 11 promotional identities account for 28 physical cards and 21 distinguishable stamped printings. This makes the promotional collection a worthwhile intermediate goal for collectors who want greater depth without acquiring every marked Energy and Trainer card.",
        ],
        variants: [
          "Armarouge cards carry an Armarouge silhouette with a tutorial position numbered 1–60.",
          "Pikachu cards carry a Pikachu silhouette with a tutorial position numbered 1–60.",
          "Darkrai cards carry a Darkrai silhouette without a tutorial number. Repeated copies of the same card share this marking.",
          "The three featured Pokémon ex are holographic Black Star Promos. The additional eight promotional card identities are non-holographic.",
          "Picnicker 114 appears with Armarouge stamps 34 and 47, Pikachu stamps 26 and 46, and an unnumbered Darkrai stamp.",
          "The collector number at the bottom left identifies the original expansion or promotional card. The marking at the bottom right identifies its Battle Academy printing. Check both when purchasing singles.",
          "There is no separate booster-pack reverse holo collection. Ordinary expansion printings and their reverse holos belong to their original sets.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Low for the featured Pokémon ex and individual promotional identities. Completing every stamped printing requires considerably more attention because sellers may group cards with identical artwork and collector numbers. The standard booster-based master set definition does not apply to this product.",
        suggested_goals: [
          {
            title: "The three featured Pokémon ex",
            description:
              "Collect Armarouge ex 105, Pikachu ex 106 and Darkrai ex 110. Each appears once in every complete box, keeping acquisition straightforward. Pikachu's broader collector appeal can make it the most demanding purchase of the three.",
            difficulty: 8,
          },
          {
            title: "Complete promotional checklist",
            description:
              "Acquire one Battle Academy printing of every promo from SVP 105 through 114, plus Miraidon 148. Eleven cards capture all three deck leaders, two complete evolution families and the shared Supporter. Fixed distribution keeps difficulty low, although Miraidon's separate numbering makes it easy to overlook.",
            difficulty: 13,
          },
          {
            title: "The nine-card Mareep evolution page",
            description:
              "Collect Mareep stamps 2, 19, 41 and 45, Flaaffy stamps 5, 37 and 53, and Ampharos stamps 28 and 47. The nine cards document the complete evolution family and tutorial numbering system. Matching specific stamps across individual listings adds difficulty despite the small checklist.",
            difficulty: 18,
          },
          {
            title: "All 21 promotional printings",
            description:
              "Expand the 11-card promotional checklist to include every distinct tutorial number and deck silhouette. The five Picnicker variants and nine Mareep-family printings account for most of the additional work. Accurate photographs and careful tracking become important when buying singles.",
            difficulty: 24,
          },
          {
            title: "All 139 distinct Battle Academy printings",
            description:
              "Complete both numbered tutorial sequences and all 19 distinct Darkrai cards. Every printing originates from the same fixed product, limiting scarcity, but sourcing individual numbered Energy cards and repeated Trainer variants can require numerous purchases. The main challenge is identifying and locating exact copies.",
            difficulty: 38,
          },
        ],
        product_notes:
          "One complete English Battle Academy 2024 box supplies every intended printing. It also includes three deck boxes, two tutorial guides, a rules reference, a two-player board, damage counters, a metallic coin featuring the three deck leaders and a Pokémon TCG Live code card. When purchasing an opened copy, verify the numbered sequences and promotional cards before assuming that a 180-card count guarantees completeness.",
      },
      interesting_trivia: [
        {
          title: "Both tutorial decks end with the same sequence",
          description:
            "The Pikachu and Armarouge decks both place Youngster at position 59 and their respective Pokémon ex at position 60. The matching arrangement makes a distinctive four-card display.",
        },
        {
          title: "Two evolution families, two collecting experiences",
          description:
            "The Mareep and Pawniard families each appear in a 4–3–2 distribution. Tutorial numbering creates nine distinct Mareep-family printings, while Darkrai's unnumbered stamps leave only three distinct Pawniard-family printings.",
        },
        {
          title: "The box artist also illustrated Armarouge ex",
          description:
            "PLANETA Tsuji is credited with both the 2024 packaging artwork and Armarouge ex 105, giving collectors an artistic connection between the sealed product and one of its featured cards.",
        },
        {
          title: "Japan also received a pocket-sized edition",
          description:
            "The Japanese Anytime, Anywhere Battle Academy launched alongside the full edition on March 8, 2024. It contained only the Pikachu ex and Sprigatito ex decks and featured non-holographic versions of the Pokémon ex, creating additional regional variants.",
        },
      ],
      collector_verdict:
        "Battle Academy 2024 has lasting appeal for Pikachu collectors, Black Star Promo enthusiasts and collectors who enjoy documenting unusual printings. Its fixed distribution makes the core collection accessible, while the numbered silhouettes reward meticulous completionists. Collectors primarily interested in illustration rares or premium alternative artwork will find less variety, but the promotional evolution families and regional differences give this introductory product considerable depth.",
      related_expansions: [
        {
          name: "Pokémon Card Game Battle Academy (Japan, 2024)",
          reason:
            "The Japanese source release has a 66-card numbered checklist and four decks led by Pikachu ex, Sprigatito ex, Greninja ex and Lucario ex. Armarouge ex and Darkrai ex originally appeared within the Sprigatito and Greninja decks respectively. The English edition promoted them to deck leaders while omitting several other Japanese Pokémon ex.",
        },
        {
          name: "Battle Academy 2022",
          reason:
            "The immediate predecessor features Pikachu V, Cinderace V and Eevee V. Its numbered tutorial decks and unnumbered advanced deck provide a direct comparison with the 2024 edition, particularly for collectors tracing Pikachu across successive Battle Academy releases.",
        },
        {
          name: "Scarlet & Violet",
          reason:
            "The base expansion supplies 14 distinct card identities used in Battle Academy 2024, including Skeledirge, Cyclizar, Nemona and several frequently repeated Trainer cards. Comparing their original printings with the deck-stamped versions is a practical extension for variant collectors.",
        },
        {
          name: "Scarlet & Violet—Twilight Masquerade",
          reason:
            "Its Build & Battle Boxes distributed an unstamped version of Picnicker SVP 114. Collectors can display it alongside the five Battle Academy stamp variants to document all six associated English printings.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon.com — Battle Academy 2024 product contents and featured cards",
          url: "https://www.pokemon.com/us/pokemon-tcg/product-gallery/pokemon-trading-card-game-battle-academy-2024",
        },
        {
          title: "Pokémon TCG — Battle Academy official tutorial and rulebooks",
          url: "https://tcg.pokemon.com/en-us/battleacademy/",
        },
        {
          title:
            "Pokémon Card Game Japan — Original Battle Academy editions and deck contents",
          url: "https://www.pokemon-card.com/ex/svi/about/index.html",
        },
        {
          title:
            "Pokémon Card Game Japan — Miraidon 023/066 official card record",
          url: "https://www.pokemon-card.com/card-search/details.php/card/45447",
        },
      ],
      errors: null,
    },
    cardCount: 66,
    era: "Scarlet & Violet",
    releaseYear: 2024,
  },
  "Best of Promos": {
    collector_guide: {
      set_snapshot: {
        name: "Best of Promos",
        series: "e-Card Series",
        release_date: "2002-12-01",
        main_set_count: 9,
        secret_rare_count: 0,
        total_card_count: 9,
        master_set_count: null,
        key_features: [
          "BattleZone Promos",
          "Gold Winner Stamps",
          "Reverse Holofoil Reprints",
          "Japanese Promo Debuts",
          "Dark Pokémon",
          "Rocket's Pokémon",
        ],
        summary: [
          "Best of Promos, also known as Best of Game, commemorates the closing chapter of Wizards of the Coast's Pokémon TCG era. Five familiar cards returned with distinctive reverse holofoil treatments, while four previously Japanese-exclusive promotional cards made their English debuts.",
          "Catalogued with a December 1, 2002 release date, the collection was distributed in stages through July 2003, primarily through BattleZone organized play. Its nine numbered cards comprise eight Pokémon and one Trainer, with no secret rares. Gold Winner stamps and an interrupted distribution schedule produced 15 distinct standard-size versions, making completion considerably more demanding than the checklist suggests.",
        ],
        expansion_type: "Promotional Set",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "Two generations of card design",
          description:
            "The five returning cards retain their original layouts, with sparkling reverse holofoil covering the card outside the illustration. The four English debuts use non-holographic e-Card frames. This creates an unusually compact visual record of the transition between early Pokémon cards and the e-Card era.",
        },
        {
          title: "The beginning of Winner stamps",
          description:
            "Best of Game introduced the gold Winner stamp to the Pokémon TCG. The lowercase lettering, with a star above the i, appears inside the illustration. This organized-play distinction continued in subsequent Pokémon League promotions after Wizards' departure.",
        },
        {
          title: "A rare English connection to Pokémon VS",
          description:
            "Rocket's Scizor and Rocket's Sneasel are the only two VS-style Pokémon cards released outside Japan. Both are Basic Pokémon, following the Japanese VS design convention. Scizor is particularly unusual because it can enter play without evolving from Scyther.",
        },
        {
          title: "A collection shaped by an ending",
          description:
            "Wizards' loss of the Pokémon TCG license interrupted the planned promotional schedule. The final two cards consequently lack unstamped editions, permanently preserving the circumstances surrounding the end of Wizards' organized-play program.",
        },
      ],
      key_chase_cards: [
        {
          name: "Rocket's Mewtwo",
          number: "8",
          description:
            "The collection's centerpiece combines Shin-ichi Yoshida's atmospheric Gym Challenge illustration with a deep purple reverse holofoil and mandatory Winner stamp. Mewtwo's glowing energy and elongated shadow give the artwork a particularly sinister character. Its original card design was also the first to accommodate three attacks, requiring a shorter illustration window.",
        },
        {
          name: "Dark Venusaur",
          number: "7",
          description:
            "Shin-ichi Yoshida's blue-toned Venusaur crouches beneath a striking yellow flower, creating a distinctly different personality from its familiar Base Set counterpart. This was Dark Venusaur's English debut, completing an evolutionary pairing previously available in Japan. The Winner edition adds an organized-play distinction to an already unusual collectible.",
        },
        {
          name: "Rocket's Hitmonchan",
          number: "9",
          description:
            "The final numbered card revisits Ken Sugimori's Gym Heroes illustration, with Hitmonchan poised against a dark purple background. Its reverse holofoil and Winner-only distribution make it an important historical endpoint. Displaying it beside Hitmonchan 2 also reveals how differently Sugimori portrayed the same Pokémon across two expansions.",
        },
        {
          name: "Electabuzz",
          number: "1",
          description:
            "The opening card revives one of the defining attackers of the original Haymaker deck. Ken Sugimori's lightning-filled illustration gains a sparkling reverse holofoil surround. The Winner version is particularly meaningful for collectors tracing the beginnings of Pokémon's stamped tournament prizes.",
        },
      ],
      hidden_gems: [
        {
          name: "Professor Elm",
          number: "3",
          description:
            "Look closely at Ken Sugimori's illustration and you'll see Elm holding a Cyndaquil above his head. This Neo Genesis Trainer received a blue reverse holofoil treatment and was distributed at Gen Con 2003. It is the collection's sole Trainer and the only card without either a Winner or jumbo edition.",
        },
        {
          name: "Rocket's Sneasel",
          number: "5",
          description:
            "Katsura Tabata depicts Sneasel lunging through streaks of color in front of the Iron-Masked Marauder from Pokémon 4Ever. Rocket's Scizor features the same villain in a closely matching composition by a different illustrator, creating a particularly rewarding two-card movie-themed display.",
        },
        {
          name: "Dark Ivysaur",
          number: "6",
          description:
            "Its Vine Pull Poké-BODY hides an interesting change from the original Japanese promotional printing. The earlier version allowed the opponent to choose which Benched Pokémon came forward when Dark Ivysaur retreated. The English version gives that choice to Dark Ivysaur's player, substantially improving its tactical usefulness.",
        },
      ],
      collecting_notes: {
        summary: [
          "Nine cards complete the numbered checklist. Collecting every standard-size printing requires 15 cards, comprising seven unstamped editions and eight Winner editions. Adding the eight jumbo cards brings the extended collection to 23 physical versions.",
          "The collection has no booster-based master set because every card originated as a promotional release. The 15-card standard-size checklist is the most practical completionist equivalent and corresponds to PSA's Master Set Registry.",
        ],
        variants: [
          "Electabuzz 1 and Hitmonchan 2 exist as reverse holos with and without the gold Winner stamp.",
          "Professor Elm 3 exists exclusively as an unstamped reverse holo.",
          "Rocket's Scizor 4, Rocket's Sneasel 5, Dark Ivysaur 6 and Dark Venusaur 7 have non-holographic card surfaces and exist with and without the gold Winner stamp.",
          "Rocket's Mewtwo 8 and Rocket's Hitmonchan 9 exist exclusively as Winner-stamped reverse holos in standard size.",
          "All eight Pokémon have jumbo Winner editions. These lack the reverse holofoil treatment and use a printed Winner marking instead of the standard-size gold foil stamp.",
          "The BEST emblem identifies the collection. Check the lower-right corner of the illustration separately for the Winner stamp, as both stamped and unstamped cards carry the BEST emblem.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "High for the nine-card checklist and very high for all 15 standard-size versions. Rocket's Mewtwo is the principal acquisition hurdle, followed by Rocket's Hitmonchan. Both are unavoidable even for collectors seeking one copy per number. Reverse holofoil surfaces also warrant careful inspection for scratches and wear when purchasing ungraded singles.",
        suggested_goals: [
          {
            title: "The Iron-Masked Marauder pair",
            description:
              "Collect unstamped Rocket's Scizor and Rocket's Sneasel. Two comparatively accessible singles capture the collection's movie connection and its unusual VS-style design without requiring either Winner premium.",
            difficulty: 23,
          },
          {
            title: "The four English debuts",
            description:
              "Collect unstamped cards 4–7 to assemble every design that entered the English TCG through this collection. Dark Venusaur raises the acquisition cost, but the four-card goal avoids the two compulsory Winner-only cards.",
            difficulty: 43,
          },
          {
            title: "The complete numbered collection",
            description:
              "Acquire one standard-size copy of each number from 1 through 9. The entire collection fits on a single nine-pocket binder page. Rocket's Mewtwo and Rocket's Hitmonchan account for much of the difficulty because neither has a more accessible unstamped alternative.",
            difficulty: 78,
          },
          {
            title: "Every standard-size printing",
            description:
              "Collect all 15 versions, including the six stamped and unstamped pairs. This preserves the full distribution history and adds several scarce Winner cards to an already demanding numbered checklist.",
            difficulty: 87,
          },
        ],
        product_notes:
          "There were no retail booster packs or booster boxes. BattleZone organizers received prize kits containing designated promotional cards. Typical kits contained eight standard-size Winner cards, sixteen Classic promos and one jumbo Winner card. The Classic allocation often featured an earlier season's Pokémon without its Winner stamp. These allocations describe event distribution and cannot be interpreted as booster pull rates.",
      },
      interesting_trivia: [
        {
          title: "Hitmonchan lost 10 HP",
          description:
            "Hitmonchan 2 displays 60 HP despite its Base Set counterpart having 70 HP. The familiar artwork and attacks make the discrepancy easy to overlook. It is a documented printing error.",
        },
        {
          title: "Number five arrived before number two",
          description:
            "Rocket's Sneasel 5 was January 2003's BattleZone Winner card. Hitmonchan 2 followed in February and Rocket's Scizor 4 in March. Numerical order therefore differs from the original distribution sequence.",
        },
        {
          title: "Three consecutive Shin-ichi Yoshida illustrations",
          description:
            "Dark Ivysaur, Dark Venusaur and Rocket's Mewtwo occupy numbers 6–8. All three share the same illustrator, giving collectors an opportunity to compare Yoshida's work across two card layouts and dramatically different finishes.",
        },
        {
          title: "A Game Boy Color connection",
          description:
            "Dark Ivysaur and Dark Venusaur originally appeared together in Japan's Pokémon Card Trainers magazine in 2001. Their original promotional printings carried a GB symbol referencing the Japan-exclusive Pokémon Trading Card Game 2 video game.",
        },
      ],
      collector_verdict:
        "Best of Promos offers an unusually concentrated record of early competitive Pokémon, Japanese-exclusive designs and Wizards of the Coast's final organized-play program. The four English debuts make a particularly satisfying collection for artwork and regional-release enthusiasts. Budget-conscious collectors can build meaningful pairs, while completionists should expect Rocket's Mewtwo to dominate the effort required for an otherwise compact set.",
      related_expansions: [
        {
          name: "Pokémon Web",
          reason:
            "The Japanese expansion contains Dark Ivysaur 017/048 and Dark Venusaur 041/048. These e-Card printings supplied the designs subsequently released in English through Best of Promos.",
        },
        {
          name: "P Promotional Cards",
          reason:
            "Japan's Rocket's Scizor 002/P and Rocket's Sneasel 003/P originated as separate magazine promotions in 2001. Collecting them alongside the English versions highlights the international adaptation of VS-style cards.",
        },
        {
          name: "Base Set",
          reason:
            "Electabuzz 20/102 and Hitmonchan 7/102 supplied the collection's first two designs. Comparing the originals with their promotional counterparts reveals the reverse holofoil treatment and Hitmonchan's unexpected HP discrepancy.",
        },
        {
          name: "Gym Challenge",
          reason:
            "Rocket's Mewtwo 14/132 introduced the artwork and three-attack layout reused for Best of Promos 8. The original holo and promotional reverse holo form a compelling comparison of two different foil treatments.",
        },
      ],
      sources: [
        {
          title: "PSA — Best of Game Master Set Checklist",
          url: "https://www.psacard.com/psasetregistry/tcg/english-company-sets/2003-pokemon-best-game-promo-master/composition/16182",
        },
        {
          title:
            "Pokumon — Wizards Pokémon League BattleZone History and Prize Kits",
          url: "https://pokumon.com/wizards-pokemon-league-year-4-battlezone/",
        },
        {
          title: "Bulbapedia — Best of Game Release History and Card Variants",
          url: "https://bulbapedia.bulbagarden.net/wiki/Best_of_Game_(TCG)",
        },
        {
          title: "Pokellector — Best of Game Release Date and Card Gallery",
          url: "https://www.pokellector.com/Best-of-Game-Expansion/",
        },
      ],
      errors: null,
    },
    cardCount: 9,
    era: "Other",
    releaseYear: 2002,
  },
  "Black and White": {
    collector_guide: {
      set_snapshot: {
        name: "Black & White",
        series: "Black & White",
        release_date: "2011-04-25",
        main_set_count: 114,
        secret_rare_count: 1,
        total_card_count: 115,
        master_set_count: 219,
        key_features: [
          "Generation V Debut",
          "First Full Art Cards",
          "Unova Starters",
          "Reshiram & Zekrom",
          "Secret Rare Pikachu",
          "Abilities Debut",
        ],
        summary: [
          "Black & White opened the Pokémon TCG’s fifth generation with a remarkably focused introduction to Unova. Every Pokémon in the main set belongs to Generation V, with the three starter families receiving two complete illustrated evolution lines each. The expansion also introduced Full Art cards, establishing one of the most enduring traditions in Pokémon collecting.",
          "Released in English on April 25, 2011, the expansion contains 114 main-set cards and one secret rare. Alongside its new card layout, Black & White introduced Abilities and reorganized the numbering system, making complete evolution families particularly satisfying to display together.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The beginning of Full Art collecting",
          description:
            "Black & White introduced a dedicated Full Art treatment that extended the Pokémon illustration and foil across the card face. These early designs used restrained, nearly monochromatic backgrounds, giving them a distinctive appearance compared with the more elaborate Full Arts that followed.",
        },
        {
          title: "Two artistic interpretations of every starter family",
          description:
            "Snivy, Tepig and Oshawott each receive two cards at every evolutionary stage. Kagemaru Himeno illustrates one complete Snivy line, Kouki Saitou handles Tepig and Masakazu Fukuda illustrates Oshawott. The corresponding alternative lines are all illustrated by 5ban Graphics, creating an unusually cohesive comparison between individual illustrators and computer-rendered artwork.",
        },
        {
          title: "The introduction of Abilities",
          description:
            "Abilities replaced the separate Poké-Power and Poké-Body classifications. Five Pokémon showcase the new mechanic, covering healing, Energy acceleration, damage reduction and resource redistribution. All five are holographic Stage 2 Pokémon illustrated by 5ban Graphics, making them a particularly coherent historical collection.",
        },
        {
          title: "A new approach to set organization",
          description:
            "Pokémon were arranged primarily by type and then by National Pokédex order, keeping evolutionary relatives together across different rarities. Trainer cards also gained a clearer hierarchy encompassing Items, Supporters and Stadiums. Both changes helped establish the structure familiar to modern collectors.",
        },
      ],
      key_chase_cards: [
        {
          name: "Zekrom",
          number: "114/114",
          description:
            "One of the TCG’s first two Full Arts. The dark, almost monochromatic composition by 5ban Graphics uses fine silver outlines to separate Zekrom from its surroundings. Its imposing silhouette, historical significance and position at the very end of the main checklist make it a centerpiece of the expansion.",
        },
        {
          name: "Reshiram",
          number: "113/114",
          description:
            "Pale blue shading and sweeping white wings give Reshiram a luminous appearance opposite Zekrom’s dark composition. Together, the two illustrations translate the games’ contrasting visual identities into a matching pair that captures the origins of Full Art collecting.",
        },
        {
          name: "Pikachu",
          number: "115/114",
          description:
            "The expansion’s only secret rare and its sole Pokémon from outside Generation V. Kouki Saitou depicts Pikachu bounding through a sunny meadow. Its unusual Pokédex text directly congratulates the collector for discovering the card, adding a playful personal touch to an already unexpected inclusion.",
        },
        {
          name: "Zoroark",
          number: "71/114",
          description:
            "Naoki Saito’s dynamic illustration uses streaks of blue and violet to emphasize Zoroark’s movement and crimson mane. Its Foul Play attack copies an opposing Pokémon’s attack, an especially fitting translation of the species’ illusion-based identity into gameplay.",
        },
        {
          name: "Emboar",
          number: "20/114",
          description:
            "The Inferno Fandango version of Emboar has genuine competitive pedigree. Its Ability allowed repeated Fire Energy attachments from the hand and powered David Cohen’s Magnezone deck to the 2011 Masters World Championship title. Check the collector number carefully, as the adjacent Emboar has different attacks and artwork.",
        },
      ],
      hidden_gems: [
        {
          name: "Reuniclus",
          number: "57/114",
          description:
            "Damage Swap revives a mechanic familiar from Base Set Alakazam. Ross Cawthon used it to redistribute damage in his 2011 World Championships finalist deck, The Truth. Pairing the two Psychic-type holographics creates a fascinating comparison across twelve years of card design.",
        },
        {
          name: "Whirlipede",
          number: "53/114",
          description:
            "Masakazu Fukuda captures Whirlipede hurtling through flying debris. He also illustrated the adjacent Venipede and Scolipede, whose lush vegetation frames the evolution line at either end. The three consecutive cards form an inexpensive illustration study with a strong sense of movement and scale.",
        },
        {
          name: "Professor Juniper",
          number: "101/114",
          description:
            "Ken Sugimori depicts Unova’s professor outside her laboratory. The expansion’s only Supporter brings back Base Set Professor Oak’s famous discard-and-draw-seven effect under the newer Supporter rules, making this uncommon a meaningful link between the original game and modern deck building.",
        },
        {
          name: "Lillipup",
          number: "81/114",
          description:
            "Warm woodland light and soft textures distinguish sui’s illustration from the neighboring Lillipup. The artist contributed just four illustrations to this expansion, allowing collectors to assemble a small, visually consistent collection using ordinary commons and an uncommon.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 114-card main set consists of 91 regular Pokémon cards, 13 Trainers, eight basic Energy cards and two Full Arts. Adding secret rare Pikachu brings the numbered collection to 115 cards.",
          "Cards 1–104 each have a booster-pack reverse holo counterpart, bringing the master set to 219 cards. The official checklist identifies these eligible parallels with hexagonal checkboxes. The eight basic Energy cards, two Full Arts and secret rare have no additional booster-pack reverse holo versions.",
          "The first 91 numbered cards represent exactly 72 distinct Pokémon species. Collecting one representative of each fills eight nine-pocket binder pages and provides an unusually neat alternative to completing the entire expansion.",
        ],
        variants: [
          "Standard holographics feature a horizontal striped foil pattern within the illustration. The main set contains 12 regular holo rares.",
          "Reverse holos have a reflective finish surrounding the illustration. Black & White uses a plain reverse foil treatment, preceding the repeating type-symbol pattern introduced in Emerging Powers.",
          "The theme decks contain distinctive cracked-ice holographic and non-holographic versions of Serperior 5/114, Emboar 19/114 and Samurott 31/114. These product-exclusive variants fall outside the 219-card master set.",
          "Additional promotional variants include stamped prerelease Darmanitan, Pokémon League crosshatch foils and special product-exclusive holographics. Their shared collector numbers make photographs of the actual card particularly useful when buying singles.",
        ],
        pull_rates: [
          {
            rarity: "Parallel foil (reverse holo)",
            rate: "One guaranteed per standard 10-card English booster pack (100%). Official Full Art and secret rare pull rates are unavailable.",
          },
        ],
        pull_rates_sources: [
          {
            title: "Pokémon.com — Black & White Booster Pack Contents",
            url: "https://www.pokemon.com/us/pokemon-tcg/black-white?section=overview",
          },
        ],
        completion_difficulty:
          "Moderate for a representative Unova collection, challenging for the numbered set and considerably harder for the master set. The two original Full Arts and secret rare Pikachu account for a substantial share of the acquisition cost. Completing all 104 reverse holos introduces a separate challenge, particularly when seeking consistently clean foil surfaces.",
        suggested_goals: [
          {
            title: "The four illustrations by sui",
            description:
              "Collect Pansage 7/114, Alomomola 38/114, Lillipup 81/114 and Minccino 88/114. Their soft lighting and expressive compositions make a cohesive miniature collection. Three commons and one uncommon keep acquisition straightforward and inexpensive.",
            difficulty: 8,
          },
          {
            title: "Two pages of Unova starters",
            description:
              "Collect cards 1–6, 15–20 and 27–32. Arrange the nine individually illustrated cards on one page and their nine 5ban Graphics counterparts on another. Six holo rares provide the main challenge, while the remaining cards are commons and uncommons.",
            difficulty: 24,
          },
          {
            title: "The 72-species Unova collection",
            description:
              "Choose one card for every distinct Pokémon represented in positions 1–91. This eight-page collection captures the expansion’s regional identity while allowing flexibility between duplicate species. Several holo rares are necessary, but all three premium chase cards can be omitted.",
            difficulty: 35,
          },
          {
            title: "The original Full Art dragon pair",
            description:
              "Acquire Reshiram 113/114 and Zekrom 114/114 alongside their regular holographic counterparts, 26/114 and 47/114. The four cards demonstrate how dramatically the new format changed familiar artwork presentation. The cost of both original Full Arts makes this a substantial goal despite its small size.",
            difficulty: 48,
          },
          {
            title: "Complete numbered collection",
            description:
              "Collect all 115 individually numbered cards, including Pikachu. The relatively compact checklist makes steady progress achievable, although securing all three premium cards and the original holo rares requires a meaningful budget.",
            difficulty: 64,
          },
          {
            title: "Complete booster-pack master set",
            description:
              "Assemble all 219 cards, including every eligible reverse holo. The 104 additional parallels nearly double the collection, and locating individual reverse holos in matching condition can require purchases from numerous sellers. The absence of large secret rare or supplementary subsets keeps the challenge manageable for dedicated collectors.",
            difficulty: 79,
          },
        ],
        product_notes:
          "Black & White was a standard retail expansion sold in 10-card booster packs featuring four artwork designs depicting Reshiram, Zekrom, Zoroark and Zebstrika. Green Tornado, Red Frenzy and Blue Assault theme decks launched on April 6, 2011, ahead of the April 25 booster release. Each included a code to unlock its digital counterpart in Pokémon TCG Online’s Trainer Challenge.",
      },
      interesting_trivia: [
        {
          title: "The official checklist hides the surprise",
          description:
            "Pokémon’s original printable checklist ends with Zekrom at 114/114. The official Card-Dex continues onto a final page dedicated exclusively to secret rare Pikachu.",
        },
        {
          title: "Every original Ability shares an illustrator",
          description:
            "Serperior 6/114, Emboar 20/114, Samurott 32/114, Reuniclus 57/114 and Klinklang 76/114 are the expansion’s five Ability-bearing Pokémon. Every one credits 5ban Graphics.",
        },
        {
          title: "An unexpected booster-pack mascot",
          description:
            "Zebstrika appears alongside three holographic Pokémon on the four booster designs, despite receiving only an uncommon and a non-holographic rare in the standard set.",
        },
        {
          title: "Pikachu appeared in both Japanese expansions",
          description:
            "The same secret rare Pikachu appeared as 056/053 in both Black Collection and White Collection. English collectors received a single numbered version when material from the two Japanese releases was combined.",
        },
      ],
      collector_verdict:
        "Black & White is particularly rewarding for Unova enthusiasts and collectors interested in the origins of modern Full Art cards. Its paired starter illustrations and compact regional roster offer substantial artistic depth at accessible entry points. Completing the numbered set requires a disproportionate investment in three cards, while the master set rewards collectors who enjoy tracking down older foil variants.",
      related_expansions: [
        {
          name: "Black Collection (Japanese)",
          reason:
            "Released on December 17, 2010, this Japanese source expansion contains the original Reshiram Full Art at 055/053. Its Tornadus Full Art was held back from the English debut expansion and subsequently appeared in Emerging Powers.",
        },
        {
          name: "White Collection (Japanese)",
          reason:
            "The companion Japanese release contains Zekrom at 055/053 and the original Thundurus Full Art. Collecting both Japanese dragons highlights a regional numbering difference, as their Full Arts exceed the Japanese set denominators but occupy regular numbered positions in English.",
        },
        {
          name: "Black & White—Emerging Powers",
          reason:
            "The next English expansion introduced additional cards from the original Japanese releases, including Thundurus 97/98 and Tornadus 98/98. These two Full Arts complement the original dragon pair and document the early development of the format.",
        },
        {
          name: "Celebrations",
          reason:
            "The 2021 Classic Collection revisited both original Full Art dragons using their original collector numbers. Its distinctive 25th-anniversary Pikachu emblem and different foil finish make the reprints easy to distinguish and offer an accessible way to display the iconic designs.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon TCG — Black & White Official Checklist and Parallel Cards",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/bw1_web_cardlist_en.pdf",
        },
        {
          title:
            "Pokémon TCG — Black & White Card-Dex, Illustrators and Secret Rare",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/black_white.pdf",
        },
        {
          title: "Pokémon TCG — Emerging Powers Official Checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/bw2_web_cardlist_en.pdf",
        },
        {
          title: "Pokémon TCG — Celebrations and Classic Collection Checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/25th_web_cardlist_en.pdf",
        },
      ],
      errors: null,
    },
    cardCount: 115,
    era: "Black & White",
    releaseYear: 2011,
  },
  "Black and White Promos": {
    collector_guide: {
      set_snapshot: {
        name: "BW Black Star Promos",
        series: "Black & White",
        release_date: "2011-03-09",
        main_set_count: 99,
        secret_rare_count: 0,
        total_card_count: 99,
        master_set_count: null,
        key_features: [
          "Unova Starters",
          "Pokémon-EX",
          "Team Plasma",
          "Eeveelutions",
          "World Championships Promos",
          "Victory Cup Trophies",
        ],
        summary: [
          "The BW Black Star Promos capture the Black & White era through retail exclusives, tournament prizes and commemorative cards. The series opened on March 9, 2011, with Snivy, Tepig and Oshawott in Sneak-Peek Tins, introducing collectors to Unova ahead of the English Black & White expansion.",
          "Running through December 2013, the series contains 99 physically released English cards across 101 assigned numbers, with two unreleased entries and no secret rares. Highlights include 13 Pokémon-EX, distinctive Team Plasma artwork, eight coordinated Eevee family promos and three World Championships Stadium cards that document the era's competitive history.",
        ],
        expansion_type: "Promotional Set",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "A record of the Unova era",
          description:
            "The opening promos feature Unova's three first partners, followed by its legendary dragons and eventually the starters' fully evolved forms. Their progression gives collectors a concise visual history of Generation V's introduction to the international TCG.",
        },
        {
          title: "Four generations of Pokémon-EX tins",
          description:
            "Twelve of the 13 Pokémon-EX promos came in four groups of three, covering the original EX Tins, Legendary EX Tins, EX Power Tins and Team Plasma Tins. The remaining card, Tornadus-EX BW96, was a Legendary Treasures prerelease promo. These groups provide a natural way to organize the era's signature two-Prize Pokémon.",
        },
        {
          title: "Team Plasma's distinctive visual identity",
          description:
            "Team Plasma cards introduced blue borders, a faction designation and a shield emblem. The promotional series extends this treatment to Full Art Pokémon and alternate-art Pokémon-EX, making the faction recognizable across several otherwise separate products.",
        },
        {
          title: "Tournament history preserved in print",
          description:
            "Seven prerelease promos span Dark Explorers through Legendary Treasures. Separate staff versions, seasonal Battle Road prizes and World Championships stamps preserve details about when and how individual cards were distributed. Matching these details adds a historical dimension to collecting.",
        },
      ],
      key_chase_cards: [
        {
          name: "Tropical Beach",
          number: "BW28",
          description:
            "Naoki Saito depicts the three Unova starters enjoying a beach holiday in this 2011 World Championships promo. Its ability to replenish a player's hand to seven cards at the cost of ending their turn helped Ross Cawthon's unconventional deck reach the 2011 Worlds finals. Few event promos combine such memorable artwork with documented competitive importance.",
        },
        {
          name: "Victory Cup",
          number: "BW31",
          description:
            "Awarded to first-place Battle Road competitors, this trophy features Victini, the three Unova starters, Reshiram and Zekrom in artwork by 5ban Graphics. Its placement lettering and seasonal stamp connect each copy to a specific competitive achievement. Matching it with the second- and third-place cards recreates the tournament podium.",
        },
        {
          name: "Umbreon",
          number: "BW93",
          description:
            "Umbreon's yellow rings stand out against a patterned nighttime backdrop of stars and crescent moons. The Pokémon Company Art Team created a coordinated visual identity for the eight Eevee family promos, originally released through Japan's 2012 Eevee Collection campaign. Umbreon makes a particularly striking centerpiece for the group.",
        },
        {
          name: "Champions Festival",
          number: "BW95",
          description:
            "The inaugural Champions Festival commemorates the 2013 Vancouver World Championships. Naoki Saito's illustration places Bidoof, Oshawott and Wailmer against the North Shore Mountains. Subsequent World Championships continued the card with new location-specific artwork, giving this original printing importance beyond the Black & White era.",
        },
        {
          name: "Mew",
          number: "BW98",
          description:
            "Naoki Saito's playful, floating Mew is framed by luminous green and yellow foliage. The artwork originated on Japanese promo 220/BW-P, awarded to participants at Battle Carnival 2013 Spring, before reaching English collectors through Legendary Treasures three-pack blisters. The two releases make an appealing international artwork pair.",
        },
      ],
      hidden_gems: [
        {
          name: "Battle City",
          number: "BW39",
          description:
            "Hideaki Hakozaki illustrates Mewtwo and Kyurem clashing above a city, making this Stadium an easily overlooked addition to either Pokémon's collection. Its Japanese counterpart, 107/BW-P, features additional expansion branding and the CoroCoro dragon mascot behind the rules text.",
        },
        {
          name: "Meloetta",
          number: "BW69",
          description:
            "Shin Nagasawa's illustration captures Pirouette Forme Meloetta mid-spin, with Meowth flying through the upper-left corner and Crustle behind it. Pair it with the moonlit Aria Forme BW68 to showcase Meloetta's transformation and the corresponding change from Psychic to Fighting type.",
        },
        {
          name: "N",
          number: "BW100",
          description:
            "Yusuke Ohmura's reflective portrait gives this influential Supporter a quieter character study. The original Pokémon League mirror holo and subsequent non-holo Battle Arena Deck printing share the same number, offering a compact illustration of how distribution changes a card's collectible identity.",
        },
      ],
      collecting_notes: {
        summary: [
          "The numbering runs from BW01 to BW101, but Pikachu BW77 and Raichu BW78 never received physical English releases. A complete numbered collection therefore contains 99 cards, fitting exactly into eleven nine-pocket binder pages.",
          "There are no additional secret rares or separately numbered subsets. A conventional booster-based master set count is inapplicable because the entire series consists of promotional releases. Collectors pursuing every documented printing should maintain a separate checklist for finishes, event stamps and distribution variants.",
          "The six numbered Victory Cup and World Championships cards represent the greatest structural obstacle to completion. Several retail exclusives also require substantial collecting budgets, particularly the Team Plasma Full Arts and Eevee family promos.",
        ],
        variants: [
          "Minccino BW13, Scraggy BW25 and Luxio BW34 exist in Cosmos and Cracked Ice holofoil finishes. Look for rounded reflective patterns versus angular, fractured foil shapes.",
          "Riolu BW33 and Keldeo BW60 have both holographic and non-holographic printings. Keldeo's non-holo version accompanied the Kyurem VS. The Sword of Justice DVD.",
          "Drifblim BW64, Ninetales BW66 and Ampharos BW67 have Pixel Cosmos and Smooth Cosmos holofoil variants associated with different blister releases.",
          "Victory Cup BW29, BW30 and BW31 represent third, second and first place respectively. Each has four seasonal stamps, producing twelve combinations across the three numbers.",
          "Prerelease participation and Staff copies share their card numbers. World Championships promos also have additional staff and placement stamps, including exceptionally restricted finalist and champion versions.",
          "N BW100 appears as a mirror holo with the Pokémon League logo and as a non-holo without that logo in the Rayquaza vs. Keldeo Battle Arena Decks.",
          "Check Tropical Beach carefully for World Championships Deck reprints. These reproductions have silver borders, printed player signatures and distinctive card backs, distinguishing them from the original event promos.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Very high for all 99 numbered cards and exceptionally high for every event variant. Most retail promos can be pursued individually, while tournament prizes have restricted original distribution. Even a numbered collection requires six cards associated with Battle Roads or Worlds. The difficulty scores below assume ungraded English singles and exclude optional variants unless specified.",
        suggested_goals: [
          {
            title: "Unova starter showcase",
            description:
              "Collect BW01–BW03, BW06–BW08 and BW20–BW22. Arrange each starter's two introductory promos alongside its final evolution on a single nine-pocket page. All nine originated in retail products, keeping this goal relatively accessible despite the age of the cards.",
            difficulty: 23,
          },
          {
            title: "Seven prerelease promos",
            description:
              "Collect BW40, BW48, BW53, BW51, BW75, BW84 and BW96 in expansion release order. Together they document seven consecutive expansions from Dark Explorers through Legendary Treasures. Event distribution makes the group more demanding than ordinary tin promos, although accepting standard participation copies avoids the scarcity of Staff versions.",
            difficulty: 46,
          },
          {
            title: "The Sylveon Collection page",
            description:
              "Collect BW87–BW94 and add Sylveon XY04 to recreate the original nine-card product lineup. The coordinated patterns and contrasting colors reward displaying the cards together. Competition from individual Eeveelution collectors, especially for Umbreon, makes this an expensive goal for its modest size.",
            difficulty: 65,
          },
          {
            title: "Complete numbered English collection",
            description:
              "Acquire one original physical English printing of every issued number, accepting any documented seasonal stamp or finish. The 99-card requirement combines numerous discontinued retail products with three Battle Road trophies and three Worlds promos. These restricted distributions make completion a substantial long-term undertaking even without premium variants.",
            difficulty: 94,
          },
        ],
        product_notes:
          "There was no dedicated BW Black Star Promos booster box. Cards appeared in tins, blisters, collection boxes, DVD releases, Pokémon League distributions and organized-play events. Buying singles is the most direct route to completion. Oversized cards, anniversary reprints and World Championships Deck reproductions can be tracked separately.",
      },
      interesting_trivia: [
        {
          title: "The two missing numbers",
          description:
            "Pikachu BW77 and Raichu BW78 were planned for Plasma Freeze blisters. Their images briefly appeared in Pokémon's online database in July 2014, and the cards were available in Pokémon TCG Online. Their Japanese counterparts, 151/BW-P and 152/BW-P, received physical releases.",
        },
        {
          title: "Psyduck's three-year holiday",
          description:
            "Psyduck appears in all three Worlds Stadium illustrations. Look for it floating offshore in Tropical Beach BW28, behind the dancers in BW50 and riding Wailmer's water spout in Champions Festival BW95.",
        },
        {
          title: "An unusual pair of leading zeros",
          description:
            "Reshiram and Zekrom from the New Legends Tins are printed BW004 and BW005. The surrounding cards use two-digit numbering, making the extra zero a genuine cataloguing detail worth preserving.",
        },
        {
          title: "Two different Tropical Beaches",
          description:
            "The 2012 Tropical Beach BW50 retains the original card's effect but replaces the starter trio with Pikachu, Pansage, Pansear and Panpour dancing onstage. Both illustrations are by Naoki Saito.",
        },
      ],
      collector_verdict:
        "BW Black Star Promos offers an unusually rich combination of Unova nostalgia, coordinated artwork and competitive history. Budget-conscious collectors can build meaningful starter and character collections, while art enthusiasts have distinctive Eeveelution and Team Plasma groups to pursue. The tournament exclusives make full completion disproportionately demanding, giving carefully chosen thematic collections particular appeal.",
      related_expansions: [
        {
          name: "BW-P Promotional cards",
          reason:
            "The Japanese promotional series contains numerous original artwork releases later adapted for English distribution, including Umbreon 188/BW-P and Mew 220/BW-P. It also provides physical counterparts to the unreleased English Pikachu and Raichu promos.",
        },
        {
          name: "Black & White—Dark Explorers",
          reason:
            "The seven Eevee evolutions in the Sylveon Collection reinterpret cards from Dark Explorers with coordinated alternate artwork. Comparing both groups reveals how dramatically art direction can change the presentation of identical gameplay designs.",
        },
        {
          name: "Team Plasma Battle Gift Set",
          reason:
            "This Japanese product supplied the Full Art Darkrai BW73 and Giratina BW74. Other cards from the product appeared in Plasma Freeze, making it a useful reference for collectors reconstructing the original Japanese lineup.",
        },
        {
          name: "XY Black Star Promos",
          reason:
            "Sylveon XY04 completes the nine-card Sylveon Collection alongside BW87–BW94. Champions Festival also continued into the XY era with XY27, XY91 and XY176, creating a second direct collecting connection between the two promotional series.",
        },
      ],
      sources: [
        {
          title: "Bulbapedia – BW Black Star Promos checklist and variants",
          url: "https://bulbapedia.bulbagarden.net/wiki/BW_Black_Star_Promos_(TCG)",
        },
        {
          title:
            "Bulbapedia – Black & White merchandise and distribution history",
          url: "https://bulbapedia.bulbagarden.net/wiki/Black_%26_White_TCG_Series_merchandise",
        },
        {
          title:
            "Pokémon – Black & White competitive history and Tropical Beach",
          url: "https://www.pokemon.com/uk/news/favorite-black-white-series-cards-of-pokemon-tcg-superstars",
        },
        {
          title: "Pokémon – Sylveon Collection product guide",
          url: "https://www.pokemon.com/uk/pokemon-tcg/product-gallery/bw-sylveon-collection/",
        },
      ],
      errors: null,
    },
    cardCount: 101,
    era: "Black & White",
    releaseYear: 2011,
  },
  "Blister Exclusives": {
    collector_guide: {},
    era: "Promo",
  },
  "Boundaries Crossed": {
    collector_guide: {
      set_snapshot: {
        name: "Black & White",
        series: "Black & White",
        release_date: "2011-04-25",
        main_set_count: 114,
        secret_rare_count: 1,
        total_card_count: 115,
        master_set_count: 219,
        key_features: [
          "Generation V Debut",
          "First Full Art Cards",
          "Unova Starters",
          "Reshiram & Zekrom",
          "Secret Rare Pikachu",
          "Abilities Debut",
        ],
        summary: [
          "Black & White opened the Pokémon TCG’s fifth generation with a remarkably focused introduction to Unova. Every Pokémon in the main set belongs to Generation V, with the three starter families receiving two complete illustrated evolution lines each. The expansion also introduced Full Art cards, establishing one of the most enduring traditions in Pokémon collecting.",
          "Released in English on April 25, 2011, the expansion contains 114 main-set cards and one secret rare. Alongside its new card layout, Black & White introduced Abilities and reorganized the numbering system, making complete evolution families particularly satisfying to display together.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The beginning of Full Art collecting",
          description:
            "Black & White introduced a dedicated Full Art treatment that extended the Pokémon illustration and foil across the card face. These early designs used restrained, nearly monochromatic backgrounds, giving them a distinctive appearance compared with the more elaborate Full Arts that followed.",
        },
        {
          title: "Two artistic interpretations of every starter family",
          description:
            "Snivy, Tepig and Oshawott each receive two cards at every evolutionary stage. Kagemaru Himeno illustrates one complete Snivy line, Kouki Saitou handles Tepig and Masakazu Fukuda illustrates Oshawott. The corresponding alternative lines are all illustrated by 5ban Graphics, creating an unusually cohesive comparison between individual illustrators and computer-rendered artwork.",
        },
        {
          title: "The introduction of Abilities",
          description:
            "Abilities replaced the separate Poké-Power and Poké-Body classifications. Five Pokémon showcase the new mechanic, covering healing, Energy acceleration, damage reduction and resource redistribution. All five are holographic Stage 2 Pokémon illustrated by 5ban Graphics, making them a particularly coherent historical collection.",
        },
        {
          title: "A new approach to set organization",
          description:
            "Pokémon were arranged primarily by type and then by National Pokédex order, keeping evolutionary relatives together across different rarities. Trainer cards also gained a clearer hierarchy encompassing Items, Supporters and Stadiums. Both changes helped establish the structure familiar to modern collectors.",
        },
      ],
      key_chase_cards: [
        {
          name: "Zekrom",
          number: "114/114",
          description:
            "One of the TCG’s first two Full Arts. The dark, almost monochromatic composition by 5ban Graphics uses fine silver outlines to separate Zekrom from its surroundings. Its imposing silhouette, historical significance and position at the very end of the main checklist make it a centerpiece of the expansion.",
        },
        {
          name: "Reshiram",
          number: "113/114",
          description:
            "Pale blue shading and sweeping white wings give Reshiram a luminous appearance opposite Zekrom’s dark composition. Together, the two illustrations translate the games’ contrasting visual identities into a matching pair that captures the origins of Full Art collecting.",
        },
        {
          name: "Pikachu",
          number: "115/114",
          description:
            "The expansion’s only secret rare and its sole Pokémon from outside Generation V. Kouki Saitou depicts Pikachu bounding through a sunny meadow. Its unusual Pokédex text directly congratulates the collector for discovering the card, adding a playful personal touch to an already unexpected inclusion.",
        },
        {
          name: "Zoroark",
          number: "71/114",
          description:
            "Naoki Saito’s dynamic illustration uses streaks of blue and violet to emphasize Zoroark’s movement and crimson mane. Its Foul Play attack copies an opposing Pokémon’s attack, an especially fitting translation of the species’ illusion-based identity into gameplay.",
        },
        {
          name: "Emboar",
          number: "20/114",
          description:
            "The Inferno Fandango version of Emboar has genuine competitive pedigree. Its Ability allowed repeated Fire Energy attachments from the hand and powered David Cohen’s Magnezone deck to the 2011 Masters World Championship title. Check the collector number carefully, as the adjacent Emboar has different attacks and artwork.",
        },
      ],
      hidden_gems: [
        {
          name: "Reuniclus",
          number: "57/114",
          description:
            "Damage Swap revives a mechanic familiar from Base Set Alakazam. Ross Cawthon used it to redistribute damage in his 2011 World Championships finalist deck, The Truth. Pairing the two Psychic-type holographics creates a fascinating comparison across twelve years of card design.",
        },
        {
          name: "Whirlipede",
          number: "53/114",
          description:
            "Masakazu Fukuda captures Whirlipede hurtling through flying debris. He also illustrated the adjacent Venipede and Scolipede, whose lush vegetation frames the evolution line at either end. The three consecutive cards form an inexpensive illustration study with a strong sense of movement and scale.",
        },
        {
          name: "Professor Juniper",
          number: "101/114",
          description:
            "Ken Sugimori depicts Unova’s professor outside her laboratory. The expansion’s only Supporter brings back Base Set Professor Oak’s famous discard-and-draw-seven effect under the newer Supporter rules, making this uncommon a meaningful link between the original game and modern deck building.",
        },
        {
          name: "Lillipup",
          number: "81/114",
          description:
            "Warm woodland light and soft textures distinguish sui’s illustration from the neighboring Lillipup. The artist contributed just four illustrations to this expansion, allowing collectors to assemble a small, visually consistent collection using ordinary commons and an uncommon.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 114-card main set consists of 91 regular Pokémon cards, 13 Trainers, eight basic Energy cards and two Full Arts. Adding secret rare Pikachu brings the numbered collection to 115 cards.",
          "Cards 1–104 each have a booster-pack reverse holo counterpart, bringing the master set to 219 cards. The official checklist identifies these eligible parallels with hexagonal checkboxes. The eight basic Energy cards, two Full Arts and secret rare have no additional booster-pack reverse holo versions.",
          "The first 91 numbered cards represent exactly 72 distinct Pokémon species. Collecting one representative of each fills eight nine-pocket binder pages and provides an unusually neat alternative to completing the entire expansion.",
        ],
        variants: [
          "Standard holographics feature a horizontal striped foil pattern within the illustration. The main set contains 12 regular holo rares.",
          "Reverse holos have a reflective finish surrounding the illustration. Black & White uses a plain reverse foil treatment, preceding the repeating type-symbol pattern introduced in Emerging Powers.",
          "The theme decks contain distinctive cracked-ice holographic and non-holographic versions of Serperior 5/114, Emboar 19/114 and Samurott 31/114. These product-exclusive variants fall outside the 219-card master set.",
          "Additional promotional variants include stamped prerelease Darmanitan, Pokémon League crosshatch foils and special product-exclusive holographics. Their shared collector numbers make photographs of the actual card particularly useful when buying singles.",
        ],
        pull_rates: [
          {
            rarity: "Parallel foil (reverse holo)",
            rate: "One guaranteed per standard 10-card English booster pack (100%). Official Full Art and secret rare pull rates are unavailable.",
          },
        ],
        pull_rates_sources: [
          {
            title: "Pokémon.com — Black & White Booster Pack Contents",
            url: "https://www.pokemon.com/us/pokemon-tcg/black-white?section=overview",
          },
        ],
        completion_difficulty:
          "Moderate for a representative Unova collection, challenging for the numbered set and considerably harder for the master set. The two original Full Arts and secret rare Pikachu account for a substantial share of the acquisition cost. Completing all 104 reverse holos introduces a separate challenge, particularly when seeking consistently clean foil surfaces.",
        suggested_goals: [
          {
            title: "The four illustrations by sui",
            description:
              "Collect Pansage 7/114, Alomomola 38/114, Lillipup 81/114 and Minccino 88/114. Their soft lighting and expressive compositions make a cohesive miniature collection. Three commons and one uncommon keep acquisition straightforward and inexpensive.",
            difficulty: 8,
          },
          {
            title: "Two pages of Unova starters",
            description:
              "Collect cards 1–6, 15–20 and 27–32. Arrange the nine individually illustrated cards on one page and their nine 5ban Graphics counterparts on another. Six holo rares provide the main challenge, while the remaining cards are commons and uncommons.",
            difficulty: 24,
          },
          {
            title: "The 72-species Unova collection",
            description:
              "Choose one card for every distinct Pokémon represented in positions 1–91. This eight-page collection captures the expansion’s regional identity while allowing flexibility between duplicate species. Several holo rares are necessary, but all three premium chase cards can be omitted.",
            difficulty: 35,
          },
          {
            title: "The original Full Art dragon pair",
            description:
              "Acquire Reshiram 113/114 and Zekrom 114/114 alongside their regular holographic counterparts, 26/114 and 47/114. The four cards demonstrate how dramatically the new format changed familiar artwork presentation. The cost of both original Full Arts makes this a substantial goal despite its small size.",
            difficulty: 48,
          },
          {
            title: "Complete numbered collection",
            description:
              "Collect all 115 individually numbered cards, including Pikachu. The relatively compact checklist makes steady progress achievable, although securing all three premium cards and the original holo rares requires a meaningful budget.",
            difficulty: 64,
          },
          {
            title: "Complete booster-pack master set",
            description:
              "Assemble all 219 cards, including every eligible reverse holo. The 104 additional parallels nearly double the collection, and locating individual reverse holos in matching condition can require purchases from numerous sellers. The absence of large secret rare or supplementary subsets keeps the challenge manageable for dedicated collectors.",
            difficulty: 79,
          },
        ],
        product_notes:
          "Black & White was a standard retail expansion sold in 10-card booster packs featuring four artwork designs depicting Reshiram, Zekrom, Zoroark and Zebstrika. Green Tornado, Red Frenzy and Blue Assault theme decks launched on April 6, 2011, ahead of the April 25 booster release. Each included a code to unlock its digital counterpart in Pokémon TCG Online’s Trainer Challenge.",
      },
      interesting_trivia: [
        {
          title: "The official checklist hides the surprise",
          description:
            "Pokémon’s original printable checklist ends with Zekrom at 114/114. The official Card-Dex continues onto a final page dedicated exclusively to secret rare Pikachu.",
        },
        {
          title: "Every original Ability shares an illustrator",
          description:
            "Serperior 6/114, Emboar 20/114, Samurott 32/114, Reuniclus 57/114 and Klinklang 76/114 are the expansion’s five Ability-bearing Pokémon. Every one credits 5ban Graphics.",
        },
        {
          title: "An unexpected booster-pack mascot",
          description:
            "Zebstrika appears alongside three holographic Pokémon on the four booster designs, despite receiving only an uncommon and a non-holographic rare in the standard set.",
        },
        {
          title: "Pikachu appeared in both Japanese expansions",
          description:
            "The same secret rare Pikachu appeared as 056/053 in both Black Collection and White Collection. English collectors received a single numbered version when material from the two Japanese releases was combined.",
        },
      ],
      collector_verdict:
        "Black & White is particularly rewarding for Unova enthusiasts and collectors interested in the origins of modern Full Art cards. Its paired starter illustrations and compact regional roster offer substantial artistic depth at accessible entry points. Completing the numbered set requires a disproportionate investment in three cards, while the master set rewards collectors who enjoy tracking down older foil variants.",
      related_expansions: [
        {
          name: "Black Collection (Japanese)",
          reason:
            "Released on December 17, 2010, this Japanese source expansion contains the original Reshiram Full Art at 055/053. Its Tornadus Full Art was held back from the English debut expansion and subsequently appeared in Emerging Powers.",
        },
        {
          name: "White Collection (Japanese)",
          reason:
            "The companion Japanese release contains Zekrom at 055/053 and the original Thundurus Full Art. Collecting both Japanese dragons highlights a regional numbering difference, as their Full Arts exceed the Japanese set denominators but occupy regular numbered positions in English.",
        },
        {
          name: "Black & White—Emerging Powers",
          reason:
            "The next English expansion introduced additional cards from the original Japanese releases, including Thundurus 97/98 and Tornadus 98/98. These two Full Arts complement the original dragon pair and document the early development of the format.",
        },
        {
          name: "Celebrations",
          reason:
            "The 2021 Classic Collection revisited both original Full Art dragons using their original collector numbers. Its distinctive 25th-anniversary Pikachu emblem and different foil finish make the reprints easy to distinguish and offer an accessible way to display the iconic designs.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon TCG — Black & White Official Checklist and Parallel Cards",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/bw1_web_cardlist_en.pdf",
        },
        {
          title:
            "Pokémon TCG — Black & White Card-Dex, Illustrators and Secret Rare",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/black_white.pdf",
        },
        {
          title: "Pokémon TCG — Emerging Powers Official Checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/bw2_web_cardlist_en.pdf",
        },
        {
          title: "Pokémon TCG — Celebrations and Classic Collection Checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/25th_web_cardlist_en.pdf",
        },
      ],
      errors: null,
    },
    cardCount: 153,
    era: "Black & White",
    releaseYear: 2012,
  },
  "Burger King Promos": {
    collector_guide: {
      set_snapshot: {
        name: "Burger King Promos",
        series: "Diamond & Pearl / Platinum",
        release_date: "2008-07-07",
        main_set_count: 24,
        secret_rare_count: 0,
        total_card_count: 24,
        master_set_count: null,
        key_features: [
          "Diamond & Pearl Stamp",
          "Platinum Stamp",
          "Mirror Reverse Holos",
          "Sinnoh Starters",
          "Eeveelutions",
          "Kids Meal Exclusives",
        ],
        summary: [
          "Burger King Promos brings together two Pokémon TCG promotions distributed through Burger King Kids Meals during the Nintendo DS era. The collection captures the transition from Diamond & Pearl to Platinum through exclusive reverse holofoil reprints bearing distinctive expansion logos in the lower-right corner of their artwork.",
          "The first 12 cards launched on July 7, 2008, followed by another 12 on June 1, 2009. Together, the 24 cards represent 20 Pokémon species across six original expansions. Every card retains its original collector number, making the promotional stamp essential for identification. There are no secret rares.",
        ],
        expansion_type: "Promotional Set",
        subsets: [
          {
            name: "Burger King Collection 2008 — Diamond & Pearl",
            card_count: 12,
          },
          {
            name: "Burger King Collection 2009 — Platinum",
            card_count: 12,
          },
        ],
      },
      what_defines_this_set: [
        {
          title: "Two generations of promotional stamps",
          description:
            "The 2008 cards carry the Diamond & Pearl logo, while the 2009 cards display the Platinum logo. Both combine these stamps with reflective reverse holofoil surfaces. The consistent treatment gives cards from otherwise unrelated expansions a recognizable visual identity when displayed together.",
        },
        {
          title: "Six expansions behind 24 cards",
          description:
            "The 2008 collection draws ten cards from Diamond & Pearl and two from Mysterious Treasures. The 2009 collection contains seven from Majestic Dawn, two each from Great Encounters and Legends Awakened, and one from Stormfront. Despite their Platinum branding, all 12 cards from the second promotion originated in the Diamond & Pearl series.",
        },
        {
          title: "A changing portrait of Sinnoh",
          description:
            "The first collection emphasizes Sinnoh's starter Pokémon and their intermediate evolutions. The second introduces Eevee's two Sinnoh evolutions alongside Dialga, Palkia and Giratina. Pikachu, Turtwig, Chimchar and Piplup appear in both collections with different illustrations, giving collectors four natural comparison pairs.",
        },
      ],
      key_chase_cards: [
        {
          name: "Pikachu",
          number: "94/123",
          description:
            "Sumiyoshi Kizuki's woodland illustration rewards a closer look. A second Pikachu disappears into the trees on the right, echoing the card's Pokédex entry about Pikachu living together in forests. The 2008 Diamond & Pearl stamp makes this an especially distinctive addition to a Pikachu variant collection.",
        },
        {
          name: "Giratina",
          number: "4/146",
          description:
            "Kazuaki Aihara depicts Giratina in its six-legged Altered Forme against a lightning-filled sky. The Platinum stamp creates an interesting historical connection to the video game that introduced its Origin Forme. Together with the promotional Dialga and Palkia, it completes Sinnoh's legendary creation trio.",
        },
        {
          name: "Glaceon",
          number: "20/100",
          description:
            "Masakazu Fukuda's windswept, icy illustration comes from Majestic Dawn, the English expansion that introduced Glaceon to the TCG. This artwork also appeared as a Japanese Winter Challenge promo and an English Countdown Calendar exclusive, making the Platinum-stamped edition particularly rewarding for variant collectors.",
        },
        {
          name: "Eevee",
          number: "62/100",
          description:
            "Ken Sugimori's Eevee stands amid a densely colored field of pink and red flowers. Its warm palette provides a striking centerpiece between the snowy Glaceon and woodland Leafeon. All three share the same Platinum stamp and originated in Majestic Dawn, making them a particularly cohesive display.",
        },
        {
          name: "Leafeon",
          number: "24/100",
          description:
            "Masakazu Fukuda illustrates Leafeon bounding through a sunlit forest. Its movement and vegetation complement his Glaceon illustration while emphasizing their contrasting habitats. The two artworks originally appeared on consecutively numbered Japanese promotional cards, giving the pair a connection predating their Burger King release.",
        },
      ],
      hidden_gems: [
        {
          name: "Pichu",
          number: "45/100",
          description:
            "The collection's sole Stormfront reprint has an unexpected connection to the previous year's Pikachu. Its Baby Evolution Poké-Power allows Pikachu to evolve from Pichu, satisfying the condition required for the 2008 Pikachu's Electro Recycle power. The two cards form a functional pairing across separate promotions.",
        },
        {
          name: "Happiny",
          number: "52/123",
          description:
            "Yuka Morii's photographed clay sculpture gives Happiny a tactile quality that stands apart from the surrounding illustrations. The same artwork also received a gold snowflake stamp in the 2008 Pokémon Countdown Calendar, creating an appealing two-card comparison for collectors of Morii's work.",
        },
        {
          name: "Meowth",
          number: "106/146",
          description:
            "Atsuko Nishida captures Meowth with an exuberant expression and sparkling eyes. The illustration plays directly into its Pokédex description about becoming excited by shiny objects, a particularly fitting detail on a reflective promotional card. It is also the collection's only Pokémon outside the Pikachu evolutionary family originating in Kanto.",
        },
      ],
      collecting_notes: {
        summary: [
          "A complete English collection consists of 24 stamped reverse holofoils, evenly divided between the two promotions. There is no independent Burger King numbering sequence. The 24 positions represent distinct inherited collector numbers, and a conventional booster-based master set is inapplicable.",
          "The 2008 checklist comprises Lucario 6/130, Manaphy 9/130, Pachirisu 35/130, Grotle 49/130, Happiny 52/123, Monferno 56/130, Prinplup 58/130, Chimchar 76/130, Piplup 93/130, Pikachu 94/123, Shinx 98/130 and Turtwig 103/130.",
          "The 2009 checklist comprises Giratina 4/146, Dialga 16/106, Glaceon 20/100, Leafeon 24/100, Palkia 26/106, Pichu 45/100, Chimchar 56/100, Eevee 62/100, Pikachu 70/100, Piplup 71/100, Turtwig 77/100 and Meowth 106/146.",
        ],
        variants: [
          "2008 Diamond & Pearl stamped reverse holos feature the Diamond & Pearl logo inside the lower-right corner of the illustration.",
          "2009 Platinum stamped reverse holos feature the Platinum logo in the same position. The original expansion symbol and collector number remain visible at the bottom of each card.",
          "Standard reverse holos, theme deck holos and snowflake-stamped Countdown Calendar editions with matching artwork and numbers are separate printings. Confirm the promotional logo before purchasing.",
          "Original expansion rarity symbols remain on the cards. They do not establish the relative distribution frequency of individual Burger King promos.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Moderately challenging for ungraded singles. The small checklist makes progress manageable, although limited promotional distribution, competition from individual Pokémon collectors and the difficulty of finding clean reflective surfaces increase the effort required. Inspect photographs under angled lighting for scratches, creases and surface wear. Check centering carefully, as left-shifted printing has been documented in both releases.",
        suggested_goals: [
          {
            title: "Sinnoh Starter Trio",
            description:
              "Collect the 2009 Turtwig 77/100, Chimchar 56/100 and Piplup 71/100. All three originate in Majestic Dawn and share the Platinum stamp. Only three singles are required, and the selection avoids several of the collection's more expensive character cards.",
            difficulty: 19,
          },
          {
            title: "Sinnoh's Creation Trio",
            description:
              "Pair Dialga 16/106 and Palkia 26/106 with Giratina 4/146. Their shared Platinum branding brings the three legendary Pokémon together despite their different source expansions. Giratina's collector demand makes this a more demanding three-card project.",
            difficulty: 34,
          },
          {
            title: "Eevee and Its Sinnoh Evolutions",
            description:
              "Collect Eevee 62/100, Glaceon 20/100 and Leafeon 24/100. These three cards capture the introduction of Sinnoh's Eeveelutions through a coordinated selection of Majestic Dawn artwork. Dedicated Eevee and evolution collectors compete for these same stamped printings, increasing the acquisition difficulty.",
            difficulty: 39,
          },
          {
            title: "Nine-Card Sinnoh Starter Page",
            description:
              "Arrange both versions of each Sinnoh starter alongside its 2008 intermediate evolution. Turtwig and Grotle, Chimchar and Monferno, and Piplup and Prinplup each occupy one row of a nine-pocket binder page. Finding nine correctly stamped singles across two promotions requires patience, although the project avoids Pikachu and the legendary Pokémon.",
            difficulty: 43,
          },
          {
            title: "Complete 24-Card Collection",
            description:
              "Assemble all 12 Diamond & Pearl and 12 Platinum stamped cards. The checklist is compact, but completing it requires both Pikachu illustrations, all three Eevee-family cards and Giratina alongside less frequently listed supporting Pokémon. Accepting lightly played copies makes the project considerably more approachable.",
            difficulty: 61,
          },
        ],
        product_notes:
          "Participating Burger King restaurants distributed one card and an accessory with each eligible Kids Meal in 2008. The 2009 promotion increased this to two cards and one of six accessories, including card holders, display frames and lenticular rockers. The second campaign ran for three weeks in the United States and Canada, with a subsequent South American rollout. Neither collection had dedicated retail booster boxes.",
      },
      interesting_trivia: [
        {
          title: "The checklist cover anticipated the following year",
          description:
            "Dialga and Palkia dominate the original 2008 promotional checklist cover, yet neither appeared among its 12 cards. Both subsequently became part of the 2009 collection.",
        },
        {
          title: "Two different Giratina formes",
          description:
            "The 2009 Burger King checklist features Origin Forme Giratina on its cover, while the actual promotional card depicts Altered Forme Giratina. Keeping the original checklist alongside the card preserves this easily overlooked distinction.",
        },
        {
          title: "Different rewards for matching Eeveelutions",
          description:
            "In Japan, Leafeon 069/DP-P was distributed to visitors attending Winter Challenge events, while Glaceon 070/DP-P was awarded to main tournament participants. Burger King's 2009 collection reunited both illustrations under the same promotional branding.",
        },
      ],
      collector_verdict:
        "Burger King Promos offers a compact record of the Sinnoh era through distinctive stamped printings, recognizable artwork and an unusually cohesive selection of Pokémon. Its strongest appeal lies with Nintendo DS-era nostalgia collectors, Eeveelution enthusiasts and specialists pursuing every printing of a favorite card. Budget-conscious collectors can build satisfying themed groups, while completionists face a meaningful challenge finding all 24 reflective cards in consistent condition. Collectors prioritizing exclusive illustrations will find less incentive because the artwork comes from existing releases.",
      related_expansions: [
        {
          name: "Diamond & Pearl",
          reason:
            "The original expansion supplies ten of the 12 cards in the 2008 promotion, including all three Sinnoh starters and their intermediate evolutions. Its regular reverse holos provide direct comparisons with the stamped editions.",
        },
        {
          name: "Diamond & Pearl—Mysterious Treasures",
          reason:
            "Pikachu 94/123 and Happiny 52/123 are the only 2008 promotional cards drawn from this expansion. Their shared denominator makes them particularly easy to distinguish from the ten Diamond & Pearl base-set reprints.",
        },
        {
          name: "Diamond & Pearl—Majestic Dawn",
          reason:
            "Seven of the 12 Platinum-stamped cards originate here, including Eevee, Glaceon, Leafeon, Pikachu and all three Sinnoh starters. The expansion also contains alternative illustrations and LV.X versions of Glaceon and Leafeon, offering a natural extension to the promotional trio.",
        },
        {
          name: "Diamond & Pearl—Legends Awakened",
          reason:
            "This expansion supplies Giratina 4/146 and Meowth 106/146. Giratina is especially interesting because collectors can compare its original holographic release with the later Platinum-stamped reverse holo while retaining identical artwork.",
        },
      ],
      sources: [
        {
          title: "Pokémon USA and Burger King — 2008 Promotional Announcement",
          url: "https://www.franchising.com/news/20080610_pokemon_usa_and_burger_king_corp_partner_for_globa.html",
        },
        {
          title:
            "The Pokémon Company International and Burger King — 2009 Promotional Announcement",
          url: "https://www.awn.com/news/pokemon-starts-burger-king-promo-summer",
        },
        {
          title:
            "Bulbapedia — 2008 Burger King Card Checklist and Promotional Materials",
          url: "https://bulbapedia.bulbagarden.net/wiki/2008_Burger_King_promotional_Pok%C3%A9mon_toys",
        },
        {
          title:
            "Bulbapedia — 2009 Burger King Card Checklist and Promotional Materials",
          url: "https://bulbapedia.bulbagarden.net/wiki/2009_Burger_King_promotional_Pok%C3%A9mon_toys",
        },
      ],
      errors: null,
    },
    era: "Promo",
    releaseYear: 1999,
  },
  "BW Trainer Kit: Excadrill & Zoroark": {
    collector_guide: {
      set_snapshot: {
        name: "BW Trainer Kit: Excadrill & Zoroark",
        series: "Black & White",
        release_date: "2011-09-12",
        main_set_count: 60,
        secret_rare_count: 0,
        total_card_count: 60,
        master_set_count: 60,
        key_features: [
          "Unova Pokémon",
          "Exclusive Alternate Artwork",
          "Dual Numbering",
          "Numbered Basic Energy",
          "Holofoil and Non-Holofoil Pairs",
        ],
        summary: [
          "The Black & White Trainer Kit introduced players to the Pokémon TCG through a guided battle between Excadrill and Zoroark. Its two complementary decks capture the early Unova era, combining familiar cards from the first two Black & White expansions with exclusive illustrations of their featured Pokémon.",
          "Released on September 12, 2011, the English kit contains 60 individually numbered cards across two 30-card half decks, with no secret rares. Each deck follows its own numbering sequence, allowing players to reconstruct the original tutorial battle. This gives even otherwise identical copies of basic Energy a distinct place in a complete collection.",
        ],
        expansion_type: "Trainer Kit",
        subsets: [
          {
            name: "Excadrill Half Deck",
            card_count: 30,
          },
          {
            name: "Zoroark Half Deck",
            card_count: 30,
          },
        ],
      },
      what_defines_this_set: [
        {
          title: "A checklist designed around a tutorial battle",
          description:
            "Both decks run from 1/30 through 30/30. The numbers preserve the intended card order for a guided battle covering setup through the eighth turn. Collectors who reconstruct both sequences effectively preserve the original teaching experience, giving the numbering a functional significance rarely found in conventional expansions.",
        },
        {
          title: "Two distinctive set symbols",
          description:
            "An orange Excadrill silhouette and a dark Zoroark silhouette distinguish the respective half decks. English cards omit conventional rarity symbols, making the combination of deck emblem and collector number essential for identifying the correct printing.",
        },
        {
          title: "Exclusive artwork within a reprint collection",
          description:
            "Every card draws its gameplay design from Black & White or Emerging Powers. The two featured Pokémon received new illustrations from their original artists, while the basic Energy cards omit the checkerboard details found on their Black & White counterparts. These differences give the kit a distinct visual identity despite its familiar card selection.",
        },
        {
          title: "A deliberately contrasting matchup",
          description:
            "Both featured Stage 1 Pokémon have a three-Energy attack dealing 80 damage. Excadrill's Fighting typing exploits Zoroark's doubled Fighting Weakness, allowing Drill Run to deal 160 damage against its 100 HP opponent. The pairing provides a memorable demonstration of how type matchups can outweigh seemingly equivalent attack power.",
        },
      ],
      key_chase_cards: [
        {
          name: "Zoroark",
          number: "30/30",
          description:
            "Shin Nagasawa's exclusive illustration captures Zoroark lunging forward, its extended red claws and sweeping mane cutting across a streaked blue-green background. The composition gives the holographic finish a strong sense of movement. Comparing it with Emerging Powers 67/98 reveals two distinctly different interpretations of the same card by the same illustrator, making this an especially rewarding addition to a Zoroark collection.",
        },
        {
          name: "Excadrill",
          number: "30/30",
          description:
            "5ban Graphics places Excadrill in a dramatic forward charge, with a prominent metallic claw and golden streaks emphasizing its tunnelling power. The illustration complements Metal Claw and Drill Run particularly well. Its holographic finish and exclusive composition distinguish it from Emerging Powers 56/98 while retaining the original artist and gameplay design.",
        },
      ],
      hidden_gems: [
        {
          name: "Audino",
          number: "12/30",
          description:
            "MAHOU's softly colored woodland illustration also appeared on Black & White 87/114 and the confetti-holo McDonald's Collection 2011 card 12/12. There is a particularly interesting printing detail between the English releases. The Trainer Kit prints the attack as 'Doubleslap', while the McDonald's card uses 'Double Slap'. The matching artwork and differing typography make an excellent comparison for print collectors.",
        },
        {
          name: "Drilbur",
          number: "13/30",
          description:
            "Illustrated by match, this Drilbur originally appeared as Emerging Powers 54/98 and later received a confetti-holo printing in McDonald's Collection 2012 as 8/12. Its rocky surroundings and oversized claws visually anticipate Excadrill's underground charge. It offers a particularly satisfying connection between three different distribution formats.",
        },
        {
          name: "Zorua",
          number: "13/30",
          description:
            "Kouki Saitou's bright woodland portrait originates from Black & White 70/114. Interestingly, the kit pairs this earlier Zorua with the Zoroark from Emerging Powers, despite that expansion having its own Zorua. Its matching collector number with Drilbur in the opposing deck also makes the two Basic Pokémon natural binder companions.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set, complete numbered set and master set each contain 60 cards. Across both decks there are 26 Pokémon cards, 10 Trainer cards and 24 basic Energy cards, representing just 23 distinct card names. Repeated names occupy separate numbered positions.",
          "The Excadrill deck contains 12 Pokémon, six Trainers and 12 Fighting Energy. The Zoroark deck contains 14 Pokémon, four Trainers and 12 Darkness Energy. Basic Energy accounts for 40% of the complete collection, making its numbering particularly important when checking incomplete decks.",
          "The kit has fixed contents, with 58 non-holographic cards and two holographic cards. Every complete retail kit originally supplied the entire numbered collection. Conventional booster pull rates therefore do not apply.",
        ],
        variants: [
          "Excadrill and Zoroark each appear as a non-holographic 17/30 and a holographic 30/30. Both finishes share their respective kit-exclusive illustration, but their separate numbers make all four cards necessary for completion.",
          "There is no additional reverse-holo parallel collection. The two holographic cards are already included within the 60 numbered positions.",
          "Basic Energy cards carry individual collector numbers and the appropriate half-deck emblem. Their backgrounds lack the checkerboard detailing of the Black & White expansion Energy cards.",
          "Repeated Pokémon and Trainer cards can share their artwork and gameplay text while carrying different numbers. For example, Audino occupies 12/30 and 18/30 in the Excadrill deck, while Zorua occupies 13/30 and 23/30 in the Zoroark deck.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Low to moderate for an English collection assembled from ungraded singles. Fixed distribution removes the uncertainty associated with rare booster pulls. The main challenge is locating correctly numbered copies of inexpensive cards, particularly basic Energy, and finding holographic cards without substantial surface wear. Checking photographs of the bottom-right corner can prevent unnecessary duplicate purchases.",
        suggested_goals: [
          {
            title: "The two featured holographics",
            description:
              "Collect Excadrill 30/30 and Zoroark 30/30 to capture the original packaging's central pairing. Only two singles are required, and both were guaranteed inclusions in every kit, making this an accessible introduction to its exclusive artwork.",
            difficulty: 8,
          },
          {
            title: "Both evolution lines in matching positions",
            description:
              "Collect Drilbur and Zorua at 13/30, then both featured evolutions at 17/30 and 30/30. These six cards form two parallel evolution displays, showcasing the Basic Pokémon alongside both finishes of their evolutions. The modest difficulty comes from distinguishing the correct numbered printings.",
            difficulty: 15,
          },
          {
            title: "The complete numbered Energy collection",
            description:
              "Assemble all 12 Fighting Energy and 12 Darkness Energy cards. Eleven positions match across the two decks, with Fighting Energy 2/30 and Darkness Energy 24/30 completing their respective sequences. The cards are individually modest acquisitions, but sourcing 24 precise numbers requires careful checking.",
            difficulty: 26,
          },
          {
            title: "Reconstruct both original half decks",
            description:
              "Complete all 60 numbered positions and arrange each deck in tutorial order. This preserves the set's original educational design, including every repeated Pokémon, Trainer and Energy card. The limited checklist and guaranteed original distribution keep difficulty manageable, although sourcing specific older singles from multiple sellers adds time and expense.",
            difficulty: 34,
          },
        ],
        product_notes:
          "The original two-player product included two 30-card decks, two guided game booklets, a playmat, damage counters, Special Condition markers, a coin, a deck box, an online code and a bonus booster pack. Cards from the separate booster fall outside the Trainer Kit checklist. Collectors interested in the complete historical product should also seek the original guides, which explain the significance of the numbered deck order.",
      },
      interesting_trivia: [
        {
          title: "A release delayed beyond Worlds",
          description:
            "The original Pokémon Company International sales sheet advertised August 3, 2011. A delay pushed the release into September, missing its intended availability for the 2011 World Championships.",
        },
        {
          title: "Night Hunter",
          description:
            "Redeeming the included code in Pokémon TCG Online unlocked Night Hunter, a Theme Deck combining the two opposing half decks into a single 60-card deck for the Trainer Challenge.",
        },
        {
          title: "Two generations shared an abbreviation",
          description:
            "The official 2012 World Championships deck registration sheet assigned the abbreviation TK to both the HeartGold & SoulSilver and Black & White Trainer Kits. Their separate Pokémon-shaped set symbols distinguished the four individual half decks.",
        },
        {
          title: "A carefully mirrored evolution sequence",
          description:
            "Both featured Basic Pokémon occupy position 13, both non-holographic evolutions occupy position 17, and both holographic evolutions finish their respective checklists at position 30. This symmetry makes the two decks particularly effective when displayed side by side.",
        },
      ],
      collector_verdict:
        "The Black & White Trainer Kit is particularly rewarding for Unova enthusiasts, species collectors and collectors interested in unusual printing conventions. Its two exclusive illustrations provide an accessible collecting goal, while the individually numbered Energy cards give completionists a more substantial project than the small checklist initially suggests. The limited artwork diversity reduces its appeal for collectors seeking numerous unique illustrations, but its original tutorial design gives a complete collection considerable historical character.",
      related_expansions: [
        {
          name: "Black & White—Emerging Powers",
          reason:
            "The most important companion expansion. Excadrill 56/98 and Zoroark 67/98 share their gameplay designs and illustrators with the featured Trainer Kit cards. Collecting the original illustrations alongside the kit's holographic and non-holographic versions creates two complementary three-card displays.",
        },
        {
          name: "Black & White",
          reason:
            "The original expansion supplied numerous supporting Pokémon and Trainers, including Zorua 70/114, Lillipup 80/114 and Audino 87/114. Its basic Energy cards also provide a direct visual comparison with the kit's simplified backgrounds.",
        },
        {
          name: "Black Collection",
          reason:
            "The Japanese source expansion for Drilbur 031/053 and Excadrill 032/053. Their consecutive numbering provides a natural Japanese evolution pair to display alongside the English Trainer Kit versions, particularly the alternate-art Excadrill.",
        },
        {
          name: "Cobalion Battle Strength Deck",
          reason:
            "This Japanese preconstructed deck introduced the Zoroark card numbered 002/014 that subsequently appeared in Emerging Powers and received new artwork in the Trainer Kit. It documents the card's progression from a Japanese deck release to an English expansion and finally a dedicated teaching product.",
        },
      ],
      sources: [
        {
          title:
            "Bulbapedia – Black & White Trainer Kit history and complete deck lists",
          url: "https://bulbapedia.bulbagarden.net/wiki/Black_%26_White_Trainer_Kit_(TCG)",
        },
        {
          title:
            "The Pokémon Company International – Original Black & White Trainer Kit sales sheet",
          url: "https://cdn.pidgi.net/images/1/17/BW_Trainer_Kit_sell_sheet.pdf",
        },
        {
          title:
            "Pokémon TCG – Emerging Powers official Card-Dex, pages 19 and 22",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/bw_emerging_powers.pdf#page=19",
        },
        {
          title:
            "Play! Pokémon – 2012 World Championships set symbols and abbreviations",
          url: "https://assets.pokemon.com/assets/cms/pdf/op/tcg_champ_series/2011-2012/Worlds12_Decklist.pdf",
        },
      ],
      errors: null,
    },
    era: "Black & White",
    releaseYear: 2011,
  },
  "Call of Legends": {
    collector_guide: {
      set_snapshot: {
        name: "Call of Legends",
        series: "Call of Legends",
        release_date: "2011-02-09",
        main_set_count: 95,
        secret_rare_count: 11,
        total_card_count: 106,
        master_set_count: 193,
        key_features: [
          "Shiny Legendary Pokémon",
          "Silver-bordered holos",
          "Pokémon silhouette Energy",
          "Lost Zone",
          "Eeveelutions",
          "Exclusive artwork",
        ],
        summary: [
          "Call of Legends closed the fourth generation of the English Pokémon TCG, bridging the HeartGold & SoulSilver era and Black & White. Originally released as its own standalone series, it combined newly illustrated reprints, previously unreleased Japanese cards and promotional artwork into an expansion with no direct Japanese equivalent.",
          "Released on February 9, 2011, the set contains 95 main-set cards and 11 Shiny Legendary secret rares, bringing the total to 106. Its separately numbered SL subset, eight reverse-holographic Energy cards featuring Pokémon silhouettes and unusual Lost Zone mechanics give collectors several distinctive collections to pursue within a relatively compact checklist.",
        ],
        expansion_type: "Standard Expansion",
        subsets: [
          {
            name: "Shiny Legendary Pokémon",
            card_count: 11,
          },
        ],
      },
      what_defines_this_set: [
        {
          title: "Eleven Shiny Pokémon with their own numbering",
          description:
            "The SL1–SL11 subset uses silver borders, holographic artwork and alternate Pokémon colors. Eight of these Pokémon also appear in their regular colors within the main set, allowing collectors to compare different illustrations of cards with identical gameplay characteristics. Entei, Raikou and Suicune appear exclusively in their Shiny forms within this expansion.",
        },
        {
          title: "Japanese promotional artwork brought into English boosters",
          description:
            "The eleven Shiny illustrations originated from Japanese L-P promotional campaigns. Call of Legends brought them together in a single booster expansion, creating a comparatively accessible route to artwork originally distributed through Japanese prize drawings. Several regular-color counterparts received new illustrations created specifically for the international release.",
        },
        {
          title: "Basic Energy worth collecting individually",
          description:
            "The eight Basic Energy cards revisit the silhouette designs from HeartGold & SoulSilver, combining recognizable Pokémon with atmospheric landscapes. Every booster-pack copy is reverse holographic. Their coordinated compositions and individual Pokémon cameos make them particularly rewarding to display as a complete group.",
        },
        {
          title: "A different ending to the HeartGold & SoulSilver era",
          description:
            "Call of Legends contains neither Pokémon Prime nor the two-card Pokémon LEGEND format that characterized preceding expansions. Instead, its featured legends appear as conventional Basic Pokémon. This gives the expansion a distinctive visual identity while preserving the era's card layout and illustration style.",
        },
        {
          title: "An alternative way to win",
          description:
            "Lost World introduced the Pokémon TCG's first alternative win condition. While the Stadium is in play, a player can declare victory during their turn if their opponent has at least six Pokémon in the Lost Zone. This makes an otherwise unassuming uncommon Trainer one of the expansion's most historically significant cards.",
        },
      ],
      key_chase_cards: [
        {
          name: "Lugia",
          number: "SL7",
          description:
            "Hideaki Hakozaki places Shiny Lugia inside a swirling turquoise vortex, its pink markings standing out against the surrounding water. The composition gives the guardian of the seas a convincing sense of scale and movement. Its Japanese counterpart, 066/L-P, originated from a prize campaign distributing just 1,000 sets of Lugia and Ho-Oh.",
        },
        {
          name: "Rayquaza",
          number: "SL10",
          description:
            "Noriko Hotta's black Rayquaza twists through a brilliant multicolored background, with the foreshortened head and curling body creating exceptional depth. The dramatic contrast makes this a particularly effective showcase for Rayquaza's Shiny coloration and a natural companion to its green 20/95 counterpart.",
        },
        {
          name: "Ho-Oh",
          number: "SL5",
          description:
            "Golden plumage and sweeping silver feathers dominate Hideaki Hakozaki's illustration. The circular background and outstretched wings complement the same artist's Shiny Lugia, making the two Johto mascots an unusually cohesive display pair with a shared Japanese promotional history.",
        },
        {
          name: "Suicune",
          number: "SL11",
          description:
            "Ayaka Yoshida contrasts Suicune's deep blue mane with a luminous pink background and crashing water. Its connection to the Shiny event Pokémon distributed alongside the thirteenth Pokémon movie adds another layer of appeal for collectors interested in the intersection of the games, films and trading cards.",
        },
        {
          name: "Umbreon",
          number: "22/95",
          description:
            "Mitsuhiro Arita depicts Umbreon against a pale blue sky and golden foliage, an unexpectedly bright setting for the nocturnal Pokémon. Arita also illustrated its earlier Undaunted printing, making the two cards an interesting study in how the same artist reinterpreted the same Pokémon and moveset.",
        },
      ],
      hidden_gems: [
        {
          name: "Smeargle",
          number: "21/95",
          description:
            "Midori Harada's energetic illustration shows two Smeargle with a sweeping streak of green paint cutting across the composition. Its Portrait Poké-Power allows it to copy a Supporter from the opponent's hand, giving the artistic theme a clever gameplay connection.",
        },
        {
          name: "Darkness Energy",
          number: "94/95",
          description:
            "Umbreon's silhouette stands beneath a crescent moon overlooking a city skyline. The nighttime scene makes a particularly satisfying companion to the daylight illustration of Umbreon 22/95. Check the number carefully, as the expansion also contains a different Darkness Energy at 86/95.",
        },
        {
          name: "Mime Jr.",
          number: "47/95",
          description:
            "Noriko Hotta places the tiny Pokémon beside a glowing purple distortion in a dark forest. Its zero-Energy Sleepy Lost attack sends the opponent's top deck card into the Lost Zone before Mime Jr. falls asleep, neatly connecting the illustration to the expansion's central gameplay theme.",
        },
        {
          name: "Phanpy",
          number: "66/95",
          description:
            "Early English printings misspell Phanpy as Phanphy twice within the Ultra-Thick Skin Poké-Body. Corrected copies also exist, giving error collectors a subtle variation to investigate on an otherwise inexpensive common. The name at the top of the card is spelled correctly.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set comprises 75 Pokémon, 10 Trainers and 10 Energy cards. Adding the 11 separately numbered Shiny Pokémon produces 106 unique cards. The SL cards account for the secret-rare count and are counted only once in the complete set. Pokémon's original checklist classifies their printed rarity as Rare Holo.",
          "The standard booster-pack master set contains 193 cards. Cards 1–22 contribute 44 printings, cards 23–87 contribute 130, and the eight Basic Energy cards and eleven Shiny Pokémon contribute another 19. This requires 22 nine-pocket binder pages, compared with 12 pages for one copy of every numbered card.",
          "The main set is more demanding than its size suggests. Popular Legendary Pokémon, Eeveelutions and the eight foil-only Basic Energy cards represent substantial collecting goals before the SL subset is even considered.",
        ],
        variants: [
          "Cards 1/95–22/95 each have a regular holographic printing and a reverse holographic printing. Regular holos concentrate the foil within the illustration, while reverse holos feature foil across the surrounding card surface.",
          "Cards 23/95–87/95 each have a non-holographic and reverse holographic version.",
          "Basic Energy cards 88/95–95/95 appear exclusively as reverse holos in booster packs. The earlier Darkness Energy 86/95 and Metal Energy 87/95 are separate Special Energy cards.",
          "Shiny Legendary cards SL1–SL11 each have one booster-pack printing, identifiable by their silver borders, alternate coloration and SL collector numbers.",
          "Theme-deck exclusives, stamped prerelease cards, Player Rewards Energy cards and printing corrections are excluded from the 193-card master-set count.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Very high. The eleven Shiny Pokémon account for much of the financial challenge, particularly Lugia and Rayquaza. Completing the reverse holos introduces a second challenge because individual foils from this era can be difficult to locate in consistent condition. Inspect angled photographs for scratching and surface wear, especially on the silver-bordered Shiny cards and extensively foiled Energy cards.",
        suggested_goals: [
          {
            title: "Johto starter evolution page",
            description:
              "Collect Chikorita, Cyndaquil and Totodile alongside their six evolutions. Arrange each evolutionary family in a separate row of a nine-pocket page. All nine cards are available in non-holographic form, keeping acquisition costs relatively modest while capturing the expansion's Johto nostalgia.",
            difficulty: 16,
          },
          {
            title: "Eight silhouette Energy cards",
            description:
              "Complete the consecutive 88/95–95/95 sequence. The consistent visual design creates a cohesive display, while the hidden Pokémon reward closer inspection. The limited number of cards keeps the project manageable, although their foil-only availability and demand from individual Pokémon collectors increase the challenge.",
            difficulty: 49,
          },
          {
            title: "Eevee and its six featured evolutions",
            description:
              "Collect Eevee, Flareon, Jolteon, Vaporeon, Espeon, Umbreon and Leafeon. Add Psychic Energy 92/95 and Darkness Energy 94/95 to complete a nine-card page featuring Espeon and Umbreon in silhouette. Three holographic evolutions and two sought-after Energy cards make this considerably more demanding than its size suggests.",
            difficulty: 57,
          },
          {
            title: "Complete the 95-card main set",
            description:
              "Collect one standard booster printing of every card numbered 1/95 through 95/95. This captures the exclusive illustrations, all 22 regular holo rares and the complete Basic Energy sequence. The regular-color Rayquaza, Lugia and Umbreon make this a substantial undertaking even without the Shiny cards.",
            difficulty: 76,
          },
          {
            title: "Complete the Shiny Legendary subset",
            description:
              "Assemble all eleven SL cards, bringing together artwork from multiple Japanese promotional campaigns. Every addition is a scarce holographic card, and acquiring the most desirable examples in comparable condition requires a significant budget and patience.",
            difficulty: 91,
          },
          {
            title: "Complete the 193-card booster master set",
            description:
              "Collect all 106 numbered cards and the 87 additional parallel printings. This combines the expense of the entire Shiny subset with the challenge of sourcing every reverse holo, including less frequently listed commons and uncommons. Consistent surface condition makes the final gaps especially demanding.",
            difficulty: 96,
          },
        ],
        product_notes:
          "Call of Legends received conventional 10-card booster packs, booster boxes and two theme decks, Recon and Retort. The four English booster artworks feature Lugia, Kyogre, Groudon and Deoxys. Deck-exclusive variants include cracked-ice holographic Tangrowth and Lucario, which should be tracked separately from booster-pack versions.",
      },
      interesting_trivia: [
        {
          title: "Two Japanese campaigns became one English subset",
          description:
            "The Shiny cards originated from two groups of Japanese promotional numbers, 062/L-P–066/L-P and 071/L-P–076/L-P. Their English SL numbers reorganize the eleven Pokémon alphabetically, from Deoxys to Suicune.",
        },
        {
          title: "Dialga kept its illustrator",
          description:
            "Of the eight Pokémon that appear in both regular and Shiny form, Dialga is the only one whose two illustrations share the same artist. Ayaka Yoshida illustrated both 3/95 and SL2.",
        },
        {
          title: "A movie event preserved in card text",
          description:
            "The Shiny Entei, Raikou and Suicune all share the Extreme Speed Poké-Body. This references a move known by their special video-game event counterparts distributed in connection with Pokémon the Movie: Zoroark—Master of Illusions.",
        },
        {
          title: "A series of one",
          description:
            "Call of Legends originally occupied its own expansion series and retained the unique COL1 code. Pokémon subsequently grouped it alongside HeartGold & SoulSilver, explaining why established collecting databases sometimes categorize the expansion differently.",
        },
      ],
      collector_verdict:
        "Call of Legends has lasting appeal because it brings together Japanese promotional artwork, distinctive Shiny Pokémon and some of the era's most collectible Basic Energy designs. Its repeated gameplay content limits the novelty for collectors who already own the preceding HeartGold & SoulSilver expansions, although the exclusive illustrations provide good reasons to revisit familiar cards. Budget-conscious collectors can build rewarding Johto or illustrator-focused pages, while the complete Shiny subset and master set remain ambitious long-term projects.",
      related_expansions: [
        {
          name: "HeartGold & SoulSilver",
          reason:
            "Introduced the era's distinctive Pokémon silhouette Energy designs and two-card Ho-Oh LEGEND and Lugia LEGEND. Comparing these with their Call of Legends counterparts shows how the same Johto themes were interpreted across different card formats.",
        },
        {
          name: "HS—Undaunted",
          reason:
            "Shares several collectible Eeveelutions and Smeargle with Call of Legends. Umbreon 10/90 and 22/95 are particularly worthwhile companions because Mitsuhiro Arita created different illustrations for the same card.",
        },
        {
          name: "HS—Triumphant",
          reason:
            "The immediately preceding English expansion introduced Gengar Prime, whose ability to send opposing Pokémon into the Lost Zone gained additional significance when Lost World arrived in Call of Legends. Together they preserve an unusual chapter in competitive deck design.",
        },
        {
          name: "Lost Link",
          reason:
            "This Japanese LEGEND-era subset supplied Lost World 040/040 and Lost Remover 038/040. Its cards were distributed across multiple English expansions, with Gengar Prime appearing in Triumphant and these two Trainers following in Call of Legends.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon TCG — Official Call of Legends checklist and foil variants",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/col_web_cardlist_en.pdf",
        },
        {
          title:
            "Pokémon TCG — Call of Legends Card-Dex and illustrator credits",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/call_of_legends.pdf",
        },
        {
          title:
            "Pokémon Card Game Japan — Shiny Lugia 066/L-P promotional release",
          url: "https://www.pokemon-card.com/card-search/details.php/card/26186/regu/all",
        },
        {
          title: "Pokémon Card Game Japan — Lost World from Lost Link",
          url: "https://www.pokemon-card.com/card-search/details.php/card/26077/regu/all",
        },
      ],
      errors: null,
    },
    cardCount: 106,
    era: "HeartGold & SoulSilver",
    releaseYear: 2011,
  },
  Celebrations: {
    collector_guide: {
      set_snapshot: {
        name: "Celebrations",
        series: "Sword & Shield",
        release_date: "2021-10-08",
        main_set_count: 25,
        secret_rare_count: 1,
        total_card_count: 50,
        master_set_count: 50,
        key_features: [
          "25th Anniversary",
          "Classic Collection",
          "Confetti Holofoil",
          "Gold Star Pokémon",
          "Shining Pokémon",
          "Flying and Surfing Pikachu",
          "Gold Shiny Mew",
        ],
        summary: [
          "Celebrations commemorates Pokémon’s 25th anniversary through a compact retrospective of the Trading Card Game. Released during the Sword & Shield era, it combines contemporary interpretations of familiar Pokémon with carefully reproduced cards spanning the game’s history, preserving their original numbering, artwork and distinctive design conventions.",
          "Released on October 8, 2021, the expansion contains 25 main-set cards, including one Secret Rare, alongside the 25-card Classic Collection. Together, these 50 cards revisit everything from Base Set to the Sun & Moon era. Every booster contains four foil cards bearing the distinctive anniversary Pikachu logo.",
        ],
        expansion_type: "Special Expansion",
        subsets: [
          {
            name: "Classic Collection",
            card_count: 25,
          },
        ],
      },
      what_defines_this_set: [
        {
          title: "A history of Pokémon card design",
          description:
            "The Classic Collection preserves historical layouts, terminology and gameplay mechanics across multiple generations. Pokémon-ex, Pokémon ☆, Pokémon LV.X, Pokémon Prime, Pokémon-EX and Pokémon-GX coexist within one subset, allowing collectors to trace how premium cards evolved in appearance and function.",
        },
        {
          title: "Vintage designs with a distinctive finish",
          description:
            "Classic Collection cards combine their historical artwork and numbering with textured surfaces, confetti-patterned holographic foil and an anniversary stamp. These shared production features give cards originally released decades apart a cohesive appearance while making the anniversary editions readily identifiable.",
        },
        {
          title: "Pikachu through different eras",
          description:
            "Five consecutive main-set cards revisit Pikachu’s earliest illustrations and promotional concepts. Flying Pikachu and Surfing Pikachu receive both Pokémon V and VMAX treatments, translating familiar imagery into the signature evolution mechanic of the Sword & Shield era.",
        },
        {
          title: "Two generations of Full Art design",
          description:
            "Reshiram and Zekrom appear as contemporary cards in the main set and as reproductions of their pioneering Black & White Full Art cards in the Classic Collection. Displaying all four together provides a direct comparison between an important design milestone and the conventions of 2021.",
        },
      ],
      key_chase_cards: [
        {
          name: "Charizard",
          number: "4/102",
          description:
            "Mitsuhiro Arita’s original Base Set illustration returns with its familiar 120 HP, Energy Burn and 100-damage Fire Spin. The anniversary texture and confetti foil give collectors a distinctive edition of one of the hobby’s most recognizable illustrations while retaining the characteristics that made the original memorable.",
        },
        {
          name: "Umbreon ☆",
          number: "17/17",
          description:
            "Masakazu Fukuda’s Shiny Umbreon, distinguished by its vivid blue rings, originally appeared in English through POP Series 5. The original was distributed through Pokémon Organized Play packs and featured a non-holographic finish. Celebrations gives this historically elusive Gold Star illustration a textured holographic treatment.",
        },
        {
          name: "Mew",
          number: "025/025",
          description:
            "Saki Hayashiro’s blue Shiny Mew stands out against an extensively textured gold background. Its anniversary significance extends to its numbering, with Pokémon officially classifying it as a Secret Rare while placing it precisely at position 25 of 25.",
        },
        {
          name: "Shining Magikarp",
          number: "66/64",
          description:
            "Ken Sugimori’s golden Magikarp contrasts beautifully with the ordinary Magikarp swimming through the dark water behind it. Originally released alongside Shining Gyarados in Neo Revelation, it represents the introduction of Shiny Pokémon to the TCG and an early example of cards numbered beyond their expansion’s advertised size.",
        },
        {
          name: "_____'s Pikachu",
          number: "24",
          description:
            "Kagemaru Himeno’s birthday illustration recreates the original Wizards Black Star Promo, complete with spaces for personalization. Its Birthday Surprise attack can deal additional damage on the player’s birthday, making the card an unusually personal expression of the expansion’s anniversary theme.",
        },
      ],
      hidden_gems: [
        {
          name: "Pikachu",
          number: "005/025",
          description:
            "Mitsuhiro Arita expands his original Base Set Pikachu composition into a full-card forest scene. Look for Caterpie peering around the tree in the upper right and Parasect partly concealed on the left. Pikachu retains Gnaw and Thunder Jolt, although its HP increases from 40 to 60.",
        },
        {
          name: "Cosmoem",
          number: "014/025",
          description:
            "kirisAki depicts Cosmoem sleeping beside Lillie in a particularly intimate scene. It belongs to a four-card illustrated narrative featuring Cosmog, Cosmoem, Lunala and Solgaleo, following Lillie and Nebby through the two possible final evolutions from the Alola games.",
        },
        {
          name: "Professor’s Research",
          number: "023/025",
          description:
            "KIYOTAKA OSHIYAMA extends Professor Oak’s arm beyond the illustration border, allowing him to write directly onto the card’s rules area. The conventional Trainer layout becomes part of the artwork, giving this inexpensive version a visual idea entirely absent from its Full Art counterpart.",
        },
        {
          name: "Flying Pikachu VMAX",
          number: "007/025",
          description:
            "Despite its playful balloon design, this card has significant competitive history. Both finalists in the 2022 Pokémon TCG World Championships Masters Division used it alongside Arceus VSTAR. Its Lightning typing and Max Balloon attack made it particularly useful against prominent threats of the period.",
        },
      ],
      collecting_notes: {
        summary: [
          "The English expansion contains 25 main-set cards and 25 Classic Collection cards. Gold Mew is already included within the 25 numbered positions. Shining Magikarp retains its original 66/64 numbering and counts as a Classic Collection card rather than an additional Celebrations Secret Rare.",
          "A complete booster-pack master set requires exactly 50 cards. There is no reverse-holographic parallel set, so completing the numbered cards also completes the eligible variants. Anniversary promotional cards and product-exclusive metal cards fall outside this total.",
          "When organizing the Classic Collection, follow the official checklist instead of sorting exclusively by collector number. Venusaur, Here Comes Team Rocket!, Rocket’s Zapdos and Claydol all carry number 15 from different original expansions.",
        ],
        variants: [
          "All English booster cards have foil treatments and the yellow Pikachu anniversary emblem with red 25 numerals.",
          "Classic Collection cards feature textured surfaces and confetti-patterned holographic foil while retaining their original expansion numbers.",
          "The regular and gold versions of Mew occupy separate numbered positions, as do the two versions of Professor’s Research.",
          "English Celebrations has no reverse-holo parallel set. Japanese mirror-holographic cards belong to the separate Japanese release.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Moderate overall when purchasing ungraded singles. Most main-set cards are readily obtainable, with gold Mew representing the principal expense. Completing the Classic Collection requires a larger budget, particularly for Charizard, Umbreon ☆ and Shining Magikarp. The modest checklist and absence of reverse holos make completion relatively manageable once these cards are secured.",
        suggested_goals: [
          {
            title: "Lillie and Nebby’s illustrated journey",
            description:
              "Collect Cosmog 013/025, Cosmoem 014/025, Lunala 015/025 and Solgaleo 021/025. These four accessible holographic singles form a cohesive narrative by kirisAki, with two alternative endings. Their low acquisition cost and widespread availability make this an excellent introductory project.",
            difficulty: 4,
          },
          {
            title: "Five faces of Pikachu",
            description:
              "Complete positions 005/025 through 009/025, covering the reimagined Base Set artwork and both Flying and Surfing Pikachu evolution pairs. The five cards provide a compact history of Pikachu’s promotional imagery, with modest additional expense for the two VMAX cards.",
            difficulty: 12,
          },
          {
            title: "The complete anniversary main set",
            description:
              "Collect all 25 main-set cards, including both Professor’s Research illustrations and both versions of Mew. Most positions are inexpensive to fill individually, although the gold Secret Rare creates a meaningful final acquisition hurdle.",
            difficulty: 29,
          },
          {
            title: "The Classic Collection retrospective",
            description:
              "Assemble all 25 historical reproductions in their official checklist order. This creates a chronological survey of Pokémon card design, with several premium singles accounting for much of the acquisition cost. The limited number of cards keeps the project achievable.",
            difficulty: 45,
          },
          {
            title: "Complete 50-card booster master set",
            description:
              "Combine both halves of Celebrations to capture the expansion’s contemporary artwork and historical reproductions. Purchasing all 50 singles requires several substantial acquisitions, including Charizard, Umbreon ☆ and gold Mew, but there are no additional reverse holos or product-exclusive cards required.",
            difficulty: 52,
          },
        ],
        product_notes:
          "Celebrations was distributed through dedicated products including Elite Trainer Boxes, Mini Tins and themed collections, without a conventional English booster box. The Ultra-Premium Collection’s metal Charizard and Pikachu, the Elite Trainer Box’s Greninja ☆ and the four Pikachu V-UNION promotional cards are separate collecting projects. Buying individual missing cards avoids accumulating duplicate main-set holos through sealed products.",
      },
      interesting_trivia: [
        {
          title: "The game director’s favorite card",
          description:
            "Pokémon TCG Game Director Atsushi Nagashima selected the regular Mew 011/025 as his favorite Celebrations card. Illustrator Yuu Nishida had played Pokémon cards as a child before winning the inaugural 2019 Pokémon TCG Illustration Contest and becoming an illustrator herself.",
        },
        {
          title: "A Secret Rare hidden in plain sight",
          description:
            "Gold Mew carries the official Secret Rare designation despite being numbered 025/025. Its Japanese counterpart follows conventional secret numbering at 030/028, making the two editions an interesting comparison for collectors.",
        },
        {
          title: "A Fire-type Gardevoir",
          description:
            "Gardevoir ex δ 93/101 reproduces the EX Dragon Frontiers card from the Delta Species era, when Pokémon could appear with unexpected types. Its Fire typing and Imprison Poké-Power preserve two distinctive elements of that period’s experimental card design.",
        },
        {
          title: "The missing evolution",
          description:
            "Shining Magikarp retains an attack that can search for Shining Gyarados, its original Neo Revelation companion. Celebrations reproduces Magikarp but omits Shining Gyarados, leaving a particularly meaningful opportunity for a cross-expansion display.",
        },
      ],
      collector_verdict:
        "Celebrations offers an unusually concentrated overview of Pokémon TCG history, with enough variation in artwork, mechanics and card layouts to reward close comparison. Its inexpensive illustrated sequences make it approachable for casual and art-focused collectors, while the Classic Collection gives nostalgia enthusiasts a practical way to revisit historically scarce designs. Completionists benefit from the compact 50-card checklist, although a handful of desirable singles account for a disproportionate share of the overall cost.",
      related_expansions: [
        {
          name: "25th Anniversary Collection",
          reason:
            "The Japanese counterpart, released October 22, 2021, contains 28 standard numbered cards and two Secret Rares. It includes mirror-holographic variants and the four Pikachu V-UNION pieces that were distributed separately as English promos. Its blue-and-gold anniversary emblem also distinguishes it visually from Celebrations.",
        },
        {
          name: "Promo Card Pack 25th Anniversary Edition",
          reason:
            "Japan distributed the 25 historical reproductions through separate single-card promotional packs, including a campaign awarding one pack for every four qualifying anniversary boosters purchased. The cards use a dedicated 001/025–025/025 numbering system and a red-and-gold anniversary emblem.",
        },
        {
          name: "Base Set",
          reason:
            "The Classic Collection reproduces Blastoise, Charizard, Venusaur and Imposter Professor Oak from the original English expansion. The main-set Pikachu also revisits its original illustration, making Base Set particularly rewarding for side-by-side artwork and production comparisons.",
        },
        {
          name: "Black & White",
          reason:
            "The original Reshiram 113/114 and Zekrom 114/114 introduced Full Art cards to the English Pokémon TCG. Celebrations reproduces both, allowing collectors to compare the beginnings of this influential design format with its later development.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon TCG — Official Celebrations Card List and Rarity Guide",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/25th_web_cardlist_en.pdf",
        },
        {
          title:
            "The Pokémon Company International — Celebrations Release and Product Lineup",
          url: "https://press.pokemon.com/en/The-Pokemon-Company-International-Unveils-the-Pokemon-Trading-Card-Gam",
        },
        {
          title:
            "Pokémon Card Game Japan — 25th Anniversary Collection Products and Card Gallery",
          url: "https://www.pokemon-card.com/ex/25th/products/",
        },
        {
          title:
            "Pokémon Card Game Japan — Historical Cards and Anniversary Promo Gallery",
          url: "https://www.pokemon-card.com/ex/25th/s8aP/index.html",
        },
      ],
      errors: null,
    },
    cardCount: 25,
    era: "Sword & Shield",
    releaseYear: 2021,
  },
  "Celebrations: Classic Collection": {
    collector_guide: {
      set_snapshot: {
        name: "Celebrations: Classic Collection",
        series: "Sword & Shield",
        release_date: "2021-10-08",
        main_set_count: 25,
        secret_rare_count: 0,
        total_card_count: 25,
        master_set_count: 25,
        key_features: [
          "25th Anniversary",
          "Historical Reprints",
          "Confetti Holofoil",
          "Gold Star Pokémon",
          "Shining Pokémon",
          "Delta Species",
          "Pokémon LV.X",
          "Pokémon Prime",
        ],
        summary: [
          "Celebrations: Classic Collection is a 25-card retrospective released during the Sword & Shield era to commemorate Pokémon’s 25th anniversary. Spanning Base Set through Sun & Moon—Guardians Rising, it brings together defining illustrations, influential competitive cards and discontinued gameplay mechanics, preserving their original designs beneath a distinctive anniversary foil treatment.",
          "Released on October 8, 2021, the collection contains 25 cards and no additional secret rares. Each retains its historical collector number, making the subset unusually rewarding to organize chronologically. It forms half of the 50-card Celebrations expansion and offers collectors a compact introduction to more than two decades of Pokémon TCG history.",
        ],
        expansion_type: "Special Expansion Subset",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "A visual history of Pokémon card design",
          description:
            "The collection preserves historical layouts, typography, illustrations, attack costs and collector numbers. Arranged chronologically, the cards reveal how Pokémon evolved from small framed illustrations and simple text boxes into elaborate full-art compositions and increasingly prominent gameplay mechanics.",
        },
        {
          title: "A distinctive anniversary finish",
          description:
            "Textured surfaces, confetti-pattern holographic foil and the Pikachu-shaped 25th anniversary logo visually connect cards originally printed decades apart. The treatment gives familiar artwork a different appearance under light while making the anniversary editions readily distinguishable from their predecessors.",
        },
        {
          title: "Discontinued mechanics in one collection",
          description:
            "Baby Pokémon, Pokémon ☆, Delta Species, Pokémon SP, LV.X, Prime, Pokémon-EX, Mega Evolution and Pokémon-GX all appear within 25 cards. Collectors can trace how designers experimented with evolution, typing, deck construction and increasingly powerful attacks across successive generations.",
        },
        {
          title: "Competitive history alongside nostalgia",
          description:
            "Several selections commemorate cards that shaped tournament play. The inclusion of draw engines, disruptive Trainers and historically successful Pokémon partnerships gives the collection particular depth for anyone interested in how the game was actually played across different eras.",
        },
        {
          title: "A milestone in full-art illustration",
          description:
            "Reshiram and Zekrom recreate the original Black & White expansion’s pioneering full-art Pokémon cards. Their contrasting monochromatic compositions document an important transition toward artwork covering the entire card, a format that became central to modern Pokémon collecting.",
        },
      ],
      key_chase_cards: [
        {
          name: "Charizard",
          number: "4/102",
          description:
            "Mitsuhiro Arita’s fire-breathing Charizard retains the original Base Set illustration, 120 HP, Energy Burn and 100-damage Fire Spin. The textured anniversary foil transforms its fiery background while preserving one of the most recognizable designs in trading card history. It is the collection’s defining nostalgia piece and the centerpiece of the original Kanto starter trio.",
        },
        {
          name: "Umbreon ☆",
          number: "17/17",
          description:
            "Masakazu Fukuda’s Shiny Umbreon leaps beyond the illustration frame, its blue markings contrasting against its dark body. The English POP Series 5 original was non-holographic, making this textured anniversary edition a particularly interesting visual reinterpretation. Its appeal combines Eeveelution collecting, Gold Star history and the opportunity to experience an exceptionally sought-after historical design.",
        },
        {
          name: "Shining Magikarp",
          number: "66/64",
          description:
            "Ken Sugimori’s golden Magikarp stands out against a school of ordinary Magikarp beneath blue water. Originally appearing in Neo Revelation alongside Shining Gyarados, it represents one of the earliest appearances of Shiny Pokémon in the TCG. Its understated composition and retained over-numbered designation give it considerable historical character.",
        },
        {
          name: "_____’s Pikachu",
          number: "24",
          description:
            "Commonly called Birthday Pikachu, this recreation of the Wizards Black Star Promo features a birthday cake, a blank space for the owner’s name and a Birthday Surprise attack that becomes stronger on the player’s birthday. Few cards connect their artwork, gameplay and owner so directly. Collectors seeking pristine examples should check that the name field remains unmarked.",
        },
        {
          name: "M Rayquaza-EX",
          number: "76/108",
          description:
            "The Roaring Skies design sends Mega Rayquaza charging diagonally through vivid streaks of color, with oversized Japanese attack lettering integrated into the illustration. Emerald Break dealt 30 damage per Benched Pokémon, recalling an influential competitive strategy from the XY era. It captures the extravagant visual identity of the original Mega Evolution cards.",
        },
      ],
      hidden_gems: [
        {
          name: "Claydol",
          number: "15/106",
          description:
            "A modest 80 HP conceals one of the Diamond & Pearl era’s most influential draw engines. Cosmic Power allowed players to return up to two cards to the bottom of their deck and replenish their hand to six. Its inclusion rewards collectors interested in the supporting Pokémon that made championship-winning decks function.",
        },
        {
          name: "Gardevoir ex δ",
          number: "93/101",
          description:
            "The EX Dragon Frontiers illustration places Gardevoir against a fiery background, reflecting its unusual Fire typing. The Delta Species mechanic deliberately reassigned familiar Pokémon to unexpected types, making this an especially rewarding addition to a Gardevoir collection or a binder exploring experimental card designs.",
        },
        {
          name: "Here Comes Team Rocket!",
          number: "15/82",
          description:
            "Jessie, James and Meowth bring a recognizable connection to the animated series. Its unusual effect requires both players to keep their Prize cards face up for the remainder of the game. The combination of anime nostalgia and an unconventional rule-changing effect gives this Trainer considerable personality.",
        },
        {
          name: "Donphan",
          number: "107/123",
          description:
            "Donphan is the collection’s sole representative of Pokémon Prime. Its tightly cropped face, prominent tusks and jagged illustration frame demonstrate the distinctive art direction of the HeartGold & SoulSilver era. The original card also paired a powerful damage-reduction Poké-Body with an efficient single-Energy attack.",
        },
      ],
      collecting_notes: {
        summary: [
          "The Classic Collection contains 25 distinct cards comprising 22 Pokémon and three Trainers. All 25 constitute both the complete subset and its booster-pack master set. The separate 25-card standard Celebrations checklist brings the combined expansion to 50 cards.",
          "The collection retains historical numbering instead of following a consecutive 001–025 sequence. Organize cards using the official checklist or by original expansion. Shining Magikarp’s 66/64 designation reflects its Neo Revelation origins and does not constitute an additional Celebrations secret rare.",
          "For collectors purchasing ungraded singles, the financial challenge is concentrated in a relatively small group of cards, particularly Charizard and Umbreon ☆. Establishing a budget for those two before purchasing the remaining cards provides a realistic indication of the cost of completion.",
          "When evaluating condition, inspect the textured surfaces under angled lighting for scratches, indentations and print lines. Check the edges and corners carefully, particularly on cards with prominent silver holographic borders.",
        ],
        variants: [
          "Each of the 25 cards has one standard English booster-pack printing with anniversary branding and textured confetti holofoil.",
          "There is no separate reverse-holo parallel set or regular non-holographic version to collect.",
          "The Pikachu-shaped anniversary logo, featuring the numbers 2 and 5 on its cheeks, is the clearest visual distinction from historical originals.",
          "Product-exclusive cards such as Greninja ☆, the commemorative metal Charizard and Pikachu, and anniversary Black Star Promos are excluded from the master-set count.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Moderate when purchasing ungraded singles. The small checklist and absence of parallel finishes make completion straightforward to organize, although the leading chase cards account for a substantial portion of the required budget. Completing the subset exclusively through sealed products is considerably less predictable because Classic Collection cards share four-card boosters with the standard Celebrations expansion.",
        suggested_goals: [
          {
            title: "The complete Trainer collection",
            description:
              "Collect Imposter Professor Oak, Here Comes Team Rocket! and Rocket’s Admin. These three relatively inexpensive singles document the evolution of Trainer cards from Base Set through the EX era. The small selection and modest acquisition costs make this an accessible starting point.",
            difficulty: 4,
          },
          {
            title: "The LuxChomp championship duo",
            description:
              "Pair Luxray GL LV.X 109/111 with Garchomp C LV.X 145/147. Together they represent the core of LuxChomp, the archetype that won the Masters and Senior divisions at the 2010 World Championships. Both are comparatively accessible singles, keeping the difficulty low despite their historical importance.",
            difficulty: 8,
          },
          {
            title: "The original full-art dragons",
            description:
              "Collect Reshiram 113/114 and Zekrom 114/114. Their complementary white and black compositions create a striking two-card display celebrating the introduction of full-art Pokémon. Both attract dedicated collector interest, but the limited number of required cards keeps the goal manageable.",
            difficulty: 14,
          },
          {
            title: "The Base Set starter trio",
            description:
              "Bring together Blastoise 2/102, Charizard 4/102 and Venusaur 15/102. The matching original layouts and anniversary finishes create a cohesive Kanto display. Charizard accounts for most of the acquisition challenge, making this more demanding than the three-card checklist initially suggests.",
            difficulty: 29,
          },
          {
            title: "Complete Classic Collection master set",
            description:
              "Acquire all 25 anniversary reprints and arrange them by their historical release order. This creates a compact timeline of Pokémon card design and competitive history. Charizard, Umbreon ☆, Shining Magikarp and Birthday Pikachu increase the required budget, while the absence of additional reverse holos and exclusive variants keeps the project achievable.",
            difficulty: 43,
          },
        ],
        product_notes:
          "Celebrations was distributed through specially branded products, including Elite Trainer Boxes, Mini Tins and collection boxes. Each Celebrations booster contained four foil cards. There was no conventional English booster box or dedicated Classic Collection booster. When comparing sealed products, check the number of actual Celebrations packs included, as many products also contained boosters from other expansions.",
      },
      interesting_trivia: [
        {
          title: "Four different cards share number 15",
          description:
            "Venusaur 15/102, Here Comes Team Rocket! 15/82, Rocket’s Zapdos 15/132 and Claydol 15/106 all retain their original collector numbers. This makes the denominator essential when cataloguing the collection.",
        },
        {
          title: "Shining Magikarp references another card in the collection",
          description:
            "Its Dragon Bond attack specifically allows players to search for Gyarados, Dark Gyarados or Shining Gyarados. Dark Gyarados 8/82 also appears in the Classic Collection, creating a particularly meaningful two-card binder pairing.",
        },
        {
          title: "The missing Gold Star counterpart",
          description:
            "POP Series 5 originally featured consecutive Gold Star cards illustrated by Masakazu Fukuda, with Espeon ☆ at 16/17 and Umbreon ☆ at 17/17. Only Umbreon returned in Celebrations, leaving the original partnership incomplete.",
        },
        {
          title: "Mega Rayquaza’s lettering switches languages",
          description:
            "The English M Rayquaza-EX displays Japanese lettering for Emerald Break across its artwork. The corresponding Japanese anniversary card uses English lettering, making the two editions an especially interesting side-by-side display.",
        },
      ],
      collector_verdict:
        "Celebrations: Classic Collection offers an unusually concentrated introduction to Pokémon TCG history, combining recognizable vintage artwork with cards that shaped competitive play across several generations. Its 25-card checklist and single-finish structure make it an appealing completion project, although Charizard and Umbreon ☆ raise the entry cost considerably. Budget-conscious collectors can build historically meaningful mini-collections, while collectors who prefer original printing techniques may find the uniform anniversary treatment less appealing.",
      related_expansions: [
        {
          name: "Celebrations",
          reason:
            "The accompanying 25-card standard expansion shares the same boosters and anniversary branding. Its modern reinterpretations of familiar Pokémon complement the historical reprints, and combining both checklists completes the 50-card English expansion. The gold Mew 025/025 belongs to this standard checklist.",
        },
        {
          name: "Promo Card Pack 25th Anniversary Edition (S8a-P)",
          reason:
            "The Japanese counterpart contains the same 25 historical selections with a dedicated numbering system and a red-and-gold anniversary emblem. Japan distributed these cards through separate single-card promotional packs associated with the 25th Anniversary Collection. Charizard, for example, is numbered 001/025 in Japanese and 4/102 in English.",
        },
        {
          name: "Base Set",
          reason:
            "Blastoise, Charizard, Venusaur and Imposter Professor Oak originate from the first English expansion. Comparing their original and anniversary editions reveals how closely Celebrations preserved early card layouts while introducing modern foil and surface treatments.",
        },
        {
          name: "XY—Evolutions",
          reason:
            "Released for Pokémon’s 20th anniversary, Evolutions revisited numerous Base Set illustrations with updated gameplay statistics and numbering. Comparing its 150 HP Charizard 11/108 with the Classic Collection’s 120 HP Charizard 4/102 illustrates two different approaches to commemorating the same artwork.",
        },
      ],
      sources: [
        {
          title: "Pokémon TCG — Official Celebrations Card Checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/25th_web_cardlist_en.pdf",
        },
        {
          title:
            "The Pokémon Company International — Celebrations Release and Product Details",
          url: "https://press.pokemon.com/en/releases/The-Pokemon-Company-International-Unveils-the-Pokemon-Trading-Card-Gam",
        },
        {
          title:
            "Pokémon Card Game Japan — 25th Anniversary Historical Card Gallery",
          url: "https://www.pokemon-card.com/ex/25th/s8aP/",
        },
        {
          title: "Pokémon TCG — Original POP Series 5 Card Reference",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/POP_Series_5_Promo_Cards.pdf",
        },
      ],
      errors: null,
    },
    cardCount: 25,
    era: "Sword & Shield",
    releaseYear: 2021,
  },
  "Champion's Path": {
    collector_guide: {
      set_snapshot: {
        name: "Champion's Path",
        series: "Sword & Shield",
        release_date: "2020-09-25",
        main_set_count: 73,
        secret_rare_count: 7,
        total_card_count: 80,
        master_set_count: 134,
        key_features: [
          "Galar Gym Challenge",
          "Shiny Charizard V",
          "Rainbow Rare Charizard VMAX",
          "Gigantamax Pokémon",
          "Reverse Holo Energy",
        ],
        summary: [
          "Champion's Path was the first special expansion of the Sword & Shield Series, released between Darkness Ablaze and Vivid Voltage. Inspired by Galar's Gym Challenge, it translated the experience of earning Gym Badges into a physical collecting journey through themed pin collections and partner Pokémon cards.",
          "Released on September 25, 2020, the expansion contains 73 main-set cards and seven secret rares, bringing the numbered collection to 80. Its compact checklist features 11 regular Pokémon V, four full-art Pokémon V and three regular Pokémon VMAX. Two exceptional Charizard releases ultimately defined its reputation among collectors.",
        ],
        expansion_type: "Special Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "Galar's Gym Challenge in physical form",
          description:
            "Six standard Pin Collections and two Special Pin Collections represented Galar's eight Gym locations. Stow-on-Side and Circhester each received two pins and partner Pokémon cards, accommodating the different Gym Leaders encountered in Pokémon Sword and Pokémon Shield. Collectors could assemble all ten Gym designs across both games.",
        },
        {
          title: "Three distinct Japanese sources for Pokémon VMAX",
          description:
            "Drednaw VMAX originated in Infinity Zone, Gardevoir VMAX in Explosive Walker and Alcremie VMAX in Legendary Heartbeat. Their inclusion brought together three separate Japanese releases, making Champion's Path particularly interesting for collectors comparing international card distributions.",
        },
        {
          title: "Dynamax and Gigantamax side by side",
          description:
            "The main set pairs each of its three Pokémon VMAX with its corresponding Pokémon V. Gardevoir demonstrates Dynamax, retaining its familiar appearance at enormous scale, while Drednaw and Alcremie showcase the dramatically altered designs of Gigantamax forms. These six cards make a cohesive introduction to the era's signature mechanic.",
        },
        {
          title: "A compact rarity structure",
          description:
            "All ten conventional rare cards are holographic. The seven secret rares comprise five rainbow rares, one Shiny Pokémon and one gold Item card. Everything shares a single numbering sequence, making the checklist straightforward to organize despite its varied premium finishes.",
        },
      ],
      key_chase_cards: [
        {
          name: "Charizard V",
          number: "079/073",
          description:
            "5ban Graphics depicts Shiny Charizard with a charcoal-black body, crimson wing membranes and brilliant golden stars. The illustration shares its pose with the orange Charizard V Elite Trainer Box promo, making the pair especially effective displayed together. This Shiny version also reached English collectors before its Japanese release in Shiny Star V.",
        },
        {
          name: "Charizard VMAX",
          number: "074/073",
          description:
            "The rainbow treatment transforms aky CG Works' towering Gigantamax Charizard into a spectrum of color while preserving the distinctive flaming wings and enormous silhouette. Its Japanese counterpart, 104/S-P, was distributed through the Charizard HR competition and associated campaign. Champion's Path made this prestigious design available through English booster packs.",
        },
        {
          name: "Gardevoir VMAX",
          number: "076/073",
          description:
            "Gardevoir's sweeping gown and extended arms give the rainbow treatment an unusually elegant composition. Together with Gardevoir V, its full-art counterpart and the regular Gardevoir VMAX, it completes a four-card progression that rewards collectors interested in how different finishes transform the same Pokémon.",
        },
      ],
      hidden_gems: [
        {
          name: "Weedle",
          number: "002/073",
          description:
            "Yuka Morii photographed a hand-sculpted clay Weedle among fallen leaves. The natural textures make the miniature feel convincingly alive. Display it alongside Miki Tanaka's sunset-colored Kakuna and Hideki Ishikawa's charging Beedrill for an inexpensive evolution line spanning three distinctive artistic approaches.",
        },
        {
          name: "Altaria",
          number: "049/073",
          description:
            "Taira Akitsu's softly illuminated clouds almost merge with Altaria's cotton-like wings. Its peaceful appearance conceals a remarkably effective Ability, Miraculous Charm, which prevents attack damage from opposing Pokémon V and Pokémon-GX. It captures an interesting competitive interaction between two successive TCG eras.",
        },
        {
          name: "Hop",
          number: "073/073",
          description:
            "Naoki Saito's energetic portrait originally appeared on a Japanese promotional card awarded with qualifying booster-box purchases. Compare it with Sanosuke Sakuma's regular Hop at 053/073. The same simple draw effect receives two completely different interpretations of Galar's enthusiastic rival.",
        },
        {
          name: "Alcremie VMAX",
          number: "023/073",
          description:
            "The towering layers of cream, colorful sweets and tiny figure at the summit make this one of the clearest visual demonstrations of Gigantamax transformation. Its regular artwork preserves the individual colors of the decorations, offering a particularly appealing contrast with the rainbow version released later in Shining Fates.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set runs from 001/073 through 073/073. Seven secret rares extend it to 080/073. Adding the 54 reverse holos identified by the official checklist produces a 134-card master set of numbered cards and their booster-pack variants.",
          "Champion's Path boosters also contained nine unnumbered reverse holo Basic Energy types, including Fairy Energy. Collectors who include these supplementary cards need 143 pockets. Promotional cards and product-exclusive printings remain separate.",
          "The cost is unusually concentrated. In a December 2026 snapshot of Limitless TCG's USD singles listings, the 73 main cards totaled approximately $51, while the two Charizards together accounted for roughly $379 of the $462 numbered-set total. These figures illustrate the completion challenge and will fluctuate with the market.",
        ],
        variants: [
          "54 reverse holos comprising 21 commons, 23 uncommons and 10 holo rares. Each retains its original collector number.",
          "Regular holo rares have reflective illustration windows. Reverse holos carry the reflective pattern across the surrounding card surface while leaving the illustration unfoiled.",
          "Nine unnumbered foil Basic Energy cards cover Grass, Fire, Water, Lightning, Psychic, Fighting, Darkness, Metal and Fairy. They use the 2020 Sword & Shield Energy design.",
          "Pokémon V, Pokémon VMAX, full-art cards and secret rares have no additional reverse holo versions. Separately numbered rainbow and gold cards already count toward the 80-card checklist.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "The main set is relatively approachable through ungraded singles. Completing the numbered collection becomes substantially more expensive because of the two Charizards, which represented approximately 82% of the observed singles total. Reverse holo completion adds considerable sorting and sourcing work, although most individual parallels are inexpensive.",
        suggested_goals: [
          {
            title: "Three generations of evolution artwork",
            description:
              "Collect Weedle through Beedrill, Machop through Machamp and Galarian Zigzagoon through Galarian Obstagoon. These nine cards fill a single binder page and showcase three complete evolutionary families. All are ordinary commons, uncommons or holo rares, keeping acquisition straightforward.",
            difficulty: 6,
          },
          {
            title: "The six-card VMAX collection",
            description:
              "Pair Drednaw V, Gardevoir V and Alcremie V with their respective regular VMAX evolutions. Six individually accessible singles capture both Dynamax and Gigantamax designs without requiring secret rares. The VMAX cards account for most of the modest expense.",
            difficulty: 13,
          },
          {
            title: "Complete the 73-card main set",
            description:
              "Collect every standard numbered position through Hop. The 19 Pokémon V, Pokémon VMAX and full-art cards require some targeted purchases, but the small checklist and relatively affordable singles make this a realistic first complete Sword & Shield collection.",
            difficulty: 23,
          },
          {
            title: "The 78-card collection",
            description:
              "Add rainbow Drednaw VMAX, Gardevoir VMAX, Kabu and Piers plus gold Suspicious Food Tin to the main set. This secures 97.5% of all numbered cards and every non-Charizard secret rare. The additional premium cards raise the cost moderately while avoiding the two largest expenses.",
            difficulty: 32,
          },
          {
            title: "All 80 numbered cards",
            description:
              "Complete the numbered checklist with both Charizards. Their combined acquisition cost creates a substantial jump in difficulty, although purchasing ungraded singles eliminates the uncertainty of opening discontinued products. The collection fits into nine nine-pocket binder pages with one spare pocket.",
            difficulty: 57,
          },
          {
            title: "The 134-card master set",
            description:
              "Collect every numbered card and all 54 reverse holos. The two Charizards remain the principal financial obstacle, while locating clean parallel copies and consolidating inexpensive purchases adds time and shipping costs. An additional nine-pocket page accommodates the optional foil Energy collection.",
            difficulty: 64,
          },
        ],
        product_notes:
          "Champion's Path was distributed through boxed collections and Elite Trainer Boxes, without conventional booster boxes or individually packaged retail boosters. The Elite Trainer Box contained ten packs and full-art Charizard V promo SWSH050. This orange Charizard is distinct from the Shiny 079/073 and belongs outside the numbered master set. Singles are particularly practical for collectors pursuing specific missing cards.",
      },
      interesting_trivia: [
        {
          title: "Fairy Energy survived the disappearance of Fairy Pokémon",
          description:
            "The Sword & Shield Series discontinued Fairy-type Pokémon cards, yet Champion's Path still included reverse holo Fairy Energy. It makes an unusual collectible from the transition between the Sun & Moon and Sword & Shield eras.",
        },
        {
          title:
            "The Japanese Charizard competition used different booster packs",
          description:
            "Participants in Japan's 2020 Charizard HR competition built decks from ten Legendary Heartbeat packs. Tournament winners received the rainbow Charizard VMAX that English collectors subsequently encountered in Champion's Path.",
        },
        {
          title: "Neither Charizard appeared on the booster wrappers",
          description:
            "The four pack illustrations featured Gardevoir, Galarian Obstagoon, Gigantamax Drednaw and Gigantamax Alcremie. Hiroyuki Yamamoto illustrated the pack artwork, giving sealed-art collectors a distinct four-piece collection.",
        },
        {
          title: "A perfect nine-page binder arrangement",
          description:
            "The 80 numbered cards and Charizard V promo SWSH050 fill exactly 81 pockets. This arrangement gives the Elite Trainer Box promo a natural display position while preserving the distinction between expansion cards and promotional releases.",
        },
      ],
      collector_verdict:
        "Champion's Path offers an unusually manageable main set with strong connections to the Galar games and several rewarding miniature collections. Its lasting appeal rests heavily on two historically interesting Charizards, making full completion disproportionately expensive for such a small expansion. Budget-conscious collectors can capture nearly all of its artistic and thematic variety without acquiring either card.",
      related_expansions: [
        {
          name: "Sword & Shield—Darkness Ablaze",
          reason:
            "Contains the regular Charizard V at 019/189 and Charizard VMAX at 020/189. The latter shares its composition with the Champion's Path rainbow version, making the two expansions natural companions for Charizard collectors.",
        },
        {
          name: "Shiny Star V",
          reason:
            "Japan's November 2020 high-class set introduced the Japanese printing of Shiny Charizard V at 307/190, following its English debut in Champion's Path. Its consecutive Shiny Charizard VMAX at 308/190 provides the corresponding evolution.",
        },
        {
          name: "Legendary Heartbeat",
          reason:
            "This Japanese subset included both regular and rainbow Alcremie VMAX at 032/076 and 086/076. The English releases separated these cards between Champion's Path and Shining Fates. Legendary Heartbeat also supplied the packs used in Japan's Charizard HR competition.",
        },
        {
          name: "Shining Fates",
          reason:
            "Shiny Charizard VMAX at SV107/SV122 completes the English Shiny evolutionary pairing started by Champion's Path Charizard V. Rainbow Alcremie VMAX at 073/072 also fills a conspicuous omission from Champion's Path's VMAX lineup.",
        },
      ],
      sources: [
        {
          title:
            "The Pokémon Company – Champion's Path release and product details",
          url: "https://press.pokemon.com/en/MEDIA-ALERT-Pokemon-Trading-Card-Game-Fans-Can-Relive-their-Adventures",
        },
        {
          title:
            "Pokémon TCG – Official Champion's Path card and parallel foil checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/swsh35_web_cardlist_en.pdf",
        },
        {
          title:
            "Pokellector – Champion's Path complete card gallery and foil Energy cards",
          url: "https://www.pokellector.com/Champions-Path-Expansion/",
        },
        {
          title:
            "Limitless TCG – Champion's Path rarities, card details and singles prices",
          url: "https://limitlesstcg.com/cards/CPA?display=list",
        },
      ],
      errors: null,
    },
    cardCount: 80,
    era: "Sword & Shield",
    releaseYear: 2020,
  },
  "Countdown Calendar Promos": {
    collector_guide: {
      set_snapshot: {
        name: "Countdown Calendar Promos",
        series: "Diamond & Pearl",
        release_date: null,
        main_set_count: null,
        secret_rare_count: 0,
        total_card_count: 24,
        master_set_count: null,
        key_features: [
          "Gold Snowflake Stamps",
          "Silver Snowflake Pikachu",
          "Sinnoh Starters",
          "Holiday Calendar",
          "Regional Distribution",
          "Diamond & Pearl Reprints",
        ],
        summary: [
          "Released in October 2008, the Pokémon Countdown Calendar transformed 24 existing Diamond & Pearl-era cards into festive collectibles. Distributed in selected markets including Canada, Germany, Norway, Belgium and the Netherlands, it established a seasonal collecting tradition that Pokémon revisited 14 years later.",
          "The calendar contained 23 Pokémon cards bearing gold foil snowflakes and a holographic Pikachu with an exclusive silver snowflake for Christmas Eve. All retained their original numbering, with no secret rares or independently numbered expansion. A separate Diamond & Pearl Series booster completed the package. Today, the combination of regional distribution, distinctive stamps and early Sinnoh artwork gives this compact collection considerable appeal for promotional card enthusiasts.",
        ],
        expansion_type: "Promotional Set",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "A holiday identity built around a single stamp",
          description:
            "Each card carries a foil snowflake in the lower-right corner of its illustration. The original artwork, expansion symbol and collector number remain intact. This makes the calendar particularly interesting for variant collectors, who can display several treatments of the same illustration and trace how Pokémon repurposed existing cards for seasonal products.",
        },
        {
          title: "Five expansions in one calendar",
          description:
            "The selection draws four cards from Diamond & Pearl, nine from Mysterious Treasures, two from Secret Wonders, two from Great Encounters and six from Majestic Dawn, alongside one DP Black Star Promo. The resulting checklist captures a cross-section of the first five English Diamond & Pearl expansions.",
        },
        {
          title: "An exceptionally Sinnoh-focused selection",
          description:
            "All 23 gold-stamped cards feature Pokémon introduced in Generation IV. The selection includes all three Sinnoh starters, baby Pokémon, regional wildlife and evolutions of earlier-generation species. Pikachu is the sole exception, making the calendar an unusually cohesive miniature collection for Diamond and Pearl fans.",
        },
        {
          title: "An early example of Pokémon's holiday calendar format",
          description:
            "The 2008 calendar paired daily card discoveries with a special Christmas Eve reward. Pokémon returned to the concept in 2022, again using snowflake-stamped cards while introducing a broader assortment of booster packs and accessories. The original remains distinctive for dedicating all 24 days to individual promotional cards.",
        },
      ],
      key_chase_cards: [
        {
          name: "Pikachu",
          number: "DP16",
          description:
            "The calendar's centerpiece is its only silver-stamped card and its only holographic selection. Sumiyoshi Kizuki depicts Pikachu perched among tree branches, with another Pikachu partially visible in the foliage below. The illustration originally appeared as a DP Black Star Promo in 2007, giving collectors an appealing opportunity to compare the original printing with its Christmas Eve counterpart.",
        },
        {
          name: "Glaceon",
          number: "20/100",
          description:
            "Masakazu Fukuda's windswept mountain illustration makes the gold snowflake feel like part of the landscape. The artwork has a particularly fitting history, having originally appeared on Japanese promotional card 070/DP-P, awarded to Winter Challenge participants. Its combination of Eeveelution appeal, early Glaceon artwork and genuine winter-themed promotional heritage makes it a standout.",
        },
        {
          name: "Piplup",
          number: "72/100",
          description:
            "Naoyo Kimura captures Piplup springing through shallow water, with droplets framing the energetic pose. The prominent Pecha Berry beneath the illustration adds a characteristic Diamond & Pearl-era design element. Its artwork originated among Japanese Pokémon Players Club rewards, and it forms a coordinated illustration trio with the calendar's Turtwig and Chimchar.",
        },
        {
          name: "Abomasnow",
          number: "19/123",
          description:
            "Kazuyuki Kano places Abomasnow directly in a swirling blizzard, creating one of the calendar's most convincing seasonal compositions. Its Glacier Snow Poké-Body and Heavy Blizzard attack reinforce the imagery. The inclusion of a matching stamped Snover makes this an especially rewarding centerpiece for an evolution-focused display.",
        },
      ],
      hidden_gems: [
        {
          name: "Happiny",
          number: "52/123",
          description:
            "Yuka Morii's photographed clay sculpture gives Happiny a tangible, miniature quality that contrasts beautifully with the surrounding illustrated cards. The same artwork also received a Diamond & Pearl-stamped Burger King promotional treatment in 2008, offering collectors an interesting comparison between two very different promotional campaigns.",
        },
        {
          name: "Burmy Plant Cloak",
          number: "78/132",
          description:
            "Kouki Saitou's leafy Burmy might initially seem an unusual holiday selection. Its Pokédex entry explains that the cloak protects it against cold winter winds, giving the snowflake an unexpectedly appropriate connection to the Pokémon's biology.",
        },
        {
          name: "Snover",
          number: "101/123",
          description:
            "Ken Sugimori's Snover features the wonderfully appropriate Snowball Fight attack, which can damage Snover itself on an unsuccessful coin flip. Paired with Abomasnow, it creates a complete stamped evolution line illustrated by two different artists from the same expansion.",
        },
        {
          name: "Munchlax",
          number: "68/100",
          description:
            "This Masakazu Fukuda illustration originally appeared on Japanese promotional card 091/DP-P through a Meiji chocolate campaign in March 2008. A food-loving Pokémon moving from a confectionery promotion into a Christmas calendar gives this otherwise familiar common an unusually entertaining distribution history.",
        },
      ],
      collecting_notes: {
        summary: [
          "A complete English-language calendar collection consists of 24 distinct stamped cards. There is no independent numbering sequence, secret-rare tier or additional booster-derived master set. The cards inside the accompanying booster are separate from the promotional checklist.",
          "The original rarity symbols can be misleading when assessing availability. Every calendar contained the same selection, so a common and a rare originally appeared in equal quantities per product. Differences in collector demand, surviving condition and availability now matter more than their original expansion rarities.",
          "When purchasing singles, request clear photographs of the stamp, edges and card surfaces. The calendar's internal packaging could leave indentations, and reflective stamps can be difficult to distinguish in poorly lit photographs.",
        ],
        variants: [
          "Gold snowflake stamps — 23 non-holographic cards with a gold foil snowflake in the lower-right corner of the artwork.",
          "Silver snowflake stamp — Pikachu DP16 features a holographic illustration and the calendar's sole silver snowflake.",
          "Original expansion printings, ordinary reverse holos and unrelated promotional stamps are separate variants and do not count toward the 24-card calendar collection.",
          "English, French and German examples are documented. Collectors pursuing a consistent language should verify individual cards before purchasing.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Moderately challenging to difficult. The fixed checklist removes uncertainty about original distribution, but assembling 24 matching-language singles from a geographically restricted 2008 product requires patience. Pikachu and Glaceon are particularly demanding acquisitions, while finding consistently clean copies adds another layer of difficulty.",
        suggested_goals: [
          {
            title: "The Frost Tree evolution line",
            description:
              "Collect Snover 101/123 and Abomasnow 19/123. Both originate from Mysterious Treasures and combine winter-themed attacks with matching gold stamps. Only two cards are required, keeping the goal manageable despite their limited distribution.",
            difficulty: 29,
          },
          {
            title: "Naoyo Kimura's Sinnoh starters",
            description:
              "Pair Turtwig 78/100, Chimchar 57/100 and Piplup 72/100. Their shared illustrator, individual held Berries and Japanese Players Club origins make them a coherent three-card display. Starter popularity and the need to locate three specific stamped printings raise the difficulty.",
            difficulty: 46,
          },
          {
            title: "A complete nine-pocket Mysterious Treasures page",
            description:
              "Collect all nine gold-stamped cards originating from Mysterious Treasures. They fill a standard nine-pocket binder page exactly and encompass baby Pokémon, an evolution line and several distinctive illustration styles. Tracking down less frequently listed singles makes this a substantial intermediate project.",
            difficulty: 57,
          },
          {
            title: "The complete 24-card Countdown Calendar",
            description:
              "Assemble all 23 gold-stamped cards and the silver-stamped Pikachu in English. This recreates the entire original promotional selection. The limited distribution, demand for flagship characters, cost of Pikachu and difficulty of sourcing consistently presentable copies make completion challenging despite the small checklist.",
            difficulty: 78,
          },
        ],
        product_notes:
          'The original retail calendar contained 24 predetermined promotional cards and one additional Diamond & Pearl Series booster containing ten cards. Distribution included selected retailers such as Toys "R" Us and online sellers. There were no dedicated Countdown Calendar booster packs or booster boxes. Purchasing verified singles allows collectors to inspect condition and avoid accumulating duplicate promotional cards.',
      },
      interesting_trivia: [
        {
          title: "Two pairs of cards share collector numbers",
          description:
            "Buizel 61/106 and Riolu 61/130 both occupy number 61 in their original expansions. Burmy Plant Cloak 78/132 and Turtwig 78/100 likewise share number 78. A checklist using only the numerator can accidentally reduce the collection from 24 cards to 22.",
        },
        {
          title: "Three starters, three different Berries",
          description:
            "Turtwig's Persim Berry removes Confusion, Chimchar's Cheri Berry removes Paralysis and Piplup's Pecha Berry removes Poison at the end of each player's turn. Their coordinated designs originated as consecutive Japanese promotional cards numbered 001/PPP through 003/PPP.",
        },
        {
          title: "Every Majestic Dawn selection has Japanese promotional roots",
          description:
            "All six Majestic Dawn cards chosen for the calendar originally appeared as Japanese promotional cards. The three starters came from the Players Club, Glaceon from the Winter Challenge, and Combee and Munchlax from Meiji chocolate promotions.",
        },
        {
          title: "Pikachu's copyright predates the calendar",
          description:
            "The English snowflake-stamped Pikachu retains its 2007 copyright despite its 2008 calendar distribution. Collectors identifying this printing should prioritize the silver snowflake and DP16 number over the copyright year.",
        },
      ],
      collector_verdict:
        "Countdown Calendar Promos offers a particularly focused collecting project for Sinnoh enthusiasts, holiday collectors and specialists in stamped variants. Its strongest feature is the way a small foil detail connects familiar illustrations across five expansions, with several cards carrying fascinating Japanese promotional histories. Budget-conscious collectors can build rewarding evolution or starter displays, while the complete English collection presents a considerably greater challenge because of regional distribution, condition sensitivity and demand for Pikachu and Glaceon.",
      related_expansions: [
        {
          name: "Diamond & Pearl—Mysterious Treasures",
          reason:
            "Supplies nine of the 24 calendar cards, the largest contribution from any expansion. Its Snover and Abomasnow form a complete seasonal evolution line, while Happiny offers an additional promotional variant to explore.",
        },
        {
          name: "Diamond & Pearl—Majestic Dawn",
          reason:
            "Provides six calendar cards, including Glaceon and the coordinated Sinnoh starter trio. Collectors can compare their original standard and reverse-holographic printings with the gold-stamped versions.",
        },
        {
          name: "PPP Promotional Cards",
          reason:
            "This seven-card Japanese Pokémon Players Club series introduced the calendar's Turtwig, Chimchar and Piplup illustrations as consecutive rewards. The Japanese originals provide a meaningful companion collection for collectors interested in regional artwork and distribution differences.",
        },
        {
          name: "Pokémon TCG Holiday Calendar 2022",
          reason:
            "The Sword & Shield-era calendar revived the snowflake-stamped format 14 years later. Its eight promotional cards include new seasonal treatments of Pikachu and Abomasnow, allowing collectors to compare two generations of holiday card design.",
        },
      ],
      sources: [
        {
          title:
            "Bulbapedia — Pokémon Countdown Calendar release and complete checklist",
          url: "https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_Countdown_Calendar_(TCG)",
        },
        {
          title: "Pokumon — Pokémon Countdown Calendar stamped card archive",
          url: "https://pokumon.com/release_event/pokemon-countdown-calendar/",
        },
        {
          title: "Pokémon — Official Majestic Dawn card checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/dp5_web_cardlist_en.pdf",
        },
        {
          title:
            "Pokémon Card Game Japan — Glaceon 070/DP-P Winter Challenge promo",
          url: "https://www.pokemon-card.com/card-search/details.php/card/8009/regu/all",
        },
      ],
      errors: null,
    },
    era: "Promo",
  },
  "Dark Explorers": {
    collector_guide: {
      set_snapshot: {
        name: "Dark Explorers",
        series: "Black & White",
        release_date: "2012-05-09",
        main_set_count: 108,
        secret_rare_count: 3,
        total_card_count: 111,
        master_set_count: 207,
        key_features: [
          "Darkness-type Pokémon",
          "Full Art Pokémon-EX",
          "Shiny Secret Rares",
          "Gold Pokémon Catcher",
          "Eeveelutions",
          "Restored Pokémon",
        ],
        summary: [
          "Dark Explorers is the fifth English expansion of the Black & White Series, built around Darkness-type Pokémon and the emergence of Darkrai-EX as a competitive powerhouse. Its combination of early full-art Pokémon-EX, Shiny Pokémon and illustrations depicting recognizable locations across Unova gives it considerable appeal beyond its headline cards.",
          "Released on May 9, 2012, the expansion contains 108 main-set cards and three secret rares. Six Pokémon-EX appear in both regular and full-art versions, while the introduction of a golden secret rare Item expands the design possibilities established by Next Destinies. The set also features all seven Eevee evolutions available at the time.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The rise of Darkness-type decks",
          description:
            "Dark Patch accelerates basic Darkness Energy from the discard pile, Dark Claw increases attack damage, and Sableye retrieves discarded Items through Junk Hunt. Together, these cards established a remarkably effective strategy. Decks featuring Darkrai-EX won the Masters Division World Championships in both 2012 and 2013, giving even the expansion's inexpensive Trainer cards historical significance.",
        },
        {
          title: "Six Pokémon-EX, twelve distinct cards",
          description:
            "Entei, Kyogre, Raikou, Groudon, Darkrai and Tornadus each receive two Pokémon-EX illustrations. The six full arts, numbered 103–108, share 5ban Graphics' distinctive metallic outlines and dramatic close-up compositions. Collecting each regular print alongside its full art reveals how the same Pokémon and gameplay design were interpreted through different illustration styles.",
        },
        {
          title: "Secret rares expand beyond Pokémon",
          description:
            "Dark Explorers continues the Black & White tradition of reimagining previously released Pokémon in their Shiny colors. It also introduces the series' first secret rare Item, featuring a golden object and a distinctive holographic Poké Ball in the text area. This treatment became a recurring feature of subsequent Black & White expansions.",
        },
        {
          title: "A complete Eevee family",
          description:
            "The first English Eevee cards since HS—Undaunted appear alongside all seven evolutions then known. Eevee and Umbreon each receive two different cards, producing ten distinct family entries. Every one also has a reverse holo, making this an unusually substantial collecting project within a standard expansion.",
        },
      ],
      key_chase_cards: [
        {
          name: "Darkrai-EX",
          number: "107/108",
          description:
            "The defining card of the expansion. 5ban Graphics frames Darkrai's white plume and red collar against a nearly black background, with gold outlines tracing its silhouette. Its competitive legacy is equally compelling. Dark Cloak eliminated Retreat Costs for Pokémon carrying Darkness Energy, while Night Spear threatened both the Active Pokémon and the Bench. The full art captures one of the most influential attackers of its era.",
        },
        {
          name: "Gardevoir",
          number: "109/108",
          description:
            "Shiny Gardevoir's blue coloration stands out against a luminous pink and gold background. This secret rare reinterprets the Psychic Mirage Gardevoir from Next Destinies, replacing Mizue's city scene with a striking 5ban Graphics composition. Its distinctive palette and connection to the earlier printing make it particularly rewarding for species and Shiny Pokémon collectors.",
        },
        {
          name: "Groudon-EX",
          number: "106/108",
          description:
            "A tightly cropped portrait emphasizes Groudon's armored plates, claws and angular silhouette. The red and gold detailing gives the illustration a sculptural quality. Its visual counterpart is Kyogre-EX, making the pair especially appealing to collectors who grew up with Pokémon Ruby and Sapphire.",
        },
        {
          name: "Kyogre-EX",
          number: "104/108",
          description:
            "The sweeping blue fins, white underside and turbulent aquatic background contrast beautifully with Groudon's heavier, angular composition. Both full arts originated in different Japanese expansions before appearing together in Dark Explorers, adding a regional collecting connection to their established rivalry.",
        },
        {
          name: "Pokémon Catcher",
          number: "111/108",
          description:
            "The expansion's final card turns a familiar competitive Item into a golden collectible. Its original printed effect allowed players to select an opposing Benched Pokémon without a coin flip. A subsequent official ruling introduced that requirement, giving this printing particular interest as a record of how powerful Trainer cards were originally balanced.",
        },
      ],
      hidden_gems: [
        {
          name: "Plusle",
          number: "39/108",
          description:
            "Look closely at the airplane behind Plusle and you can spot Minun sitting on its wing. Naoki Saito illustrates the same Mistralton City airport scene from the opposite perspective on Minun 40/108. Even the gameplay connects them, with Plusle's Tag Draw drawing four additional cards when Minun is on the Bench.",
        },
        {
          name: "Heatmor",
          number: "19/108",
          description:
            "Mitsuhiro Arita's illustration places Heatmor among Chargestone Cave's illuminated rocks. Its Hot Lick attack specifically deals 50 additional damage against Durant, translating their predator-prey relationship into gameplay. Against the Fire-weak Durant from Noble Victories, that single-Energy attack could deal 120 damage before other modifiers.",
        },
        {
          name: "N",
          number: "96/108",
          description:
            "Megumi Mizutani depicts N with Nimbasa City's Ferris wheel behind him, recalling the memorable moment in Pokémon Black and White when he reveals his leadership of Team Plasma. Compare it with Ken Sugimori's Noble Victories 92/101 to see two artists revisit the same character and landmark.",
        },
        {
          name: "Ultra Ball",
          number: "102/108",
          description:
            "This understated uncommon is the first English printing of Ultra Ball. Its ability to search for any Pokémon by discarding two cards made it particularly effective alongside discard-based strategies such as Dark Patch. It offers an accessible starting point for tracing the history of one of the game's most enduring search cards.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set runs from Bulbasaur 1/108 through Tornadus-EX 108/108. Adding Gardevoir 109/108, Archeops 110/108 and Pokémon Catcher 111/108 completes the 111 uniquely numbered cards.",
          "The booster-only master set contains 207 cards, comprising 111 numbered cards and 96 reverse holos. This fills exactly 23 nine-pocket binder pages. Promotional stamps, alternate product foils and theme deck exclusives are excluded.",
          "The official checklist ends at 108, so collectors using it should reserve three additional positions for the secret rares. Pokémon's official Card-Dex documents all three.",
        ],
        variants: [
          "All 96 common, uncommon, regular rare and holo rare cards have reverse holo versions. Look for reflective foil across the card body surrounding the illustration, whereas traditional holo rares concentrate their holographic effect within the artwork.",
          "The six regular Pokémon-EX, six full-art Pokémon-EX and three secret rares have no reverse holo counterparts.",
          "Eevee 83/108 and 84/108 and Umbreon 60/108 and 61/108 are independently numbered cards with different artwork and attacks. Each requires its own regular and reverse holo copy.",
          "Product-exclusive variants include the cracked ice holo Zoroark 71/108 and Cofagrigus 52/108 from the theme decks. Championship-stamped Eevee family cards and the Build-A-Bear stamped Bulbasaur 1/108 are additional optional collectibles.",
        ],
        pull_rates: [
          {
            rarity: "Parallel foil (reverse holo)",
            rate: "At least one guaranteed per booster pack. No official numerical pull rates were verified for Pokémon-EX, full arts or secret rares.",
          },
        ],
        pull_rates_sources: [
          {
            title: "Pokémon — Dark Explorers expansion and booster contents",
            url: "https://www.pokemon.com/us/pokemon-tcg/black-white-dark-explorers/explore-and-watch/",
          },
          {
            title: "Pokémon Support — Booster pack guarantees",
            url: "https://support.pokemon.com/hc/en-us/articles/360001024394-What-types-of-Trading-Card-Game-products-are-available",
          },
        ],
        completion_difficulty:
          "Very high for a complete numbered set and exceptionally high for a master set. The six full arts already make the 108-card main set expensive to finish. Gardevoir adds a substantial obstacle among the secret rares, while desirable reverse holos, particularly the two Umbreon cards, make the final stage demanding. Inspect foil surfaces, edge whitening and scratches carefully when purchasing ungraded singles.",
        suggested_goals: [
          {
            title: "Explore Chargestone Cave",
            description:
              "Build a nine-pocket page featuring Heatmor, Jolteon, Joltik, Galvantula, Eelektrik, Klink, Klang, Klinklang and Stoutland, numbered 19, 37, 42, 43, 46, 75, 76, 77 and 88. Their illustrations share the same Unova location. Standard copies keep the project approachable, with only one traditional holo rare required.",
            difficulty: 18,
          },
          {
            title: "The complete Eevee family",
            description:
              "Collect the ten standard cards numbered 6, 12, 25, 30, 37, 48, 60, 61, 83 and 84. Together they document every Eevee evolution available in 2012. The absence of ultra rares keeps the goal manageable, although demand for Umbreon and the other evolutions raises the cost above a typical ten-card selection.",
            difficulty: 36,
          },
          {
            title: "The twelve Pokémon-EX",
            description:
              "Pair each regular Pokémon-EX with its full-art counterpart. This creates six direct artwork comparisons and captures the expansion's central rarity design. The six full arts account for most of the difficulty, particularly Darkrai, Groudon and Kyogre.",
            difficulty: 81,
          },
          {
            title: "The final nine illustrations",
            description:
              "Collect cards 103/108 through 111/108 for a single nine-pocket page illustrated entirely by 5ban Graphics. The six full arts and three secret rares form an unusually cohesive display. Despite requiring only nine cards, it concentrates many of the expansion's most expensive and difficult acquisitions into one goal.",
            difficulty: 89,
          },
          {
            title: "Complete the 207-card master set",
            description:
              "Acquire every numbered card and all 96 eligible reverse holos. Beyond the substantial cost of the full arts and secret rares, this requires locating dozens of older foil variants in acceptable condition. Popular Pokémon and easily scratched reverse holo surfaces make the final missing cards especially demanding.",
            difficulty: 95,
          },
        ],
        product_notes:
          "Dark Explorers was distributed through conventional booster packs, booster display boxes, blisters and two theme decks, Shadows and Raiders. The four English booster wrappers feature Darkrai, Venusaur, Excadrill and Scrafty. Collectors interested in sealed artwork can pursue the four-pack art set independently of the card checklist.",
      },
      interesting_trivia: [
        {
          title: "Both Hoenn legends shared a Japanese collector number",
          description:
            "The Japanese full-art Kyogre-EX from Psycho Drive and Groudon-EX from Hail Blizzard are both numbered 054/052. Their English counterparts received separate positions, 104/108 and 106/108, when combined in Dark Explorers.",
        },
        {
          title: "A change in prerelease history",
          description:
            "Dark Explorers became the first English expansion to use a Black Star Promo as its prerelease card. Volcarona BW40 features alternate artwork by Shin Nagasawa, who also illustrated the regular expansion's Volcarona 22/108.",
        },
        {
          title: "Darkrai appeared across three forms of Pokémon media",
          description:
            "The English expansion launched alongside a Nintendo Wi-Fi distribution of a Level 50 Darkrai for Pokémon Black and White. The promotional campaign also featured a special online showing of Pokémon: The Rise of Darkrai.",
        },
        {
          title: "A fossil with a competitive legacy",
          description:
            "Shiny Archeops 110/108 reprints the Ancient Power Ability from Noble Victories 67/101. Its ability prevents both players from evolving Pokémon directly from their hands, making it an especially interesting secret rare for collectors of historically disruptive cards.",
        },
      ],
      collector_verdict:
        "Dark Explorers is especially rewarding for collectors interested in early Pokémon-EX artwork, competitive history and Generation V nostalgia. Its greatest strength is the depth of its ordinary cards, from interconnected illustrations to historically important Trainers and an extensive Eevee family. Budget-conscious collectors can build distinctive themed pages, while completionists face a demanding combination of valuable full arts, desirable secret rares and increasingly challenging reverse holo acquisitions.",
      related_expansions: [
        {
          name: "Dark Rush",
          reason:
            "The principal Japanese source expansion, released December 16, 2011, contains 69 regular positions and seven additional cards. Its four full-art Pokémon-EX and three secret rares offer direct Japanese counterparts. Swoobat and Mandibuzz were omitted from Dark Explorers because their English versions had already appeared in Emerging Powers.",
        },
        {
          name: "Psycho Drive",
          reason:
            "This Japanese expansion supplied both Kyogre-EX illustrations found in Dark Explorers. Its full-art Kyogre-EX 054/052 is particularly relevant for collectors comparing Japanese and English printings.",
        },
        {
          name: "Hail Blizzard",
          reason:
            "The Japanese source of both Groudon-EX cards and the original Psychic Mirage Gardevoir. It connects two of Dark Explorers' most desirable Pokémon to their earlier Japanese releases.",
        },
        {
          name: "Next Destinies",
          reason:
            "The preceding English expansion introduced the Black & White era's Pokémon-EX and Shiny secret rares. Its Gardevoir 57/99 is the original English counterpart to Dark Explorers 109/108, making the two sets particularly complementary for collectors tracing the development of these designs.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon — Official Dark Explorers checklist and parallel foil eligibility",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/bw5_web_cardlist_en.pdf",
        },
        {
          title:
            "Play! Pokémon — Dark Explorers Card-Dex, all 111 cards and illustrators",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/bw_dark_explorers.pdf",
        },
        {
          title:
            "Pokémon — Black & White competitive history and Darkrai-EX retrospective",
          url: "https://www.pokemon.com/uk/news/favorite-black-white-series-cards-of-pokemon-tcg-superstars",
        },
        {
          title: "Pokémon — Official Pokémon Catcher errata",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/tcg_errata.pdf",
        },
      ],
      errors: null,
    },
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
    collector_guide: {
      set_snapshot: {
        name: "Detective Pikachu",
        series: "Sun & Moon",
        release_date: "2019-04-05",
        main_set_count: 18,
        secret_rare_count: 0,
        total_card_count: 18,
        master_set_count: 18,
        key_features: [
          "Live-Action Movie Tie-In",
          "Photorealistic CGI Artwork",
          "All-Holofoil Set",
          "Four-Card Boosters",
          "MPC Film & Framestore",
        ],
        summary: [
          "Detective Pikachu is a Sun & Moon special expansion celebrating Pokémon's first live-action feature film. Its 18 cards capture the inhabitants of Ryme City through artwork created by the movie's visual effects studios, giving familiar Pokémon realistic fur, scales and expressions rarely seen in the TCG.",
          "Released in North America on April 5, 2019, following an initial European launch on March 29, the expansion features 18 holographic cards, including four Ultra Rares and no secret rares. Four-card boosters came exclusively through themed products. With no reverse holo variants, the entire English master set fits neatly across two nine-pocket binder pages.",
        ],
        expansion_type: "Special Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "Artwork by Hollywood visual effects studios",
          description:
            "MPC Film and Framestore, the studios behind the movie's CGI Pokémon, receive the illustration credits across all 18 cards. MPC Film accounts for 11 designs and Framestore for seven. The consistent cinematic treatment makes this an unusually cohesive collection and offers a fascinating comparison with traditional illustrations of the same species.",
        },
        {
          title: "An entirely holographic checklist",
          description:
            "The official checklist contains eight Commons, six Rares and four Ultra Rares. Every card receives a holographic finish, including the Commons. Even the Ultra Rares retain conventional yellow borders and framed artwork, giving the complete collection a consistent appearance across rarity levels.",
        },
        {
          title: "Ryme City comes through in the card mechanics",
          description:
            "Several attacks and Abilities translate everyday occupations and character traits into gameplay. Machamp rearranges cards through Directing Traffic, Ludicolo heals Pokémon with Table Service, and Arcanine protects teammates through Security Guard. These connections reward collectors who read the cards alongside examining their artwork.",
        },
        {
          title: "A self-contained movie collection",
          description:
            "Released between Team Up and Unbroken Bonds, Detective Pikachu contains exclusively Pokémon cards. There are no Trainers, Energy cards, TAG TEAM cards or Pokémon-GX within the numbered English expansion. The movie's Pokémon-GX designs were distributed separately as promotional cards.",
        },
      ],
      key_chase_cards: [
        {
          name: "Charizard",
          number: "5/18",
          description:
            "Framestore depicts Charizard diving through flames, with heavily textured scales, extended claws and a dramatically foreshortened body. The studio also handled the film's underground battle sequence. For Charizard collectors, this Ultra Rare offers a particularly distinctive interpretation of the species in its cinematic form.",
        },
        {
          name: "Mewtwo",
          number: "12/18",
          description:
            "MPC Film surrounds Mewtwo with violet energy and branching arcs of light, creating an especially effective setting for the holographic finish. Mewtwo's central role in the film's mystery adds narrative significance, making this a natural centerpiece for both movie collections and dedicated Mewtwo binders.",
        },
        {
          name: "Detective Pikachu",
          number: "10/18",
          description:
            "The expansion's namesake examines a red object through a magnifying glass, illuminated from below in a darkened room. Its Scout attack reveals the opponent's hand, reinforcing the investigative theme. This regular Rare is the essential numbered representation of the film's protagonist and has different artwork from the English Case File promo.",
        },
        {
          name: "Greninja",
          number: "9/18",
          description:
            "MPC Film captures Greninja emerging through turbulent water, with its dark blue silhouette sharply defined against the surrounding spray. The Evasion Jutsu Ability and Furious Shurikens attack complement its ninja identity, making this Ultra Rare particularly appealing to collectors drawn to action-oriented artwork.",
        },
        {
          name: "Ditto",
          number: "17/18",
          description:
            "Ditto's translucent pink body stands out against a deep blue background, preserving its deceptively simple expression despite the realistic rendering. Its importance to the film's plot and its Copy Anything attack give this understated Ultra Rare considerable thematic appeal.",
        },
      ],
      hidden_gems: [
        {
          name: "Ludicolo",
          number: "2/18",
          description:
            "Framestore's cheerful café server balances two trays between diner booths and counter stools. Its Table Service Ability heals 30 damage from one Pokémon each turn. The combination of environmental storytelling and gameplay makes this one of the clearest illustrations of how Pokémon work alongside humans in Ryme City.",
        },
        {
          name: "Machamp",
          number: "13/18",
          description:
            "Machamp directs traffic at a busy intersection, putting its four arms to practical use. Its Directing Traffic attack lets players rearrange the top five cards of their deck. The visual joke and mechanical connection make this an especially memorable example of the set's world-building.",
        },
        {
          name: "Morelull",
          number: "3/18",
          description:
            "Softly glowing mushroom caps illuminate a dark forest floor, creating an atmospheric composition unusually suited to holographic foil. This Common offers a quieter side of the movie's visual design and pairs beautifully with the forest setting of Bulbasaur 1/18.",
        },
        {
          name: "Snubbull",
          number: "15/18",
          description:
            "A stern, heavily wrinkled Snubbull poses against a background of glowing golden hearts. Framestore's artists described the challenge of conveying its personality through subtle movements of its facial folds. That production detail makes the exaggerated expression particularly rewarding to examine.",
        },
      ],
      collecting_notes: {
        summary: [
          "The English main set, complete numbered set and booster-pack master set each contain 18 cards. There are no secret rares, separately numbered subsets or parallel reverse holo collections.",
          "The four official Ultra Rares are Charizard 5/18, Greninja 9/18, Mewtwo 12/18 and Ditto 17/18. These are the most sensible cards to prioritize when planning a complete collection, alongside the popular Detective Pikachu 10/18.",
          "Collectors interested in the wider movie release can add nine distinct English SM Black Star promotional card numbers. Together with the numbered expansion, these create a 27-card collection that fills three nine-pocket binder pages, before accounting for additional promotional finishes or stamps.",
        ],
        variants: [
          "All 18 English booster cards are holographic. There are no standard non-holo or reverse holo counterparts to acquire from these packs.",
          "The numbered cards carry a magnifying-glass-inspired expansion symbol and a collector number ending in /18. The four Ultra Rares carry a silver-white rarity star, while regular Rares use a black star and Commons use a black circle.",
          "Movie-related Black Star Promos carry SM-prefixed collector numbers. Some promotional designs also exist with different foil treatments or movie-logo stamps. These belong outside the 18-card booster master set.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Low to moderate when purchasing ungraded singles. The compact checklist and absence of parallel variants remove much of the usual completion burden. Charizard, Mewtwo and Detective Pikachu deserve the most attention when budgeting. Opening sealed products introduces considerably more uncertainty because the four-card packs were bundled with other merchandise and duplicates accumulate quickly in a small set. Inspect holographic surfaces for scratches and card edges for whitening when selecting binder copies.",
        suggested_goals: [
          {
            title: "Ryme City's working Pokémon",
            description:
              "Collect Ludicolo 2/18, Arcanine 6/18 and Machamp 13/18. Their café, security and traffic-control roles form a miniature portrait of everyday life in Ryme City. Only three regular Rares are required, keeping the project highly accessible.",
            difficulty: 5,
          },
          {
            title: "The four cinematic Ultra Rares",
            description:
              "Collect Charizard, Greninja, Mewtwo and Ditto to complete the expansion's highest rarity tier. Four cards make this a compact display, although demand for Charizard and Mewtwo creates a greater financial hurdle than the card count suggests.",
            difficulty: 15,
          },
          {
            title: "Complete English master set",
            description:
              "Acquire one copy of every card from Bulbasaur 1/18 through Slaking 18/18. This preserves the full range of cinematic artwork across two binder pages. The four Ultra Rares and Detective Pikachu account for most of the challenge, while the remaining cards require relatively little additional effort.",
            difficulty: 20,
          },
          {
            title: "Three-page movie collection",
            description:
              "Expand the master set with one standard-size copy of each movie promo numbered SM170, SM190 and SM194 through SM200. The resulting 27-card display includes additional Detective Pikachu artwork and all three movie Pokémon-GX. Separate theatrical, retail and boxed-product distributions make sourcing the promotional cards more involved. Additional stamped and foil variants are optional.",
            difficulty: 32,
          },
        ],
        product_notes:
          "English Detective Pikachu boosters contained four holographic cards and were distributed through themed products without a conventional booster box. The standard Detective Pikachu Case File included two special packs, the Charizard-GX Case File included four, the Greninja-GX Case File included five and the Collector Chest included seven. These products also contained ordinary expansion boosters, so check the number of Detective Pikachu packs specifically when comparing sealed offerings.",
      },
      interesting_trivia: [
        {
          title: "The English and Japanese Pikachu designs traded places",
          description:
            "The magnifying-glass artwork on English Detective Pikachu 10/18 appeared in Japan as promotional card 338/SM-P, complete with a movie-logo stamp. Meanwhile, Japan's numbered Detective Pikachu 014/024 shares its artwork with English promo SM194. Matching the two editions by artwork produces a particularly interesting four-card display.",
        },
        {
          title: "Two café cards share a healing theme",
          description:
            "Ludicolo 2/18 and Jigglypuff 14/18 both feature checkerboard flooring and diner furnishings. Both were illustrated by Framestore, and both restore health through Table Service and Healing Melody respectively.",
        },
        {
          title: "Charmeleon's tiny appearance",
          description:
            "Charmander 4/18 and Charizard 5/18 occupy consecutive checklist positions, with no separately numbered Charmeleon. Look closely at Charizard's evolution box, however, and a conventional illustrated Charmeleon appears beside the cinematic CGI artwork.",
        },
        {
          title: "A painstakingly reconstructed battle arena",
          description:
            "Framestore reported that the film's Pikachu and Charizard confrontation involved approximately 200 shots. The team digitally reconstructed the arena and its lighting equipment to reproduce hundreds of animated lights. That production work provides additional context for the studio's treatment of Charizard across the movie merchandise.",
        },
      ],
      collector_verdict:
        "Detective Pikachu offers an unusually manageable way to own a complete collection of Pokémon artwork tied to a specific cinematic moment. Its strongest appeal lies in the character designs, environmental details and connections between artwork and gameplay. Budget-conscious collectors can build a satisfying display from inexpensive supporting characters, while completionists have a clearly defined 18-card target. Collectors seeking extensive rarity tiers or elaborate full-art treatments will find more variety in the accompanying promotional cards and Japanese release.",
      related_expansions: [
        {
          name: "Movie Special Pack Great Detective Pikachu (SMP2)",
          reason:
            "The Japanese counterpart released on April 26, 2019, with 24 standard cards and one secret rare. Its numbered checklist incorporates Charizard-GX, Mewtwo-GX and Greninja-GX, along with additional Pokémon designs distributed as English promos. The Japan-exclusive Lt. Yoshida 025/024 features the police lieutenant with Snubbull. Pokémon also advertised that a complete Japanese 20-pack booster box contained every card in the set.",
        },
        {
          name: "Sun & Moon Black Star Promos",
          reason:
            "The direct companion collection contains Detective Pikachu SM170, SM190 and SM194, Charizard-GX SM195, Mewtwo-GX SM196, Greninja-GX SM197, Bulbasaur SM198, Psyduck SM199 and Snubbull SM200. These nine numbered promos extend the movie artwork beyond the English booster checklist and document its different distribution channels.",
        },
        {
          name: "Pokémon GO",
          reason:
            "This 2022 special expansion offers another interpretation of Pokémon inhabiting real-world environments. Its concealed, peelable Ditto cards make an especially interesting comparison with Detective Pikachu's Ditto 17/18, giving collectors two different physical expressions of the species' transforming identity.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon TCG – Official Detective Pikachu checklist and rarities",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/det_web_cardlist_en.pdf",
        },
        {
          title:
            "The Pokémon Company International – Movie merchandise and North American release",
          url: "https://press.pokemon.com/en/THE-POKEMON-COMPANY-INTERNATIONAL-UNVEILS-POKEMON-DETECTIVE-PIKA-37834",
        },
        {
          title:
            "Pokémon Card Game Japan – Detective Pikachu Movie Special Pack",
          url: "https://www.pokemon-card.com/ex/smp2/",
        },
        {
          title:
            "Framestore – Detective Pikachu character design and visual effects",
          url: "https://www.framestore.com/work/pokemon-detective-pikachu",
        },
      ],
      errors: null,
    },
    cardCount: 18,
    era: "Sun & Moon",
    releaseYear: 2019,
  },
  "Diamond and Pearl": {
    collector_guide: {
      set_snapshot: {
        name: "Diamond & Pearl",
        series: "Diamond & Pearl",
        release_date: "2007-05-23",
        main_set_count: 130,
        secret_rare_count: 0,
        total_card_count: 130,
        master_set_count: 249,
        key_features: [
          "Sinnoh Debut",
          "Pokémon LV.X",
          "Sinnoh Starters",
          "Dialga & Palkia",
          "Unown A–D",
          "Basic Darkness & Metal Energy",
        ],
        summary: [
          "Diamond & Pearl opened the fourth generation of the English Pokémon TCG, bringing the Sinnoh region and its Legendary Pokémon, Dialga and Palkia, to collectors. Following EX Power Keepers, it established a distinctive new era through redesigned card layouts, returning Pokédex information and the introduction of silver-bordered Pokémon LV.X.",
          "Released on May 23, 2007, the expansion contains 130 numbered cards, including 17 conventional holo rares, three Pokémon LV.X and eight basic Energy cards, with no secret rares. All three Sinnoh starter families appear in full, making this an unusually self-contained introduction to the generation.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The birth of Pokémon LV.X",
          description:
            "Pokémon LV.X introduced a new way to strengthen an Active Pokémon while retaining its previous attacks, Poké-Powers and Poké-Bodies. Leveling up preserved its evolutionary stage and awarded only one Prize when Knocked Out. Silver holographic borders and illustrations extending beyond the artwork window established a recognizable premium design that continued through the Platinum series.",
        },
        {
          title: "A redesigned Pokédex on every card",
          description:
            "Pokémon levels returned beside their names, alongside restored descriptive entries, species information, height and weight. A separate Diamond & Pearl Battle Pokédex number appeared in the lower-left corner. These details give the era a field-guide quality and provide collectors with an alternative way to organize evolutionary families.",
        },
        {
          title: "A new approach to reverse holos",
          description:
            "The expansion moved away from the EX era's stamped reverse holographic treatments. The new reverse finish covers the card outside the illustration, leaving the artwork itself unfoiled. This creates two distinctly different presentations of every conventional holo rare and makes the transition between eras particularly visible in a binder.",
        },
        {
          title: "Gameplay changes visible in the collection",
          description:
            "Darkness and Metal received their first basic Energy cards, while attacks requiring no Energy became part of the game. Chimchar, Piplup and Turtwig each demonstrate the latter with an opening attack costing no Energy. Even the commons and Energy cards document significant changes to the TCG.",
        },
        {
          title: "Evolutionary families reward closer reading",
          description:
            "Several Pokémon gain additional benefits when specific earlier family members appear beneath them. Electivire benefits from Elekid, Roserade from Budew and Snorlax from Munchlax. These connections give baby Pokémon a meaningful place alongside their evolved counterparts and reward collecting complete families.",
        },
      ],
      key_chase_cards: [
        {
          name: "Infernape LV.X",
          number: "121/130",
          description:
            "Shizurow's dramatic foreshortening sends Infernape's outstretched hand through the illustration frame, with sweeping flames against a dark holographic background. Its Burning Head Poké-Power and 150-damage Flare Up attack complement the aggressive artwork. It is a particularly expressive example of the original LV.X design.",
        },
        {
          name: "Torterra LV.X",
          number: "122/130",
          description:
            "Shizurow emphasizes Torterra's immense scale through a low viewing angle, an oversized foreground foot and the tree rising from its shell. Its 160 HP and Forest Murmurs Poké-Power reinforce that imposing presence. The final numbered LV.X in the expansion completes the original starter trio.",
        },
        {
          name: "Empoleon LV.X",
          number: "120/130",
          description:
            "The first LV.X in English set-number order features Empoleon cutting through swirling water, with its flipper extending beyond the frame. Shizurow's composition captures its speed and regal appearance. Supreme Command also gave the card a distinctive tactical identity by temporarily removing cards from the opponent's hand.",
        },
        {
          name: "Gengar",
          number: "27/130",
          description:
            "Kagemaru Himeno depicts Gengar perched on a tree stump beneath a sparkling blue-green night sky, its luminous eyes and grin dominating the scene. The stars are part of the illustration even on the regular non-holo printing. Its atmospheric artwork makes both versions rewarding targets for Gengar collectors.",
        },
        {
          name: "Lucario",
          number: "6/130",
          description:
            "Ken Sugimori's poised Lucario stands against a dark, atmospheric background that showcases the scattered holographic pattern particularly well. Lucario also appeared on the expansion's booster packaging and official checklist, making this early English card closely associated with the visual identity of the Sinnoh launch.",
        },
      ],
      hidden_gems: [
        {
          name: "Mantyke",
          number: "55/130",
          description:
            "Midori Harada's playful underwater composition captures Mantyke from an unusual angle. This uncommon remained the species' only distinct English Pokémon card for over 16 years, until its return in Paradox Rift in 2023. That extraordinary gap makes it especially meaningful to species collectors.",
        },
        {
          name: "Munchlax",
          number: "33/130",
          description:
            "Ken Sugimori places Munchlax on a quiet woodland road, creating a charming contrast with the seated Snorlax at 37/130. Both are Basic Pokémon, yet Munchlax can evolve into Snorlax through Baby Evolution, increasing Snorlax's Ease Up damage from 40 to 70. Together they illustrate a particularly clever family connection.",
        },
        {
          name: "Drifloon",
          number: "46/130",
          description:
            "Ken Sugimori's cheerful Drifloon floats above sunlit trees beneath a brilliant blue sky. The innocent composition takes on a darker character when read alongside its Pokédex entry describing its supernatural origins. It is a subtle example of how the restored flavor text enriches the artwork.",
        },
        {
          name: "Haunter",
          number: "50/130",
          description:
            "Naoyo Kimura uses muted, smoky textures and sharply illuminated claws to give Haunter an unsettling presence. Display it between Kouki Saitou's Gastly and Kagemaru Himeno's Gengar to see three illustrators interpret the same evolutionary family through distinctly different approaches to light and atmosphere.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set and complete numbered set both contain 130 cards. The rarity breakdown is 17 holo rares, 25 non-holo rares, 38 uncommons, 47 commons including basic Energy, and three Pokémon LV.X.",
          "A booster-only English master set contains 249 cards, comprising the 130 standard printings and 119 reverse holos. Promotional stamps, alternate artwork promos and exclusive product finishes fall outside this count.",
          "Allow 15 nine-pocket binder pages for the numbered set or 28 for the master set. If displaying regular and reverse versions together, plan the layout before purchasing duplicates.",
        ],
        variants: [
          "Cards 1–17 have two foil treatments. The regular holo features a reflective illustration background, while the reverse holo has a reflective card surface surrounding a non-holographic illustration.",
          "Cards 18–119 are available in regular non-holo and reverse holo versions. This includes Pokémon, Trainers, Supporters and the Stadium card.",
          "Cards 120–122 are exclusively silver-bordered holographic Pokémon LV.X. No booster reverse holo versions exist.",
          "Cards 123–130 are basic Energy cards with a single non-holo booster printing each.",
          "Additional releases include Burger King-stamped reverse holos, championship promos, the stamped Luxio prerelease card and exclusive Cosmos Holo versions of the three starters. These belong in an expanded variant collection.",
          "Spanish and Portuguese editions lacked reverse holos, so the English master-set calculation does not apply to those languages.",
        ],
        pull_rates: [
          {
            rarity: "Reverse Holo",
            rate: "At least 1 per booster pack, according to Pokémon's published guarantee for expansions preceding Scarlet & Violet. No verified official set-specific odds were found for holo rares or Pokémon LV.X.",
          },
        ],
        pull_rates_sources: [
          {
            title: "Pokémon Support – Booster Pack Guarantees",
            url: "https://support.pokemon.com/hc/en-us/articles/360000981613-What-can-I-expect-in-a-Pok%C3%A9mon-Trading-Card-Game-booster-pack",
          },
        ],
        completion_difficulty:
          "Moderately difficult for the numbered set and demanding for the master set. The three LV.X cards concentrate much of the acquisition challenge, while Gengar, Lucario and several starter Pokémon attract additional demand. Completing all 119 reverse holos requires considerable patience, particularly when seeking clean surfaces. Inspect silver borders for chipping and reverse foils for scratches under angled lighting. Purchasing individual cards is the most practical approach.",
        suggested_goals: [
          {
            title: "The Unown alphabet begins",
            description:
              "Collect Unown A, B, C and D at 65–68/130. All four are uncommons illustrated by Nakaoka, with corresponding Poké-Powers named Analyze, Bounce, Call and Draw. Four regular printings provide an inexpensive, cohesive introduction to the era's alphabet collection.",
            difficulty: 9,
          },
          {
            title: "A nine-card Sinnoh starter page",
            description:
              "Arrange Turtwig, Grotle and Torterra, Chimchar, Monferno and Infernape, and Piplup, Prinplup and Empoleon in three rows. Six commons and uncommons keep the project manageable, while the three Stage 2 holo rares provide a meaningful acquisition challenge.",
            difficulty: 32,
          },
          {
            title: "The four booster mascots",
            description:
              "Collect the regular holo versions of Dialga, Electivire, Lucario and Palkia at 1, 3, 6 and 11/130. Together they recreate the expansion's four English booster designs through its cards. All four require vintage holo purchases, with Lucario and the two Legendary Pokémon attracting particularly broad collector interest.",
            difficulty: 41,
          },
          {
            title: "The original LV.X trio",
            description:
              "Acquire Empoleon LV.X, Infernape LV.X and Torterra LV.X at 120–122/130. Their consecutive numbering, shared illustrator and historical importance make them a natural three-card display. The small checklist is offset by the acquisition cost and difficulty of finding well-preserved silver borders.",
            difficulty: 62,
          },
          {
            title: "Complete the 130-card numbered set",
            description:
              "Collect one standard printing of every numbered position, including all eight basic Energy cards. The absence of secret rares gives the project a clear endpoint, although the three LV.X cards, 17 conventional holos and desirable non-holo rares make it a substantial vintage collection.",
            difficulty: 75,
          },
          {
            title: "The 249-card booster master set",
            description:
              "Add all 119 reverse holos to the numbered collection. This nearly doubles the checklist and includes sought-after reverse versions of Gengar, Lucario and the starters. Finding individual reverse holos in consistent condition, including less frequently listed Trainers and commons, creates the greatest long-term challenge.",
            difficulty: 89,
          },
        ],
        product_notes:
          "English boosters contained 10 cards, increasing from nine in the preceding EX era. Three 60-card theme decks accompanied the release, named Terra Firma, Inferno Zone and Royal Frost. September 2007 collector's tins subsequently offered alternate-art Torterra LV.X (DP09), Infernape LV.X (DP10) and Empoleon LV.X (DP11). Check the collector numbers carefully when purchasing these cards because the promotional versions share the expansion cards' gameplay text.",
      },
      interesting_trivia: [
        {
          title: "The Legendary Pokémon face each other",
          description:
            "Nakaoka's Dialga faces right and Palkia faces left. Place Dialga on the left side of a display and Palkia on the right to create a natural confrontation. Their Battle Pokédex numbers are also consecutive, DPBP#522 and DPBP#523.",
        },
        {
          title: "Three numbering systems on one Gengar",
          description:
            "Gengar carries National Pokédex number 094, Battle Pokédex number 102 and collector number 27/130. Gastly and Haunter carry Battle Pokédex numbers 100 and 101, revealing how this additional numbering system groups evolutionary families together.",
        },
        {
          title: "The official checklist contains an Energy mix-up",
          description:
            "Pokémon's original printable checklist transposes Fighting and Psychic Energy. The printed cards and official card text database establish Psychic Energy as 127/130 and Fighting Energy as 128/130. Follow the physical card numbers when organizing these positions.",
        },
        {
          title: "A baby Pokémon without its evolution",
          description:
            "Mantyke's Baby Evolution Poké-Power explicitly references Mantine, yet Mantine is absent from this expansion. Mysterious Treasures subsequently supplied a Mantine whose Poké-Body rewards having Mantyke underneath it.",
        },
      ],
      collector_verdict:
        "Diamond & Pearl is particularly rewarding for Sinnoh nostalgia collectors, with complete starter families, complementary Legendary artwork and the original LV.X trio giving the expansion a clear identity. Its illustrated commons, baby Pokémon and interconnected evolutionary lines offer worthwhile projects for smaller budgets. The absence of secret rares keeps numbered completion straightforward to plan, although premium LV.X cards and condition-sensitive reverse holos make a pristine master set considerably more ambitious.",
      related_expansions: [
        {
          name: "Space-Time Creation: Diamond Collection",
          reason:
            "One of the two Japanese source expansions. Dialga, Stunky and Skuntank distinguish it from Pearl Collection. The Japanese cards use Battle Pokédex identifiers and were issued in both first and unlimited editions, offering a different collecting experience from the combined English release.",
        },
        {
          name: "Space-Time Creation: Pearl Collection",
          reason:
            "The companion Japanese expansion features Palkia, Glameow, Purugly, Mismagius and Bonsly among its distinguishing inclusions. Collecting both Japanese releases reveals the version-specific division that disappeared when their card pools were combined for English collectors.",
        },
        {
          name: "Diamond & Pearl—Mysterious Treasures",
          reason:
            "The immediate successor introduces LV.X versions of Lucario and Electivire, continues the Unown collection and supplies evolutionary partners for several baby Pokémon from the original expansion, including Mantine and Sudowoodo.",
        },
        {
          name: "Diamond & Pearl—Great Encounters",
          reason:
            "Dialga LV.X at 105/106 and Palkia LV.X at 106/106 provide natural upgrades for the original Legendary holo pair. Together with the starter trio, they expand a collection centered on Sinnoh's defining Pokémon and the LV.X mechanic.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon TCG – Official Diamond & Pearl Checklist and Foil Variants",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/checklists/DP1_Cardlist_HI.pdf",
        },
        {
          title:
            "Pokémon TCG – Diamond & Pearl Card Text and Illustrator Database",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/DiamondPearl1.pdf",
        },
        {
          title:
            "Pokémon USA – Diamond & Pearl Launch Announcement via Bulbanews",
          url: "https://bulbanews.bulbagarden.net/wiki/Pok%C3%A9mon_Trading_Card_Game:_Diamond_and_Pearl_US_date_announced",
        },
        {
          title:
            "Pokémon TCG – Official Diamond & Pearl Black Star Promo Database",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/black_star_modified.pdf",
        },
      ],
      errors: null,
    },
    cardCount: 130,
    era: "Diamond & Pearl",
    releaseYear: 2007,
  },
  "Diamond and Pearl Promos": {
    collector_guide: {
      set_snapshot: {
        name: "Diamond & Pearl Promos",
        series: "Diamond & Pearl",
        release_date: null,
        main_set_count: 56,
        secret_rare_count: 0,
        total_card_count: 56,
        master_set_count: null,
        key_features: [
          "Black Star Promos",
          "Pokémon LV.X",
          "Pokémon SP",
          "Sinnoh Starters",
          "World Championships",
          "Alternate Artwork",
        ],
        summary: [
          "The Diamond & Pearl Black Star Promos chronicle the arrival of Sinnoh in the Pokémon TCG, bringing together collector's tin exclusives, movie tie-ins, blister promos and World Championships cards. This was the first Black Star Promo series to introduce a letter prefix to its numbering, establishing a convention that continues across subsequent generations.",
          "Distributed from May 2007 through December 2009 in English, the series spans 56 numbered positions, including 19 Pokémon LV.X and three editions of Tropical Wind. Two French-exclusive promos bring the international checklist to 56, while the English collection comprises 54 cards. There are no secret rares.",
        ],
        expansion_type: "Promotional Set",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The beginning of generation-specific promo numbering",
          description:
            "The DP prefix introduced a clearer identity for promotional cards, replacing the purely numerical approach of earlier Black Star series. The numbering continued throughout the Platinum era, making the collection a record of two consecutive TCG series within Generation IV.",
        },
        {
          title: "The golden age of LV.X collector's tins",
          description:
            "Pokémon LV.X were placed onto matching Active Pokémon and retained their previous attacks, Poké-Powers and Poké-Bodies. Their silver holographic borders and artwork extending beyond the illustration frame gave them a distinctive visual identity. With 19 numbered examples, LV.X cards account for approximately 34% of the entire promotional checklist.",
        },
        {
          title: "The return of Trainer-owned Pokémon",
          description:
            "The Platinum era introduced Pokémon SP, identifiable through ownership symbols and Trainer portraits. Team Galactic's Pokémon carried the G designation, while Champions' Pokémon carried C. These details connect the cards directly to Sinnoh's characters and provide a natural collecting theme across promotional and expansion releases.",
        },
        {
          title: "Three years of championship history",
          description:
            "Tropical Wind received new illustrations for the 2007, 2008 and 2009 World Championships. Each edition retained the same gameplay effect while updating its cast of Pokémon. Participant, staff and placement-specific distributions give the series a competitive collecting dimension rarely found in ordinary expansions.",
        },
      ],
      key_chase_cards: [
        {
          name: "Rayquaza C LV.X",
          number: "DP47",
          description:
            "Shizurow places Rayquaza's open jaws at the center of a vivid green and magenta composition, with Cynthia's portrait identifying its Champion affiliation. Its spectacular 200-damage Final Blowup attack complements the aggressive artwork. This alternate illustration from the 2009 Fall Collector's Tins is particularly compelling alongside the Supreme Victors original.",
        },
        {
          name: "Charizard G LV.X",
          number: "DP45",
          description:
            "Wataru Kawahara depicts Charizard lunging beyond the illustration frame, surrounded by streaks of fire and a multicolored holographic background. Cyrus's portrait gives this version an unusual Team Galactic identity. Its promotional artwork offers a distinctive alternative to the Supreme Victors printing and was never released in Japan.",
        },
        {
          name: "Tropical Wind",
          number: "DP05",
          description:
            "The 2007 World Championships edition brings Turtwig, Chimchar and Piplup together around Psyduck's hammock. Sumiyoshi Kizuki's playful illustration captures the introduction of Sinnoh's starters within an established championship tradition. Its event-exclusive distribution and connection to the first Worlds of the Diamond & Pearl era make it a centerpiece for historical collections.",
        },
        {
          name: "Garchomp C LV.X",
          number: "DP46",
          description:
            "Cynthia's signature Pokémon receives dramatic close-up artwork by Shizurow. Healing Breath restored damaged Pokémon SP, while Dragon Rush could target opposing Benched Pokémon. Garchomp C LV.X was central to the LuxChomp strategy that won the 2010 Masters World Championships, giving this alternate-art printing enduring competitive significance.",
        },
        {
          name: "Arceus LV.X",
          number: "DP53",
          description:
            "Shizurow's sweeping illustration gives Arceus a powerful sense of movement against a cosmic background. Its Omniscient Poké-Body allowed it to use attacks from other Arceus in play, capturing the Pokémon's extraordinary versatility. The exclusive promotional illustration and its relationship with the differently illustrated DP56 make it especially rewarding for Arceus collectors.",
        },
      ],
      hidden_gems: [
        {
          name: "Darkrai",
          number: "DP24",
          description:
            "This card recreates the movie-event Darkrai distributed in the Generation IV video games. It carries an Enigma Berry and knows both Palkia's Spacial Rend and Dialga's Roar of Time. Those unusually specific details make it a fascinating connection between the TCG, the games and The Rise of Darkrai.",
        },
        {
          name: "Cresselia",
          number: "DP51",
          description:
            "Wataru Kawahara's celestial illustration forms a natural pairing with Darkrai DP52. Their Poké-Bodies even reward playing them together, allowing Cresselia to heal while Darkrai deals additional damage. Their Japanese counterparts were originally Pokémon Daisuki Club rewards requiring 3,200 Action Points, adding an interesting regional collecting connection.",
        },
        {
          name: "Toxicroak G",
          number: "DP41",
          description:
            "Originally included with the Platinum Player's Guide, this Fighting-type promo became a genuine competitive tool. Poison Revenge could deliver 60 damage and Poison following a knockout, making it particularly effective against Fighting-weak opponents. It appeared in several successful decks at the 2010 World Championships, including a fourth-place Masters LuxChomp list.",
        },
        {
          name: "Pikachu",
          number: "DP16",
          description:
            "Look beneath the prominent Pikachu perched in the tree and another Pikachu appears among the foliage. Sumiyoshi Kizuki's understated woodland scene rewards close inspection. The same illustration was subsequently used for the silver snowflake-stamped Christmas Eve card in the 2008 Pokémon Countdown Calendar.",
        },
      ],
      collecting_notes: {
        summary: [
          "The international checklist runs from DP01 through DP56. English collectors can complete their numbered collection with 54 cards because Beginning Door DP54 and Ultimate Zone DP55 were released exclusively in French. The English run fits exactly into six nine-pocket binder pages.",
          "Of the 54 English cards, 51 are Pokémon and three are editions of Tropical Wind. Collecting the 51 Pokémon provides a substantial alternative for anyone wishing to avoid championship-exclusive distributions.",
          "A conventional booster-based master set is inapplicable. Collectors pursuing additional finishes, event stamps, oversized cards or printing errors should maintain a separate variant checklist with clearly defined inclusion criteria.",
        ],
        variants: [
          "Tropical Wind DP05, DP25 and DP48 each have participant, Staff, Top Thirty-Two, Top Sixteen, Quarter-Finalist, Semi-Finalist and Finalist versions. This creates 21 championship variants across the three years before accounting for language differences and printing errors.",
          "Some English 2009 Tropical Wind cards incorrectly display DP25 instead of DP48. Check the Worlds 09 stamp and Weavile occupying the hammock to distinguish these from genuine 2008 DP25 cards.",
          "Pikachu DP16 has a special holographic version with a silver snowflake stamp from the 2008 Pokémon Countdown Calendar. The remaining 23 cards in that calendar received gold snowflake stamps.",
          "Darkrai DP24 exists as a holographic Premium Box card and a non-holographic European DVD insert. Regigigas DP40 similarly has a Cosmos Holofoil box printing and a non-holographic Dutch DVD version.",
          "Oversized versions of selected promos, including Darkrai DP24 and Regigigas DP40, are separate product collectibles and do not add numbered positions.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Very high for the complete numbered collection. Several desirable LV.X promos create substantial acquisition costs, while the three championship cards introduce genuine distribution constraints. Completing every placement-stamped variant is exceptionally difficult because eligibility depended on tournament results. The following scores estimate difficulty when purchasing ungraded singles.",
        suggested_goals: [
          {
            title: "The original Sinnoh starters",
            description:
              "Collect Turtwig DP01, Chimchar DP02 and Piplup DP03. These three consecutive blister promos recreate the first partner choice from Diamond and Pearl. Their retail distribution and small card count make this an approachable starting point, although clean holographic copies require some patience.",
            difficulty: 25,
          },
          {
            title: "Cresselia and Darkrai",
            description:
              "Pair DP51 and DP52 to showcase their complementary illustrations and interdependent Poké-Bodies. Both originated in Arceus blister products, so the challenge is limited to sourcing two matching-condition promos without tournament restrictions.",
            difficulty: 22,
          },
          {
            title: "The Sinnoh starter evolution display",
            description:
              "Combine DP01–DP03 with Torterra LV.X DP09, Infernape LV.X DP10 and Empoleon LV.X DP11. The six cards connect each starter with its fully evolved counterpart. The three older LV.X tin promos substantially increase the cost and condition requirements.",
            difficulty: 52,
          },
          {
            title: "The 2009 Fall Collector's Tin trio",
            description:
              "Collect Charizard G LV.X DP45, Garchomp C LV.X DP46 and Rayquaza C LV.X DP47. All three feature alternate artwork and Trainer portraits. The small checklist is offset by concentrated demand for Charizard and Rayquaza and the expense of finding attractive ungraded copies.",
            difficulty: 71,
          },
          {
            title: "All 19 Pokémon LV.X",
            description:
              "Collect DP09–DP12, DP17–DP19, DP28–DP31, DP37–DP39, DP45–DP47, DP53 and DP56. This documents the development of the era's signature mechanic across multiple years of tins. Numerous desirable Pokémon, cumulative acquisition costs and condition sensitivity make completion demanding.",
            difficulty: 84,
          },
          {
            title: "Complete English numbered collection",
            description:
              "Acquire one standard-sized English example of every released number, using participant versions of the three Tropical Wind cards. The combination of 54 cards, 19 LV.X releases and three restricted championship distributions makes this a serious long-term project.",
            difficulty: 92,
          },
          {
            title: "All 56 international numbers",
            description:
              "Expand the English collection with Porte de départ DP54 and Zone ultime DP55. These French exclusives complete the original numbering sequence and add the challenge of locating regional promotional releases beyond the English market.",
            difficulty: 95,
          },
        ],
        product_notes:
          "The promos were distributed through blisters, collector's tins, premium boxes, poster packs, DVDs, a player's guide and organized play events. There were no dedicated DP Promo booster boxes. When buying singles, confirm the printed DP number, inspect holographic surfaces under angled lighting and check for edge wear or indentations. Expansion counterparts can share identical gameplay text while carrying different artwork and numbering.",
      },
      interesting_trivia: [
        {
          title: "Psyduck loses its hammock",
          description:
            "The 2007 and 2008 Tropical Wind illustrations feature Psyduck relaxing in its familiar hammock. In 2009, Weavile takes over the hammock while Psyduck stands nearby holding a small instrument. Displaying the three cards chronologically reveals a miniature visual story.",
        },
        {
          title: "Two Dialga LV.X cards with identical abilities",
          description:
            "DP17 and DP37 both feature Time Skip and Metal Flash, with artwork by Ryo Ueda. Released in successive spring tin collections, they offer a direct comparison of how the same illustrator reinterpreted one Pokémon without changing its gameplay.",
        },
        {
          title: "The two Arceus promos play differently",
          description:
            "DP53 features Omniscient, while DP56 carries the Meteor Blast attack. Both share Multitype and the unusual rule permitting unlimited copies of Arceus in a deck. Their distinct abilities make them separate collecting targets beyond their artwork differences.",
        },
        {
          title: "The missing numbers surfaced in France",
          description:
            "The English release of Arceus LV.X DP56 left two apparent gaps after DP53. Beginning Door and Ultimate Zone subsequently surfaced as French promotional cards in 2010, explaining why an English-only binder cannot reproduce the uninterrupted numbering sequence.",
        },
      ],
      collector_verdict:
        "Diamond & Pearl Promos offers an unusually concentrated collection of Generation IV artwork, LV.X designs and competitive history. Sinnoh enthusiasts can build satisfying displays around the starters, legendary Pokémon or individual tin releases without committing to the entire checklist. Completionists face a considerable increase in difficulty once championship cards and regional exclusives enter the collection, making a clearly defined collecting goal especially valuable.",
      related_expansions: [
        {
          name: "Diamond & Pearl",
          reason:
            "The original expansion introduced Pokémon LV.X and contains the expansion counterparts of Empoleon, Infernape and Torterra LV.X at 120/130, 121/130 and 122/130 respectively. Pairing them with DP09–DP11 creates an informative comparison of the inaugural LV.X designs.",
        },
        {
          name: "Platinum—Supreme Victors",
          reason:
            "Charizard G LV.X 143/147, Garchomp C LV.X 145/147 and Rayquaza C LV.X 146/147 received alternate promotional illustrations as DP45–DP47. Collecting both versions of each Pokémon creates a cohesive six-card display.",
        },
        {
          name: "Platinum—Arceus",
          reason:
            "Arceus LV.X 94/99 and 95/99 correspond to DP53 and DP56. Beginning Door 82/99 and Ultimate Zone 91/99 also provide English expansion counterparts to the French-exclusive DP54 and DP55 promos.",
        },
        {
          name: "DP-P Promotional cards",
          reason:
            "Japan's Diamond & Pearl promotional series provides the original Japanese counterparts of several international promos. Darkrai 046/DP-P, distributed to Japanese moviegoers, became DP24 internationally. Comparing the two series reveals how Japanese cinema, retail and event distributions were adapted for overseas collectors.",
        },
      ],
      sources: [
        {
          title: "Pokémon TCG – Black Star Promo Card-Dex DP01–DP34",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/black_star_modified.pdf",
        },
        {
          title: "Pokémon TCG – Platinum—Supreme Victors Card-Dex",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/Supreme_Victors.pdf",
        },
        {
          title: "Pokémon TCG – Platinum—Arceus Official Checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/pl4_web_cardlist_en.pdf",
        },
        {
          title:
            "Bulbapedia – DP Black Star Promos Complete Checklist and Distribution Guide",
          url: "https://bulbapedia.bulbagarden.net/wiki/DP_Black_Star_Promos_(TCG)",
        },
      ],
      errors: null,
    },
    cardCount: 56,
    era: "Diamond & Pearl",
    releaseYear: 2007,
  },
  "Double Crisis": {
    collector_guide: {
      set_snapshot: {
        name: "Double Crisis",
        series: "XY",
        release_date: "2015-03-25",
        main_set_count: 34,
        secret_rare_count: 0,
        total_card_count: 34,
        master_set_count: 66,
        key_features: [
          "Team Aqua",
          "Team Magma",
          "Owner’s Pokémon",
          "Full Art Pokémon-EX",
          "Hoenn",
        ],
        summary: [
          "Double Crisis is a compact XY-era special expansion dedicated entirely to the rivalry between Team Aqua and Team Magma. Released following Pokémon Omega Ruby and Alpha Sapphire, it revisits the theme of 2004’s EX Team Magma vs Team Aqua through redesigned characters, illustrated team encounters and Pokémon cards bearing their respective organizations’ emblems.",
          "Released in English on March 25, 2015, the set contains 34 numbered cards, no secret rares and two full-art Pokémon-EX. Each organization receives exactly 17 cards, creating an unusually balanced checklist that lends itself to collecting and displaying the rival teams side by side.",
        ],
        expansion_type: "Special Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The return of Owner’s Pokémon",
          description:
            "Every Pokémon belongs to either Team Aqua or Team Magma, with its affiliation forming part of its printed name. This distinction affects evolution and card interactions. Team Aqua’s Mightyena, for example, evolves specifically from Team Aqua’s Poochyena. Collectors can assemble two separate evolutionary lines featuring the same species under opposing ownership.",
        },
        {
          title: "The villains tell the story",
          description:
            "The non-EX Pokémon feature prominent team emblems behind their attacks and small Grunt portraits beside their flavor text. The descriptions give the organizations’ perspectives on their Pokémon, explaining how they assist with reconnaissance, transportation and infiltration. Even common cards contribute to a remarkably cohesive account of life inside the two teams.",
        },
        {
          title: "Two deliberately balanced collections",
          description:
            "Each team receives 11 Pokémon, five Trainer cards and one Special Energy. Their equipment, administrators, Grunts and secret bases have corresponding cards on the opposing side. This symmetry extends beyond the artwork and makes organizing a binder by allegiance particularly rewarding.",
        },
        {
          title: "Rivalry built into the gameplay",
          description:
            "Several attacks explicitly reward battling the opposing organization. Team Aqua’s Sealeo doubles its Hail Storm damage against Team Magma Pokémon, while Team Magma’s Mightyena gains additional damage against Team Aqua Pokémon. The paired Secret Base cards also impose different disadvantages on outsiders, reinforcing each team’s distinct battle strategy.",
        },
      ],
      key_chase_cards: [
        {
          name: "Team Aqua’s Kyogre-EX",
          number: "6/34",
          description:
            "Illustrator nagimiso surrounds Kyogre with Aqua Admins Shelly and Matt alongside Sharpedo, Seviper and Walrein. The sweeping blue composition captures an entire organization advancing together. Its combination of a legendary Pokémon, multiple recognizable characters and full-card storytelling gives it appeal across several collecting interests.",
        },
        {
          name: "Team Magma’s Groudon-EX",
          number: "15/34",
          description:
            "Nagimiso’s complementary composition places Groudon alongside Courtney, Tabitha, Camerupt, Claydol and Zangoose against a fiery backdrop. Groudon faces toward the right while Kyogre faces left, allowing collectors to arrange the two cards as a visual confrontation. Together they form the expansion’s defining display pair.",
        },
      ],
      hidden_gems: [
        {
          name: "Team Aqua’s Grimer",
          number: "7/34",
          description:
            "Kawayoo depicts Grimer slipping through a guarded industrial passage while two unsuspecting Team Magma Grunts stand below. The accompanying text explains how its flexible body helps infiltrate enemy hideouts. The combination makes this common card a particularly effective piece of visual storytelling.",
        },
        {
          name: "Team Magma’s Zangoose",
          number: "22/34",
          description:
            "Shin Nagasawa packs the background with Team Magma personnel and Pokémon, including Baltoy, Claydol, Aggron and Mightyena. The assembled group mirrors Zangoose’s Call for Family and Team Play attacks. It also makes an excellent companion to Team Aqua’s Seviper, which depicts the two natural rivals fighting.",
        },
        {
          name: "Team Magma’s Poochyena",
          number: "17/34",
          description:
            "TOKIYA illustrates Poochyena crouching beside a concealed Magma Grunt while an Aqua Grunt stands nearby. Its Infiltrate attack reveals the opponent’s hand, neatly translating the espionage scene into gameplay. Compare it with Team Aqua’s Poochyena at 16/34, which serves as a lookout.",
        },
        {
          name: "Team Magma’s Numel",
          number: "1/34",
          description:
            "Akira Komayama shows Numel transporting a cart loaded with produce and supplies. A Team Magma emblem on the cart and clothing hanging in the background establish the setting. This quiet glimpse into the organization’s everyday logistics gives the opening card an unexpectedly charming role.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 34-card checklist comprises 14 commons, 12 uncommons, six holo rares and two full-art Pokémon-EX. With no secret rares or separately numbered subsets, the main set and complete numbered set are identical.",
          "Adding the 32 available reverse holos produces a 66-card English master set. Its modest size disguises a substantial difference in acquisition difficulty between the two Pokémon-EX and the remaining cards. Collectors purchasing singles should establish their budget for the legendary pair before committing to completion.",
        ],
        variants: [
          "All 14 commons and 12 uncommons have standard non-holo and reverse-holo versions.",
          "The six holo rares at 2/34, 5/34, 8/34, 11/34, 14/34 and 21/34 each have a regular holo and a reverse-holo printing. Regular holos feature foil within the illustration, while reverse holos feature foil across the surrounding card area.",
          "Team Aqua’s Kyogre-EX and Team Magma’s Groudon-EX each have one English booster-pack printing. Neither has a reverse-holo counterpart.",
          "Both Special Energy cards are available in reverse holo and count toward the master set.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Moderate to challenging for the numbered set and challenging for the master set. The two full-art Pokémon-EX account for most of the acquisition cost, while completing the reverse-holo checklist requires locating 32 additional printings from a limited product range. Surface scratches and edge wear deserve particular attention when purchasing ungraded foils.",
        suggested_goals: [
          {
            title: "The rival Poochyena families",
            description:
              "Collect cards 16/34 through 19/34 in their standard finishes. These four commons provide two complete evolutionary lines, contrasting artwork and different team-specific attacks. Their low individual acquisition cost and consecutive numbering make this an accessible introduction.",
            difficulty: 8,
          },
          {
            title: "All six traditional holo rares",
            description:
              "Collect Camerupt, Walrein, Muk, Claydol, Aggron and Sharpedo in their regular holo finishes. Each team contributes three cards, creating a balanced six-card display. The small checklist keeps the goal manageable, although finding clean foil surfaces adds some difficulty.",
            difficulty: 19,
          },
          {
            title: "Both teams without the Pokémon-EX",
            description:
              "Collect the 32 standard cards remaining after excluding Kyogre-EX and Groudon-EX. This provides 16 cards per organization, including every Trainer, Special Energy and ordinary evolutionary line. It captures most of the expansion’s storytelling at a substantially lower cost, with some effort required to source the older singles.",
            difficulty: 30,
          },
          {
            title: "Complete the 34-card numbered set",
            description:
              "Acquire one standard printing of every numbered card. The two full-art Pokémon-EX complete the opposing rosters and give the collection its visual centerpieces. Their considerable acquisition cost and the challenge of finding desirable ungraded copies make this substantially harder than the card count suggests.",
            difficulty: 67,
          },
          {
            title: "Complete the 66-card master set",
            description:
              "Add every eligible reverse holo to the numbered collection. This creates a complete record of the expansion’s English booster-pack finishes. The expensive Pokémon-EX remain essential, and tracking down 32 distinct reverse holos in consistent condition introduces substantial additional sourcing and inspection work.",
            difficulty: 77,
          },
        ],
        product_notes:
          "The English expansion was distributed through Team Aqua and Team Magma blister packs without conventional booster boxes. Each blister contained four seven-card boosters, eight foil cards across the 28 cards, a matching team pin and coin, and an online code card. The official foil count provides product context but does not establish Pokémon-EX pull rates. The pins and coins are worthwhile display accessories and fall outside the 66-card master set.",
      },
      interesting_trivia: [
        {
          title: "Power Saver returns with a tougher requirement",
          description:
            "The original Team Aqua’s Kyogre and Team Magma’s Groudon from 2004 required at least four Pokémon belonging to their respective team in play to attack. Their Double Crisis successors retain Power Saver but raise the threshold to five.",
        },
        {
          title: "The administrators appear twice",
          description:
            "Shelly, Matt, Courtney and Tabitha appear alongside the legendary Pokémon in nagimiso’s full-art illustrations and again on the two Admin Supporter cards. Both Admin cards and both Grunt Supporters credit GAME FREAK inc. for their illustrations.",
        },
        {
          title: "The legendary rivals occupy matching binder positions",
          description:
            "Kyogre-EX and Groudon-EX are exactly nine numbers apart. In a conventional nine-pocket binder organized numerically, both occupy the sixth pocket of their respective pages.",
        },
        {
          title: "Japan received two additional Grunt promos",
          description:
            "Japanese Pokémon Centers distributed promotional holofoil versions of Team Aqua Grunt and Team Magma Grunt as 119/XY-P and 120/XY-P through a Double Crisis purchase campaign. These provide an interesting extension for international collectors and remain separate from the English master set.",
        },
      ],
      collector_verdict:
        "Double Crisis has enduring appeal for Hoenn enthusiasts, villain-team collectors and anyone who appreciates Pokémon artwork with a strong narrative. Its carefully balanced rosters make even a collection of inexpensive commons and uncommons feel purposeful. The two exceptional full-art cards create a significant financial barrier to completion, while the compact checklist offers relatively little variety for collectors primarily interested in discovering different species.",
      related_expansions: [
        {
          name: "EX Team Magma vs Team Aqua",
          reason:
            "The 2004 thematic predecessor introduced the original team-owned Kyogre and Groudon cards at 3/95 and 9/95. Pairing them with their Double Crisis successors highlights eleven years of changes in illustration, card design and the Power Saver mechanic.",
        },
        {
          name: "Magma Gang VS Aqua Gang: Double Crisis (CP1)",
          reason:
            "The Japanese source expansion debuted on January 30, 2015, as the XY era’s first Japanese concept pack. It contains the same 34 card designs in six-card boosters, with several Trainer cards numbered differently. Team Magma’s Great Ball, for example, is 024/034 in Japanese and 31/34 in English.",
        },
        {
          name: "XY—Primal Clash",
          reason:
            "Released immediately before Double Crisis in English, this expansion features Primal Kyogre-EX and Primal Groudon-EX alongside the full-art Supporters Archie’s Ace in the Hole at 157/160 and Maxie’s Hidden Ball Trick at 158/160. These two leaders are particularly fitting additions to a Double Crisis collection because neither receives a dedicated card in the smaller expansion.",
        },
      ],
      sources: [
        {
          title: "Pokémon — Double Crisis expansion and blister contents",
          url: "https://www.pokemon.com/us/pokemon-tcg/double-crisis",
        },
        {
          title: "Pokémon Card Game Japan — Double Crisis concept pack",
          url: "https://www.pokemon-card.com/products/xy/cp1.html",
        },
        {
          title:
            "Pokémon Card Game Japan — Groudon-EX and Kyogre-EX artwork and mechanics",
          url: "https://www.pokemon-card.com/products/xy/cp1/cp1_000164.html",
        },
        {
          title: "CGC Cards Registry — Double Crisis 66-card master set",
          url: "https://www.cgccards.com/registry/trading-cards/competitive/pokemon/xy/1254/",
        },
      ],
      errors: null,
    },
    cardCount: 34,
    era: "XY",
    releaseYear: 2015,
  },
  "DP Trainer Kit: Manaphy & Lucario": {
    collector_guide: {
      set_snapshot: {
        name: "DP Trainer Kit: Manaphy & Lucario",
        series: "Diamond & Pearl",
        release_date: "2007-09-24",
        main_set_count: 23,
        secret_rare_count: 0,
        total_card_count: 23,
        master_set_count: 23,
        key_features: [
          "Manaphy & Lucario",
          "Exclusive Holofoil Artwork",
          "Dual Numbering",
          "No Rarity Symbols",
          "Riolu Numbering Error",
        ],
        summary: [
          "The Diamond & Pearl Trainer Kit paired Manaphy’s Water deck with Lucario’s Fighting deck to teach two players the Pokémon TCG. Each came with 30 cards and a guided game booklet. The kit drew on Diamond & Pearl and Mysterious Treasures, giving both featured Pokémon new illustrations while retaining their original attacks.",
          "Released in English on September 24, 2007, the kit contains 23 distinct numbered cards and no secret rares. Its two independent checklists run from 1/12 to 12/12 for Manaphy and 1/11 to 11/11 for Lucario. Distinctive Pokémon-shaped set symbols identify each half deck, making even familiar Trainer and Energy cards collectible as separate printings.",
        ],
        expansion_type: "Trainer Kit",
        subsets: [
          {
            name: "Manaphy Half Deck",
            card_count: 12,
          },
          {
            name: "Lucario Half Deck",
            card_count: 11,
          },
        ],
      },
      what_defines_this_set: [
        {
          title: "Two independent checklists",
          description:
            "Each half deck carries its own numbering sequence and a miniature silhouette of its featured Pokémon. The cards omit conventional rarity symbols. Energy Search and Potion appear in both decks with different collector numbers, giving collectors 23 distinct positions across just 21 card names.",
        },
        {
          title: "A carefully balanced teaching format",
          description:
            "Both decks contain exactly 14 Pokémon, four Trainer cards and 12 Energy cards. Each also includes three evolution lines. The Manaphy deck teaches players to build and switch their Bench, while Lucario’s Aura Sphere demonstrates how attacks can damage Benched Pokémon. Reconstructing the decks reveals the deliberate relationship between their designs.",
        },
        {
          title: "Exclusive artwork beyond the Japanese expansions",
          description:
            "The kit was released in English, French and German without a corresponding Japanese edition. Its two specially illustrated holos give internationally focused collectors a reason to explore a product outside the usual Japanese-to-English expansion sequence.",
        },
      ],
      key_chase_cards: [
        {
          name: "Lucario",
          number: "3/11",
          description:
            "Kent Kanetsuna’s first Pokémon TCG illustration captures Lucario delivering a sweeping kick against a purple, star-filled background. The dramatic perspective and luminous motion trails distinguish it from Ken Sugimori’s Diamond & Pearl 6/130. Its combination of exclusive artwork, illustrator history and early Lucario representation makes it the kit’s strongest individual collectible.",
        },
        {
          name: "Manaphy",
          number: "4/12",
          description:
            "Daisuke Ito depicts Manaphy floating against a green, sparkling aquatic background, with a luminous outline that complements the holographic finish. Its cheerful expression contrasts beautifully with Lucario’s aggressive pose. Collectors can compare it with Nakaoka’s Diamond & Pearl 9/130 and Atsuko Nishida’s POP Series 6 printing to appreciate three distinct interpretations of the same card.",
        },
      ],
      hidden_gems: [
        {
          name: "Riolu",
          number: "6/61",
          description:
            "English copies are documented with the incorrect number 6/61 despite belonging to position 6/11 of the Lucario deck. Interestingly, the original Diamond & Pearl printing is numbered 61/130. The numbering anomaly and Ken Sugimori artwork make this an especially rewarding companion to the Lucario holo.",
        },
        {
          name: "Quick Ball",
          number: "10/11",
          description:
            "Ryo Ueda’s original Quick Ball illustration accompanies an effect that reveals cards until a Pokémon appears. Collectors familiar with the Sword & Shield version will recognize a substantial change in design, since the later card requires a discard to search specifically for a Basic Pokémon.",
        },
        {
          name: "Dusk Ball",
          number: "9/12",
          description:
            "Illustrated by Ryo Ueda, Dusk Ball searches the bottom seven cards of the deck. Its placement opposite Quick Ball in the other half deck creates a particularly satisfying two-card display featuring Generation IV Poké Balls, complementary search effects and matching illustrator credits.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set, complete numbered set and master set each comprise 23 cards, including 15 Pokémon, six Trainer printings and two basic Energy cards. There are two holos and 21 non-holos, with no secret rares or additional reverse-holo checklist.",
          "A one-of-each collection requires 23 cards. Reconstructing the original playable decks requires all 60 cards in their prescribed quantities, including 12 copies each of the kit-specific Water and Fighting Energy.",
        ],
        variants: [
          "Manaphy 4/12 and Lucario 3/11 are the two guaranteed holofoil cards. Their illustrations distinguish them from the corresponding Diamond & Pearl expansion releases.",
          "Energy Search appears as 10/12 and 8/11, while Potion appears as 11/12 and 9/11. All four printings belong in a complete collection.",
          "Water Energy 12/12 and Fighting Energy 11/11 carry the half-deck symbols and collector numbers. Ordinary Diamond & Pearl Energy cards cannot substitute for them in a complete binder.",
          "Riolu’s documented 6/61 numbering error occupies the regular 6/11 checklist position. A corrected English printing remains unconfirmed and is excluded from the master-set count.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Relatively accessible as an ungraded singles collection. The fixed distribution eliminates randomized rarity barriers, although clean copies of the two holos and correctly identified Trainer and Energy cards can require patience. Rebuilding both decks adds considerable sourcing work because of the duplicate quantities.",
        suggested_goals: [
          {
            title: "The two exclusive holos",
            description:
              "Collect Manaphy 4/12 and Lucario 3/11 to capture both original illustrations. Only two purchases are required, although Lucario generally commands the larger share of the budget and surface scratches deserve attention.",
            difficulty: 15,
          },
          {
            title: "The original Poké Ball pair",
            description:
              "Pair Quick Ball 10/11 with Dusk Ball 9/12. Both are inexpensive non-holos by original distribution, and their shared illustrator and complementary effects create a coherent miniature collection. The main challenge is finding the correct half-deck printings.",
            difficulty: 8,
          },
          {
            title: "Complete all 23 numbered positions",
            description:
              "Build both checklists in numerical order, including the four shared Trainer printings and two numbered Energy cards. The small checklist keeps the project manageable, while the age of the release and potential listing inaccuracies make verification worthwhile.",
            difficulty: 28,
          },
          {
            title: "Reconstruct both original half decks",
            description:
              "Acquire all 60 cards in their original quantities to recreate the teaching experience. Finding 24 correctly marked basic Energy cards alongside multiple copies of the original Pokémon substantially increases the sourcing effort, even though most individual cards are modest collectibles.",
            difficulty: 43,
          },
        ],
        product_notes:
          "The original kit contained two predetermined 30-card decks, two instructional booklets, a playmat, counters, a Manaphy coin and a bonus booster pack. The booster belonged to a separate expansion and contributes nothing to the Trainer Kit checklist. The kit was also distributed through the Diamond & Pearl Trainer’s Challenge Set alongside the Shinx DP15 promo, which is collected separately.",
      },
      interesting_trivia: [
        {
          title: "Officially the third Trainer Kit",
          description:
            "Pokémon’s 2012 tournament reprint documentation identifies this release as DP Trainer’s Kit 3, following the two EX-era Trainer Kits and preceding the HeartGold & SoulSilver edition.",
        },
        {
          title: "Three illustrations for each featured Pokémon",
          description:
            "Both featured Pokémon received three different English illustrations of their respective cards across Diamond & Pearl, POP Series 6 and this Trainer Kit. Together they form a six-card display with six different illustrator credits.",
        },
        {
          title: "A perfectly mirrored evolution structure",
          description:
            "Each deck supplies three copies of each of its three evolving Basic Pokémon and one copy of each corresponding Stage 1. Manaphy’s deck uses Buizel, Goldeen and Piplup, while Lucario’s uses Geodude, Machop and Riolu.",
        },
      ],
      collector_verdict:
        "The Diamond & Pearl Trainer Kit is particularly rewarding for Sinnoh enthusiasts, illustrator collectors and anyone who learned the game during 2007. Its exclusive holos, unusual Riolu numbering and independently numbered decks give a small checklist considerable character. Most of the remaining artwork is familiar from other expansions, making the two holos a sensible standalone goal and the 23-card collection an approachable completionist project.",
      related_expansions: [
        {
          name: "Diamond & Pearl",
          reason:
            "The principal source expansion includes Lucario 6/130, Manaphy 9/130 and Riolu 61/130. Comparing these originals with their Trainer Kit counterparts highlights the exclusive holo illustrations and Riolu’s unusual numbering.",
        },
        {
          name: "Mysterious Treasures",
          reason:
            "Supplied cards including Totodile 106/123, Dusk Ball 110/123 and Quick Ball 114/123. The two Poké Balls originated in Japan’s Secret of the Lakes expansion and provide an especially coherent cross-set collecting theme.",
        },
        {
          name: "POP Series 6",
          reason:
            "Lucario 2/17 by Kouki Saitou and Manaphy 3/17 by Atsuko Nishida offer additional artwork for both featured cards while retaining their original attacks. Their illustrations originated on Japanese DP-P promotional cards.",
        },
        {
          name: "Space-Time Creation",
          reason:
            "Japan’s original Diamond & Pearl expansion introduced the underlying Lucario and Manaphy cards. Comparing their Japanese releases with the Trainer Kit demonstrates how international introductory products acquired their own exclusive illustrations.",
        },
      ],
      sources: [
        {
          title:
            "Bulbapedia — Diamond & Pearl Trainer Kit release and deck lists",
          url: "https://bulbapedia.bulbagarden.net/wiki/Diamond_%26_Pearl_Trainer_Kit_(TCG)",
        },
        {
          title: "Pokémon — Official Trainer Kit reprint numbers, page 8",
          url: "https://assets.pokemon.com/assets/cms/pdf/op/tournaments/2012/2012_modified_legal_reprints.pdf#page=8",
        },
        {
          title: "Pokémon — Diamond & Pearl card text and illustrators",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/DiamondPearl1.pdf",
        },
        {
          title: "Pokémon — POP Series 6 card text and illustrators",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/pop_series_6_promo_cards.pdf#page=2",
        },
      ],
      errors: null,
    },
    era: "Diamond & Pearl",
    releaseYear: 2007,
  },
  "Dragon Majesty": {
    collector_guide: {
      set_snapshot: {
        name: "Dragon Majesty",
        series: "Sun & Moon",
        release_date: "2018-09-07",
        main_set_count: 70,
        secret_rare_count: 8,
        total_card_count: 80,
        master_set_count: 134,
        key_features: [
          "Dragon-type Pokémon",
          "Pokémon-GX",
          "Prism Star",
          "Rainbow Rares",
          "Gold Ultra Necrozma-GX",
          "Classic EX-era artwork",
        ],
        summary: [
          "Dragon Majesty is a special Sun & Moon expansion celebrating the Pokémon world's dragons, from familiar favorites like Dragonite and Salamence to legendary Pokémon such as Reshiram and Kyurem. Released between Celestial Storm and Lost Thunder, it combines contemporary Pokémon-GX designs with revived artwork from the early EX era.",
          "Released on September 7, 2018, the English expansion contains 70 main-set cards and eight secret rares. Its compact checklist includes six regular Pokémon-GX, two Prism Star cards and an unusually concentrated selection of Dragon-type Pokémon. Booster packs were distributed exclusively through special products.",
        ],
        expansion_type: "Special Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "A concentrated celebration of dragons",
          description:
            "Cards 34/70 through 54/70 form an uninterrupted sequence of 21 Dragon-type Pokémon. The wider theme extends to Fire- and Water-type cards such as Charizard, Gyarados and Kingdra-GX, giving collectors a broader representation of draconic Pokémon than the printed TCG type alone would suggest.",
        },
        {
          title: "Two complementary Prism Star cards",
          description:
            "Victini ◇ and Lance ◇ represent the Pokémon and Supporter versions of the Prism Star mechanic. Decks could contain only one Prism Star card of each name, and discarded copies entered the Lost Zone. Lance is particularly thematic because it can bring two Dragon Pokémon directly from the deck onto the Bench after a knockout, including fully evolved dragons.",
        },
        {
          title: "Classic artwork returns",
          description:
            "Several cards originating from Japan's Champion Road revisit earlier Pokémon TCG designs. Bagon and Shelgon reuse illustrations from 2003's EX Dragon while updating their statistics and card layouts. These provide inexpensive opportunities to compare how familiar artwork was adapted across fifteen years of card design.",
        },
        {
          title: "An unconventional Pokémon-GX distribution",
          description:
            "The six regular Pokémon-GX receive different combinations of full-art and rainbow treatments. Only Reshiram-GX and Altaria-GX have all three versions inside the expansion. Selected illustrations for the remaining four Pokémon appeared as promotional cards, making the surrounding products particularly relevant to character collectors.",
        },
      ],
      key_chase_cards: [
        {
          name: "Ultra Necrozma-GX",
          number: "78/70",
          description:
            "PLANETA Igarashi's almost entirely gold illustration reduces Ultra Necrozma's angular body to striking geometric shapes. The treatment suits a Pokémon associated with overwhelming light and distinguishes it from the multicolored rainbow rares. It also completes a progression of regular, full-art and rainbow versions previously released in Forbidden Light.",
        },
        {
          name: "Dragonite-GX",
          number: "67/70",
          description:
            "The full-art illustration by 5ban Graphics pairs Dragonite's warm orange coloring with bright blue outlines and a golden background. Its friendly expression captures the original Dragon Pokémon's enduring appeal. This is the highest-numbered Dragonite available from Dragon Majesty packs, with its rainbow counterpart released separately as a promo.",
        },
        {
          name: "Zinnia",
          number: "70/70",
          description:
            "Hideki Ishikawa depicts the Draconid trainer in an energetic pose, tossing a Poké Ball against a sparkling green background. Her central role in the Delta Episode of Pokémon Omega Ruby and Alpha Sapphire gives the card particular significance for Hoenn collectors. It also occupies the final position in the main checklist.",
        },
        {
          name: "Reshiram-GX",
          number: "71/70",
          description:
            "PLANETA Igarashi's outstretched Reshiram translates particularly well into the rainbow treatment, with its broad wings carrying the shifting colors across the card. Collectors can assemble a complete three-card progression within the expansion using the regular 11/70, full-art 65/70 and rainbow 71/70.",
        },
        {
          name: "Charizard",
          number: "3/70",
          description:
            "Ryota Murayama illustrates Charizard breathing fire against an explosive, dark background. Its Resolute Flame Ability increases damage for every opposing Pokémon-GX and Pokémon-EX in play, giving this traditional holo rare a fitting role in a GX-heavy expansion. The reverse holo is an important additional target for Charizard specialists.",
        },
      ],
      hidden_gems: [
        {
          name: "Charmander",
          number: "1/70",
          description:
            "Tetsuya Koizumi depicts Charmander sheltering beneath an enormous leaf in the rain, with its vulnerable tail flame still burning. The scene recalls Charmander's emotional introduction in the original animated series and gives the expansion an unexpectedly sentimental opening card.",
        },
        {
          name: "Shelgon",
          number: "43/70",
          description:
            "Yuka Morii's photographed clay model stands among moss and tree trunks. The same illustration appeared on EX Dragon 41/97 in 2003. Comparing the two reveals how Energy Guard evolved from a Poké-Body reducing damage by 10 into an Ability reducing damage by 20.",
        },
        {
          name: "Horsea",
          number: "16/70",
          description:
            "This particular Horsea begins a remarkably consistent mechanical evolution line. Horsea, Seadra 17/70 and Kingdra-GX 18/70 all possess Hydro Pump with a base damage of 10, adding 10, 20 and 50 damage respectively for each attached Water Energy. The consecutive numbering makes the progression especially satisfying to display.",
        },
        {
          name: "Quagsire",
          number: "26/70",
          description:
            "Ken Sugimori's unassuming Quagsire has a direct connection to the set's Kingdra-GX. Its Wash Out Ability moves Water Energy from Benched Pokémon to the Active Pokémon repeatedly during a turn, powering Kingdra's Hydro Pump. The Japanese Dragon Storm promotional material specifically showcased this combination.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set contains 23 commons, 23 uncommons, 10 conventional holo rares, two Prism Stars, six regular Pokémon-GX and six full-art cards.",
          "The eight secret rares comprise four rainbow Pokémon-GX numbered 71–74, three gold Trainer cards numbered 75–77 and gold Ultra Necrozma-GX at 78/70. Together these produce 78 distinct booster-pack cards.",
          "Two separately distributed lettered cards, Altaria 40a/70 and Fiery Flint 60a/70, bring the total number of distinct collector numbers to 80. The booster-only master set contains 134 cards, calculated from 78 numbered pack cards and 56 eligible reverse holos.",
        ],
        variants: [
          "All 23 commons, 23 uncommons and 10 conventional holo rares have reverse holo versions. The official checklist identifies these 56 cards with green parallel-set checkboxes.",
          "Standard holo rares feature foil within the illustration, while reverse holos apply the reflective treatment to the surrounding card area. Pokémon-GX, Prism Stars, full arts and secret rares have no additional reverse holo versions.",
          "Altaria 40a/70 appeared in Lost Thunder three-pack blisters. Fiery Flint 60a/70 was distributed through Pokémon League. Both carry the yellow alternate-art A symbol and are excluded from the booster-only master set.",
          "Additional product-specific variants include non-holo Charizard and Blaziken deck printings, a Dragon Majesty-stamped Dratini 35/70 and numbered Battle Academy deck cards. These are optional extensions for variant collectors.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Moderate for the main set, challenging for the complete numbered set and demanding for a master set. The small checklist makes ordinary cards manageable, but several desirable full arts already appear within the first 70 positions. The eight secret rares substantially increase the acquisition cost, while the reverse holos introduce additional condition and availability challenges.",
        suggested_goals: [
          {
            title: "Three evolution stories",
            description:
              "Build a nine-pocket page using both Horsea cards and Seadra (15–17), both Dratini cards and Dragonair (34–36), and both Swablu cards alongside Altaria (56, 57 and 40). Six commons, two uncommons and one ordinary holo make this an accessible way to compare different artistic interpretations of the same Pokémon.",
            difficulty: 8,
          },
          {
            title: "The six regular Pokémon-GX",
            description:
              "Collect Reshiram, Kingdra, Dragonite, Altaria, Salamence and White Kyurem at numbers 11, 18, 37, 41, 44 and 48. This captures the expansion's central characters without requiring premium full arts or secret rares. Dragonite and the limited number of original product formats add some acquisition difficulty.",
            difficulty: 22,
          },
          {
            title: "A complete Dragonite family page",
            description:
              "Collect standard and reverse copies of both Dratini cards and Dragonair, then add Dragonite-GX 37/70, full-art 67/70 and rainbow promo SM156. The nine cards fill one binder page. The full-art Dragonite and separately distributed rainbow promo account for most of the difficulty.",
            difficulty: 39,
          },
          {
            title: "Complete the main set",
            description:
              "Collect one standard copy of every card from 1/70 through 70/70. The compact checklist keeps the project manageable, although Dragonite-GX, Zinnia and Blaine's Last Stand make the final six full-art positions considerably more demanding than the earlier cards.",
            difficulty: 48,
          },
          {
            title: "All 78 booster-pack cards",
            description:
              "Extend the main set through 78/70. The four rainbow Pokémon-GX, three gold Trainers and gold Ultra Necrozma-GX create a visually coherent final section. Acquiring eight additional premium singles makes this substantially more expensive than completing the main set.",
            difficulty: 64,
          },
          {
            title: "The 134-card booster master set",
            description:
              "Add all 56 reverse holos to the 78 numbered booster cards. This preserves every eligible pack finish and fits within 15 nine-pocket binder sides. Finding clean reverse holos, particularly the early Charmander evolution cards, adds both cost and sourcing effort beyond the secret rares.",
            difficulty: 74,
          },
        ],
        product_notes:
          "Dragon Majesty had no conventional English booster boxes or individually marketed booster packs. Products included Latias and Latios Pin Collections, an Elite Trainer Box containing 10 packs and a Naganadel-GX promo, and several premium collections. The official launch announcement guaranteed two foil cards among each pack's 10 expansion cards, plus a basic Energy. Specific rarity pull rates were not published in the official release information.",
      },
      interesting_trivia: [
        {
          title: "Four premium GX versions escaped the checklist",
          description:
            "Full-art Salamence-GX SM139 and White Kyurem-GX SM141, together with rainbow Kingdra-GX SM155 and Dragonite-GX SM156, were distributed as Black Star Promos. Adding these four cards to the 14 corresponding regular, full-art and rainbow GX cards available in packs creates an 18-card display spanning two nine-pocket pages.",
        },
        {
          title: "The gold finale appeared in English first",
          description:
            "Gold Ultra Necrozma-GX appeared in Dragon Majesty before its Japanese counterpart was released as 250/150 in GX Ultra Shiny. It was absent from Japan's Dragon Storm, making it an interesting exception to the usual Japanese-to-English release sequence.",
        },
        {
          title: "Two trainers share a comeback mechanic",
          description:
            "Both Lance ◇ and Zinnia require one of your Pokémon to have been knocked out during the opponent's previous turn. Lance replenishes the Bench with dragons, while Zinnia supplies a Dragon Pokémon with up to two basic Energy cards.",
        },
        {
          title: "A dragon hidden in the set symbol",
          description:
            "The expansion symbol is a stylized letter D shaped like a dragon. The design provides a useful identification detail when sorting loose Sun & Moon cards, particularly alongside the expansion's alternate-art and promotional printings.",
        },
      ],
      collector_verdict:
        "Dragon Majesty offers an unusually focused collecting experience for dragon enthusiasts, original-generation fans and collectors interested in the evolution of Pokémon card artwork. Its inexpensive evolution lines and conventional holos provide rewarding entry points, while the full arts, rainbow rares and gold finale give experienced collectors substantial goals. The principal limitations are the concentrated cost of premium singles and the separate promotional releases needed to complete several character-specific collections.",
      related_expansions: [
        {
          name: "Dragon Storm",
          reason:
            "The principal Japanese source expansion, released April 6, 2018, contains 53 main cards and 13 secret rares. Its rainbow Dragonite-GX and Kingdra-GX became English promotional cards, while several Japanese Trainer reprints were omitted from Dragon Majesty. Comparing the two highlights significant regional differences.",
        },
        {
          name: "Champion Road",
          reason:
            "This Japanese expansion supplied the Salamence-GX evolution line and several revived classic designs, including Blaziken. Its emphasis on adapting historical cards makes it especially relevant to collectors interested in Dragon Majesty's EX-era connections.",
        },
        {
          name: "EX Dragon",
          reason:
            "The 2003 expansion contains the original illustrations used for Dragon Majesty's Bagon and Shelgon at 50/97 and 41/97 respectively. Pairing the corresponding cards reveals changes in typing, statistics and card layout across fifteen years.",
        },
        {
          name: "Forbidden Light",
          reason:
            "Ultra Necrozma-GX originally appeared here as 95/131, full-art 127/131 and rainbow 140/131. Dragon Majesty's gold 78/70 completes a particularly compelling four-card collection documenting the different premium treatments of the same Pokémon-GX.",
        },
      ],
      sources: [
        {
          title:
            "The Pokémon Company International – Dragon Majesty launch and pack contents",
          url: "https://press.pokemon.com/en/releases/MEDIA-ALERT-Pokemon-Trading-Card-Game-Dragon-Majesty-expansion-o-43711",
        },
        {
          title:
            "Pokémon – Dragon Majesty official card and parallel checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/sm75_web_cardlist_en.pdf",
        },
        {
          title:
            "Pokémon Card Game Japan – Dragon Storm expansion and featured combinations",
          url: "https://www.pokemon-card.com/products/sm/sm6a.html",
        },
        {
          title:
            "Pokémon – EX Dragon original card text and illustrator credits",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Dragon.pdf",
        },
      ],
      errors: null,
    },
    cardCount: 80,
    era: "Sun & Moon",
    releaseYear: 2018,
  },
  "Dragon Vault": {
    collector_guide: {
      set_snapshot: {
        name: "Dragon Vault",
        series: "Black & White",
        release_date: "2012-10-05",
        main_set_count: 20,
        secret_rare_count: 1,
        total_card_count: 21,
        master_set_count: 21,
        key_features: [
          "Dragon-type Pokémon",
          "All-Holofoil Set",
          "Five-Card Boosters",
          "Three Complete Evolution Lines",
          "Secret Rare Kyurem",
          "Stamped Blister Promos",
        ],
        summary: [
          "Dragon Vault is a Black & White special expansion dedicated to the newly established Dragon type. Released shortly after Dragons Exalted introduced the type internationally, it gave familiar Pokémon such as Dragonite and Salamence their own Dragon-type cards, complete with distinctive gold-toned backgrounds and mixed Energy requirements.",
          "Released on October 5, 2012, the English set contains 20 main-set cards and one secret rare, Kyurem. All 21 cards are holographic, including the three Trainers. Its compact checklist, complete evolution lines and unusual five-card boosters make it a particularly cohesive snapshot of an important transition in Pokémon TCG history.",
        ],
        expansion_type: "Special Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The early identity of the Dragon type",
          description:
            "Before 2012, many Dragon Pokémon appeared as Colorless cards. Dragon Vault showcases the original Dragon-type design, with a dedicated symbol, gold-toned card backgrounds and weakness to other Dragons. Its Japanese counterpart, Dragon Selection, introduced the type in January 2012. The English release followed its international debut in Dragons Exalted that August.",
        },
        {
          title: "Different Energy combinations for each family",
          description:
            "The early Dragon type had no corresponding basic Dragon Energy. Instead, evolution families drew on different existing Energy types. The Dragonite line uses Grass and Lightning, the Salamence line uses Fire and Water, and the Haxorus line uses Fighting and Metal. Comparing these families reveals how the designers gave a single type several distinct mechanical identities.",
        },
        {
          title: "An entirely holographic checklist",
          description:
            "Every booster card received a holographic finish, from Basic Pokémon through to Trainer cards. The cards also omit conventional rarity symbols. This gives the collection unusual visual consistency and makes the printed collector numbers particularly important when identifying the secret rare.",
        },
        {
          title: "Three evolution families dominate the set",
          description:
            "Thirteen of the 20 main-set positions belong to the Dragonite, Salamence and Haxorus families. Dratini, Dragonair, Axew and Fraxure each receive two separately numbered cards with different artwork and attacks. These are distinct cards required for completion, giving collectors multiple interpretations of the same Pokémon within a remarkably small expansion.",
        },
      ],
      key_chase_cards: [
        {
          name: "Kyurem",
          number: "21/20",
          description:
            "The expansion's sole secret rare features Ryo Ueda's angular depiction of Kyurem against a luminous, icy blue background. Its Japanese counterpart was distributed as 150/BW-P to participants in the 2012 World Challenge Tournament. This unusual promotional origin makes Kyurem particularly significant for collectors comparing international releases and Japanese tournament cards.",
        },
        {
          name: "Rayquaza",
          number: "11/20",
          description:
            "5ban Graphics depicts Rayquaza twisting through a fiery vortex illuminated by lightning, creating a striking contrast with its green body. The card shares its Dragon Pulse and Shred attacks with the Shiny Rayquaza secret rare from Dragons Exalted. Its additional Dragon Vault-stamped printing gives Rayquaza specialists three particularly interesting contemporary versions to compare.",
        },
        {
          name: "Dragonite",
          number: "5/20",
          description:
            "Mitsuhiro Arita's illustration places a gently smiling Dragonite against sweeping blue, white and green streaks. The simplified composition makes its orange silhouette immediately recognizable. This was Dragonite's first English card to carry the Dragon-type symbol, giving it historical significance alongside its appeal to original-generation collectors.",
        },
        {
          name: "Latias",
          number: "9/20",
          description:
            "Hideaki Hakozaki surrounds Latias with intense red and pink streaks of light. Its Sky Heal attack restores 20 damage when Latios is on the Bench. The artwork, consecutive numbering and explicit mechanical connection make it an especially rewarding companion to Latios.",
        },
        {
          name: "Latios",
          number: "10/20",
          description:
            "Ryo Ueda uses cool blue and violet energy effects to convey Latios's speed. Its Sky Blade attack deals an additional 20 damage when Latias is on the Bench, reciprocating the connection on the preceding card. Both Pokémon also received stamped blister versions, creating a natural four-card collection.",
        },
      ],
      hidden_gems: [
        {
          name: "Dragonair",
          number: "4/20",
          description:
            "Kagemaru Himeno surrounds Dragonair with a dense, multicolored field of shimmering lights. The illustration complements its Pokédex entry about an aura capable of changing the weather. Displaying it beside Hajime Kusajima's more restrained Dragonair 3/20 makes the difference between the two artists particularly apparent.",
        },
        {
          name: "Dratini",
          number: "2/20",
          description:
            "Naoki Saito's Dratini leaps through curling water against a rainbow-colored background. Its bright, expressive treatment pairs beautifully with Himeno's Dragonair 4/20, providing an especially colorful route through the Dragonite evolution line.",
        },
        {
          name: "Exp. Share",
          number: "18/20",
          description:
            "This printing accidentally omitted the Pokémon Tool rule box. Official Pokémon TCG errata confirm the omission and identify the Next Destinies printing as the correct reference. Collectors interested in production errors can compare the two cards directly. The missing box is a documented characteristic of this release.",
        },
        {
          name: "First Ticket",
          number: "19/20",
          description:
            "This unusual Trainer allowed a player to secure the first turn before the opening coin flip. Its Japanese counterpart uses rock-paper-scissors to resolve situations where both players use the card. The English printing retains the same artwork while adapting the rule to a coin flip, making it an intriguing example of localization affecting gameplay.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set comprises 17 Dragon-type Pokémon and three Trainers. Adding Kyurem 21/20 brings the complete numbered set to 21 cards. The booster-pack master set also contains 21 cards because there is no separate reverse-holo collection.",
          "Collectors who include the five original stamped blister cards can expand their collection to 26 cards. Including the documented Cosmos Holo reprints and Regional Championships variants brings the broader English collection to 34 distinct printings.",
          "For a visually balanced binder, the 18 Pokémon, including Kyurem, fill exactly two nine-pocket pages. The three Trainers and five original stamped promos fit together on a third page.",
        ],
        variants: [
          "Standard booster holofoils feature the characteristic horizontal foil pattern of the Black & White era. All 21 numbered cards are available in this format.",
          "Five Mirror Holo blister exclusives carry the Dragon Vault logo on the lower-left portion of the artwork. These are Latias 9/20, Latios 10/20, Rayquaza 11/20, Haxorus 16/20 and Druddigon 17/20.",
          "Dragonite 5/20 and Salamence 8/20 received Cosmos Holo reprints through later XY-era products. Look for the scattered circular foil pattern instead of the original horizontal lines.",
          "Bagon 6/20, Shelgon 7/20 and Salamence 8/20 each received Regional Championships Crosshatch Holo versions during the 2013–2014 season, including separate Staff printings.",
          "Stamped promos, Cosmos Holo reprints and tournament distributions are excluded from the 21-card booster-pack master set.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Moderate for a complete collection of ungraded singles. The small checklist and absence of reverse holos simplify completion considerably, although Kyurem, Rayquaza and Dragonite account for a substantial portion of the acquisition challenge. Condition-sensitive collectors should inspect the holographic surfaces for scratches and the backs for edge whitening. Pursuing every promotional printing introduces a significantly greater challenge, particularly the Staff cards.",
        suggested_goals: [
          {
            title: "The three holographic Trainers",
            description:
              "Collect Exp. Share 18/20, First Ticket 19/20 and Super Rod 20/20. This inexpensive three-card group includes a documented printing error and an unusual opening-turn mechanic. Its small size and comparatively accessible singles make it an easy introduction.",
            difficulty: 8,
          },
          {
            title: "The Eon duo",
            description:
              "Collect Latias 9/20 and Latios 10/20 together. Their complementary colors, consecutive numbers and reciprocal attacks make an unusually cohesive pair. Only two cards are required, although demand from individual Pokémon collectors raises the difficulty above that of the Trainer trio.",
            difficulty: 16,
          },
          {
            title: "Three generations of Dragon evolution",
            description:
              "Build a nine-pocket page with one Dratini, Dragonair and Dragonite, one Bagon, Shelgon and Salamence, and one Axew, Fraxure and Haxorus. Each row represents a different generation and Energy combination. Dragonite is the principal acquisition challenge, while the repeated evolutionary stages offer flexibility when selecting artwork.",
            difficulty: 25,
          },
          {
            title: "Complete the 20-card main set",
            description:
              "Collect every numbered position from 1/20 through 20/20. This captures all the original Dragon Selection card designs and both illustrations of each repeated species. Rayquaza, Dragonite and the Eon duo account for much of the difficulty, but the absence of parallel reverse holos keeps the project manageable.",
            difficulty: 37,
          },
          {
            title: "Complete the 21-card booster master set",
            description:
              "Add Kyurem 21/20 to the complete main set. This finishes every card obtainable from the original boosters. The single secret rare adds a meaningful acquisition hurdle, particularly when seeking a clean holographic surface, while the overall checklist remains compact.",
            difficulty: 46,
          },
          {
            title: "Collect all 34 documented English printings",
            description:
              "Combine the 21 booster cards, five stamped blister promos, two Cosmos Holo reprints and six Regional Championships printings. The three Staff cards and restricted tournament distribution make this substantially harder than the numbered set. It is a rewarding goal for collectors interested in foil patterns and organized-play history.",
            difficulty: 78,
          },
        ],
        product_notes:
          "Dragon Vault was distributed through special three-pack blisters containing three five-card boosters, one of five promotional cards and a Pokémon TCG Online code card. There was no conventional English booster box. Each blister supplied 15 random booster cards, all holographic. The official product information confirms these contents but provides no individual card or secret-rare pull odds. Purchasing singles is the most direct route to completion.",
      },
      interesting_trivia: [
        {
          title: "The Trainer cards changed places",
          description:
            "Japanese Dragon Selection ends with Super Rod 018/020, First Ticket 019/020 and Exp. Share 020/020. The English release switches Super Rod and Exp. Share, while First Ticket retains its position. This is worth remembering when arranging bilingual collections.",
        },
        {
          title: "A tournament evolution across three seasons",
          description:
            "The 2013–2014 Regional Championships distributed Bagon in autumn, Shelgon in winter and Salamence in spring. Collecting all three follows the Pokémon's evolution in the same order as the competitive season.",
        },
        {
          title: "The Year of the Dragon",
          description:
            "Both Dragon Selection and Dragon Vault appeared in 2012, the Year of the Dragon in the Chinese zodiac. The Japanese release arrived on January 27, just four days after the lunar new year began.",
        },
        {
          title: "Five different booster illustrations",
          description:
            "The English wrappers feature Dragonite, Salamence, Rayquaza, Haxorus and Druddigon. Only three of these Pokémon also appear among the five stamped blister promos, making the wrapper collection a distinct companion project.",
        },
      ],
      collector_verdict:
        "Dragon Vault is particularly rewarding for collectors interested in the history of Pokémon card design, early Dragon-type cards and complete evolution families. Its all-holographic presentation and 21-card master set make it a realistic vintage-era collecting project, although several popular Pokémon and the secret rare prevent it from being an entirely budget-friendly undertaking. Collectors who enjoy promotional variants can extend the project considerably through its distinctive blister and tournament printings.",
      related_expansions: [
        {
          name: "Dragon Selection",
          reason:
            "The original Japanese release introduced Dragon-type Pokémon to the TCG on January 27, 2012. It contains 20 cards and supplies the entire English main set. Kyurem was distributed separately in Japan as promotional card 150/BW-P, making it the essential additional card for a matching bilingual collection.",
        },
        {
          name: "Black & White—Dragons Exalted",
          reason:
            "Released on August 15, 2012, this expansion introduced the Dragon type internationally. Its Shiny Rayquaza 128/124 shares the attacks and statistics of Dragon Vault's green Rayquaza 11/20, offering a particularly meaningful comparison between two contemporary illustrations.",
        },
        {
          name: "Black & White—Legendary Treasures",
          reason:
            "Rayquaza 93/113 revisits Dragon Vault's Rayquaza with new artwork by Shin Nagasawa. Together with the Dragons Exalted secret rare, these cards form a three-expansion study of the same Pokémon and attack combination through different artistic interpretations.",
        },
        {
          name: "Black & White—Next Destinies",
          reason:
            "Exp. Share 87/99 provides the official reference for the missing Pokémon Tool rule box on Dragon Vault 18/20. The two printings make a straightforward side-by-side display for collectors interested in documented production errors.",
        },
      ],
      sources: [
        {
          title:
            "The Pokémon Company International — Original Dragon Vault product sheet",
          url: "https://cdn.pidgi.net/images/5/57/Dragon_Vault_sell_sheet_EN.pdf",
        },
        {
          title: "Pokémon Card Game Japan — Kyurem 150/BW-P tournament promo",
          url: "https://www.pokemon-card.com/card-search/details.php/card/28077",
        },
        {
          title: "Play! Pokémon — Official Exp. Share printing errata",
          url: "https://play.pokemon.com/en-us/resources/documents/tcg-errata/",
        },
        {
          title:
            "Pokémon Card Game Japan — First Ticket 019/020 original rules",
          url: "https://www.pokemon-card.com/card-search/details.php/card/27854/regu/all",
        },
      ],
      errors: null,
    },
    cardCount: 21,
    era: "Black & White",
    releaseYear: 2012,
  },
  "Dragons Exalted": {
    collector_guide: {
      set_snapshot: {
        name: "Dragons Exalted",
        series: "Black & White",
        release_date: "2012-08-15",
        main_set_count: 124,
        secret_rare_count: 4,
        total_card_count: 128,
        master_set_count: 240,
        key_features: [
          "Dragon-type debut",
          "Full Art Pokémon-EX",
          "Shiny Secret Rares",
          "Rayquaza",
          "Giratina",
          "Blend Energy",
        ],
        summary: [
          "Dragons Exalted, the sixth main expansion of the English Black & White series, introduced the Dragon type to the English Pokémon TCG. It was the game's first new Pokémon type in over a decade, giving some of the franchise's most recognizable dragons a distinctive identity through golden card backgrounds, a new type symbol and attacks requiring multiple Energy types.",
          "Released on August 15, 2012, the expansion contains 124 main-set cards and four Shiny Secret Rares. Six Pokémon-EX appear in both regular and Full Art versions, while complete Garchomp and Hydreigon evolution lines make the Dragon debut accessible across multiple rarities.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The arrival of the Dragon type",
          description:
            "Earlier English cards represented Dragon Pokémon through existing types, particularly Colorless. Dragons Exalted introduced a dedicated Dragon symbol and golden card design. Its 18 Dragon-type cards, including alternate artworks and the Secret Rare, document the beginning of an entirely new collecting category.",
        },
        {
          title: "A type without its own basic Energy",
          description:
            "Dragon Pokémon combined existing Energy types to power their attacks. The two new Blend Energy cards complement this design, each providing one of four possible Energy types at a time. Together, they explain why the expansion's Dragon cards feature such unusual combinations of attack costs.",
        },
        {
          title: "Two interpretations of each evolution line",
          description:
            "Gible, Gabite, Garchomp, Deino, Zweilous and Hydreigon each receive two distinct cards. The paired evolution lines reflect the inclusion of cards from Japanese expansion packs and half decks. Collectors can build parallel displays comparing different illustrators, attacks and rarities across every evolutionary stage.",
        },
        {
          title: "Two distinct approaches to premium artwork",
          description:
            "Six Full Art Pokémon-EX occupy positions 119–124, followed by four Shiny Secret Rares numbered beyond the printed set size. All ten feature illustrations by 5ban Graphics. The contrasting full-card compositions and traditionally framed Shiny Pokémon capture two characteristic premium card designs of the Black & White era.",
        },
      ],
      key_chase_cards: [
        {
          name: "Rayquaza",
          number: "128/124",
          description:
            "The centerpiece of the expansion features Shiny Rayquaza's black body and gold markings against a vivid pink and orange background. Its combination of an exceptionally recognizable Shiny form, the newly introduced Dragon type and the final numbered position gives it significance across several collecting interests.",
        },
        {
          name: "Giratina-EX",
          number: "124/124",
          description:
            "Giratina's golden armor and black wings frame a swirling purple vortex in this textured 5ban Graphics Full Art. The composition evokes its association with the Distortion World, while its position as the final main-set card makes it a particularly satisfying centerpiece for a numbered collection.",
        },
        {
          name: "Mew-EX",
          number: "120/124",
          description:
            "Mew's sweeping tail surrounds its pale pink body against a multicolored, luminous background. The artwork complements its Versatile Ability, which allows it to borrow attacks from any Pokémon in play. This combination of character appeal and distinctive gameplay makes it one of the expansion's strongest non-Dragon collectibles.",
        },
        {
          name: "Rayquaza-EX",
          number: "123/124",
          description:
            "The green Rayquaza reaches toward the viewer against a fiery red background. Its Dragon Burst attack also gave it genuine competitive significance through its partnership with Eelektrik's Energy recovery Ability. Displaying it alongside the black Rayquaza Secret Rare creates an especially effective comparison of the species' two colorations.",
        },
        {
          name: "Ho-Oh-EX",
          number: "119/124",
          description:
            "Outstretched crimson wings, gold outlines and a rainbow-colored background make this one of the expansion's most visually distinctive Full Arts. Its Rebirth Ability could return Ho-Oh from the discard pile with three different basic Energy types, translating the Legendary Pokémon's resurrection mythology into gameplay.",
        },
      ],
      hidden_gems: [
        {
          name: "Spheal",
          number: "29/124",
          description:
            "Mitsuhiro Arita places the viewer at water level, with Spheal floating between the underwater foreground and the towering stonework of Dragonspiral Tower. The unusual perspective makes this common particularly rewarding for collectors of environmental artwork.",
        },
        {
          name: "Emolga",
          number: "45/124",
          description:
            "Kanako Eo illustrates Emolga gliding through foliage with Dragonspiral Tower visible between the trees. Pair it with Spheal and Hoppip to discover how different illustrators interpreted the same Unova landmark from the water, forest and sky.",
        },
        {
          name: "Magmortar",
          number: "21/124",
          description:
            "Akira Komayama's illustration differs between the English and Japanese releases. The Japanese Dragon Blade card shows Magmortar aiming its cannon directly at the viewer, while the English version shows it holding its arm across its body. The pair makes an engaging example of regional artwork changes.",
        },
        {
          name: "Ninjask",
          number: "11/124",
          description:
            "Its Cast-off Shell Ability lets players search for Shedinja and place it on the Bench when Nincada evolves. Together with Nincada 10/124 and Shedinja 48/124, it recreates one of the video games' most unusual evolution mechanics in a three-card display.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set contains 124 numbered cards, including six regular Pokémon-EX and six Full Art Pokémon-EX. Adding Serperior, Reuniclus, Krookodile and Rayquaza at positions 125–128 produces a complete numbered collection of 128 cards.",
          "The standard booster-pack master set contains 240 cards, comprising 128 numbered cards and 112 reverse holos. Collectors who additionally distinguish both corrected and erroneous Hoppip printings can expand that collection to 242 cards.",
        ],
        variants: [
          "The official checklist identifies 112 cards with parallel foil versions, covering commons, uncommons, regular rares and holo rares. Reverse holos feature reflective patterns across the card body surrounding the illustration.",
          "The six regular Pokémon-EX, six Full Art Pokémon-EX and four Secret Rares have no separate reverse holo versions.",
          "Hoppip 1/124 originally carried Skiploom's Pokédex description. Both the incorrect and corrected text exist in regular and reverse holo finishes. The incorrect version describes blooming in warm weather, while the corrected version describes drifting on winds.",
          "Cracked Ice Garchomp 91/124 and Hydreigon 98/124, Cosmos Holo variants, promotional Energy cards and other product-exclusive finishes fall outside the 240-card booster-pack master set.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Very high for a complete numbered set and exceptionally high for a master set. Much of the acquisition cost is concentrated in the four Shiny Secret Rares and several Full Art Pokémon-EX. Completing the reverse holo collection adds a separate challenge because individual older parallels can be difficult to source in consistent condition. Buying ungraded singles allows collectors to prioritize the expensive cards and inspect foil surfaces individually.",
        suggested_goals: [
          {
            title: "Dragonspiral Tower from three perspectives",
            description:
              "Collect regular copies of Hoppip 1/124, Spheal 29/124 and Emolga 45/124. These three illustrations portray the same landmark from contrasting viewpoints. Two commons and one uncommon make this an inexpensive introduction to the expansion's environmental storytelling.",
            difficulty: 6,
          },
          {
            title: "The complete Garchomp and Hydreigon families",
            description:
              "Collect cards 86–91 and 93–98 to assemble two versions of each three-stage evolution line. The twelve-card project includes two holo rares and several historically useful cards, but avoids Pokémon-EX and Secret Rare acquisition costs.",
            difficulty: 24,
          },
          {
            title: "The original Dragon lineup",
            description:
              "Collect all 15 Dragon-type cards numbered 84–98. This captures the original English Dragon lineup in one consecutive sequence, including Altaria, both evolution families and the regular Rayquaza-EX and Giratina-EX. The two Pokémon-EX and selected holo rares account for most of the difficulty.",
            difficulty: 42,
          },
          {
            title: "Six Full Art Pokémon-EX",
            description:
              "Complete the uninterrupted sequence from Ho-Oh-EX 119/124 through Giratina-EX 124/124. Their shared illustrator and textured presentation create a cohesive display. Mew, Giratina, Rayquaza and Ho-Oh make this a demanding project despite requiring only six cards.",
            difficulty: 82,
          },
          {
            title: "All four Shiny Secret Rares",
            description:
              "Collect Serperior, Reuniclus, Krookodile and Rayquaza at positions 125–128. Their shared visual treatment forms a compact record of Black & White-era Shiny card design. All four are premium acquisitions, with Rayquaza presenting the largest financial obstacle.",
            difficulty: 89,
          },
          {
            title: "Complete booster-pack master set",
            description:
              "Acquire all 128 numbered cards and 112 reverse holos. This combines every major chase card with the challenge of locating more than a hundred individual parallels from 2012. The cumulative cost, condition sensitivity and availability of older reverse holos justify the exceptionally high difficulty.",
            difficulty: 95,
          },
        ],
        product_notes:
          "Dragons Exalted was distributed through standard booster packs and booster boxes alongside the DragonSpeed and DragonSnarl theme decks. Those decks contain exclusive Cracked Ice versions of Garchomp and Hydreigon respectively. The four English booster wrapper artworks feature Rayquaza, Giratina, Gyarados and Terrakion, providing a separate collecting goal for sealed-product enthusiasts.",
      },
      interesting_trivia: [
        {
          title: "The Shiny Rayquaza arrived first in English",
          description:
            "English collectors received the black Rayquaza Secret Rare in August 2012 before its green counterpart appeared in Dragon Vault that October. Both cards share Dragon Pulse and Shred. Japan received the green version first through Dragon Selection.",
        },
        {
          title: "The Japanese chase cards were divided differently",
          description:
            "Dragon Blast contained the Shiny Rayquaza and Reuniclus cards, while Dragon Blade contained Shiny Serperior and Krookodile. The English expansion brought all four together in a single consecutive sequence.",
        },
        {
          title: "Three Secret Rares revisit earlier cards",
          description:
            "Serperior 125/124 and Reuniclus 126/124 revisit cards from the original Black & White expansion, while Krookodile 127/124 revisits Dark Explorers. Their earlier counterparts provide natural comparison pieces for a collection documenting regular and Shiny artwork.",
        },
        {
          title: "Two illustrators mirror the rival dragons",
          description:
            "5ban Graphics illustrated both holo rare evolution cards, Garchomp 90/124 and Hydreigon 97/124. Naoki Saito illustrated both accompanying regular rares, Garchomp 91/124 and Hydreigon 98/124. Arranging the four cards together makes the deliberate visual symmetry particularly apparent.",
        },
      ],
      collector_verdict:
        "Dragons Exalted has lasting historical appeal as the English debut of the Dragon type, supported by distinctive Full Arts and four memorable Shiny Secret Rares. Its evolution families and recurring Dragonspiral Tower scenery offer rewarding projects for collectors with modest budgets. Completing the expansion requires substantially greater commitment, particularly for collectors seeking clean copies of Shiny Rayquaza and the most desirable Full Arts.",
      related_expansions: [
        {
          name: "Dragon Blast",
          reason:
            "One of the two principal Japanese source expansions, released on March 16, 2012. It contains the Full Art Giratina-EX, Mew-EX and Terrakion-EX, alongside Shiny Rayquaza and Reuniclus. Shiny Rayquaza collectors can compare Japanese 055/050 with English 128/124.",
        },
        {
          name: "Dragon Blade",
          reason:
            "The accompanying Japanese expansion contains Full Art Rayquaza-EX, Ho-Oh-EX and Registeel-EX, together with Shiny Serperior and Krookodile. Its Magmortar 008/050 retains the original illustration changed for the English release. Additional English cards came from the Japanese Garchomp and Hydreigon half decks.",
        },
        {
          name: "Dragon Vault",
          reason:
            "Released shortly after Dragons Exalted, this all-foil special expansion develops the Dragon theme further. Rayquaza 11/20 provides the green counterpart to the Shiny Secret Rare, while its Japanese source, Dragon Selection, predates both Japanese Dragon Blast and Dragon Blade.",
        },
        {
          name: "Black & White",
          reason:
            "The series' original expansion contains Serperior 6/114 and Reuniclus 57/114, the earlier versions of two Dragons Exalted Secret Rares. Collecting both printings illustrates how the era revisited established cards through new Shiny artwork.",
        },
      ],
      sources: [
        {
          title: "Pokémon – Dragons Exalted Official Card Checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/bw6_web_cardlist_en.pdf",
        },
        {
          title: "Pokémon – Dragons Exalted Complete Card-Dex",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/bw_dragons_exalted.pdf",
        },
        {
          title:
            "Pokémon Card Game Japan – Original Dragon Blade Magmortar Artwork",
          url: "https://www.pokemon-card.com/card-search/details.php/card/27915",
        },
        {
          title:
            "Bulbapedia – Dragons Exalted Release History, Japanese Set Lists and Variants",
          url: "https://bulbapedia.bulbagarden.net/wiki/Dragons_Exalted_(TCG)",
        },
      ],
      errors: null,
    },
    cardCount: 128,
    era: "Black & White",
    releaseYear: 2012,
  },
  "e-Reader Sample Cards": {
    collector_guide: {
      set_snapshot: {
        name: "e-Reader Sample Cards",
        series: "e-Card",
        release_date: null,
        main_set_count: 10,
        secret_rare_count: 0,
        total_card_count: 10,
        master_set_count: null,
        key_features: [
          "New York Pokémon Center",
          "Sample Markings",
          "Japanese Card Backs",
          "Alternate English Translations",
          "e-Reader Dot Codes",
        ],
        summary: [
          "The e-Reader Sample Cards are ten English demonstration cards produced for an August 2002 press event at the Pokémon Center in New York. Created by Media Factory in Japan ahead of the English Expedition expansion, they preserve an unusual combination of English text, Japanese card backs and distinctive Sample markings.",
          "Each card carries a number ending in /093, although the documented collection contains just ten cards and no secret rares. Their scannable Dot Codes showcased the Game Boy Advance e-Reader, connecting the Pokémon TCG with electronic minigames, animations and interactive features. Their restricted distribution makes them particularly significant examples of Pokémon card development history.",
        ],
        expansion_type: "Promotional Set",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "An alternative English edition",
          description:
            "Media Factory produced these demonstration cards in Japan before Wizards of the Coast released Expedition in English. Differences in attack names, rules wording and numbering provide collectors with an opportunity to compare two English interpretations of the same Japanese cards.",
        },
        {
          title: "A distinctive cross-regional design",
          description:
            "English card faces are paired with Japanese Pokémon card backs. The word Sample occupies the usual expansion-symbol position in the lower-right corner, while the e-Reader identifiers begin with M. These combined characteristics distinguish the New York cards from several other contemporary demonstration releases.",
        },
        {
          title: "Numbering tied to electronic functionality",
          description:
            "The collector numbers correspond to the numerical component of each card's e-Reader identifier. This explains why ten cards occupy scattered positions between 002/093 and 088/093. The denominator can easily mislead collectors into searching for dozens of additional cards.",
        },
        {
          title: "A physical demonstration of digital collecting",
          description:
            "The enlarged left and bottom borders accommodate machine-readable Dot Codes. The short strip carries Pokémon and card information, while the long strip can contain application data. Some applications require multiple cards, giving collectors a reason to assemble groups based on their shared electronic functionality.",
        },
      ],
      key_chase_cards: [
        {
          name: "Pikachu",
          number: "016/093",
          description:
            "Atsuko Nishida depicts Pikachu crouching among sunlit grass and flowers beneath a blue sky. The familiar artwork also appears on Expedition 124/165, making the Sample marking, Japanese back and M-16-# identifier especially rewarding comparison points. Its appeal spans Pikachu specialists, prototype collectors and enthusiasts of early Nintendo hardware.",
        },
        {
          name: "Pichu",
          number: "083/093",
          description:
            "Nishida's joyful illustration of Pichu surrounded by floating flowers appears across several distinct demonstration and retail printings. The New York version features the attack Power Patch, subsequently translated as Energy Patch in Expedition. Its unusually extensive printing history makes it an excellent centerpiece for a collection exploring production differences.",
        },
        {
          name: "Machamp",
          number: "088/093",
          description:
            "Shin-ichi Yoshida's imposing four-armed Machamp completes the collection's only full three-stage evolutionary family. Its Poké-Power Flatten and attack Super Iron Fist became Terraforming and Iron Fist in Expedition. Few cards illustrate the differences between the two English translations so clearly.",
        },
      ],
      hidden_gems: [
        {
          name: "Chansey",
          number: "048/093",
          description:
            "Sumiyoshi Kizuki's illustration places Chansey beside a bandaged stuffed animal and a first-aid box. Look closely at All-out Tackle and you'll find the word 'does' misspelled as 'dose'. Expedition 72/165 also replaces the sample's attack names Recovery and All-out Tackle with Bind Wound and Dogpile, making this a particularly interesting card for translation and error collectors.",
        },
        {
          name: "Rapidash",
          number: "074/093",
          description:
            "Kagemaru Himeno's illustration blends Rapidash's flaming mane into a brightly colored landscape. Its corresponding e-Reader animation, Make A Dash!, shows Rapidash galloping across a field and records a changing maximum speed. The Sample card also uses Fire Tail where Expedition uses Flame Tail.",
        },
        {
          name: "Hoppip",
          number: "002/093",
          description:
            "Toshinao Aoki's geometric illustration gives Hoppip an unusually graphic appearance. Its connection to Pichu is particularly worthwhile for collectors. Their corresponding Expedition cards combine to unlock Hold Down Hoppip, a minigame in which Pichu must prevent five Hoppip from floating away.",
        },
      ],
      collecting_notes: {
        summary: [
          "The complete New York collection consists of Hoppip 002/093, Koffing 004/093, Pikachu 016/093, Gastly 019/093, Machop 021/093, Machoke 042/093, Chansey 048/093, Rapidash 074/093, Pichu 083/093 and Machamp 088/093.",
          "All ten documented cards are non-holographic. There are no additional secret rares or documented reverse-holographic versions within this release. A separate booster-based master set is inapplicable because the entire collection consists of demonstration cards.",
          "PSA's Set Registry recognizes all ten positions. Its current standings in December 2026 showed three complete collections among nine registered entries. This illustrates the challenge of completion, although registry participation cannot establish the original print run or surviving population.",
        ],
        variants: [
          "New York Sample cards feature English text, a Japanese back, a Sample marking in the lower-right corner, an M-series e-Reader identifier and a collector number ending in /093.",
          "The separate E3 2002 demonstration versions of Pichu and Hoppip also have Japanese backs, but carry Expedition numbers 58/165 and 112/165 respectively.",
          "Store demonstration versions of Pichu and Hoppip have English backs and factory-punched holes for attachment to display equipment. These belong to a separate promotional distribution.",
          "Standard English Expedition cards use B-series identifiers and conventional English backs. Their holographic and reverse-holographic printings fall outside the New York Sample checklist.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Exceptionally difficult. The collection's restricted distribution and extremely limited supply outweigh its modest ten-card checklist. Ungraded examples present an additional challenge because many documented surviving cards have already been professionally graded. Original production quantities remain unconfirmed. Request clear photographs of both sides, the printed collector number and the e-Reader identifier before purchasing.",
        suggested_goals: [
          {
            title: "Build an Expedition comparison pair",
            description:
              "Acquire one New York Sample card alongside its standard Expedition equivalent. Chansey is especially rewarding because both attack names changed between editions. Flexibility over which Sample card to acquire improves the chances of completing this goal, although obtaining any genuine ungraded example remains exceptionally difficult.",
            difficulty: 90,
          },
          {
            title: "Reunite Pichu and Hoppip",
            description:
              "Collect Pichu 083/093 and Hoppip 002/093 to represent the Hold Down Hoppip minigame. Their shared demonstration history gives the pair a strong historical connection. Finding both specific Sample printings substantially increases the challenge over acquiring a single representative card.",
            difficulty: 96,
          },
          {
            title: "Complete the Machop evolutionary family",
            description:
              "Assemble Machop 021/093, Machoke 042/093 and Machamp 088/093. All three feature artwork by Shin-ichi Yoshida and correspond to the Machop At Work minigame. Securing three specific demonstration cards leaves little flexibility when examples become available.",
            difficulty: 98,
          },
          {
            title: "Complete the ten-card New York collection",
            description:
              "Acquire every documented /093 Sample card. This preserves the complete demonstration selection, including both evolutionary connections and independent electronic applications. The combination of restricted distribution, scarce ungraded material and competition for Pikachu and Pichu places this goal at the extreme end of Pokémon collecting.",
            difficulty: 100,
          },
        ],
        product_notes:
          "The New York cards were produced for a press demonstration and had no conventional retail booster release. The similarly named five-card Sample Pack bundled with the North American e-Reader contains standard Expedition versions of Machop, Machoke and Machamp alongside two non-Pokémon cards. Opening that product will not yield the New York /093 cards.",
      },
      interesting_trivia: [
        {
          title: "A musical connection between three unlikely Pokémon",
          description:
            "The corresponding Expedition cards for Gastly, Pikachu and Koffing contribute different components to the Melody Box application. Gastly supplies music, Pikachu supplies sound effects and Koffing supplies a yellow-square background pattern.",
        },
        {
          title: "Chansey can replace a physical coin",
          description:
            "Chansey's e-Reader application is a digital coin flipper featuring a Chansey-themed coin. It provides an unusually direct connection between the electronic accessory and everyday tabletop gameplay.",
        },
        {
          title: "The Japanese hardware connection",
          description:
            "Nintendo originally sold its Japanese Card e Reader on December 1, 2001, with a ten-card Pokémon Application Pack. The New York demonstration selection mirrored those ten Pokémon, explaining the otherwise unusual combination of species.",
        },
        {
          title: "Three different numbers for the same Pichu artwork",
          description:
            "The Japanese non-holographic Base Expansion Pack Pichu is numbered 082/128, the New York Sample is 083/093 and the English non-holographic Expedition version is 58/165. Displaying them together reveals how substantially the numbering changed between releases.",
        },
      ],
      collector_verdict:
        "The e-Reader Sample Cards offer exceptional historical interest for collectors of prototypes, regional printing differences and Nintendo hardware memorabilia. Their greatest strength is the opportunity to examine how familiar Expedition cards changed during development. The scarcity of authentic examples makes completion impractical for most collectors, while standard Expedition and Japanese Base Expansion Pack singles provide accessible ways to appreciate the same illustrations and electronic features.",
      related_expansions: [
        {
          name: "Expedition Base Set",
          reason:
            "The direct English retail counterpart, released in September 2002. All ten Sample Pokémon appear with corresponding artwork, allowing collectors to compare numbering, attack translations, card backs and electronic identifiers.",
        },
        {
          name: "Base Expansion Pack",
          reason:
            "The original Japanese e-Card expansion, released in December 2001. Its cards provide the closest comparison with the Japanese source material used to produce the English demonstration collection.",
        },
        {
          name: "Aquapolis",
          reason:
            "The second English e-Card expansion continued the use of scannable Dot Codes and expanded the range of cards compatible with interactive applications such as Melody Box.",
        },
        {
          name: "Skyridge",
          reason:
            "The final English e-Card expansion continued the interactive design demonstrated by the Sample cards. Together with Expedition and Aquapolis, it provides a complete view of the Wizards of the Coast e-Card era.",
        },
      ],
      sources: [
        {
          title: "PSA Set Registry – 2002 Pokémon E-Card Sample",
          url: "https://www.psacard.com/psasetregistry/tcg/pokemon-sets/2002-pokemon-e-card-sample/17173",
        },
        {
          title: "PSA Set Registry – Sample Card Image Gallery",
          url: "https://www.psacard.com/psasetregistry/tcg/pokemon-sets/2002-pokemon-e-card-sample/imagegallery/340471",
        },
        {
          title: "Nintendo – Original Card e Reader and Application Pack",
          url: "https://www.nintendo.co.jp/n08/hardware/card_e/index.html",
        },
        {
          title: "Bulbapedia – Sample Set History and Card Checklists",
          url: "https://bulbapedia.bulbagarden.net/wiki/Sample_Set_(TCG)",
        },
      ],
      errors: [
        {
          title: "Exact demonstration date unverified",
          description:
            "The New York press event is documented as taking place in August 2002. Some commercial databases assign specific release dates, but an exact day could not be reliably established. The release_date field is therefore null.",
        },
      ],
    },
    era: "e-Card",
    releaseYear: 2002,
  },
  "Emerging Powers": {
    collector_guide: {
      set_snapshot: {
        name: "Emerging Powers",
        series: "Black & White",
        release_date: "2011-08-31",
        main_set_count: 98,
        secret_rare_count: 0,
        total_card_count: 98,
        master_set_count: 194,
        key_features: [
          "Unova Pokémon",
          "Full Art Legendaries",
          "Swords of Justice",
          "Energy Symbol Reverse Holos",
          "Pokémon TCG Online",
        ],
        summary: [
          "Emerging Powers is the second English expansion of the Black & White Series, dedicated entirely to Pokémon introduced in Unova. It marked the English TCG debut of five Legendary Pokémon, including Cobalion, Terrakion and Virizion, while continuing the original generation of Full Art cards introduced by its predecessor.",
          "Released on August 31, 2011, the expansion contains 98 numbered cards, including two Full Art Ultra Rares and no secret rares. Its most enduring design contribution was a redesigned reverse holofoil pattern incorporating Pokémon type symbols, giving even ordinary commons a distinctive collectible finish.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The introduction of patterned reverse holos",
          description:
            "Emerging Powers replaced the preceding expansion's plain reflective finish with repeating Energy symbols corresponding to each Pokémon's type. Trainer cards received a Poké Ball pattern. This established a recognizable visual identity for subsequent Black & White reverse holos and makes the expansion particularly rewarding to collect by type.",
        },
        {
          title: "An English expansion without a direct Japanese equivalent",
          description:
            "The checklist combines cards omitted from the English Black & White expansion with material from Japan's three Battle Strength Decks. This explains the unusually frequent repetition of Pokémon species. The 91 Pokémon cards represent just 70 distinct species, giving collectors numerous opportunities to compare different illustrations and card designs.",
        },
        {
          title: "The original Swords of Justice trio",
          description:
            "Virizion, Terrakion and Cobalion made their English TCG debuts as matching holographic rares illustrated by 5ban Graphics. All three share the 100-damage Sacred Sword attack and its restriction against consecutive use. Their coordinated design reflects their origins as the featured Pokémon of three separate Japanese decks.",
        },
        {
          title: "A turning point for digital collecting",
          description:
            "Emerging Powers established the inclusion of redemption codes across booster packs and theme decks for Pokémon TCG Online. The expansion helped connect physical collecting with digital deck building, making its original packaging and code cards interesting historical artifacts of the transition.",
        },
      ],
      key_chase_cards: [
        {
          name: "Thundurus",
          number: "97/98",
          description:
            "5ban Graphics frames Thundurus with a looping, spiked tail against vivid yellow lightning. The contrast between its blue body and the electrically charged background makes this one of the expansion's most striking illustrations. It also represents Thundurus's first English Full Art appearance, retaining the Charge and Disaster Volt attacks of its regular holo counterpart.",
        },
        {
          name: "Tornadus",
          number: "98/98",
          description:
            "The final numbered card depicts Tornadus with folded arms, its purple tail curling across a stormy silver background. Its composition mirrors Thundurus, making the two especially effective displayed together. The Colorless Energy requirements of its attacks also made it unusually flexible for deck building during its competitive era.",
        },
        {
          name: "Zoroark",
          number: "67/98",
          description:
            "Shin Nagasawa captures Zoroark crouched in an aggressive stance, with its flowing red mane cutting across a pale background. The horizontal holofoil complements the movement in the illustration. Nagasawa also illustrated the preceding Zorua card, creating a particularly appealing two-card evolution display.",
        },
        {
          name: "Gothitelle",
          number: "47/98",
          description:
            "Kagemaru Himeno surrounds Gothitelle with luminous pink and purple light, echoing its astronomical Pokédex lore. Its Magic Room Ability prevented opponents from playing Item cards while Gothitelle was Active. Three copies featured in Edmund Kuras's 2013 US Nationals-winning Accelgor deck, giving this holo genuine competitive heritage.",
        },
      ],
      hidden_gems: [
        {
          name: "Cubchoo",
          number: "29/98",
          description:
            "Kanako Eo's softly textured illustration places Cubchoo among yellow flowers emerging through snow. Compare it with sui's warmer, sunlit interpretation on 28/98. The two consecutive commons share the same HP and seated pose, yet their contrasting environments and illustration styles give them distinctly different personalities.",
        },
        {
          name: "Basculin",
          number: "25/98",
          description:
            "Akira Komayama depicts Basculin bursting through the water in bright daylight. Curiously, both this card and 24/98 depict the Red-Striped Form despite their Pokédex entries discussing red and blue Basculin. The two illustrations originated from different Japanese products, making them an interesting example of how the English checklist was assembled.",
        },
        {
          name: "Joltik",
          number: "33/98",
          description:
            "Kagemaru Himeno uses large leaves, tiny white flowers and a garden fence to communicate Joltik's miniature scale. The oversized blue eyes and warm yellow coloring stand out against the greenery. Himeno also illustrated Galvantula at 34/98, making this an accessible, artist-matched evolution pair.",
        },
        {
          name: "Simisage",
          number: "2/98",
          description:
            "Illustrated by match, this Grass-type Pokémon has an attack called Fire's Power that benefits from Fire Energy. It forms a deliberate cycle with Simisear's Water's Power and Simipour's Grass' Power. Collecting all three reveals a coordinated mechanical theme that is easy to miss when viewing the cards individually.",
        },
      ],
      collecting_notes: {
        summary: [
          "The standard checklist contains 34 commons, 31 uncommons, 21 non-holographic rares, 10 holographic rares and two Full Art Ultra Rares. With no secret rares or separately numbered subsets, the main set and complete numbered set both contain 98 cards.",
          "A booster-only master set contains 194 cards. Add the 96 eligible reverse holos to the standard checklist. The two Full Arts have no reverse holo counterparts. A complete master set fits into 22 nine-pocket binder pages.",
        ],
        variants: [
          "Standard holographic rares have foil within the illustration window. Their reverse holo counterparts instead feature reflective type symbols across the surrounding card surface.",
          "Cards 1/98 through 96/98 are available as reverse holos, including all seven Trainer cards. Trainer reverses use repeating Poké Ball symbols.",
          "Thundurus 97/98 and Tornadus 98/98 are separately numbered Full Art cards. Their regular holo versions are 35/98 and 89/98 respectively, each also available in reverse holo.",
          "Cracked Ice holos of Scolipede 40/98 and Krookodile 62/98 came from the Toxic Tricks and Power Play theme decks respectively. These exclusive finishes fall outside the booster master set.",
          "Additional promotional variants include stamped prerelease and Staff copies of Gigalith 53/98, crosshatch holo Unfezant 82/98 and Pokémon Catcher 95/98. These belong in an expanded variant collection.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Moderate for the numbered set and considerably more demanding for the master set. The absence of secret rares keeps the upper end of the checklist manageable. Completing all 96 reverse holos requires substantially more individual purchases, particularly when seeking consistently clean foil surfaces. Check photographs for scratches, edge whitening and the correct holo pattern before purchasing.",
        suggested_goals: [
          {
            title: "Unova's elemental monkeys",
            description:
              "Collect Pansage, Simisage, Pansear, Simisear, Panpour and Simipour at numbers 1, 2, 18, 19, 22 and 23. Their coordinated attacks make the six-card group especially satisfying. Three commons and three ordinary rares keep acquisition costs and sourcing difficulty low.",
            difficulty: 8,
          },
          {
            title: "The five Legendary debuts",
            description:
              "Collect the regular holos of Virizion, Thundurus, Terrakion, Cobalion and Tornadus at numbers 17, 35, 63, 77 and 89. These five cards capture the expansion's central theme without requiring either Full Art. Finding five clean, matching holos introduces a modest condition challenge.",
            difficulty: 16,
          },
          {
            title: "A nine-pocket Legendary showcase",
            description:
              "Place the three Sacred Sword holos across the first row, followed by Thundurus and Tornadus in their regular holo, reverse holo and Full Art versions on separate rows. This creates a complete nine-card display covering the expansion's principal foil treatments. Both Ultra Rares and two specific reverse holos account for most of the difficulty.",
            difficulty: 29,
          },
          {
            title: "Complete the numbered expansion",
            description:
              "Acquire all 98 standard cards, including both Full Arts. The relatively small checklist and absence of secret rares make this a realistic early Black & White completion project. The primary obstacles are the two Ultra Rares, ten holos and locating the remaining older singles efficiently.",
            difficulty: 39,
          },
          {
            title: "Complete the booster master set",
            description:
              "Collect all 194 standard and reverse holo printings. This captures the full introduction of the patterned reverse finish across every represented type. The additional 96 foils nearly double the checklist, and sourcing individual reverse commons in consistent condition can take longer than acquiring the headline cards.",
            difficulty: 63,
          },
        ],
        product_notes:
          "Emerging Powers received a conventional booster release with four wrapper designs featuring Tornadus, Cobalion, Braviary and Darmanitan. The accompanying Power Play and Toxic Tricks theme decks featured Krookodile and Scolipede. The original launch announcement guaranteed a foil card in each booster but supplied no rarity-specific pull rates.",
      },
      interesting_trivia: [
        {
          title:
            "Two Japanese secret-numbered cards became ordinary numbered Ultra Rares",
          description:
            "Tornadus and Thundurus were both numbered 054/053 in Japan, appearing in Black Collection and White Collection respectively. Their English equivalents occupy 98/98 and 97/98, explaining how Emerging Powers contains two Full Arts yet officially has zero secret rares.",
        },
        {
          title: "Pokémon Catcher preserves its original, stronger effect",
          description:
            "Pokémon Catcher 95/98 originally allowed players to bring an opposing Benched Pokémon into the Active Spot without a coin flip. An official 2013 erratum introduced the requirement to flip heads. The original printed wording makes this uncommon a tangible record of a significant competitive rule change.",
        },
        {
          title: "A missing Legendary mirrors the video games",
          description:
            "Tornadus roamed exclusively in Pokémon Black and Thundurus in Pokémon White. Bringing both together allowed players to encounter Landorus at the Abundant Shrine. Emerging Powers reunites the roaming pair, while Landorus arrived in the following English expansion, Noble Victories.",
        },
        {
          title: "Three different Japanese cards shared the same number",
          description:
            "The Japanese versions of Virizion, Terrakion and Cobalion each occupied position 013/014 in their respective Battle Strength Decks. Their matching numbers, illustrator and Sacred Sword attack make the Japanese originals a particularly cohesive companion collection.",
        },
      ],
      collector_verdict:
        "Emerging Powers is especially rewarding for Unova enthusiasts, early Full Art collectors and anyone interested in the evolution of Pokémon card finishes. Its compact checklist and two Ultra Rares make numbered completion approachable, although collectors seeking a broad selection of premium illustrations may find its upper rarity range limited. The patterned reverse holos provide the expansion's greatest depth for dedicated completionists.",
      related_expansions: [
        {
          name: "Black & White",
          reason:
            "The preceding English expansion introduced Full Art Pokémon through Reshiram 113/114 and Zekrom 114/114. Combining those cards with the Emerging Powers pair creates a four-card showcase of the earliest English Black & White Full Arts.",
        },
        {
          name: "Black Collection",
          reason:
            "This Japanese source expansion contains the original regular and Full Art Tornadus cards at 047/053 and 054/053. It also supplied additional cards distributed between the first two English Black & White expansions.",
        },
        {
          name: "White Collection",
          reason:
            "The Japanese counterpart to Black Collection contains Thundurus at 019/053 and 054/053. Collecting both Japanese expansions' Full Arts alongside their English equivalents highlights the regional differences in numbering and distribution.",
        },
        {
          name: "Noble Victories",
          reason:
            "The immediate English successor completes the original Forces of Nature trio with Landorus 74/101 and introduces Full Art versions of Virizion 97/101, Terrakion 99/101 and Cobalion 100/101. These are natural upgrades to the Legendary holo collection established in Emerging Powers.",
        },
      ],
      sources: [
        {
          title: "Pokémon — Emerging Powers Official Card Checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/bw2_web_cardlist_en.pdf",
        },
        {
          title: "Pokémon — Emerging Powers Official Card-Dex",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/bw_emerging_powers.pdf",
        },
        {
          title: "Pokémon — Official Trading Card Game Errata",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/tcg_errata.pdf",
        },
        {
          title:
            "The Pokémon Company — Emerging Powers Launch Announcement (PocketMonsters.net Archive)",
          url: "https://pocketmonsters.net/index.php/news/1096",
        },
      ],
      errors: null,
    },
    cardCount: 98,
    era: "Black & White",
    releaseYear: 2011,
  },
  "EX Battle Stadium": {
    collector_guide: {
      set_snapshot: {
        name: "EX Battle Stadium",
        series: "EX Series",
        release_date: "2004-10-18",
        main_set_count: null,
        secret_rare_count: 0,
        total_card_count: 48,
        master_set_count: null,
        key_features: [
          "Blaziken & Gardevoir",
          "No e-Reader Variants",
          "Exclusive Non-Holos",
          "2-on-2 Battles",
          "Sideboard Kits",
        ],
        summary: [
          "EX Battle Stadium captures a transitional moment in the Pokémon TCG, bringing together cards from the first six EX Series expansions in two ready-to-play decks built around Blaziken and Gardevoir. Its greatest distinction for collectors is the reprinting of early EX cards without their original e-Reader markings.",
          "Released on October 18, 2004, the kit contains 160 cards across two 60-card decks and four 10-card sideboards, representing 48 distinct numbered cards. Both featured Pokémon appear in holographic and non-holographic finishes. The sideboards introduce deck customization and support the era's distinctive 2-on-2 Battle format.",
        ],
        expansion_type: "Theme Deck Kit",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The transition away from e-Reader cards",
          description:
            "Cards originating from EX Ruby & Sapphire, EX Sandstorm and EX Dragon retain their original artwork, expansion symbols and collector numbers while adopting the newer card layout without the e-Reader dot-code strip or e logo. These parallel printings document a significant design transition and give collectors an additional version of familiar early EX artwork to pursue.",
        },
        {
          title: "A historical introduction to deck customization",
          description:
            "Each deck came with two dedicated sideboards, one for competitive improvements and another for 2-on-2 Battles. The accompanying strategy guide explained how to incorporate these cards. Preserving the original sideboard configurations offers an unusually complete picture of how Pokémon taught intermediate deck building in 2004.",
        },
        {
          title: "Two Active Pokémon per player",
          description:
            "The 2-on-2 format allowed each player to have two Active Pokémon simultaneously. Card text affecting each Active or Defending Pokémon gained additional significance, making the kit a particularly rewarding collection for enthusiasts interested in discontinued play formats and their influence on early EX card design.",
        },
      ],
      key_chase_cards: [
        {
          name: "Gardevoir",
          number: "7/109",
          description:
            "Ken Sugimori's flowing Gardevoir stands against a green landscape surrounded by streaks of psychic energy. The illustration comes from Gardevoir's debut English expansion, while the Battle Stadium editions offer both holo and non-holo treatments without the e-Reader logo. Its Psy Shadow Poké-Power also established an early connection between Gardevoir, Psychic Energy acceleration and self-inflicted damage.",
        },
        {
          name: "Blaziken",
          number: "3/109",
          description:
            "Kouki Saitou depicts Blaziken with clenched fists and flaring wrists against a warm sunset. Its Firestarter Poké-Power recycled discarded Fire Energy onto Benched Pokémon, a mechanic central to successful competitive decks in 2004. The two Battle Stadium finishes combine that competitive heritage with a distinctive printing variation.",
        },
        {
          name: "Espeon",
          number: "16/100",
          description:
            "Mitsuhiro Arita uses golden backlighting and a restrained purple silhouette to emphasize Espeon's association with sunlight. Originally an EX Sandstorm rare, this version removes the e-Reader strip while preserving the composition. It is a particularly appealing discovery for Eeveelution collectors assembling every English printing of the species.",
        },
      ],
      hidden_gems: [
        {
          name: "Numel",
          number: "69/97",
          description:
            "Yuka Morii's distinctive clay model stands on vibrant green moss, giving this common a tactile quality rarely found in conventional illustrations. The kit also contains Ken Sugimori's Numel 61/109, making the two cards an excellent miniature collection comparing different artistic interpretations of the same Pokémon.",
        },
        {
          name: "Dunsparce",
          number: "60/100",
          description:
            "Mitsuhiro Arita's unassuming common was an exceptionally useful setup card. Strike and Run could fill the Bench with up to three Basic Pokémon for a single Energy and then move Dunsparce to safety. Its appearance in the Gardevoir sideboard connects this inexpensive-looking card to the competitive history of the early EX era.",
        },
        {
          name: "Xatu",
          number: "55/100",
          description:
            "Midori Harada's Xatu illustrates the purpose of the 2-on-2 sideboards particularly well. Healing Wind removes a damage counter from each of your Active Pokémon, potentially doubling its healing benefit in that format. It also complements Gardevoir's Psy Shadow, which places damage counters on Pokémon receiving Energy.",
        },
        {
          name: "Wally's Training",
          number: "89/100",
          description:
            "A fitting companion to the Gardevoir evolutionary line, this Ken Sugimori Supporter recalls Wally's relationship with Ralts in Pokémon Ruby and Sapphire. Its effect searches for an Evolution card and immediately evolves an Active Pokémon, giving the character's inclusion in the Gardevoir deck a meaningful mechanical connection.",
        },
      ],
      collecting_notes: {
        summary: [
          "The original box contains 160 physical cards, including duplicates and Basic Energy. Removing duplicates by expansion and collector number leaves 48 distinct cards. Collecting both finishes of Blaziken and Gardevoir brings the practical one-of-each printing checklist to 50 cards.",
          "EX Battle Stadium has no independent numbering sequence. Its cards retain their original expansion numbers, and the additional finishes are product-specific variants. A conventional booster-based master set count therefore does not apply.",
          "The two main decks collectively contain 30 distinct numbered cards. The four sideboards contribute another 18, meaning collectors who acquire both decks without their sideboards are still missing over a third of the distinct checklist.",
        ],
        variants: [
          "Blaziken 3/109 and Gardevoir 7/109 each appear in both holofoil and non-holofoil finishes without the original e-Reader logo.",
          "For English reprints from EX Ruby & Sapphire, EX Sandstorm and EX Dragon, examine the lower border for the absence of the e-Reader strip or logo. The relevant Battle Stadium printings carry a 2004 copyright date.",
          "Original expansion numbers and symbols remain intact. A matching collector number alone cannot establish that a card is the desired Battle Stadium printing.",
          "The kit contains no dedicated reverse-holo parallel collection. Reverse holos from the original expansions belong to their respective expansion checklists.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Moderate for a complete printing collection and considerably more demanding for an accurate reconstruction of the original product. Distribution was fixed, eliminating randomized pull difficulty. The main challenge is locating correctly identified reprints, particularly when sellers use original expansion photographs or omit the lower border from their listings.",
        suggested_goals: [
          {
            title: "Two interpretations of Numel",
            description:
              "Collect Yuka Morii's Numel 69/97 and Ken Sugimori's Numel 61/109 in their no-e-Reader versions. Both are commons originally supplied in multiples, keeping acquisition difficulty relatively low. Confirming the correct printing adds a small identification challenge.",
            difficulty: 14,
          },
          {
            title: "The four flagship printings",
            description:
              "Acquire the holo and non-holo versions of both Blaziken and Gardevoir. These four cards capture the product's identity and most distinctive finish variations. Their limited original distribution and the popularity of both Pokémon make this more demanding than an ordinary four-card collection.",
            difficulty: 35,
          },
          {
            title: "Complete 50-card printing collection",
            description:
              "Collect one example of all 48 numbered cards plus the additional Blaziken and Gardevoir finishes. The modest checklist keeps the goal manageable, although identifying obscure Trainer, Energy and common-card variants requires careful inspection and potentially several separate purchases.",
            difficulty: 52,
          },
          {
            title: "Reconstruct the original 160-card kit",
            description:
              "Rebuild both 60-card decks and all four sideboards in their original quantities and finishes. This preserves the historical play experience and requires multiple correctly printed copies of cards such as Eevee, Torchic and Ralts. Matching every duplicate substantially increases sourcing and verification work.",
            difficulty: 68,
          },
        ],
        product_notes:
          "The original two-player package included a 16-page strategy guide, playmat, damage and Special Condition counters, and a Blissey coin. On July 13, 2005, the decks and their respective sideboards were released separately as EX Master Trainer Decks. These provide another legitimate source of the card printings, although their accessories differ from the original combined package.",
      },
      interesting_trivia: [
        {
          title: "Two versions of Numel in one box",
          description:
            "The Blaziken deck contains four copies of Numel 69/97 from EX Dragon, while its 2-on-2 sideboard contains four copies of Numel 61/109 from EX Ruby & Sapphire. The latter's Burn Off attack can Burn each Defending Pokémon, explaining its suitability for the alternate format.",
        },
        {
          title: "An EX product without Pokémon-ex",
          description:
            "Despite its name, none of the 160 cards are Pokémon-ex. EX identifies the product's historical series, and both featured Stage 2 Pokémon are regular Pokémon cards.",
        },
        {
          title: "A common with World Championships credentials",
          description:
            "Dunsparce 60/100 also appeared as a four-copy inclusion in Chris Fulop's Blaziken Tech deck from the 2004 World Championships. The championship commemorative printing has a silver border and special back, distinguishing it from the Battle Stadium version.",
        },
        {
          title: "A regional release without a Japanese equivalent",
          description:
            "EX Battle Stadium was released in English and European languages. Its featured Blaziken and Gardevoir artwork originally appeared in Japan's ADV Expansion Pack as 011/055 and 029/055 respectively, offering international collectors another way to trace the artwork's history.",
        },
      ],
      collector_verdict:
        "EX Battle Stadium is particularly rewarding for early EX specialists, species collectors and enthusiasts of historical printing variations. Its compact checklist offers a realistic route to completion, with the four flagship printings providing a satisfying smaller goal. Collectors primarily interested in exclusive illustrations or secret rares will find less variety, while those who appreciate card production history will find considerable depth in its subtle design differences.",
      related_expansions: [
        {
          name: "EX Ruby & Sapphire",
          reason:
            "The original English home of Blaziken 3/109 and Gardevoir 7/109. Comparing their original holographic cards with the Battle Stadium holo and non-holo versions creates a six-card display documenting the change in card design.",
        },
        {
          name: "EX Sandstorm",
          reason:
            "Provides Espeon, Eevee, Dunsparce, Xatu and several other cards reproduced without their original e-Reader strips. It offers especially strong crossover appeal for Eeveelution and competitive-history collectors.",
        },
        {
          name: "EX Dragon",
          reason:
            "Contributes several distinctive no-e-Reader reprints, including Yuka Morii's Numel, Combusken and TV Reporter. These are useful additions for collectors pursuing alternative printings of the original expansion.",
        },
        {
          name: "EX Power Keepers",
          reason:
            "Revisited both featured Pokémon with new illustrations. Masakazu Fukuda's Blaziken 5/108 and Midori Harada's Gardevoir 9/108 retain their recognizable Firestarter and Psy Shadow mechanics, creating a compelling comparison between the beginning and end of the EX Series.",
        },
      ],
      sources: [
        {
          title: "Pokémon TCG via Pojo — EX Battle Stadium Launch Fact Sheet",
          url: "https://www.pojo.com/nintenopromo/EX%20Battle%20Stadium%20--%20Fact%20Sheet.htm",
        },
        {
          title:
            "Bulbapedia — EX Battle Stadium Deck Lists and Release History",
          url: "https://bulbapedia.bulbagarden.net/wiki/EX_Battle_Stadium_(TCG)",
        },
        {
          title: "Pokémon — Official EX Ruby & Sapphire Card Database",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Ruby_and_Sapphire.pdf",
        },
        {
          title: "Pokémon — Official EX Sandstorm Card Database",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Sandstorm.pdf",
        },
      ],
      errors: null,
    },
    era: "EX",
    releaseYear: 2004,
  },
  "EX Crystal Guardians": {
    collector_guide: {
      set_snapshot: {
        name: "EX Crystal Guardians",
        series: "EX Series",
        release_date: "2006-08-30",
        main_set_count: 100,
        secret_rare_count: 0,
        total_card_count: 100,
        master_set_count: 188,
        key_features: [
          "Delta Species",
          "Dual-Type Pokémon",
          "Pokémon Gold Stars",
          "Pokémon-ex",
          "Stamped Reverse Holos",
          "Kanto and Hoenn Starters",
        ],
        summary: [
          "EX Crystal Guardians takes the EX Series beyond Holon to a remote island where mysterious crystals surround ordinary Pokémon and their unusually typed Delta Species counterparts. Its juxtaposition of familiar starters with unexpected elemental identities makes it particularly rewarding for collectors who enjoy comparing different interpretations of the same Pokémon.",
          "Released on August 30, 2006, the fourteenth EX Series expansion contains 100 numbered cards, including 12 Delta Species Pokémon, 10 Pokémon-ex and two Gold Stars. It has no secret rares and marks the final expansion to feature dual-type Delta Species Pokémon, closing a distinctive chapter in Pokémon TCG design.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The end of dual-type Delta Species",
          description:
            "Delta Species Pokémon carried unconventional types identified by a δ symbol. Crystal Guardians features three dual-type examples combining Metal with Fighting, Lightning or Fire. The following expansion, EX Dragon Frontiers, continued the mechanic exclusively with single-type Pokémon, making this the final opportunity to collect newly introduced dual-type Delta Species within the original series.",
        },
        {
          title: "Two versions of familiar evolutionary families",
          description:
            "Charmander, Charmeleon, Treecko and Grovyle each appear in conventional and Delta Species forms. Their contrasting card colors, illustrations and attacks make the transformation particularly easy to appreciate side by side. Both versions could also evolve through the same family because the δ designation did not change a Pokémon's name.",
        },
        {
          title: "The first Delta Species Pokémon-ex",
          description:
            "Crystal Guardians introduced the combination of Delta Species and Pokémon-ex on a single card. Only one of its ten Pokémon-ex carries the δ designation. EX Dragon Frontiers subsequently expanded that experiment across ten Pokémon-ex, giving Crystal Guardians an important transitional role in the mechanic's development.",
        },
        {
          title: "Crystals that influence gameplay",
          description:
            "The island's crystals have tangible effects on the game. Cessation Crystal suppresses Poké-Powers and Poké-Bodies while its holder is Active, Crystal Shard changes a Pokémon's type to Colorless, and Crystal Beach restricts Special Energy cards that supply multiple Energy. These Trainers give the expansion's setting a mechanical identity and form a cohesive collecting theme.",
        },
      ],
      key_chase_cards: [
        {
          name: "Alakazam ☆",
          number: "99/100",
          description:
            "Masakazu Fukuda depicts Shiny Alakazam lunging forward, with a spoon extending beyond the illustration frame against a swirling green background. The dramatic perspective exemplifies the Gold Star treatment. Alakazam also appears as a Basic Pokémon, giving collectors a particularly unusual interpretation of the normally fully evolved Psychic type.",
        },
        {
          name: "Celebi ☆",
          number: "100/100",
          description:
            "Fukuda's pink Shiny Celebi glides across a dark, sparkling background, its outstretched wing breaking the illustration frame. The contrasting colors give it a markedly different presence from its companion Gold Star. Its Time Travel Poké-Power can return Celebi to the deck instead of being Knocked Out, an especially fitting reference to its mythology.",
        },
        {
          name: "Charizard δ",
          number: "4/100",
          description:
            "Kouki Saitou retains Charizard's orange body and blazing tail while placing it on a Lightning/Metal card with the attacks and abilities to match. Peal of Thunder and Metal Burn reinforce the transformation. Its stamped reverse holo adds gold lettering and a prominent expansion logo, creating a distinctive parallel for Charizard specialists.",
        },
        {
          name: "Blastoise δ",
          number: "2/100",
          description:
            "Masakazu Fukuda surrounds Blastoise with colorful crystals and gives the familiar Water starter a Fighting/Metal identity. Its Shield Veil Poké-Body removes Weakness from the player's Active Pokémon. Displaying it beside the conventional Water-type Blastoise at 14/100 illustrates the expansion's central design idea particularly well.",
        },
        {
          name: "Sceptile ex δ",
          number: "96/100",
          description:
            "The first Delta Species Pokémon-ex combines a Psychic-type card design with Shizurow's vivid green depiction of Sceptile in motion. Its Extra Liquid Poké-Body restricts Pokémon-ex on both sides of the field. Completing the Psychic-type evolutionary line with Treecko and Grovyle gives this historically significant card additional context.",
        },
      ],
      hidden_gems: [
        {
          name: "Kingler δ",
          number: "22/100",
          description:
            "Masakazu Fukuda depicts Kingler gripping a large pink crystal above the water. Its Fire/Metal typing is already unexpected, but the artwork becomes more interesting alongside Prop-up Pinchers, an attack that doubles its damage when Kingler carries a Pokémon Tool. The illustration and mechanics complement each other unusually well.",
        },
        {
          name: "Sableye",
          number: "10/100",
          description:
            "Yukiko Baba places Sableye inside a shadowy cavern filled with multicolored gemstones. Its crystalline eyes echo the surrounding mineral formations, while its Excavate Poké-Power allows players to inspect and potentially discard the top card of their deck. Few illustrations capture the island's crystal theme so naturally.",
        },
        {
          name: "Krabby",
          number: "54/100",
          description:
            "Tomokazu Komiya's exaggerated perspective and textured rendering turn an ordinary beach scene into a memorable portrait, with Krabby raising its pincers above the surf. Pair it with Kingler δ to follow an evolution from Water to Fire/Metal while comparing two distinctly different illustration styles.",
        },
        {
          name: "Squirtle",
          number: "63/100",
          description:
            "Kouki Saitou's swimming Squirtle begins an entire evolutionary family illustrated by the same artist. Wartortle 42/100 and Blastoise 14/100 complete the sequence. All three illustrations also received championship-stamped promotional printings, giving this common card a connection to the organized-play history of the EX era.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set and complete numbered set both contain 100 cards. The rarity breakdown is 29 commons, 30 uncommons, 16 non-holo rares, 13 holo rares, 10 Pokémon-ex and two Gold Stars.",
          "The booster-pack master set contains 188 cards. Pokémon's official checklist confirms two versions of every numbered card from 1 through 88 and one version of each card from 89 through 100.",
          "The compact checklist understates the difficulty of completion. The two Gold Stars account for only 2% of the numbered set, yet obtaining them represents a major financial hurdle. Stamped reverse holos introduce another substantial challenge, particularly for popular starters and collectors seeking clean foil surfaces.",
        ],
        variants: [
          "Cards 1–13 have a regular holo and a stamped reverse holo. Check the illustration for the EX Crystal Guardians logo when distinguishing the two versions.",
          "Cards 14–88 have a standard non-holo printing and a stamped reverse holo, including Trainers and Double Rainbow Energy.",
          "Reverse holos feature foil within the illustration and an expansion logo in its lower-right corner. Rare and holo rare parallels also feature gold lettering for the Pokémon's name and HP.",
          "Cards 89–100 comprise ten Pokémon-ex and two Gold Stars. Each has only one booster-pack printing, with no reverse holo counterpart.",
          "Theme deck exclusives, prerelease cards and championship-stamped promotional versions are excluded from the 188-card master set.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Very high for the complete numbered set and exceptionally high for the master set. Most standard commons and uncommons are approachable as ungraded singles. The difficulty rises considerably with the leading Delta Species holos, Pokémon-ex and especially the two Gold Stars. For master-set collectors, finding 88 additional stamped cards in consistent condition requires sustained searching. Inspect foil scratches, edge whitening and surface creases before committing to expensive singles.",
        suggested_goals: [
          {
            title: "The three crystal Tools",
            description:
              "Collect Cessation Crystal 74/100, Crystal Shard 76/100 and Mysterious Shard 81/100. Takumi Akabane illustrated all three, creating a miniature gallery of the island's mysterious minerals. Their uncommon rarity and availability as ordinary non-holos make this an accessible starting point.",
            difficulty: 7,
          },
          {
            title: "A nine-pocket Delta Species introduction",
            description:
              "Surround Crystal Beach 75/100 with the eight Delta Species available as standard non-holos at numbers 15, 18, 19, 22, 26, 30, 49 and 68. The resulting page captures the island's setting and unusual Pokémon types. Five non-holo rares and two popular starter Pokémon add modest difficulty without requiring premium foils.",
            difficulty: 22,
          },
          {
            title: "All 12 Delta Species",
            description:
              "Collect one copy of every δ card at numbers 2, 4, 6, 15, 18, 19, 22, 26, 30, 49, 68 and 96. This covers every type transformation in the expansion, including its three dual-type Pokémon. Charizard, Blastoise and Sceptile ex make the final few acquisitions considerably more demanding than the small checklist suggests.",
            difficulty: 73,
          },
          {
            title: "The complete 100-card numbered set",
            description:
              "Obtain one standard printing of every numbered card. This preserves the original checklist and includes all ten Pokémon-ex and both Gold Stars. The cost and limited availability of desirable Gold Star copies make this a serious long-term project even for collectors comfortable buying played singles.",
            difficulty: 92,
          },
          {
            title: "The 188-card booster master set",
            description:
              "Add all 88 stamped reverse holos to the standard set. This documents the expansion's complete range of booster finishes and makes its distinctive foil treatments easy to compare. The Gold Stars, additional copies of Charizard and Blastoise, and the search for well-preserved stamped cards place this among the most demanding EX-era collecting goals.",
            difficulty: 97,
          },
        ],
        product_notes:
          "The expansion was distributed in nine-card booster packs featuring Charizard, Blaziken, Delcatty and Jirachi artwork. Three accompanying theme decks introduced additional finishes. Green Cyclone contains a holo Venusaur 28/100, Storm Surge a holo Blastoise 14/100, and Earth Shower a holo Swampert 27/100 and non-holo Dugtrio 5/100. Check these finishes carefully when purchasing singles for a booster-only collection.",
      },
      interesting_trivia: [
        {
          title: "One illustrator connects all eight cards",
          description:
            "Masakazu Fukuda illustrated both Gold Stars and six Delta Species cards at numbers 2, 6, 19, 22, 26 and 68. Together, these eight illustrations form his entire contribution to the expansion and span four different rarity categories.",
        },
        {
          title: "An evolutionary line climbed the championship circuit",
          description:
            "During the 2006–2007 competitive season, Squirtle 63/100 appeared with a City Championships stamp, Wartortle 42/100 with a State Championships stamp and Blastoise 14/100 with a National Championships stamp. Their progression mirrors the Pokémon's evolution and creates an unusually coherent promotional collection.",
        },
        {
          title: "The Gold Stars changed positions between languages",
          description:
            "Celebi ☆ and Alakazam ☆ were numbered 004/075 and 033/075 respectively in Japan's Miracle Crystal. The English expansion moved them together to the final two positions, reversing their relative order. Both English cards remain within the printed set total.",
        },
        {
          title: "A restriction shared by every Gold Star",
          description:
            "Decks could contain only one Pokémon ☆ in total, regardless of species. A player choosing between Alakazam and Celebi therefore had to commit to one of their very different abilities, even if both cards were available.",
        },
      ],
      collector_verdict:
        "EX Crystal Guardians is particularly rewarding for collectors who enjoy unusual typings, starter Pokémon and the distinctive stamped foils of the EX era. Its ordinary and Delta Species counterparts make themed binder pages accessible on a modest budget, while the Gold Stars and early Delta Species Pokémon-ex give experienced collectors substantial historical material to pursue. The principal limitation is the steep jump in acquisition difficulty between collecting representative cards and completing the expansion.",
      related_expansions: [
        {
          name: "Miracle Crystal",
          reason:
            "The 75-card Japanese source expansion contains the original Gold Stars and many of the defining Delta Species illustrations. The English checklist also incorporates cards from Japanese constructed starter decks, including Groudon ex and Kyogre ex. Collectors comparing both editions should account for these separate Japanese releases.",
        },
        {
          name: "EX Delta Species",
          reason:
            "The expansion that introduced Delta Species and established the Holon setting. Its Metal combinations, including Fire/Metal Flareon and Lightning/Metal Jolteon, provide natural companions to the final dual-type examples in Crystal Guardians.",
        },
        {
          name: "EX Holon Phantoms",
          reason:
            "The immediately preceding English expansion develops the Holon storyline and features a broader selection of unconventional Pokémon types. Its Fire-type Gyarados ☆ δ offers an especially interesting comparison with the conventionally typed Gold Stars in Crystal Guardians.",
        },
        {
          name: "EX Dragon Frontiers",
          reason:
            "The following expansion expands the Delta Species Pokémon-ex concept from one card to ten. Its Darkness-type Charizard ☆ δ also forms a striking companion to the Lightning/Metal Charizard in Crystal Guardians, illustrating how dramatically the same Pokémon could be reinterpreted within consecutive releases.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon — EX Crystal Guardians Official Checklist and Foil Variants",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/checklists/crystalguardians_checklist.pdf",
        },
        {
          title:
            "Pokémon — EX Crystal Guardians Card Text, Types and Illustrators",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Crystal_Guardians.pdf",
        },
        {
          title:
            "Pokémon Card Game — 25th Anniversary Japanese Release Chronicle",
          url: "https://www.pokemon-card.com/ex/25th/chronicle/",
        },
        {
          title: "Pokémon — EX Dragon Frontiers Delta Species Card Reference",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Dragon_Frontiers.pdf",
        },
      ],
      errors: null,
    },
    cardCount: 100,
    era: "EX",
    releaseYear: 2006,
  },
  "EX Delta Species": {
    collector_guide: {
      set_snapshot: {
        name: "EX Delta Species",
        series: "EX Series",
        release_date: "2005-10-31",
        main_set_count: 113,
        secret_rare_count: 1,
        total_card_count: 114,
        master_set_count: 221,
        key_features: [
          "Delta Species Debut",
          "Metal Dual Types",
          "Gold Stars",
          "Eeveelutions",
          "Yuka Morii's Ditto",
          "Stamped Reverse Holos",
          "Holon's Pokémon",
        ],
        summary: [
          "EX Delta Species is the eleventh expansion of the EX Series and the beginning of the Holon storyline. An experiment at Holon Research Tower exposed Pokémon to electromagnetic radiation, giving familiar species unexpected types. The resulting cards combine distinctive metallic designs with some of the era's most imaginative reinterpretations of established Pokémon.",
          "Released in English on October 31, 2005, the expansion contains 113 main-set cards and one secret rare. It introduced 35 Delta Species Pokémon and four Holon's Pokémon that double as Energy cards. Three Gold Stars, five Delta Species Eeveelutions and ten illustrated Ditto cards give collectors several compelling themes to pursue.",
        ],
        expansion_type: "Standard Expansion",
        subsets: [
          {
            name: "δ Delta Species Pokémon",
            card_count: 35,
          },
          {
            name: "Holon's Pokémon",
            card_count: 4,
          },
          {
            name: "Pokémon-ex",
            card_count: 3,
          },
          {
            name: "Pokémon ☆ (Gold Stars)",
            card_count: 3,
          },
        ],
      },
      what_defines_this_set: [
        {
          title: "The debut of Delta Species",
          description:
            "The δ designation introduced Pokémon with unusual types while preserving their evolutionary relationships. All 18 regular holo rares feature dual typing with Metal as their secondary type. Earlier evolutionary stages often appear as single types, allowing collectors to follow the transformation across entire evolution lines.",
        },
        {
          title: "A distinctive metallic visual identity",
          description:
            "Delta Species cards feature a δ designation beside the name, double-helix detailing around the illustration and redesigned evolution boxes. Regular holo rares apply reflective foil to the Pokémon and illustration border, while reverse holos shift the effect into the background. Collecting both finishes reveals noticeably different presentations of the same artwork.",
        },
        {
          title: "Holon's Pokémon and the Holon Engine",
          description:
            "Holon's Magnemite, Voltorb, Magneton and Electrode could function as Pokémon or Special Energy cards. The expansion also introduced Holon Transceiver and five searchable Holon Supporters, establishing a flexible package of cards that became influential in competitive EX-era decks.",
        },
        {
          title: "A collection within the collection",
          description:
            "Yuka Morii illustrated ten Ditto cards using her signature clay models. Nine depict Ditto impersonating other Pokémon, while one shows its natural form. Their shared Duplicate Poké-Power lets players exchange one Ditto for another, making the artwork and gameplay expressions of the same transformation theme.",
        },
      ],
      key_chase_cards: [
        {
          name: "Kyogre ☆",
          number: "112/113",
          description:
            "Masakazu Fukuda's magenta Shiny Kyogre stretches beyond the illustration frame against a sparkling aquatic background. Its dramatically different coloration, association with Pokémon Sapphire and natural pairing with Groudon make it a centerpiece for Hoenn and Gold Star collections.",
        },
        {
          name: "Groudon ☆",
          number: "111/113",
          description:
            "Fukuda depicts Shiny Groudon from a low perspective, with enormous claws projecting beyond the artwork border. Its olive-gold coloration and imposing composition complement Kyogre's fluid silhouette, recreating the rivalry between the mascots of Pokémon Ruby and Sapphire.",
        },
        {
          name: "Metagross ☆",
          number: "113/113",
          description:
            "The silver body and golden claws of Shiny Metagross make particularly effective use of the Gold Star treatment. It was the first Pokémon normally requiring evolution to receive a Gold Star card, appearing as a Basic Pokémon. Fukuda also illustrated Metagross δ 11/113, creating an exceptional same-artist comparison.",
        },
        {
          name: "Umbreon δ",
          number: "17/113",
          description:
            "Ryo Ueda places Umbreon against dark, receding architectural lines that emphasize its luminous rings and red eyes. The Darkness/Metal typing suits its appearance, while the stamped reverse holo adds gold lettering. Pairing it with Ueda's Espeon δ 4/113 creates a particularly cohesive display.",
        },
        {
          name: "Dragonite δ",
          number: "3/113",
          description:
            "Ryo Ueda surrounds Dragonite with vivid green light, emphasizing its unusual Lightning/Metal typing. Its Delta Charge Poké-Power recovered Lightning Energy from the discard pile, making it a central component of the competitive Metanite deck alongside Metagross δ. It appeals equally to character collectors and competitive-history enthusiasts.",
        },
      ],
      hidden_gems: [
        {
          name: "Ditto",
          number: "38/113",
          description:
            "Yuka Morii's clay Ditto impersonates Mr. Mime while retaining Ditto's unmistakable expression. Its Copy attack can imitate an opposing Pokémon's attack, adding another layer to the visual joke. It is one of the most conceptually complete cards in the ten-card Ditto group.",
        },
        {
          name: "Dratini δ",
          number: "66/113",
          description:
            "Mitsuhiro Arita depicts Dratini beneath an archway, with daylight reflected across the water. Pair it with his Dragonair δ 42/113, then compare both with Hajime Kusajima's Dratini 65/113 and Dragonair 41/113. Four relatively accessible cards provide two artists' interpretations of the same evolutionary stages.",
        },
        {
          name: "Snow-cloud Castform",
          number: "29/113",
          description:
            "Miki Tanaka's snow-covered landscape includes the distinctive research tower in the distance. Compare it with Rain Castform 26/113, Sunny Castform 31/113 and Castform 34/113. The four illustrations turn changing weather into a miniature visual tour of Holon.",
        },
        {
          name: "Illumise",
          number: "45/113",
          description:
            "Midori Harada illustrated both Illumise and Volbeat 56/113 in softly lit outdoor settings. Their Poké-Bodies depend on having the other Pokémon in play, with Illumise gaining protection against Pokémon with Dark in their names and Volbeat gaining protection against Pokémon-ex. The pair rewards collectors who read beyond the artwork.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set runs from 1/113 through 113/113. Azumarill 114/113 brings the complete numbered collection to 114 cards. The three Gold Stars are included within the main numbering, so even a main-set collection requires all three.",
          "There are 107 reverse holos. Counting every uniquely numbered card once and adding those reverses produces a 221-card master set, occupying 25 nine-pocket binder pages. A strictly booster-pack-only collection contains 220 cards because the numbered secret rare was distributed separately as a box topper.",
          "The named card groups are included within the standard numbering. Additional promotional stamps, event distributions and product-exclusive variants are excluded from the master-set total.",
        ],
        variants: [
          "Cards 1–18 have two foil treatments. Regular holos feature reflective Pokémon and borders. Reverse holos feature reflective illustration backgrounds, an EX Delta Species logo stamp and gold foil name and HP lettering.",
          "Cards 19–107 exist in regular non-holo and stamped reverse-holo versions. This includes Trainer cards and Special Energy cards.",
          "Cards 108–113 have one holo version each. The three Pokémon-ex and three Gold Stars have no corresponding reverse holos.",
          "Azumarill 114/113 is a separate numbered holo box topper. Azumarill δ 19/113 is a different card with different artwork, typing and attacks.",
          "Check the foil treatment as well as the stamp when buying Dratini 66/113 and Larvitar 73/113. Non-holo stamped versions were distributed through Scandinavian Donald Duck magazines and can be confused with booster reverses.",
          "Request angled photographs of holo surfaces before purchasing ungraded singles. The reflective borders and backgrounds can reveal scratches that are difficult to see in straight-on scans.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Very high. The three Gold Stars create a substantial acquisition barrier even for collectors seeking one copy of each numbered card. Dragonite, Umbreon, the other Eeveelutions and several additional holo rares add significant difficulty. Completing both finishes of all 107 eligible cards requires considerable patience, particularly when matching condition across the stamped holo rares.",
        suggested_goals: [
          {
            title: "The four seasons of Castform",
            description:
              "Collect the regular versions of 26/113, 29/113, 31/113 and 34/113. Three non-holo rares and one uncommon form a cohesive Miki Tanaka collection. The small card count and absence of premium foil requirements make this an accessible introduction.",
            difficulty: 14,
          },
          {
            title: "Holon's energy experiment",
            description:
              "Collect Holon's Electrode, Magneton, Magnemite and Voltorb alongside Holon Energy FF, GL and WP, Holon Research Tower and Holon Ruins. These nine cards fill one binder page and explain the expansion's setting and mechanics. Five non-holo rares provide a modest sourcing challenge.",
            difficulty: 23,
          },
          {
            title: "Yuka Morii's complete Ditto collection",
            description:
              "Collect cards 35–40 and 61–64 in their regular finishes. The nine disguises fit a single nine-pocket page, with the original Ditto serving as an introduction. All ten are commons or uncommons, although the two Pikachu disguises attract considerable independent collector demand.",
            difficulty: 46,
          },
          {
            title: "The nine-card Eevee showcase",
            description:
              "Place Eevee δ 68/113 at the center of a page surrounded by the five Delta Species Eeveelutions and Flareon ex, Jolteon ex and Vaporeon ex. Eight desirable holo cards make this an ambitious project despite its compact size, particularly when seeking clean Umbreon and Espeon copies.",
            difficulty: 76,
          },
          {
            title: "All 35 Delta Species Pokémon",
            description:
              "Collect one example of every card bearing the δ designation. This captures the expansion's defining innovation across Basic Pokémon, evolution lines and all 18 regular holo rares. Dragonite, Umbreon, Rayquaza and the remaining popular holos make completion demanding, even without Gold Stars.",
            difficulty: 82,
          },
          {
            title: "Complete numbered collection",
            description:
              "Acquire all 114 numbered cards, including the three Gold Stars and Azumarill box topper. The Gold Stars dominate the acquisition challenge, while the Pokémon-ex and desirable regular holos make the remaining checklist substantial even when accepting lightly played singles.",
            difficulty: 94,
          },
          {
            title: "Complete 221-card master set",
            description:
              "Add all 107 stamped reverse holos to the numbered collection. Sourcing desirable cards in both finishes, locating overlooked reverse-holo Trainers and Energy cards, and maintaining consistent condition across more than two hundred vintage singles make this an exceptionally difficult undertaking.",
            difficulty: 98,
          },
        ],
        product_notes:
          "EX Delta Species was a conventional booster expansion accompanied by the Breakthrough and Steeplechase theme decks. Azumarill 114/113 was distributed as a booster-box topper, so opening individual packs cannot complete the numbered checklist. The prerelease-stamped Metang 49/113 and convention-distributed Ditto cards are optional promotional additions.",
      },
      interesting_trivia: [
        {
          title: "All three Gold Stars share an attack",
          description:
            "Groudon, Kyogre and Metagross each have 90 HP and the attack Critical Collection. Each recovers Energy matching its own type according to the number of Prize cards the opponent has taken. All three were illustrated by Masakazu Fukuda.",
        },
        {
          title: "Two Pikachus hiding under one name",
          description:
            "Ditto 39/113 and 63/113 both impersonate Pikachu, but feature different photographs and attacks. The uncommon uses Thunderbolt, while the common uses Thundershock. The cards illustrate why checking collector numbers matters even when the character and illustrator match.",
        },
        {
          title: "A secret rare with a Japanese home-video connection",
          description:
            "Azumarill 114/113 originated as Japanese promotional card 077/PCG-P. It was distributed alongside Pichu Bros. with Japanese VHS and DVD releases of Pikachu's Summer Festival in June 2005.",
        },
        {
          title: "Delta Species could evolve normally",
          description:
            "The δ designation did not change a Pokémon's name for evolution purposes. Both the Metal-type Eevee 68/113 and Colorless-type Eevee 69/113 could evolve into the set's Delta Species Eeveelutions, despite their different appearances and types.",
        },
      ],
      collector_verdict:
        "EX Delta Species offers an unusually strong combination of experimental card design, character collecting and competitive history. Its clay Ditto illustrations, weather-themed Castform cards and alternative evolution lines provide rewarding projects at several budget levels. The three Gold Stars make full completion exceptionally demanding, but a focused Delta Species or illustrator collection captures much of the expansion's identity without requiring its most expensive cards.",
      related_expansions: [
        {
          name: "Holon Research Tower",
          reason:
            "The Japanese source expansion contains 86 cards. The English release incorporates additional material from Japanese Quarter Decks and promotional distributions, including the three Eeveelution Pokémon-ex. Collectors comparing regional editions should also note that the Japanese booster set contains seven Ditto cards, compared with ten in English.",
        },
        {
          name: "EX Holon Phantoms",
          reason:
            "Continues the exploration of Holon and expands the range of unconventional Pokémon types. Holon's Castform 44/110 extends the original Pokémon-as-Energy mechanic and provides a natural companion to the four Castform cards from EX Delta Species.",
        },
        {
          name: "EX Crystal Guardians",
          reason:
            "Develops the Delta Species concept further through cards such as Fighting/Metal Blastoise δ 2/100. The expansion also includes a conventional Water-type Blastoise 14/100, making it particularly interesting for collectors comparing regular and altered versions of familiar Pokémon.",
        },
        {
          name: "EX Dragon Frontiers",
          reason:
            "The culmination of the original Delta Species era moves away from the recurring Metal dual types. Its Darkness-type Charizard ☆ and Water-type Mew ☆ combine the Delta Species designation with the Gold Star treatment, bringing together two major collecting themes from the original expansion.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon — Official EX Delta Species Checklist and Foil Variants",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/checklists/deltaspecies_checklist.pdf",
        },
        {
          title: "Pokémon — EX Delta Species Card Text, Artists and Rarities",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Delta_Species.pdf",
        },
        {
          title:
            "Bulbapedia — EX Delta Species Release History and Japanese Set Comparison",
          url: "https://bulbapedia.bulbagarden.net/wiki/EX_Delta_Species_(TCG)",
        },
        {
          title:
            "Bulbapedia — Azumarill Secret Rare and Box Topper Distribution",
          url: "https://bulbapedia.bulbagarden.net/wiki/Azumarill_(EX_Delta_Species_114)",
        },
      ],
      errors: null,
    },
    cardCount: 114,
    era: "EX",
    releaseYear: 2005,
  },
  "EX Deoxys": {
    collector_guide: {
      set_snapshot: {
        name: "EX Deoxys",
        series: "EX Series",
        release_date: "2005-02-14",
        main_set_count: 107,
        secret_rare_count: 1,
        total_card_count: 108,
        master_set_count: 203,
        key_features: [
          "Gold Star Pokémon",
          "Shiny Rayquaza",
          "Deoxys Formes",
          "Form Change",
          "Pokémon-ex",
          "Stamped Reverse Holos",
          "Hoenn Legendaries",
        ],
        summary: [
          "EX Deoxys is the eighth English EX Series expansion and the first main English Pokémon TCG set named after a single Pokémon. Released alongside the home video debut of Destiny Deoxys, it captures the rivalry between Deoxys and Rayquaza while showcasing some of the most distinctive card designs of the Generation III era.",
          "Released on February 14, 2005, the expansion contains 107 main-set cards and one secret rare. Its defining features include six different Deoxys cards, the Form Change mechanic, distinctive stamped reverse holos and three Gold Star Pokémon illustrated by Masakazu Fukuda.",
        ],
        expansion_type: "Standard Expansion",
        subsets: [
          {
            name: "Pokémon ☆ (Gold Stars)",
            card_count: 3,
          },
        ],
      },
      what_defines_this_set: [
        {
          title: "Three Formes, six Deoxys cards",
          description:
            "Normal, Attack and Defense Formes each appear as both a regular rare and a Pokémon-ex. Their Form Change Poké-Power allows players to exchange Deoxys for another version of the same card name from their deck while retaining attached cards, damage and existing effects. The two parallel trios offer a particularly satisfying way to display the relationship between artwork and gameplay.",
        },
        {
          title: "The original Japanese Gold Star trio",
          description:
            "The three Gold Stars in EX Deoxys were actually the first Pokémon ☆ released in Japan. International release sequencing made them the second English trio, following EX Team Rocket Returns. Their Shiny coloration, gold star beside the name and artwork extending beyond the illustration frame established a distinctive visual identity. Players could include only one Pokémon ☆ in a deck.",
        },
        {
          title: "Pinwheel reverse holos",
          description:
            "EX Deoxys introduced a geometric, pinwheel-like foil pattern behind the Pokémon artwork. The expansion logo appears in the lower-right corner of the illustration, while reverse-holo rares also receive gold lettering. This combination makes even common cards visually distinctive and gives the expansion a recognizable identity among EX-era reverse holos.",
        },
        {
          title: "A lasting Special Energy design",
          description:
            "Scramble Energy introduced a powerful comeback mechanic. When its owner had more Prize cards remaining than their opponent, it could supply three Energy of any combination to an eligible evolved Pokémon. The design resurfaced nearly two decades later through Reversal Energy in Paldea Evolved, giving this uncommon a meaningful place in the history of competitive card design.",
        },
      ],
      key_chase_cards: [
        {
          name: "Rayquaza ☆",
          number: "107/107",
          description:
            "The first Shiny Rayquaza card and the defining collectible of EX Deoxys. Masakazu Fukuda positions the black dragon against a brilliant burst of light, with its enormous claw reaching beyond the illustration frame. The dramatic perspective, debut of Rayquaza's alternate coloration and connection to Pokémon Emerald make it a centerpiece of Generation III collecting.",
        },
        {
          name: "Latias ☆",
          number: "105/107",
          description:
            "Fukuda replaces Latias's familiar red coloration with golden yellow, setting it against a luminous blue background. Its wings and head extend across opposite sides of the artwork frame. The card also has competitive significance through its inclusion in Hiroki Yano's winning 2006 World Championships deck.",
        },
        {
          name: "Latios ☆",
          number: "106/107",
          description:
            "Shiny Latios appears in turquoise and white, flying toward the left in a dramatic underside view. Its orientation complements the right-facing Latias, making the consecutive cards particularly effective displayed together. Their coordinated artwork, matching HP and contrasting attacks reward collectors who pursue the pair.",
        },
        {
          name: "Rayquaza ex",
          number: "102/107",
          description:
            "Shin-ichi Yoshikawa depicts Rayquaza spiraling through a fiery vortex with a brilliant attack forming in its mouth. The traditional green coloration and silver holographic border provide a striking counterpart to the Gold Star. Its Dragon Boost Poké-Power and Spiral Blast attack also work together to express Rayquaza's destructive power.",
        },
        {
          name: "Deoxys ex",
          number: "98/107",
          description:
            "Mitsuhiro Arita illustrates Attack Forme from a dramatic low angle, emphasizing its elongated limbs and angular silhouette against a cosmic background. Its 110 HP and aggressive Psyburst attack distinguish it from the other two Deoxys ex cards, making it a compelling representative of the expansion's central mechanic.",
        },
      ],
      hidden_gems: [
        {
          name: "Plusle",
          number: "44/107",
          description:
            "Look closely behind Plusle and a partially concealed Minun appears among the plants. Hajime Kusajima reverses their roles on Minun 41/107. Their complementary Positive Spark and Negative Spark attacks extend the pairing beyond the artwork, making these two uncommons an unusually rewarding miniature collection.",
        },
        {
          name: "Natu",
          number: "66/107",
          description:
            "Yuka Morii's photographed clay model gives this common a tangible, miniature quality. Its evolution, Xatu 29/107, uses the same artistic technique and retains the Mirror Coat Poké-Body. Together they form a cohesive two-card study of Morii's distinctive approach.",
        },
        {
          name: "Magcargo",
          number: "20/107",
          description:
            "This seemingly modest rare helped power the successful Ludicargo tournament archetype. Smooth Over placed any chosen card on top of the deck, allowing Ludicolo 10/107 to immediately draw it with Swing Dance. The combination reached the semifinals of the youngest division at the 2005 World Championships.",
        },
        {
          name: "Magikarp",
          number: "64/107",
          description:
            "Hisao Nakamura uses bold outlines, stylized waves and a striped sky to give Magikarp an almost graphic-print appearance. Nakamura also illustrated Gyarados 8/107, whose Full Retaliation attack becomes stronger for every damage counter on your Magikarp. The evolution pair connects artistic continuity with an unusually specific gameplay relationship.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 107-card main set comprises 15 holo rares, 14 regular rares, 34 uncommons, 32 commons, nine Pokémon-ex and three Gold Stars. All three Gold Stars are included within the main numbering. Rocket's Raikou ex 108/107 brings the uniquely numbered collection to 108 cards.",
          "The expansion has 95 reverse-holo counterparts. Collecting every numbered card and its standard foil variants produces 203 cards, including the uniquely numbered Rocket's Raikou ex box topper. A strictly booster-pack-only collection contains 202 cards. Additional promotional and theme-deck variants are excluded.",
          "A conventional master set fits into 23 nine-pocket binder pages. Collectors interested in production variations can extend the collection further through the different identification codes found on common and uncommon cards.",
        ],
        variants: [
          "Cards 1–15 have two foil treatments. Standard holos feature the regular holographic artwork, while reverse holos carry the EX Deoxys logo and geometric foil pattern.",
          "Cards 16–95 have standard non-holo and stamped reverse-holo versions. Reverse-holo rares can also be recognized by their gold Pokémon names and HP lettering.",
          "Cards 96–107 have one standard holographic treatment each. Pokémon-ex and Gold Stars have no reverse-holo counterparts.",
          "English non-holo commons occur with three different bottom-left identification codes and uncommons with two. These production variations are generally tracked separately from conventional master sets.",
          "The Starcharge theme deck contains a Cosmos Holo Deoxys 16/107 and non-holo Shedinja 14/107. Jetstream contains a Cosmos Holo Rayquaza 22/107 and non-holo Camerupt 4/107. These product-exclusive finishes fall outside the standard master count.",
          "Latias ☆ 105/107 also received a 2006 World Championships reproduction. Check for its silver border, printed player signature and championship card back when purchasing ungraded copies.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Exceptionally difficult. The three Gold Stars account for much of the financial challenge, particularly Rayquaza. Even collecting one copy of every main-set number requires all three. The nine Pokémon-ex and 95 stamped reverses introduce additional scarcity and condition challenges, especially when seeking clean foil surfaces. Collecting ungraded singles with modest wear makes smaller thematic goals considerably more accessible.",
        suggested_goals: [
          {
            title: "Hoenn's astronomical discoveries",
            description:
              "Collect Meteor Falls 89/107, Professor Cozmo's Discovery 90/107 and Space Center 91/107. These three consecutive uncommons capture the expansion's celestial theme through recognizable locations and characters. Their standard non-holo versions keep the project inexpensive and straightforward.",
            difficulty: 8,
          },
          {
            title: "Two artists, one evolution family",
            description:
              "Build two parallel Lotad evolution lines. Atsuko Nishida illustrated cards 35, 33 and 10, while Ken Sugimori illustrated cards 63, 34 and 19. Comparing their interpretations across six cards makes an excellent binder display. Only one standard holo rare is required.",
            difficulty: 23,
          },
          {
            title: "The nine-card Deoxys page",
            description:
              "Arrange regular Deoxys 16–18, their stamped reverse holos and Deoxys ex 97–99 into three rows, with each column representing a different Forme. The three vintage Pokémon-ex and desirable stamped rares create a substantial acquisition challenge without requiring any Gold Stars.",
            difficulty: 76,
          },
          {
            title: "All 108 numbered cards",
            description:
              "Collect one copy of every numbered card, including Rocket's Raikou ex. This captures every distinct card design and gameplay mechanic. The three Gold Stars make the goal exceptionally expensive even when accepting played, ungraded copies.",
            difficulty: 97,
          },
          {
            title: "Complete 203-card master set",
            description:
              "Add all 95 reverse holos to the numbered collection. This preserves the expansion's full range of standard foil treatments and requires tracking down numerous individually scarce stamped cards alongside the Gold Stars and Pokémon-ex. Finding consistently well-preserved copies makes this a demanding long-term project.",
            difficulty: 99,
          },
        ],
        product_notes:
          "English booster boxes contained 36 nine-card packs. Four wrapper designs featured Rayquaza and the Normal, Attack and Defense Formes of Deoxys. Rocket's Raikou ex 108/107 was distributed as a booster box topper, making it a separately acquired requirement for numbered-set collectors opening individual packs. Starcharge and Jetstream were the two accompanying theme decks.",
      },
      interesting_trivia: [
        {
          title: "A chocolate promotion became a numbered rare",
          description:
            "Deoxys 16/107 originated in Japan through a Meiji Chocolate promotion in June 2004. Its English artwork subsequently appeared on several additional promotional versions, including a Destiny Deoxys movie-stamped card.",
        },
        {
          title: "A surprising difference in the official Card Dex",
          description:
            "The printed Attack Forme Deoxys ex 98/107 calls its attack Psyburst. Pokémon's original EX Deoxys Card Dex records it as Psychic Burst. The discrepancy is worth remembering when comparing physical cards against archived documentation.",
        },
        {
          title: "The Gold Stars share an unusual Energy requirement",
          description:
            "Although all three Gold Stars are Colorless Pokémon, their signature attacks require multiple Energy types. Latias needs Fire, Water and Psychic, while Latios needs Grass, Lightning and Psychic. Rayquaza's Holy Star requires two Fire and two Lightning Energy.",
        },
        {
          title: "The missing fourth Forme",
          description:
            "Speed Forme is absent from EX Deoxys. Its regular and Pokémon-ex counterparts arrived in EX Emerald, where Hironobu Yoshida and Mitsuhiro Arita respectively continued their illustration work on the two Deoxys groups.",
        },
      ],
      collector_verdict:
        "EX Deoxys has enduring appeal for Generation III collectors through its cinematic theme, exceptional Gold Star artwork and unusually cohesive Deoxys collection. Its paired illustrations, competitive classics and distinctive reverse holos also offer rewarding projects at considerably lower costs. Completionists face one of the EX era's most demanding collecting challenges, with Shiny Rayquaza representing the greatest individual obstacle.",
      related_expansions: [
        {
          name: "Clash of the Blue Sky",
          reason:
            "The 82-card Japanese source expansion, released on July 1, 2004, introduced the original Gold Star trio as cards 065–067/082. The English expansion incorporated additional Japanese promotional and starter-deck cards, including all three regular Deoxys cards and Normal Forme Deoxys ex.",
        },
        {
          name: "EX Team Rocket Returns",
          reason:
            "The preceding English expansion introduced Mudkip, Torchic and Treecko as the first English Gold Stars. Collecting both expansions captures the first six English Pokémon ☆ and illustrates how Japanese and international release orders differed. Rocket's Raikou ex also provides a natural thematic connection.",
        },
        {
          name: "EX Emerald",
          reason:
            "Deoxys 2/106 and Deoxys ex 93/106 introduce Speed Forme while retaining Form Change. Together with the six EX Deoxys cards, they complete the eight-card collection of the four original Formes across regular and Pokémon-ex versions.",
        },
        {
          name: "EX Delta Species",
          reason:
            "Its Gold Star Groudon, Kyogre and Metagross continue Masakazu Fukuda's Shiny Pokémon illustrations. Pairing Groudon and Kyogre with EX Deoxys Rayquaza completes Hoenn's legendary weather trio in Gold Star form.",
        },
      ],
      sources: [
        {
          title: "Pokémon — Official EX Deoxys Checklist and Foil Variants",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/checklists/deoxys_checklist.pdf",
        },
        {
          title: "Pokémon — EX Deoxys Card Dex, Attacks and Illustrators",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Deoxys.pdf",
        },
        {
          title:
            "PSA Set Registry — Collecting EX Deoxys and Searching for Rayquaza",
          url: "https://www.psacard.com/articles/articleview/10271/psa-set-registry-collecting-2005-poke-mon-ex-deoxys-trading-card-game-searching-rayquaza",
        },
        {
          title: "Pokémon — EX Emerald Card Dex and Speed Forme Deoxys",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Emerald.pdf",
        },
      ],
      errors: null,
    },
    cardCount: 108,
    era: "EX",
    releaseYear: 2005,
  },
  "EX Dragon": {
    collector_guide: {
      set_snapshot: {
        name: "EX Dragon",
        series: "EX Series",
        release_date: "2003-11-24",
        main_set_count: 97,
        secret_rare_count: 3,
        total_card_count: 100,
        master_set_count: 188,
        key_features: [
          "Hoenn Dragons",
          "Original Pokémon-ex",
          "Colorless Weakness",
          "Charizard Evolution Line",
          "e-Reader Cards",
          "Secret Rares",
        ],
        summary: [
          "EX Dragon is the third English expansion of the EX Series, bringing Hoenn's dragons into the spotlight during the Pokémon Ruby and Sapphire era. Released nearly nine years before Dragon became a distinct TCG type, the expansion gave many of its dragons a distinctive combination of Colorless Weakness, multiple Resistances and attacks requiring different Energy types.",
          "Released on November 24, 2003, EX Dragon contains 97 main-set cards, including nine Pokémon-ex, plus three secret rares. Those additional cards form an entire Charmander evolution line illustrated by Mitsuhiro Arita, connecting the emerging generation of Pokémon with one of the original generation's most recognizable families.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "Dragons before the Dragon type",
          description:
            "EX Dragon introduced Colorless Weakness to the English TCG. Twelve cards in the expansion have this Weakness, and all twelve also possess two Resistances, including Fighting. This unusual combination gives the dragons a recognizable mechanical identity and provides an interesting way to organize a collection around early interpretations of Pokémon types.",
        },
        {
          title: "Nine original Pokémon-ex by two illustrators",
          description:
            "The nine Pokémon-ex occupy consecutive positions from 89/97 to 97/97. Ryo Ueda illustrated four and Hikaru Koike illustrated five, giving the group a remarkably consistent visual identity. Their silver holographic borders and powerful abilities embody the early Pokémon-ex design philosophy, with opponents receiving two Prize cards for knocking one out.",
        },
        {
          title: "Multiple interpretations of the same Pokémon",
          description:
            "Flygon and Salamence each appear as both a 120 HP holographic rare and a 100 HP non-holographic rare, with different artwork and abilities. Bagon, Shelgon and Vibrava each receive three separately numbered cards. Collectors can follow entire evolutionary families through contrasting artistic and gameplay interpretations within a single expansion.",
        },
        {
          title: "An entire evolution line beyond the checklist",
          description:
            "The first secret rares of the English EX Series form a complete three-stage evolution line. All three share an illustrator, holographic treatment and consecutive numbering, making them a particularly cohesive collecting goal. None appears on the original 97-card checklist.",
        },
        {
          title: "The late e-Reader era",
          description:
            "EX Dragon retains the Pokémon-e branding and scannable dot-code strips found on many early EX Series cards. The following expansion, EX Team Magma vs Team Aqua, was the last English expansion to include these strips. The design places EX Dragon at a distinctive point in the transition between the e-Card and later EX-era layouts.",
        },
      ],
      key_chase_cards: [
        {
          name: "Charizard",
          number: "100/97",
          description:
            "The first Charizard of the English EX Series closes the expansion with Mitsuhiro Arita's dramatic illustration of a fire-breathing Charizard against a dark holographic background. Arita also illustrated the original Base Set Charizard, giving this card a meaningful artistic connection to the beginnings of the English TCG. Its position at the end of a complete secret-rare evolution line adds another layer of appeal.",
        },
        {
          name: "Rayquaza ex",
          number: "97/97",
          description:
            "Rayquaza's English TCG debut and the final card on the standard checklist. Hikaru Koike's illustration sends Rayquaza lunging toward the viewer against a turbulent background. Its Dragon Burst attack converts discarded Fire or Lightning Energy into damage, establishing a recognizable attack concept that returned on Rayquaza-EX in Dragons Exalted.",
        },
        {
          name: "Dragonite ex",
          number: "90/97",
          description:
            "Dragonite's first Pokémon-ex appearance connects the original Dragon-type evolutionary family with the Hoenn era. Ryo Ueda's low-angle composition emphasizes Dragonite's size, while its 150 HP and Call for Power ability capture the ambition of early Pokémon-ex design. Dratini and Dragonair are both available within the same expansion.",
        },
        {
          name: "Latias ex",
          number: "93/97",
          description:
            "Ryo Ueda depicts Latias flying through sweeping red and blue trails against a dark background. Its adjacent numbering with Latios ex makes the pair especially satisfying to display. The artwork originally appeared in Japan's Salamence Constructed Starter Deck, giving collectors a specific Japanese counterpart to seek out.",
        },
        {
          name: "Latios ex",
          number: "94/97",
          description:
            "The blue-and-white Latios stands out against a green holographic background, providing a striking visual counterpart to Latias ex. Both cards feature Ryo Ueda's artwork and signature attacks from the video games. This illustration originated in Japan's Flygon Constructed Starter Deck, completing a pair originally distributed across two separate products.",
        },
      ],
      hidden_gems: [
        {
          name: "Ninjask",
          number: "18/97",
          description:
            "Its Loose Shell Poké-Power lets players search their deck for Shedinja and place it directly onto the Bench when Ninjask evolves. This cleverly recreates the unusual evolution mechanic from Ruby and Sapphire. Pair it with Shedinja 11/97 and Hajime Kusajima's Nincada 68/97 for a particularly meaningful three-card display.",
        },
        {
          name: "Bagon",
          number: "23/97",
          description:
            "Mitsuhiro Arita's illustration captures Bagon surrounded by towering, warmly lit rock formations. Arita also illustrated Shelgon 20/97 and Salamence 10/97. Displaying the three together creates a visual progression from a grounded Pokémon that dreams of flying to a fully airborne dragon.",
        },
        {
          name: "Minun",
          number: "7/97",
          description:
            "Atsuko Nishida's leafy forest illustration complements Plusle 8/97 beautifully. Both cards share the Chain of Events Poké-Body and Cheer On attack, designed around the era's two-on-two battle format. Their coordinated artwork, consecutive numbering and complementary gameplay make them an unusually cohesive holographic pair.",
        },
        {
          name: "Trapinch",
          number: "78/97",
          description:
            "Yuka Morii's clay model emerges from a dimly lit earthen setting, with the dramatic lighting drawing attention to Trapinch's oversized head. Its sole attack is Dig, reinforcing the scene. This inexpensive common provides an accessible example of Morii's distinctive miniature photography.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 97-card main set consists of 12 holographic rares, 10 non-holographic rares, 33 uncommons, 33 commons and nine Pokémon-ex. Adding Charmander 98/97, Charmeleon 99/97 and Charizard 100/97 brings the complete numbered collection to 100 cards.",
          "The booster-pack master set contains 188 cards, comprising all 100 numbered cards and 88 reverse holos. This requires 21 nine-pocket binder pages when counting each side separately. Tournament-stamped cards, promotional distributions and product-exclusive printings are excluded.",
          "The most important exception to the usual rarity hierarchy is reverse holo TV Reporter 88/97. Collectors interviewed by PSA reported that this uncommon was absent from early print runs and appeared in later production. Its scarcity makes it a major obstacle for master-set collectors.",
        ],
        variants: [
          "Cards 1/97–12/97 exist as regular holographic rares and reverse holos. The regular versions feature holographic artwork, while the reverse versions have reflective surfaces surrounding the illustration.",
          "Cards 13/97–88/97 exist in standard non-holographic and reverse holo versions. EX Dragon reverses use a relatively plain reflective finish without the expansion-logo stamps associated with later EX sets.",
          "Cards 89/97–97/97 are holographic Pokémon-ex with silver borders. Each has one standard booster-pack printing and no reverse holo counterpart.",
          "The three secret rares, 98/97–100/97, are holographic cards without reverse holo counterparts. Championship-stamped versions are separate promotional releases.",
          "Other optional variants include the prerelease-stamped Gyarados 32/97, e-League holographic Flygon 15/97 and Salamence 19/97, and selected EX Battle Stadium reprints with altered e-Reader features.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Very high for a complete numbered collection and exceptionally high for a master set. The nine Pokémon-ex and three secret rares concentrate much of the acquisition cost into twelve cards. Reverse holo TV Reporter creates an additional scarcity challenge independent of the major Pokémon. When purchasing ungraded singles, inspect reverse holo surfaces under angled lighting and check Pokémon-ex borders for scratches, edge wear and lifting.",
        suggested_goals: [
          {
            title: "Yuka Morii's four clay miniatures",
            description:
              "Collect Shelgon 41/97, Grimer 57/97, Numel 69/97 and Trapinch 78/97. Together they showcase four distinctive miniature scenes. Three commons and one uncommon make the standard non-holographic versions an accessible introduction to the expansion, with availability and condition presenting relatively modest challenges.",
            difficulty: 12,
          },
          {
            title: "Flygon and Salamence comparison",
            description:
              "Collect Flygon 4/97 and 15/97 alongside Salamence 10/97 and 19/97. The four cards demonstrate how artwork, HP and abilities change between holographic and non-holographic designs. The two ordinary rares are relatively approachable, while the original holographic versions account for most of the difficulty.",
            difficulty: 35,
          },
          {
            title: "Atsuko Nishida's nine-card gallery",
            description:
              "Fill a nine-pocket page with cards 2, 7, 8, 9, 25, 31, 34, 36 and 75. The selection includes the three middle-stage Hoenn starters, Plusle and Minun, and the Swablu evolution line. Four holographic rares make this a moderate challenge, particularly when seeking well-preserved matching copies.",
            difficulty: 44,
          },
          {
            title: "Mitsuhiro Arita's complete gallery",
            description:
              "Collect cards 4, 10, 20, 23, 28, 45, 98, 99 and 100 for a complete nine-pocket page. Arrange the Bagon and Charmander families in separate rows, with Flygon, Forretress and Swellow between them. The three secret rares, especially Charizard, make this considerably more demanding than its modest card count suggests.",
            difficulty: 76,
          },
          {
            title: "Complete numbered collection",
            description:
              "Acquire one standard copy of every card from Absol 1/97 through Charizard 100/97. This captures every original illustration and gameplay design without requiring parallel finishes. Acquiring all nine Pokémon-ex, twelve regular holographic rares and three secret rares makes completion a substantial long-term undertaking.",
            difficulty: 87,
          },
          {
            title: "Complete 188-card booster master set",
            description:
              "Add all 88 reverse holos to the complete numbered collection. This preserves every standard booster-pack finish and enables direct comparisons between the original and reverse treatments. The scarcity of reverse holo TV Reporter, combined with the difficulty of locating clean vintage foil surfaces across 88 cards, makes this an exceptionally demanding project.",
            difficulty: 97,
          },
        ],
        product_notes:
          "English booster packs contained nine cards, with 36 packs per booster box. Four wrapper illustrations featured Absol, Latias, Latios and Rayquaza. The expansion also received two 60-card theme decks, FireFang and WindBlast, featuring Salamence and Flygon respectively. Collecting the four empty wrappers offers a complementary display goal for collectors interested in original packaging.",
      },
      interesting_trivia: [
        {
          title: "The championship evolution line",
          description:
            "The three secret rares received tournament-stamped counterparts associated with progressively larger competitions in 2004. Charmander represented City Championships, Charmeleon represented State Championships and Charizard represented National Championships. The progression mirrors the Pokémon's evolution.",
        },
        {
          title: "Two illustrators, two complete binder pages",
          description:
            "Mitsuhiro Arita and Atsuko Nishida each illustrated exactly nine cards in EX Dragon. Their combined contributions fill two standard nine-pocket pages, with Arita covering both the Bagon and Charmander evolution lines and Nishida illustrating all three middle-stage Hoenn starters.",
        },
        {
          title: "A 30 HP answer to powerful dragons",
          description:
            "Shedinja 11/97 has only 30 HP, yet its Wonder Guard Poké-Body prevents all effects of attacks from opposing Evolved Pokémon and Pokémon-ex. This protects it from the expansion's most imposing dragons, including Rayquaza ex, Dragonite ex and Salamence.",
        },
        {
          title: "Charizard's unusual Japanese counterpart",
          description:
            "The artwork of Charizard 100/97 appeared in Japan as promotional card 002/PCG-P, distributed through the Spring 2004 Battle Road tournaments. The English booster-pack version therefore predates its Japanese promotional release.",
        },
      ],
      collector_verdict:
        "EX Dragon combines several milestones in one compact expansion, including Rayquaza's English debut, the introduction of Colorless Weakness and an entire secret-rare Charizard evolution line. Its strongest accessible collecting opportunities are the artist-specific galleries and alternative evolutionary artwork, which reward exploration beyond the headline cards. Completionists face a particularly challenging combination of desirable vintage Pokémon-ex, three secret rares and an unusually scarce reverse holo uncommon.",
      related_expansions: [
        {
          name: "Rulers of the Heavens",
          reason:
            "Released in Japan on June 25, 2003, this 54-card ADV expansion is the principal Japanese counterpart to EX Dragon. It includes Rayquaza ex 047/054 and Dragonite ex 038/054. The English expansion incorporates additional material from Japanese starter decks, gift products and promotional releases, so the two checklists differ substantially.",
        },
        {
          name: "EX Deoxys",
          reason:
            "Latias, Latios and Rayquaza return together as consecutive Gold Star cards numbered 105/107–107/107, all illustrated by Masakazu Fukuda. Collectors can compare their original EX Dragon Pokémon-ex appearances with three of the EX era's most distinctive Shiny Pokémon cards.",
        },
        {
          name: "EX Dragon Frontiers",
          reason:
            "The later EX-era dragon-themed expansion revisits several familiar species through the Delta Species mechanic, including Dragonite ex, Latias ex, Latios ex and Rayquaza ex. Its unconventional Pokémon types and stamped reverse holos provide a useful comparison with the earlier expansion's design.",
        },
        {
          name: "Black & White—Dragons Exalted",
          reason:
            "The expansion introduced the dedicated Dragon type to the English TCG in 2012. Rayquaza-EX 85/124 revisits EX Dragon's Dragon Burst attack, retaining its Fire and Lightning Energy requirements while increasing the damage multiplier from 40 to 60. The two cards illustrate nearly nine years of mechanical development.",
        },
      ],
      sources: [
        {
          title: "Pokémon TCG — Official EX Dragon checklist and foil variants",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/checklists/dragon_checklist.pdf",
        },
        {
          title:
            "Pokémon TCG — EX Dragon card text, illustrators and secret rares",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Dragon.pdf",
        },
        {
          title: "PSA Set Registry — Collecting the 2003 EX Dragon set",
          url: "https://www.psacard.com/articles/articleview/9952/psa-set-registry-collecting-2003-poke-mon-ex-dragon-slaying-hobby-beast",
        },
        {
          title: "Pokémon Card Game Japan — ADV Series release history",
          url: "https://www.pokemon-card.com/ex/25th/chronicle/",
        },
      ],
      errors: null,
    },
    cardCount: 100,
    era: "EX",
    releaseYear: 2003,
  },
  "EX Dragon Frontiers": {
    collector_guide: {
      set_snapshot: {
        name: "EX Dragon Frontiers",
        series: "EX Series",
        release_date: "2006-11-08",
        main_set_count: 101,
        secret_rare_count: 0,
        total_card_count: 101,
        master_set_count: 190,
        key_features: [
          "Delta Species",
          "Pokémon-ex",
          "Gold Stars",
          "Dragon Pokémon",
          "Stamped Reverse Holos",
          "Johto Starters",
        ],
        summary: [
          "EX Dragon Frontiers is the fifteenth and penultimate English EX Series expansion, set on remote islands inhabited by powerful Dragon Pokémon. It brings the original Delta Species storyline to its culmination, reimagining familiar Pokémon with unexpected elemental types. An extraordinary 79 of its 83 Pokémon cards carry the δ designation, giving the expansion a remarkably consistent identity.",
          "Released on November 8, 2006, the expansion contains 101 numbered cards, including 10 Pokémon-ex and two Gold Stars, with no secret rares. Its distinctive stamped reverse holos bring the complete booster-pack master set to 190 cards.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The culmination of Delta Species",
          description:
            "Dragon Frontiers was the final main expansion of the original EX Series to feature Delta Species. Earlier releases frequently paired unusual elemental types with Metal. Here, every Delta Species Pokémon has a single printed type, allowing the altered identities to define entire evolution families. The expansion offers a particularly concentrated representation of this experimental period in Pokémon card design.",
        },
        {
          title: "Entire evolution lines change type",
          description:
            "Dratini, Dragonair and Dragonite ex become Grass types, while Bagon, Shelgon and Salamence ex become Water types. The Johto starter families receive equally distinctive treatments through Fighting, Psychic and Lightning typing. Collectors can assemble visually coordinated evolution displays that extend the set's central theme from common cards through its highest rarities.",
        },
        {
          title: "Delta Species becomes central to gameplay",
          description:
            "The δ designation directly influences how numerous cards interact. Ampharos's Holon Veil allows ordinary Pokémon to qualify as Delta Species, Feraligatr strengthens their attacks, and Holon Legacy removes their Weakness while disabling their Poké-Powers. These interactions give supporting cards meaningful connections to the Pokémon they accompany.",
        },
        {
          title: "Imprison and Shock-wave markers",
          description:
            "Dragon Frontiers introduced two distinctive marker mechanics. Imprison disables a marked Pokémon's Poké-Powers and Poké-Bodies, while Shock-wave enables a subsequent attack to Knock Out a marked Pokémon regardless of its remaining HP. Tropius provides a dedicated countermeasure to both, creating a small, interconnected group of cards documenting an unusual gameplay experiment.",
        },
        {
          title: "The final EX-era Delta Species rarities",
          description:
            "All 10 Pokémon-ex and both Pokémon ☆ cards are Delta Species. The latter combine alternate Shiny coloration, unconventional typing and illustrations extending beyond the artwork frame. Their original deck-building restriction permitted only one Pokémon ☆ per deck, reinforcing their special status within the game's design.",
        },
      ],
      key_chase_cards: [
        {
          name: "Charizard ☆ δ",
          number: "100/101",
          description:
            "Masakazu Fukuda's black Shiny Charizard breathes an intense burst of fire beyond the illustration frame. Its Darkness typing complements the dramatic coloration, while its unusual status as a Basic Pokémon allows it to enter play without evolving. The combination of Shiny Charizard, Gold Star presentation and Delta Species makes it the defining collectible of the expansion.",
        },
        {
          name: "Mew ☆ δ",
          number: "101/101",
          description:
            "Fukuda's pale blue Shiny Mew stands against a vivid red-orange background, with its long tail sweeping beyond the artwork border. Its Water typing echoes its alternate coloration, while Mimicry captures Mew's ability to reproduce other Pokémon's attacks. It forms a compelling visual and thematic companion to Charizard ☆.",
        },
        {
          name: "Dragonite ex δ",
          number: "91/101",
          description:
            "Ryo Ueda places Dragonite against swirling turquoise currents, with the green Grass-type card design complementing its orange body. Its complete Grass-type evolution line makes it particularly rewarding for character collectors. Dragon Roar also features an inventive mechanic that distributes excess damage counters among opposing Benched Pokémon.",
        },
        {
          name: "Rayquaza ex δ",
          number: "97/101",
          description:
            "Rayquaza coils through a purple electrical storm in Ryo Ueda's illustration, contrasting sharply with the yellow Lightning-type frame. Its Rage Aura reduces attack costs when the player falls behind on Prize cards. Collectors can also pair it with earlier Delta Species Rayquaza cards to document the character's changing elemental identities.",
        },
        {
          name: "Gardevoir ex δ",
          number: "93/101",
          description:
            "Masahiko Ishii surrounds Gardevoir with fiery light, emphasizing its unexpected Fire typing. Its Imprison Poké-Power embodies one of the expansion's signature mechanics. Pokémon later selected this card for the Celebrations Classic Collection, giving the original additional historical significance and a recognizable anniversary counterpart.",
        },
      ],
      hidden_gems: [
        {
          name: "Vibrava δ",
          number: "24/101",
          description:
            "Tomokazu Komiya uses exaggerated perspective, angular wings and dense, jagged background lines to create a particularly expressive interpretation of Vibrava. The set also contains a second Psychic-type Vibrava at 42/101, illustrated by Midori Harada, making the pair an accessible comparison of two distinctive artistic approaches.",
        },
        {
          name: "Croconaw δ",
          number: "27/101",
          description:
            "Yuka Morii's photographed clay sculpture gives this Lightning-type Croconaw a tangible, playful quality that contrasts with the expansion's digital Pokémon-ex illustrations. Morii also illustrated Chikorita, Flaaffy and Ekans in this set, offering collectors a compact four-card artist collection.",
        },
        {
          name: "Switch",
          number: "83/101",
          description:
            "Hiromichi Sugiyama's illustration features Torchic and Geodude exchanging positions on a virtual battlefield. Neither Pokémon receives its own numbered Pokémon card in Dragon Frontiers, making this common Trainer an easily overlooked addition to species-focused collections. The same illustration also appeared on Switch in EX Ruby & Sapphire.",
        },
        {
          name: "Snorlax δ",
          number: "10/101",
          description:
            "The artist behind both Gold Stars, Masakazu Fukuda, depicts a much quieter scene here, with Snorlax reclining in sunlit grass. Its Grass typing suits the setting, and its Dozing and Bedhead effects turn sleeping into a source of healing and damage. It is a particularly appealing alternative for collectors interested in Fukuda's artwork.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 101-card checklist comprises 30 commons, 31 uncommons, 16 regular rares, 12 holo rares, 10 Pokémon-ex and two Gold Stars. Both Gold Stars fall within the standard numbering, so completing the main set requires obtaining them.",
          "The booster-pack master set contains 190 cards, comprising the 101 standard printings and 89 stamped reverse holos. This excludes promotional and product-exclusive printings.",
          "For collectors purchasing ungraded singles, Charizard ☆ and Mew ☆ represent the largest financial obstacles. The reverse holo collection introduces a different challenge through the number of individual stamped cards required and the difficulty of finding consistently well-preserved foil surfaces.",
        ],
        variants: [
          "Cards 1/101–12/101 exist as standard holo rares and stamped reverse holos. Both versions are holographic, making the expansion logo particularly useful for identification.",
          "Cards 13/101–89/101 exist as regular non-holos and stamped reverse holos, including Trainer and Special Energy cards.",
          "Cards 90/101–101/101 have a single standard holographic booster-pack printing. There are no reverse holo versions of the Pokémon-ex or Gold Stars.",
          "Reverse holos carry the EX Dragon Frontiers logo in the lower-right corner of the illustration. Check photographs of the artwork and reflective surfaces when purchasing singles.",
          "The Prerelease-stamped Dragonair 28/101 and Professor Program printing of Professor Elm's Training Method 79/101 are additional promotional collectibles excluded from the 190-card master set.",
          "The Celebrations reprint of Gardevoir ex retains its original 93/101 numbering. Its 25th Anniversary Pikachu logo, textured surface and confetti holofoil distinguish it from the 2006 original.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Extremely difficult for a complete numbered set and exceptionally difficult for a master set. The relatively compact checklist understates the acquisition challenge because both Gold Stars are mandatory. Collectors interested primarily in the artwork and Delta Species concept can assemble representative collections at substantially lower cost through ordinary evolution lines and selected holo rares.",
        suggested_goals: [
          {
            title: "The four Delta Species exceptions",
            description:
              "Collect Kirlia 32 and 33, Larvitar 51 and 52, Pupitar 58 and 59, and Ralts 60 and 61. Each pair compares a conventional Pokémon with its Delta Species counterpart. All eight are commons or uncommons, keeping the project accessible. Add Ampharos 1/101 as an optional centerpiece for a nine-pocket page, since its Holon Veil connects both groups mechanically.",
            difficulty: 15,
          },
          {
            title: "Johto starter evolution page",
            description:
              "Build a nine-card display using Chikorita, Bayleef and Meganium, Cyndaquil, Quilava and Typhlosion, and Totodile, Croconaw and Feraligatr. Their Fighting, Psychic and Lightning identities create three distinct color-coordinated rows. Six cards are commons or uncommons, while the three final-stage holo rares account for most of the acquisition difficulty.",
            difficulty: 36,
          },
          {
            title: "All 12 original holo rares",
            description:
              "Collect the standard holo versions of cards 1–12. This group captures the expansion's unusual typing, varied illustration styles and major evolution families without requiring Pokémon-ex or Gold Stars. Finding clean copies of popular cards such as Snorlax, Milotic and the Johto starters makes this a moderately demanding vintage project.",
            difficulty: 55,
          },
          {
            title: "The complete Delta Species Pokémon-ex collection",
            description:
              "Assemble cards 90–99, covering all 10 Pokémon-ex. The collection brings together the expansion's dragon theme, unusual elemental types and both new marker mechanics. Dragonite and Rayquaza are substantial individual acquisitions, and obtaining all 10 original holographic cards in comparable condition increases the challenge.",
            difficulty: 79,
          },
          {
            title: "Complete numbered set",
            description:
              "Obtain one original printing of every card from 1/101 through 101/101. The 89 lower-numbered cards provide a manageable foundation, but the 10 Pokémon-ex and especially the two Gold Stars place this goal among the more demanding English EX Series projects, even with ungraded singles.",
            difficulty: 95,
          },
          {
            title: "Complete 190-card booster master set",
            description:
              "Add all 89 stamped reverse holos to the standard 101-card collection. This preserves the expansion's complete range of original booster-pack finishes. The two Gold Stars remain the largest financial hurdle, while sourcing every stamped common, Trainer, Energy and holo rare adds considerable time, expense and condition sensitivity.",
            difficulty: 98,
          },
        ],
        product_notes:
          "English booster packs contained nine cards. The expansion also introduced two 60-card theme decks, Power Wave featuring Feraligatr and Shadow Blaze featuring Typhlosion. Collectors interested in sealed presentation can pursue four English booster wrapper designs featuring different Pokémon pairings. The theme decks offer a separate way to document the set's original retail presentation.",
      },
      interesting_trivia: [
        {
          title: "An error on the official checklist",
          description:
            "Pokémon's original printable checklist gives Tyranitar ex 99/101 the same outlined rarity symbol used for the Gold Stars. The official card reference correctly classifies it as a rare holo ex. Charizard and Mew are the expansion's only Gold Stars.",
        },
        {
          title: "Four artists illustrate four parallel evolution pairs",
          description:
            "Hajime Kusajima illustrated the ordinary Ralts and Kirlia, while Kyoko Umemoto illustrated their Fire-type counterparts. Yukiko Baba handled the ordinary Larvitar and Pupitar, with Kouki Saitou illustrating their Lightning-type equivalents. Each artist remains consistent across both stages of their respective pair.",
        },
        {
          title: "Latias and Latios support each other directly",
          description:
            "The consecutively numbered Latias ex 95/101 and Latios ex 96/101 are Fire and Water types respectively. Fellow Boost accelerates Energy attachment to either member of the duo, while Link Wing removes their Retreat Costs. Their complementary abilities give the pair a gameplay connection to match their shared identity.",
        },
        {
          title: "Two Gold Stars complete a trio",
          description:
            "Charizard and Mew join the Fire-type Gyarados ☆ from EX Holon Phantoms as the three original EX Series Gold Stars carrying the Delta Species designation. All three were illustrated by Masakazu Fukuda.",
        },
      ],
      collector_verdict:
        "EX Dragon Frontiers offers one of the most cohesive collecting experiences of the EX Series, with unconventional typing extending from inexpensive commons to iconic Gold Stars. Its complete evolution families and distinctive stamped foils make it especially rewarding for character, artwork and nostalgia collectors. The mandatory Gold Stars make full completion financially demanding, but smaller themed collections capture much of the expansion's identity without requiring its most expensive cards.",
      related_expansions: [
        {
          name: "Offense and Defense of the Furthest Ends",
          reason:
            "The Japanese source expansion, さいはての攻防, was released on June 29, 2006, with 68 cards. Its Mew ☆ and Charizard ☆ are numbered 015/068 and 052/068 respectively. The English expansion incorporates additional cards from Japanese products, including Gardevoir ex and Tyranitar ex from their respective Imprison! and Shockwave! constructed decks. Japanese collectors can also pursue first-edition and unlimited printings.",
        },
        {
          name: "EX Delta Species",
          reason:
            "The expansion that introduced Delta Species and the Holon setting provides a natural starting point for understanding Dragon Frontiers. Ryo Ueda illustrated both its Lightning/Metal Dragonite 3/113 and the Grass-type Dragonite ex 91/101 from Dragon Frontiers, creating an especially compelling cross-set comparison.",
        },
        {
          name: "EX Holon Phantoms",
          reason:
            "Its Fire-type Gyarados ☆ 102/110 completes the original Delta Species Gold Star trio alongside Charizard and Mew. It also contains Water/Metal and Fire-type Rayquaza cards, which complement the Lightning-type Rayquaza ex from Dragon Frontiers.",
        },
        {
          name: "Celebrations",
          reason:
            "The 25th Anniversary Classic Collection revisited Gardevoir ex δ 93/101 using its original artwork and numbering. The anniversary logo and updated foil treatment make it an accessible companion piece for collectors comparing the original EX era with its later commemorative treatment.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon — Official EX Dragon Frontiers checklist and foil variants",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/checklists/dragonfrontiers_checklist.pdf",
        },
        {
          title:
            "Pokémon — EX Dragon Frontiers card text, rarities and illustrator credits",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Dragon_Frontiers.pdf",
        },
        {
          title:
            "Pokémon USA via Pojo — September 2006 release announcement and product details",
          url: "https://www.pojo.com/pokemon/news/2006/2006-NewsArchive-Sept.shtml",
        },
        {
          title:
            "Pokémon — Official Celebrations and Classic Collection checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/25th_web_cardlist_en.pdf",
        },
      ],
      errors: null,
    },
    cardCount: 101,
    era: "EX",
    releaseYear: 2006,
  },
  "EX Emerald": {
    collector_guide: {
      set_snapshot: {
        name: "EX Emerald",
        series: "EX Series",
        release_date: "2005-05-09",
        main_set_count: 106,
        secret_rare_count: 1,
        total_card_count: 107,
        master_set_count: 196,
        key_features: [
          "Hoenn",
          "Speed Forme Deoxys",
          "Pokémon-ex",
          "Holofoil Basic Energy",
          "Poké Ball and Star Reverse Holos",
          "PokéPark Artwork",
        ],
        summary: [
          "EX Emerald captures the world of Pokémon Emerald through Hoenn's legendary Pokémon, its three starter families and the newly introduced Speed Forme of Deoxys. The ninth expansion of the EX Series has an unusual international identity, bringing together cards from several Japanese decks, promotional releases and special collections into a single English expansion.",
          "Released on May 9, 2005, EX Emerald contains 106 main-set cards and one secret rare, Farfetch'd. Its defining features include 11 Pokémon-ex, distinctive stamped reverse holos and the first holographic Basic Energy cards released in an English expansion. Unlike its neighboring expansions, it contains no Pokémon Gold Stars.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "An expansion assembled from Japanese exclusives",
          description:
            "EX Emerald has no direct Japanese expansion equivalent. Its cards originated across products including Gift Box Emerald, the Quick Construction Packs, Master Kit and Japanese promotional releases. Collectors interested in Japanese counterparts can trace individual cards back to different products, often discovering differences in rarity, finish and distribution.",
        },
        {
          title: "The debut of holographic Basic Energy",
          description:
            "The six Basic Energy cards numbered 101–106 feature luminous symbols surrounded by radiating patterns of light. These occupied the reverse holo slot in selected boosters and established an important precedent for collectible Energy cards within English expansions. Their coordinated artwork makes them particularly effective as a standalone collection.",
        },
        {
          title: "A distinctive generation of reverse holos",
          description:
            "The reverse holos combine an EX Emerald logo inside the illustration with a reflective Poké Ball and star pattern. The foil treatment extends to ordinary commons, Trainers and Special Energy cards, giving collectors access to distinctive versions of cards that would otherwise receive relatively little attention.",
        },
        {
          title: "Speed Forme completes the Deoxys lineup",
          description:
            "Following the introduction of Normal, Attack and Defense Formes in EX Deoxys, EX Emerald added Speed Forme as both a regular holographic Pokémon and a Pokémon-ex. Their Form Change Poké-Power allows players to exchange matching Deoxys cards while retaining attached cards, damage and existing effects, translating the Pokémon's transformation ability into gameplay.",
        },
        {
          title: "Three interconnected legendary Pokémon-ex",
          description:
            "Regice ex, Regirock ex and Registeel ex occupy consecutive positions 98–100 and share illustrator Hikaru Koike. Each gains an additional attack effect when a specific member of the trio is in play. Their numbering, artwork and interconnected mechanics give collectors three independent reasons to display them together.",
        },
      ],
      key_chase_cards: [
        {
          name: "Rayquaza",
          number: "9/106",
          description:
            "Kouki Saitou depicts Rayquaza twisting through a turbulent sky illuminated by lightning. The artwork originated in a larger Japanese PokéPark illustration featuring nine Pokémon. Its connection to Pokémon Emerald's cover mascot and the especially striking stamped reverse holo make this the expansion's signature collectible.",
        },
        {
          name: "Milotic ex",
          number: "96/106",
          description:
            "Ryo Ueda contrasts Milotic's sweeping blue and pink fins against a dark, luminous background. The reflective silver border complements its flowing silhouette particularly well. Collectors can pair it with Kagemaru Himeno's Milotic 8/106 to compare two markedly different interpretations of the same Pokémon within one expansion.",
        },
        {
          name: "Deoxys ex",
          number: "93/106",
          description:
            "Mitsuhiro Arita captures Speed Forme in a streamlined pose against streaks of green light. The composition emphasizes acceleration, while the card's free retreat and Fastwave attack reinforce the theme. It completes the original four-form Deoxys ex collection begun in EX Deoxys.",
        },
        {
          name: "Pikachu",
          number: "60/106",
          description:
            "Masakazu Fukuda's Pikachu stands against a deep blue sky crossed by lightning. The stamped reverse holo adds reflective detail to the electrical effects and demonstrates how an otherwise common card can become a major collector target. A separately distributed Comic-Con version adds another dimension for Pikachu specialists.",
        },
        {
          name: "Raichu ex",
          number: "97/106",
          description:
            "Mitsuhiro Arita uses Raichu's oversized lightning-bolt tail to dominate the foreground against a red electrical backdrop. Together with Pichu 59/106 and Pikachu 60/106, it completes a three-card evolutionary display that progresses from two commons to a silver-bordered Pokémon-ex.",
        },
      ],
      hidden_gems: [
        {
          name: "Feebas",
          number: "50/106",
          description:
            "Kagemaru Himeno illustrates Feebas approaching a fishing float beneath the water. The same artist illustrated Milotic 8/106, and both cards originally appeared consecutively in the Japanese Gift Box Emerald Rayquaza Half Deck. Reuniting them restores an artistic and evolutionary pairing obscured by the English numbering.",
        },
        {
          name: "Battle Frontier",
          number: "75/106",
          description:
            "Midori Harada's detailed landscape recreates the Battle Frontier from Pokémon Emerald. Look closely for the Seviper-shaped Battle Pike and the distinctive Battle Pyramid. It also pairs naturally with Scott 84/106, whose character owns the facility in the games and whose card can search for Stadium cards.",
        },
        {
          name: "Plusle",
          number: "39/106",
          description:
            "Naoyo Kimura's cheerful stadium illustration has a companion in Minun 37/106. Both Pokémon are depicted cheering from the audience, with complementary poses and contrasting skies. The two originally appeared consecutively in the Japanese Rayquaza Half Deck, making them an accessible illustrated pair to reunite.",
        },
        {
          name: "Medicham ex",
          number: "95/106",
          description:
            "Its Wise Aura Poké-Body disabled the Poké-Powers of non-ex Pokémon while Medicham ex was Active. Four copies formed the attacking core of Curran Hill's Bright Aura deck, which won the Ten and Under division at the 2005 World Championships. It is an especially meaningful acquisition for collectors interested in competitive history.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set contains 32 commons, 32 uncommons, 14 regular rares, 17 holo rares and 11 Pokémon-ex. Adding Farfetch'd 107/106 brings the numbered collection to 107 cards.",
          "A conventional English master set contains 196 cards, comprising all 107 numbered cards and 89 reverse holos. This count excludes promotional printings, product-exclusive variants and minor differences in printed identification codes.",
          "The 11 Pokémon-ex and the most desirable Hoenn holos account for much of the difficulty of completing the numbered set. Collecting every reverse holo introduces a second challenge, particularly when seeking clean copies of popular Pokémon.",
        ],
        variants: [
          "Cards 1–11 have two booster-pack finishes, a regular holo and a stamped reverse holo. Both are reflective, so check the illustration for the EX Emerald logo before purchasing.",
          "Cards 12–89 have standard non-holo and stamped reverse holo versions. This includes the four Special Energy cards numbered 86–89.",
          "Cards 90–100 are Pokémon-ex with a single booster-pack finish. Cards 101–106 are holographic Basic Energy cards and likewise have no separate reverse holo versions.",
          "Farfetch'd 107/106 is a secret holo distributed as a booster-box topper. It counts toward the numbered collection despite its unusual distribution.",
          "Non-holo versions of Blaziken, Manectric, Sceptile and Swampert were distributed through separate products. Promotional cards such as Prerelease Grumpig and Comic-Con Pikachu also sit outside the conventional master set.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "High for the complete numbered set and very high for the master set. The absence of Gold Stars removes one familiar EX-era obstacle, but Milotic ex, Rayquaza and Deoxys ex remain substantial acquisitions. The master set additionally requires 89 distinct stamped cards. Inspect angled photographs for surface scratches and check silver-bordered Pokémon-ex for edge wear or peeling. A 216-pocket binder accommodates the conventional master set with 20 spare spaces.",
        suggested_goals: [
          {
            title: "Hoenn's Battle Frontier",
            description:
              "Collect Battle Frontier 75/106 and Scott 84/106 in their standard finishes. These two uncommons connect an iconic game location with its owner through both illustration and gameplay. Their ordinary rarity and small number make this an inexpensive introduction.",
            difficulty: 6,
          },
          {
            title: "The six holographic Basic Energy cards",
            description:
              "Collect Grass, Fire, Water, Lightning, Psychic and Fighting Energy numbered 101–106. Their matching designs commemorate an English TCG milestone. Six singles make the goal manageable, although finding consistently clean foil surfaces adds some difficulty.",
            difficulty: 32,
          },
          {
            title: "A nine-card Hoenn starter page",
            description:
              "Collect Treecko, Grovyle and Sceptile, Torchic, Combusken and Blaziken, and Mudkip, Marshtomp and Swampert. Each evolution family fills one row of a nine-pocket page. The six lower evolutions are accessible, while the three regular final-evolution holos account for most of the expense.",
            difficulty: 49,
          },
          {
            title: "The legendary Pokémon-ex trio",
            description:
              "Collect Regice ex, Regirock ex and Registeel ex, numbered 98–100. Their shared illustrator and mutually dependent attacks make the trio unusually cohesive. All three are vintage ultra-rare acquisitions, so even this compact goal requires a substantial budget.",
            difficulty: 65,
          },
          {
            title: "Complete numbered collection",
            description:
              "Acquire one copy of every numbered card through Farfetch'd 107/106, using standard finishes for cards 1–89. The 11 Pokémon-ex, several desirable holo rares and the separately distributed secret rare make completion demanding despite the relatively modest set size.",
            difficulty: 84,
          },
          {
            title: "Full 196-card master set",
            description:
              "Add all 89 stamped reverse holos to the complete numbered collection. This preserves every standard booster finish, including the distinctive reverse treatments of Rayquaza and Pikachu. The additional cost, fragmented availability and condition sensitivity of vintage foils make this a particularly challenging long-term project.",
            difficulty: 95,
          },
        ],
        product_notes:
          "EX Emerald was available through conventional booster packs and booster boxes alongside the Hydrobloom and Wildfire theme decks. Farfetch'd 107/106 was placed loose above the packs in booster displays, so collectors purchasing individual sealed boosters should source it separately. Its Japanese counterpart appeared as a non-holo card in the Lightning Quick Construction Pack.",
      },
      interesting_trivia: [
        {
          title:
            "A nine-card illustration spread across three English releases",
          description:
            "Rayquaza 9/106, Groudon 14/106 and Kyogre 15/106 originate from Kouki Saitou's combined PokéPark Blue illustration. The remaining six Pokémon appeared in POP Series 2 and EX Unseen Forces. Collectors reconstructing the artwork should select the regular rare Groudon and Kyogre designs rather than the differently illustrated holos numbered 5 and 6.",
        },
        {
          title: "Different Japanese origins for the two Speed Formes",
          description:
            "Deoxys 2/106 originated as a Japanese McDonald's promotional card distributed in January 2005. Deoxys ex 93/106 came from the Japanese Gift Box Emerald. Their shared English debut brought together two distinctly different distribution histories.",
        },
        {
          title: "Three identification codes for each common",
          description:
            "English non-holo commons exist with three different identification codes printed at the lower left. The English uncommons have only one documented code each, while their German, French, Italian and Portuguese counterparts have two. These differences offer an additional challenge for printing-variant specialists.",
        },
      ],
      collector_verdict:
        "EX Emerald is particularly rewarding for Hoenn enthusiasts, illustration collectors and anyone interested in the evolution of holographic card design. Its coordinated Energy cards, interconnected legendary trio and Japanese promotional origins give smaller themed collections considerable depth. Budget-conscious collectors can explore its illustrated pairs and Trainer cards, while the expensive Pokémon-ex and extensive stamped reverse holo collection make full completion a serious undertaking.",
      related_expansions: [
        {
          name: "EX Deoxys",
          reason:
            "The preceding expansion introduced the Normal, Attack and Defense Formes of Deoxys to the English TCG. Adding EX Emerald's Speed Forme completes the four-form collection in both regular and Pokémon-ex versions.",
        },
        {
          name: "Gift Box Emerald",
          reason:
            "This Japanese-exclusive 2004 collection supplied numerous EX Emerald cards through its Rayquaza and Deoxys Half Decks, including Deoxys ex, Plusle, Minun, Feebas and Milotic. It offers a particularly rewarding starting point for collecting Japanese counterparts.",
        },
        {
          name: "EX Unseen Forces",
          reason:
            "Ho-Oh 27/115 and Lugia 29/115 belong to the same PokéPark Blue illustration as EX Emerald's Rayquaza, Groudon and Kyogre. This subsequent expansion also marked the return of Pokémon Gold Stars following their absence from EX Emerald.",
        },
        {
          name: "POP Series 2",
          reason:
            "Entei 1/17, Raikou 3/17, Suicune 4/17 and Tauros 5/17 provide the remaining four pieces of the PokéPark Blue artwork. Together with the relevant cards from EX Emerald and EX Unseen Forces, they reunite all nine illustrations from the Japanese release.",
        },
      ],
      sources: [
        {
          title: "Pokémon — Official EX Emerald checklist and foil variants",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/checklists/emerald_checklist.pdf",
        },
        {
          title: "Pokémon — EX Emerald card text, illustrators and rarities",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Emerald.pdf",
        },
        {
          title:
            "Bulbapedia — EX Emerald release history, card list and variants",
          url: "https://bulbapedia.bulbagarden.net/wiki/EX_Emerald_(TCG)",
        },
        {
          title:
            "Bulbapedia — Combined illustrations and PokéPark Blue artwork",
          url: "https://bulbapedia.bulbagarden.net/wiki/Combined_illustration_(TCG)",
        },
      ],
      errors: null,
    },
    cardCount: 107,
    era: "EX",
    releaseYear: 2005,
  },
  "EX FireRed & LeafGreen": {
    collector_guide: {
      set_snapshot: {
        name: "EX FireRed & LeafGreen",
        series: "EX Series",
        release_date: "2004-08-30",
        main_set_count: 112,
        secret_rare_count: 4,
        total_card_count: 116,
        master_set_count: 219,
        key_features: [
          "Kanto Pokémon",
          "Original Starter Trio",
          "Pokémon-ex",
          "Legendary Bird Secret Rares",
          "Poké Ball Reverse Holos",
        ],
        summary: [
          "EX FireRed & LeafGreen marked the sixth expansion of the EX Series, celebrating the Game Boy Advance remakes of Pokémon's original adventure. Released during a Hoenn-dominated era, it returned exclusively to Generation I Pokémon, representing 94 distinct species and reimagining familiar favorites through contemporary artwork and mechanics.",
          "Released in English on August 30, 2004, the expansion contains 112 standard cards and four secret rares, bringing the numbered collection to 116. Its defining attractions include the original three fully evolved starters as Pokémon-ex, distinctive reverse holos and the first secret rare Pokémon-ex in the English TCG.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "Kanto revisited through the EX era",
          description:
            "Every Pokémon belongs to the original 151 species. The expansion also revisits familiar Base Set mechanics, including Venusaur's Energy Trans and Charizard's ability to convert attached Energy into Fire Energy. These connections make it particularly rewarding to display corresponding cards from both generations together.",
        },
        {
          title: "The first secret rare Pokémon-ex",
          description:
            "The expansion extended the Pokémon-ex mechanic into secret rare territory for the first time in English. Nine Pokémon-ex appear within the standard numbering, followed by three additional Pokémon-ex beyond 112. The latter share a distinctive cracked-ice foil treatment that visually separates them from their standard counterparts.",
        },
        {
          title: "A distinctive generation of reverse holos",
          description:
            "Reverse holos feature reflective Energy symbols within the illustration. Rare and holo rare reverses additionally carry a large reflective Poké Ball behind the attack text. This design sits between the type-symbol reverses of EX Hidden Legends and the expansion-logo stamps introduced in EX Team Rocket Returns.",
        },
        {
          title: "Illustrators follow entire evolutionary families",
          description:
            "Several evolutionary lines retain one illustrator throughout all three stages. Atsuko Nishida illustrates Caterpie through Butterfree, Hajime Kusajima handles Weedle through Beedrill, and Tomokazu Komiya draws Bellsprout through Victreebel. Arranging these families together reveals how each artist interprets growth and transformation.",
        },
      ],
      key_chase_cards: [
        {
          name: "Charizard ex",
          number: "105/112",
          description:
            "Charizard's first Pokémon-ex appearance remains the expansion's defining collectible. Hiromichi Sugiyama's dramatic, flame-filled illustration complements an imposing 160 HP and a 200-damage Burn Down attack. Its Energy Flame Poké-Body also recalls the original Base Set Charizard, giving collectors a direct connection between two generations of card design.",
        },
        {
          name: "Gengar ex",
          number: "108/112",
          description:
            "Mitsuhiro Arita places a dark, sharply silhouetted Gengar against a luminous purple background, allowing its red eyes and enormous grin to dominate the composition. The restrained artwork works particularly well with the surrounding silver foil. Its Poltergeist attack also captures Gengar's mischievous personality by exploiting Trainer cards in the opponent's hand.",
        },
        {
          name: "Blastoise ex",
          number: "104/112",
          description:
            "Hikaru Koike's close-up perspective emphasizes Blastoise's cannons and armored silhouette. Energy Rain revisits the original Blastoise's famous Rain Dance mechanic, allowing repeated Water Energy attachments at the cost of damage counters. That mechanical connection makes it especially compelling alongside its Base Set predecessor.",
        },
        {
          name: "Venusaur ex",
          number: "112/112",
          description:
            "Ryo Ueda's tightly framed illustration gives Venusaur an imposing presence beneath its enormous flower. Its Energy Trans ability preserves the signature mechanic of Base Set Venusaur. As the final standard-numbered card, it also provides a satisfying endpoint for collectors completing the main checklist.",
        },
        {
          name: "Articuno ex",
          number: "114/112",
          description:
            "Articuno's outstretched wings and pale blue coloring complement the fractured, ice-like foil exceptionally well. It opens the consecutive legendary bird trio, all illustrated by Ryo Ueda and sharing 110 HP and the Legendary Ascent Poké-Power. Together they form one of the expansion's most cohesive displays.",
        },
      ],
      hidden_gems: [
        {
          name: "Bellsprout",
          number: "53/112",
          description:
            "Tomokazu Komiya depicts Bellsprout reclining with closed eyes against a dark landscape. The quiet composition becomes more interesting beside his energetic Weepinbell 51/112 and predatory Victreebel 17/112, creating a three-card progression from peaceful beginnings to a formidable final evolution.",
        },
        {
          name: "Slowpoke",
          number: "80/112",
          description:
            "Yuka Morii's photographed clay model appears sprawled across rough natural terrain. Pair it with her Slowbro 14/112 to appreciate how the same sculptural approach translates from a humble common to a holographic rare.",
        },
        {
          name: "Pidgeot",
          number: "10/112",
          description:
            "Midori Harada's sweeping illustration accompanies one of the era's most influential support Pokémon. Quick Search allowed players to retrieve any card from their deck each turn. Pidgeot helped power Jeremy Maron's 2005 World Championship-winning Queendom deck and inspired the similarly named ability on Pidgeot ex nearly two decades later.",
        },
        {
          name: "VS Seeker",
          number: "100/112",
          description:
            "The first English printing of VS Seeker connects the expansion directly to the FireRed and LeafGreen games. Its ability to recover a discarded Supporter established a useful resource-recycling mechanic that returned in later expansions, making the original uncommon an interesting starting point for a Trainer-focused collection.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 112-card main set comprises 36 commons, 36 uncommons, 14 non-holographic rares, 17 holographic rares and nine Pokémon-ex. Four secret rares extend the numbered checklist to 116.",
          "A conventional English master set requires 219 cards, combining all 116 numbered cards with 103 reverse holos. This counts each standard finish once and excludes promotional variants, printing errors and minor production-code differences.",
          "Allow 13 nine-pocket binder pages for the numbered collection or 25 for the master set. The greatest acquisition challenges are concentrated among the Pokémon-ex, legendary birds and desirable reverse holos.",
        ],
        variants: [
          "Cards 1–17 exist as standard holographic rares and reverse holos. Look for the reflective Poké Ball behind the attack text to identify the reverse versions.",
          "Cards 18–103 exist in regular non-holographic and reverse holographic finishes. Reverse Pokémon cards feature an Energy-symbol foil pattern within the artwork.",
          "Cards 104–112 have one standard Pokémon-ex foil treatment. The secret rares numbered 113–116 have no additional reverse holo counterparts.",
          "Gastly 63/112 exists with an incorrectly printed uncommon diamond and a corrected common circle. Both regular and reverse holo error copies are documented, making this an optional variation hunt.",
          "English non-holographic commons have three production-code variations and uncommons have two. Check the small codes at the bottom left if pursuing an expanded variation collection.",
          "Prerelease-stamped Wartortle 50/112 and Professor Program Prof. Oak's Research 98/112 belong outside the conventional master set.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Very high for a complete numbered collection and exceptionally high for a master set. Charizard ex and Gengar ex create substantial individual acquisition hurdles. The additional 103 reverse holos introduce a different challenge, particularly when seeking clean foil surfaces and consistent condition across popular starter Pokémon.",
        suggested_goals: [
          {
            title: "Six original starter illustrations",
            description:
              "Collect both standard common versions of Bulbasaur 54/112 and 55/112, Charmander 57/112 and 58/112, and Squirtle 82/112 and 83/112. Each pair features different illustrators. Six non-holographic commons make this an accessible introduction, although starter popularity increases demand.",
            difficulty: 18,
          },
          {
            title: "Three artists, three evolutionary lines",
            description:
              "Fill one nine-pocket page with the complete Caterpie, Weedle and Bellsprout families, arranged by illustrator. Six commons and uncommons keep the project manageable, while the three holographic final evolutions add a moderate condition and acquisition challenge.",
            difficulty: 32,
          },
          {
            title: "The legendary bird trio",
            description:
              "Collect Articuno ex 114/112, Moltres ex 115/112 and Zapdos ex 116/112. Their consecutive numbering, shared illustrator and cracked-ice foil make them a natural display. All three are vintage secret rares, making this a demanding three-card goal despite its small size.",
            difficulty: 72,
          },
          {
            title: "Complete the numbered expansion",
            description:
              "Acquire one standard copy of every card numbered 1–116. This captures every distinct card, including all twelve Pokémon-ex and the Charmander box topper. The concentration of sought-after vintage singles makes completion expensive even when accepting lightly played copies.",
            difficulty: 90,
          },
          {
            title: "Complete the 219-card master set",
            description:
              "Add all 103 eligible reverse holos to the numbered collection. This preserves the expansion's full range of standard foil treatments. Locating desirable reverse holos individually, inspecting surface wear and completing the expensive Pokémon-ex lineup make this an exceptionally demanding undertaking.",
            difficulty: 96,
          },
        ],
        product_notes:
          "English booster boxes contained 36 nine-card packs. Four wrapper designs featured Charizard, Blastoise, Venusaur and Pikachu. Charmander 113/112 was distributed separately inside booster boxes as a box topper, so opening individual packs cannot complete the numbered set. FireRed and LeafGreen theme decks were also released.",
      },
      interesting_trivia: [
        {
          title: "Two Mr. Mime ex cards with complementary defenses",
          description:
            "Mr. Mime ex 110/112 has Magic Odds, which prevents specified damage amounts beginning at 10 and increasing in steps of 20. Mr. Mime ex 111/112 has Magic Evens, beginning at 20 instead. Both share the same attack, HP and illustrator, with contrasting artwork that makes them an unusually deliberate pair.",
        },
        {
          title: "Charmander was a secret rare twice",
          description:
            "Charmander 113/112 shares its attacks with EX Dragon's secret rare Charmander 98/97. The earlier printing features Mitsuhiro Arita's artwork, while the FireRed & LeafGreen version uses Ken Sugimori artwork originally distributed through a Japanese Meiji Chocolate promotion.",
        },
        {
          title: "A championship pairing hidden in consecutive numbers",
          description:
            "Nidoqueen 9/112 and Pidgeot 10/112 sit beside one another in the checklist. Jeremy Maron's 2005 World Championship-winning Queendom deck contained four copies of Nidoqueen and three copies of Pidgeot, making these adjacent holos a meaningful competitive-history pairing.",
        },
        {
          title: "Caterpie can find its entire evolutionary family",
          description:
            "Caterpie 56/112 has an attack called Signs of Evolution that searches the deck for both Metapod and Butterfree. All three cards are illustrated by Atsuko Nishida, reinforcing the connection between their artwork and gameplay.",
        },
      ],
      collector_verdict:
        "EX FireRed & LeafGreen is particularly rewarding for collectors who grew up with Kanto and appreciate the distinctive silver-bordered Pokémon-ex design. Its coordinated evolutionary artwork and unusual reverse holos give the lower rarities considerable collecting appeal. Budget-conscious collectors can build attractive illustrated families, while completing the expansion requires a substantial commitment to increasingly difficult vintage singles.",
      related_expansions: [
        {
          name: "Flight of Legends",
          reason:
            "Released in Japan on April 9, 2004, this 82-card expansion launched the Japanese PCG era. Articuno ex, Moltres ex and Zapdos ex appear within its regular numbering as 036/082, 024/082 and 043/082 respectively. The three fully evolved starter Pokémon-ex originated in separate Japanese Random Constructed Starter Decks.",
        },
        {
          name: "Base Set",
          reason:
            "The original Venusaur, Charizard and Blastoise provide direct mechanical and thematic comparisons with their 2004 Pokémon-ex counterparts. Displaying the six cards together illustrates how the TCG reinterpreted its most recognizable evolutionary trio.",
        },
        {
          name: "EX Dragon",
          reason:
            "Its secret rare Charmander, Charmeleon and Charizard form an earlier tribute to Kanto's Fire-type starter family. Charmander 98/97 is especially relevant because its gameplay design was reused for the FireRed & LeafGreen box topper with different artwork.",
        },
        {
          name: "EX Team Rocket Returns",
          reason:
            "The immediately following English expansion introduced set-logo stamps on reverse holos and Pokémon ☆ cards. Collecting examples from both expansions demonstrates a significant transition in EX-era foil design and chase-card rarity.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon – Official EX FireRed & LeafGreen Checklist and Foil Variants",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/checklists/fireredleafgreen_checklist.pdf",
        },
        {
          title:
            "Pokémon – Complete Card Text, Illustrator Credits and Secret Rares",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_FireRed_and_LeafGreen.pdf",
        },
        {
          title: "PSA – Collecting 2004 Pokémon EX Fire Red Leaf Green",
          url: "https://www.psacard.com/articles/articleview/10126/psa-set-registry-collecting-2004-poke-mon-ex-fire-red-leaf-green-breathing-into-tcg",
        },
        {
          title:
            "Bulbapedia – English and Japanese Set Lists and Release History",
          url: "https://bulbapedia.bulbagarden.net/wiki/EX_FireRed_%26_LeafGreen_(TCG)",
        },
      ],
      errors: null,
    },
    cardCount: 116,
    era: "EX",
    releaseYear: 2004,
  },
  "EX Hidden Legends": {
    collector_guide: {
      set_snapshot: {
        name: "EX Hidden Legends",
        series: "EX Series",
        release_date: "2004-06-14",
        main_set_count: 101,
        secret_rare_count: 1,
        total_card_count: 102,
        master_set_count: 194,
        key_features: [
          "Legendary Giants",
          "Pokémon-ex",
          "Dual-Type Pokémon",
          "Energy Symbol Reverse Holos",
          "Shard Foil",
          "Ancient Technical Machines",
        ],
        summary: [
          "EX Hidden Legends is the fifth English EX Series expansion, drawing inspiration from the mysterious ruins of Pokémon Ruby and Sapphire. Regice, Regirock and Registeel made their English TCG debuts together, accompanied by cards depicting their ancient sanctuaries. The expansion also marked the end of e-Reader compatibility in English Pokémon cards.",
          "Released on June 14, 2004, the set contains 101 main-set cards, including nine Pokémon-ex, plus one secret rare, Groudon 102/101. Its distinctive Energy-symbol reverse holos, dual-type Pokémon and unusually elaborate foil treatments make it a particularly interesting chapter in the evolution of EX-era card design.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "The three sealed ruins of Hoenn",
          description:
            "The expansion brings the legendary giants' mythology into the Trainer cards. Island Cave, Desert Ruins and Ancient Tomb represent the locations where players encounter Regice, Regirock and Registeel respectively in Ruby and Sapphire. Three Ancient Technical Machines representing Ice, Rock and Steel complete the theme. Together, these cards offer collectors a nine-card interpretation of one of Hoenn's most memorable puzzles.",
        },
        {
          title: "A turning point in card design",
          description:
            "EX Hidden Legends was the first English EX Series expansion without e-Reader dot codes. Removing the scanning strip restored a narrower bottom border, providing a visible dividing line between early Nintendo-era cards and the subsequent EX expansions. The new reverse holo treatment introduced reflective Energy symbols within the artwork.",
        },
        {
          title: "Dual typing beyond the villainous teams",
          description:
            "Following the introduction of dual-type cards in EX Team Magma vs Team Aqua, Hidden Legends extended the mechanic to Pokémon without team affiliations. Jirachi and Metagross combine Psychic and Metal, while Dark Celebi combines Grass and Darkness. Their two-tone card designs and paired type symbols make these early experiments particularly easy to identify.",
        },
        {
          title: "Castform's interchangeable weather forms",
          description:
            "Four separate Castform cards share the Temperamental Weather Poké-Power, allowing players to switch forms directly from their deck while retaining attached cards, damage and Special Conditions. Each weather form also interacts with a particular Stadium. The quartet translates Castform's signature video-game ability into a coordinated collection of cards.",
        },
      ],
      key_chase_cards: [
        {
          name: "Regice ex",
          number: "97/101",
          description:
            "Mitsuhiro Arita's translucent blue Regice appears suspended among fractured reflections. The angular shard foil complements its crystalline anatomy exceptionally well. As Regice's English TCG debut and the first card in the consecutively numbered legendary trio, it captures the expansion's identity particularly effectively.",
        },
        {
          name: "Regirock ex",
          number: "98/101",
          description:
            "Arita uses an exaggerated foreground arm and angular stone surfaces to convey Regirock's enormous weight. The fragmented foil echoes its rocky construction. Its Healing Stone Poké-Body also creates a fitting connection with Desert Ruins, the Stadium representing its home in Hoenn.",
        },
        {
          name: "Registeel ex",
          number: "99/101",
          description:
            "Registeel's smooth metallic body and seven glowing red dots stand out against the fragmented silver background. Arita's contrasting treatment of metal, stone and ice across the three legendary giants makes the completed trio especially rewarding to display together.",
        },
        {
          name: "Ninetales ex",
          number: "96/101",
          description:
            "Ryo Ueda depicts a luminous, golden Ninetales advancing through darkness, with a much larger pair of eyes emerging behind it. The composition gives visual meaning to its Intense Glare attack. Its connections to the original Base Set holographic Pokémon and its first Pokémon-ex appearance broaden its appeal beyond Hoenn collectors.",
        },
        {
          name: "Dark Celebi",
          number: "4/101",
          description:
            "Ken Ikuji's bright green Celebi floats among leaves against a deep purple background. It is the expansion's only Dark Pokémon and the first Basic Pokémon to receive the Dark designation. Its unusual Grass/Darkness typing and different Japanese counterpart make it a particularly significant collectible for specialists in regional variations.",
        },
      ],
      hidden_gems: [
        {
          name: "Exploud",
          number: "6/101",
          description:
            "Tomokazu Komiya fills the illustration with an enormous open mouth, jagged shapes and contrasting colors that almost communicate sound. Exploud was the first Pokémon TCG card with four attacks, arranged in a satisfying progression from one to four Colorless Energy.",
        },
        {
          name: "Ninetales",
          number: "22/101",
          description:
            "Toshinao Aoki's warm, sunset-colored landscape offers a striking companion to the dramatic Ninetales ex. There is also a clever gameplay connection. Its Safeguard Poké-Body prevents damage and other effects from opposing Pokémon-ex, making this ordinary rare immune to its more prestigious counterpart's attacks.",
        },
        {
          name: "Swalot",
          number: "50/101",
          description:
            "Yuka Morii's sculpted purple Swalot sits among real foliage, creating a miniature wildlife photograph. Pair it with her Gulpin 62/101 for a complete clay-model evolution line. Swalot also received the expansion's Prerelease stamp, giving variant collectors an additional printing to pursue.",
        },
        {
          name: "Ancient Technical Machine [Rock]",
          number: "85/101",
          description:
            "Mitsuhiro Arita illustrates a mysterious suspended stone inside an ancient device. Its Stone Generator attack removes the highest Evolution Stage from every opposing Evolved Pokémon, potentially dismantling an entire board. The combination of unusual gameplay and archaeological imagery makes it a particularly interesting uncommon.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 101-card main set comprises 32 commons, 33 uncommons, 12 non-holo rares, 15 holographic rares and nine Pokémon-ex. Adding Groudon 102/101 completes the 102 uniquely numbered cards.",
          "The conventional master set contains 194 cards, comprising all 102 numbered cards and 92 reverse holos. Groudon is counted once because it has its own set number, although it was distributed as a booster-box topper. The remaining 193 printings were available through booster packs.",
          "For collectors buying singles, the biggest increase in difficulty comes from assembling the nine Pokémon-ex and then locating clean reverse holos. Completing the reverse run requires a second version of every common, uncommon and conventional rare in the expansion.",
        ],
        variants: [
          "Cards 1–15 have both a conventional holographic printing and a reverse holo printing. The reverse versions feature reflective Energy symbols across the illustration and a foil rarity star.",
          "Cards 16–92 have standard non-holo and reverse holo versions. On Pokémon cards, look for the faint reflective type symbol in the attack area. Tilt the card under directional light when identifying poorly photographed listings.",
          "Cards 93–101 have one holographic printing each. Regice ex, Regirock ex and Registeel ex feature distinctive angular shard foil extending across the card.",
          "English non-holo commons have three documented bottom-left code variations, while uncommons have two. These minor printing differences fall outside the conventional 194-card finish-based master set.",
          "The non-holo Metagross 11/101 from the Wish Maker theme deck, Prerelease Swalot and stamped tournament prize cards are additional specialist targets excluded from the master-set count.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "High. The ordinary commons and uncommons provide an accessible entry point, but completing all nine original Pokémon-ex requires a substantial increase in spending. A master set adds 92 reverse holos with reflective surfaces susceptible to scratching. Consistent condition across the collection can be more difficult to achieve than simply obtaining every card number.",
        suggested_goals: [
          {
            title: "Castform's four seasons",
            description:
              "Collect Castform 30/101, Rain Castform 23/101, Snow-cloud Castform 25/101 and Sunny Castform 26/101. One uncommon and three non-holo rares recreate the complete weather-changing mechanic. The small number of cards and absence of premium rarities keep this approachable.",
            difficulty: 14,
          },
          {
            title: "The ancient ruins of Hoenn",
            description:
              "Collect all six Trainer cards numbered 84–89. Arrange each Ancient Technical Machine beside its corresponding legendary location. All six are uncommons, making the standard printings a relatively inexpensive way to capture the expansion's central theme.",
            difficulty: 17,
          },
          {
            title: "The legendary giants display",
            description:
              "Combine the three Ancient Technical Machines and three ruin Stadiums with Regice ex, Regirock ex and Registeel ex to fill a nine-pocket binder page. The six Trainers are accessible, while the three original Pokémon-ex account for most of the acquisition cost and condition-related difficulty.",
            difficulty: 60,
          },
          {
            title: "Complete numbered collection",
            description:
              "Acquire one copy of every numbered card, including Groudon 102/101. This preserves every original illustration and card design without requiring duplicate finishes. The nine Pokémon-ex, 15 holographic rares and separately distributed Groudon make completion a substantial vintage collecting project.",
            difficulty: 80,
          },
          {
            title: "194-card master set",
            description:
              "Collect every numbered card and all 92 reverse holos. The unusual foil treatment makes the parallel collection visually worthwhile, but finding individual reverse rares and clean copies of less frequently listed commons and uncommons considerably increases the time and expense involved.",
            difficulty: 92,
          },
        ],
        product_notes:
          "English booster boxes contained 36 nine-card packs. The four wrapper designs featured Metagross, Regice, Regirock and Registeel. Groudon 102/101 was supplied as a box topper, so opening individual boosters cannot complete the numbered collection. Forest Guardian and Wish Maker were the two accompanying theme decks.",
      },
      interesting_trivia: [
        {
          title: "The official checklist misspells Ninetales twice",
          description:
            "Pokémon's original English checklist spells both Ninetales 22/101 and Ninetales ex 96/101 as Ninetails. The printed cards carry the correct spelling, making this an error in the accompanying checklist.",
        },
        {
          title: "Two missing weather Stadiums",
          description:
            "Rain Castform and Sunny Castform explicitly reference Low Pressure System and High Pressure System. Both Stadiums appeared in Japan's Undone Seal expansion, but English collectors must look to EX Dragon for their original English printings.",
        },
        {
          title: "Groudon and Kyogre can bring each other to a standstill",
          description:
            "Groudon ex and Kyogre ex share the Mark of Antiquity Poké-Body. Each prevents the opposing legendary species and Rayquaza ex from attacking while Active. Facing one another, the two rivals can create a mutual stalemate.",
        },
        {
          title: "A secret rare with convenience-store origins",
          description:
            "Mitsuhiro Arita's Groudon 102/101 originally appeared in Japan as two ADV-P promotional printings, 026/ADV-P and 027/ADV-P, distributed through a 2003 Pokémon Fair campaign at participating 7-Eleven stores.",
        },
      ],
      collector_verdict:
        "EX Hidden Legends is particularly rewarding for collectors who remember discovering the legendary giants in Ruby and Sapphire. Its coordinated illustrations, unusual reverse holos and transition away from e-Reader technology give it substantial appeal for card-design enthusiasts. Budget-conscious collectors can build meaningful weather, evolution or ruins-themed displays, while completing the original Pokémon-ex and reverse holo runs presents a demanding long-term project.",
      related_expansions: [
        {
          name: "Undone Seal (とかれた封印)",
          reason:
            "Released in Japan on January 16, 2004, this 83-card expansion was the final main release of the Japanese ADV era and the principal source for EX Hidden Legends. Its different numbering, two additional weather Stadiums and absence of Dark Celebi make a side-by-side comparison especially interesting.",
        },
        {
          name: "EX Dragon",
          reason:
            "High Pressure System 85/97 and Low Pressure System 86/97 provide the missing Stadiums referenced by Sunny Castform and Rain Castform. Adding these cards to the four Castform forms and Magnetic Storm recreates their complete weather-related collection.",
        },
        {
          name: "EX Team Rocket Returns",
          reason:
            "This expansion developed the dual-type Dark Pokémon concept previewed by Dark Celebi. Its Japanese counterpart, Rocket Gang Strikes Back, contains Rocket's Celebi 071/084, which shares Ken Ikuji's illustration with Dark Celebi but carries a different name and pure Darkness typing.",
        },
        {
          name: "EX Emerald",
          reason:
            "Regice ex, Regirock ex and Registeel ex return in another consecutive sequence numbered 98/106 through 100/106. Their new mechanics reward the presence of other legendary giants, making the two trios a natural six-card comparison of successive EX-era designs.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon — Official EX Hidden Legends Checklist and Foil Variants",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/checklists/hiddenlegends_checklist.pdf",
        },
        {
          title: "Pokémon — EX Hidden Legends Card Text and Illustrator Index",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Hidden_Legends.pdf",
        },
        {
          title: "PSA — Collecting 2004 Pokémon EX Hidden Legends",
          url: "https://www.psacard.com/articles/articleview/10094/psa-set-registry-collecting-2004-poke-mon-ex-hidden-legends-overlooked",
        },
        {
          title:
            "Bulbapedia — EX Hidden Legends English and Japanese Set Lists",
          url: "https://bulbapedia.bulbagarden.net/wiki/EX_Hidden_Legends_(TCG)",
        },
      ],
      errors: null,
    },
    cardCount: 102,
    era: "EX",
    releaseYear: 2004,
  },
  "EX Holon Phantoms": {
    collector_guide: {
      set_snapshot: {
        name: "EX Holon Phantoms",
        series: "EX Series",
        release_date: "2006-05-03",
        main_set_count: 110,
        secret_rare_count: 1,
        total_card_count: 111,
        master_set_count: 209,
        key_features: [
          "Delta Species Pokémon",
          "Gold Star Pokémon",
          "Four Deoxys Formes",
          "Stamped Reverse Holos",
          "Holographic Basic Energy",
          "Shiny Gyarados",
        ],
        summary: [
          "EX Holon Phantoms is the thirteenth expansion of the EX Series, taking collectors beyond Holon's research laboratories into the forests surrounding a mysterious lake. Its central attraction is the imaginative reinterpretation of familiar Pokémon through unusual elemental types, including Metal-type Pikachu, Lightning-type Mewtwo and Fire-type Gyarados.",
          "Released on May 3, 2006, the English expansion contains 110 main-set cards and one secret rare. Its 50 Delta Species Pokémon include four distinct Deoxys formes and the first Delta Species Gold Star. Three Pokémon-ex, three Gold Stars and six holographic basic Energy cards round out an unusually varied collector checklist.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "Delta Species expands beyond dual typing",
          description:
            "Of the 50 Delta Species Pokémon, 40 have a single type and 10 have dual types that include Metal. This broadens the design approach established in EX Delta Species. Even familiar evolutionary families become unpredictable, with Water-type Oddish evolving into Psychic-type Gloom before branching into Water-type Bellossom or Psychic/Metal-type Vileplume.",
        },
        {
          title: "Four consecutive Deoxys formes",
          description:
            "Cards 3 through 6 depict Attack, Defense, Normal and Speed Formes as Darkness, Metal, Colorless and Lightning types respectively. Each has a different illustrator and shares the Form Change Poké-Power, allowing players to exchange Deoxys without losing attached cards or damage counters. Together they form a particularly coherent four-card display.",
        },
        {
          title: "Holon's environment influences gameplay",
          description:
            "Holon Lake gives Delta Species Pokémon an attack that searches for another Delta Species Pokémon, while Holon Adventurer rewards discarding one with an extra card draw. These interactions give the location and its inhabitants a shared mechanical identity, making the supporting Trainer cards worthwhile additions to a themed collection.",
        },
        {
          title: "A distinctive holographic treatment",
          description:
            "The reverse holos feature the expansion logo inside the illustration and a refractive foil background. The set also closes its regular numbering with six holographic basic Energy cards featuring electrified artwork. Both treatments give collectors visually consistent alternatives to pursuing the highest rarities.",
        },
      ],
      key_chase_cards: [
        {
          name: "Pikachu ☆",
          number: "104/110",
          description:
            "Masakazu Fukuda depicts a Shiny Pikachu with folded arms, a confident expression and an oversized tail extending beyond the illustration frame. Its warm orange coloration contrasts sharply with the dark, electrically charged background. The combination of Pokémon's mascot, distinctive personality and Gold Star design makes it a defining Pikachu collectible.",
        },
        {
          name: "Gyarados ☆ δ",
          number: "102/110",
          description:
            "The first Delta Species Gold Star combines the red Shiny Gyarados familiar from the Johto games with an unexpected Fire typing. Fukuda's aggressive, open-mouthed composition carries the Pokémon beyond the artwork border. It is one of only three Gold Stars to bear the Delta Species designation.",
        },
        {
          name: "Mewtwo ☆",
          number: "103/110",
          description:
            "Fukuda's Mewtwo reaches beyond the illustration frame against a dark, luminous background. Its unusual yellow-green tail recalls earlier Shiny Mewtwo coloration. Alongside the expansion's Lightning-type Mewtwo, it offers collectors two dramatically different interpretations of the same legendary Pokémon.",
        },
        {
          name: "Mew ex",
          number: "100/110",
          description:
            "Ryo Ueda uses Mew's sweeping pink tail and concentric purple light to create a strong impression of depth. Its Psychic Vision Poké-Power allowed players to inspect an opponent's hand from the Bench. The card also connects the English expansion to Japan's Gift Box Mew • Lucario.",
        },
        {
          name: "Mew",
          number: "111/110",
          description:
            "The expansion's sole secret rare features Ken Sugimori's illustration of Mew surrounded by luminous trails and a starry holographic background. Its artwork originated in a Japanese Meiji chocolate promotion, giving the card an unusual distribution history. The booster-exclusive holographic version completes the numbered English set.",
        },
      ],
      hidden_gems: [
        {
          name: "Holon's Castform",
          number: "44/110",
          description:
            "Mitsuhiro Arita depicts Castform hovering above vegetation in soft light. This unassuming uncommon could function as a Basic Pokémon or provide two Energy of any type when attached under the required conditions. Its Delta Draw attack also rewards building an entire board of Delta Species Pokémon.",
        },
        {
          name: "Bellossom δ",
          number: "19/110",
          description:
            "Kagemaru Himeno's playful illustration surrounds Bellossom with bubbles, embracing its unusual Water typing. Its Fellowship Poké-Body lets it borrow attacks from members of its evolutionary family, including Vileplume. Displaying the entire branching family reveals how closely the artwork, typing and gameplay fit together.",
        },
        {
          name: "Magikarp δ",
          number: "69/110",
          description:
            "Midori Harada's energetic composition captures Magikarp bursting through moving water, while the silver Metal-type card frame creates an unexpected visual contrast. Its sole attack remains Splash. Pair it with the Lightning/Metal Gyarados numbered 8 for an accessible illustration of Holon's unusual evolutionary lines.",
        },
        {
          name: "Pikachu δ",
          number: "79/110",
          description:
            "Atsuko Nishida, Pikachu's original character designer, illustrates this Metal-type version bounding beneath a blue sky. Its Steel Headbutt attack reinforces the unusual typing. The adjacent Lightning-type Pikachu numbered 78 makes an especially effective comparison of two artists interpreting the same Pokémon.",
        },
      ],
      collecting_notes: {
        summary: [
          "The main set comprises 110 numbered positions. Adding Mew 111/110 brings the complete numbered collection to 111 cards. The booster-only master set contains 209 cards, calculated by adding 98 reverse holos to those 111 numbered cards.",
          "The principal financial obstacle is the three Gold Stars. All three fall within the main numbering, so even a collection that excludes secret rares and reverse holos requires them. Collectors seeking the expansion's distinctive identity at a lower cost can concentrate on its regular Delta Species cards.",
        ],
        variants: [
          "Cards 1–17 have a standard holographic printing and a stamped reverse holographic printing.",
          "Cards 18–98 have a standard non-holographic printing and a stamped reverse holographic printing.",
          "Identify reverse holos by the EX Holon Phantoms logo in the lower-right corner of the illustration. Rare reverse holos also feature distinctive gold lettering.",
          "Cards 99–110 have one booster-pack holographic printing each. This includes the three Pokémon-ex, three Gold Stars and six basic Energy cards.",
          "Mew 111/110 is holographic in booster packs. The non-holographic version distributed with early Lucario and the Mystery of Mew DVDs is excluded from the booster-only master set.",
          "The exclusive holographic Latias 21/110 and Latios 22/110 from the theme decks, along with the prerelease-stamped Exeggutor 41/110, are also excluded from the master-set count.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Very high. The three Gold Stars account for a disproportionate share of the acquisition cost, while the 98 stamped reverse holos create a separate challenge for completionists. Inspect older foils under angled lighting for scratches and surface wear, particularly when purchasing cards from photographs that conceal the reflective areas.",
        suggested_goals: [
          {
            title: "Explore Holon Lake",
            description:
              "Collect regular copies of Psyduck δ 81/110, Golduck δ 43/110 and Holon Lake 87/110. The Lightning-type evolutionary pair interacts thematically with the Stadium, and Golduck's Delta Block can prevent opponents from replacing it. Three common or uncommon cards make this an approachable starting point.",
            difficulty: 12,
          },
          {
            title: "Build a nine-card fossil page",
            description:
              "Arrange Anorith and Armaldo, Lileep and Cradily, Kabuto and Kabutops, and Omanyte and Omastar around Aerodactyl. All nine are Delta Species Pokémon. Four regular holographic evolutions raise the cost, but the remaining cards are commons and an uncommon.",
            difficulty: 34,
          },
          {
            title: "Complete the Deoxys quartet",
            description:
              "Collect the four standard holographic Deoxys cards numbered 3–6. Their consecutive numbering, distinct formes, different types and individual illustrators create a rewarding display. Demand for Deoxys and the cost of four vintage holos make this a moderately challenging project.",
            difficulty: 48,
          },
          {
            title: "Collect 49 regular Delta Species Pokémon",
            description:
              "Acquire one copy of every Delta Species Pokémon except Gyarados ☆ δ. This captures nearly the entire central theme, including all 17 opening holographic rares. The number of vintage singles and desirable characters such as Rayquaza, Mewtwo and Pikachu make it substantial without requiring a Gold Star.",
            difficulty: 68,
          },
          {
            title: "Complete all 111 numbered cards",
            description:
              "Collect every numbered card through secret rare Mew, including all three Gold Stars. The three Pokémon-ex and numerous holographic rares add meaningful expense, but securing the Gold Star trio is the dominant challenge even when purchasing ungraded, played copies.",
            difficulty: 93,
          },
          {
            title: "Complete the 209-card booster master set",
            description:
              "Add every eligible stamped reverse holo to the complete numbered collection. Finding all 98 additional variants, including sought-after Pokémon and less frequently listed commons, requires considerable patience alongside the financial commitment of the Gold Stars.",
            difficulty: 97,
          },
        ],
        product_notes:
          "The expansion was released in nine-card booster packs and two 60-card theme decks, FireMist and FloodRush. The decks feature exclusive holographic versions of Latias and Latios respectively. Collectors pursuing every English printing should track these separately from booster-pack variants.",
      },
      interesting_trivia: [
        {
          title: "Latias and Latios swap illustrators",
          description:
            "Masakazu Fukuda illustrated Latias 11/110 and Latios 22/110, while Mitsuhiro Arita illustrated Latios 12/110 and Latias 21/110. The four cards form a matching pair of artist comparisons.",
        },
        {
          title: "The Japanese Gold Star pair was reversed",
          description:
            "Japan's Gift Box Mew • Lucario numbered Pikachu ☆ 001/002 and Mewtwo ☆ 002/002. Their English counterparts appear in the opposite order at 104/110 and 103/110.",
        },
        {
          title: "A secret rare missing from the official checklist",
          description:
            "Pokémon's original printable checklist ends at Fighting Energy 110/110. Its separate official card reference includes Mew 111/110, so collectors relying exclusively on the checklist can overlook the final card.",
        },
        {
          title: "Every opening holo is a Delta Species Pokémon",
          description:
            "All 17 holographic rares numbered 1–17 carry the Delta Species designation. Collecting that opening sequence produces a concentrated showcase of the expansion's central design concept.",
        },
      ],
      collector_verdict:
        "EX Holon Phantoms has lasting appeal for collectors who enjoy familiar Pokémon reimagined through unexpected types, distinctive foil treatments and coordinated artwork. Its evolutionary families, Deoxys quartet and holographic Energy cards offer satisfying smaller projects across different budgets. The Gold Star trio makes full completion particularly demanding, but much of the expansion's creative identity remains accessible through ordinary singles.",
      related_expansions: [
        {
          name: "Holon Phantom (Japanese)",
          reason:
            "Released on January 27, 2006, this 52-card Japanese expansion supplied the central Delta Species theme and Gyarados ☆ δ 008/052. The English release incorporated additional Japanese products, including the three Pokémon-ex and two Gold Stars from Gift Box Mew • Lucario, while omitting that product's Folklore's Lucario ex.",
        },
        {
          name: "EX Delta Species",
          reason:
            "The original introduction of Delta Species Pokémon and Holon's Pokémon that could double as Energy. Comparing Ryo Ueda's Fire/Metal Mewtwo 12/113 with his Lightning-type Mewtwo 24/110 from Holon Phantoms illustrates how the concept developed.",
        },
        {
          name: "EX Dragon Frontiers",
          reason:
            "Its Darkness-type Charizard ☆ δ 100/101 and Water-type Mew ☆ δ 101/101 join Holon Phantoms' Fire-type Gyarados ☆ δ to complete the three-card Delta Species Gold Star group. Masakazu Fukuda illustrated all three.",
        },
        {
          name: "Expedition Base Set",
          reason:
            "Expedition's Mew 19/165 shares the Super Psywave attack with the secret rare Mew from Holon Phantoms. The later printing replaces Hajime Kusajima's artwork with Ken Sugimori's and changes the attack wording from counting attached Energy cards to counting the amount of Energy provided.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon TCG – EX Holon Phantoms official checklist and foil variants",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/checklists/holonphantoms_checklist.pdf",
        },
        {
          title: "Pokémon TCG – EX Holon Phantoms complete card reference",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Holon_Phantoms.pdf",
        },
        {
          title:
            "Pokémon USA – EX Holon Phantoms original release announcement",
          url: "https://web.archive.org/web/20070126121921/http://www.pokemon-tcg.com/p_news/archives/news_1272.jsp",
        },
        {
          title: "Pokémon TCG – EX Dragon Frontiers official card reference",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Dragon_Frontiers.pdf",
        },
      ],
      errors: null,
    },
    cardCount: 111,
    era: "EX",
    releaseYear: 2006,
  },
  "EX Legend Maker": {
    collector_guide: {
      set_snapshot: {
        name: "EX Legend Maker",
        series: "EX Series",
        release_date: "2006-02-13",
        main_set_count: 92,
        secret_rare_count: 1,
        total_card_count: 93,
        master_set_count: 174,
        key_features: [
          "Regi Gold Star Trio",
          "Mew",
          "Pokémon-ex",
          "React Energy",
          "Fossil Pokémon",
          "Cosmos Reverse Holos",
          "Metal-type Pikachu",
        ],
        summary: [
          "EX Legend Maker is the twelfth main expansion of the EX Series, set in the mysterious Mirage Forest and centered on Mew and ancient Pokémon. Released between EX Delta Species and EX Holon Phantoms, it stands apart through its emphasis on Fossil Pokémon, interconnected card mechanics and distinctive Cosmos reverse holofoils.",
          "Released in English on February 13, 2006, the expansion contains 92 main-set cards and one secret rare. Seven Pokémon-ex and three Gold Stars occupy the final ten main-set positions, while the introduction of React Energy connects 22 Pokémon through abilities and attacks that reward its use.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "React Energy and interconnected card design",
          description:
            "React Energy provides one Colorless Energy, with its additional benefits determined by the Pokémon receiving it. Across the set, 22 Pokémon explicitly reference it. Kecleon gains six types simultaneously, Gengar doubles the damage counters placed by Cursed Reaction, and Armaldo ex becomes both Grass and Fighting type. Collecting these cards together reveals how extensively the expansion was designed around a single Energy card.",
        },
        {
          title: "A miniature prehistoric ecosystem",
          description:
            "Nine Fossil Pokémon appear alongside Claw Fossil, Mysterious Fossil and Root Fossil. Strange Cave allows six specified Fossil Pokémon, including Aerodactyl ex from an earlier expansion, to enter play directly from the hand. Several evolutionary families also strengthen one another, giving collectors meaningful connections beyond conventional evolution lines.",
        },
        {
          title: "A distinctive reverse holofoil treatment",
          description:
            "EX Legend Maker interrupted the plain reverse holofoil treatment used in the surrounding expansions with a sparkling Cosmos pattern inside the illustration window. The expansion logo identifies the reverse version. This gives even common Pokémon the visual character of traditional holographic rares and makes the stamped collection particularly appealing to foil enthusiasts.",
        },
        {
          title: "Five Stadiums by one illustrator",
          description:
            "Ryo Ueda illustrated all five Stadiums, including Giant Stump, Power Tree and Strange Cave. Their effects range from restricting Bench space to enabling Fossil Pokémon. Together they establish the expansion's environment through locations that also influence gameplay.",
        },
      ],
      key_chase_cards: [
        {
          name: "Regirock ☆",
          number: "91/92",
          description:
            "Masakazu Fukuda pushes Regirock's enormous fist beyond the illustration frame, creating a striking sense of depth. Its dark brown body and vivid red rock formations distinguish the Shiny coloration, while Final Blast can increase from 30 to 100 damage under its last-stand condition.",
        },
        {
          name: "Registeel ☆",
          number: "92/92",
          description:
            "The final main-set card features a green metallic Registeel reaching beyond the frame against a radiant holographic background. Its smooth, reflective surfaces contrast beautifully with Regirock's angular construction, making the pair particularly effective in a coordinated display.",
        },
        {
          name: "Regice ☆",
          number: "90/92",
          description:
            "Fukuda presents Regice almost symmetrically, with both crystalline arms extending beyond the artwork. Its green-tinted facets and contrasting warm background make the Shiny form visually distinctive. It opens the consecutive three-card Gold Star sequence that defines the expansion's premium collecting appeal.",
        },
        {
          name: "Mew ex",
          number: "88/92",
          description:
            "Ryo Ueda's bright pink Mew floats against flowing green light within a silver holographic border. Its Versatile Poké-Body allowed it to copy attacks from any Pokémon in play, earning it four places in Jason Klaczynski's 2006 World Championship-winning Mewtrick deck. Its later Celebrations reprint reinforces its historical significance.",
        },
        {
          name: "Arcanine ex",
          number: "83/92",
          description:
            "Hikaru Koike captures Arcanine mid-stride with an illuminated mane and sweeping trails of color. The composition gives the illustration unusual movement, while the silver holographic border amplifies its fiery palette. It is especially compelling for collectors of original-generation Pokémon and early Pokémon-ex artwork.",
        },
      ],
      hidden_gems: [
        {
          name: "Fieldworker",
          number: "73/92",
          description:
            "Look closely at the upper-left branches in Ken Sugimori's illustration. A tiny Mew watches the fieldworker from among the berries. This easily overlooked cameo makes the uncommon Supporter an essential companion to the expansion's two dedicated Mew cards.",
        },
        {
          name: "Kecleon",
          number: "37/92",
          description:
            "Tomokazu Komiya depicts a relaxed Kecleon beside a waterfall using bold shapes and expressive shading. Reactive Colors gives it six simultaneous types when React Energy is attached, translating its color-changing identity into one of the expansion's most imaginative mechanics.",
        },
        {
          name: "Omanyte",
          number: "60/92",
          description:
            "Kenichi Toyama's illustration places an oversized, wide-eyed Omanyte in front of two smaller companions. Its playful presentation contrasts with the more naturalistic Fossil illustrations elsewhere in the set. Ancient Tentacles also allows both the Omanyte and Kabuto families to ignore Resistance.",
        },
        {
          name: "Lunatone",
          number: "20/92",
          description:
            "Hisao Nakamura positions Lunatone against a luminous full moon. Its companion Solrock shares the same illustrator and features a complementary daylight scene. Both cards appeared in Miska Saari's 2006 World Championship-winning Suns & Moons deck, giving this inexpensive pairing genuine competitive history.",
        },
      ],
      collecting_notes: {
        summary: [
          "The 92-card main set comprises 27 commons, 26 uncommons, 15 non-holo rares, 14 holo rares, seven Pokémon-ex and three Gold Stars. Pikachu δ at 93/92 brings the complete numbered collection to 93.",
          "The booster-only master set contains 174 cards, comprising 92 regular cards and 82 reverse holos. Pikachu δ was a booster-box exclusive, so it is excluded under the product-exclusive rule. Collectors who include every numbered card alongside all reverse holos should reserve 175 binder pockets.",
        ],
        variants: [
          "Cards 1–14 have standard holo and stamped reverse holo versions. Look for the EX Legend Maker logo inside the lower-right corner of the artwork to distinguish the reverse.",
          "Cards 15–82 have regular non-holo and stamped Cosmos reverse holo versions, including Trainer and Energy cards.",
          "Cards 83–92 have a single booster-pack holo treatment. Pokémon-ex and Gold Stars have no reverse holo equivalents.",
          "Additional promotional printings include Gym Challenge Gengar, Regional Championships Golem and Prerelease Tentacruel. These event-specific versions fall outside the booster-only master set.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Very high. The three Gold Stars already make a numbered collection demanding, while Arcanine ex, Mew ex and the popular regular holos add substantial acquisition costs. Completing the stamped collection introduces another challenge through 82 individual foil surfaces that can show scratches and wear. Collectors buying ungraded singles should establish a consistent condition standard before pursuing the more expensive cards.",
        suggested_goals: [
          {
            title: "Explore Mirage Forest in nine cards",
            description:
              "Collect regular versions of cards 72–80. Place Fieldworker in the center of a nine-pocket page, surrounded by Ryo Ueda's five Stadiums and three Fossils. Every card is common or uncommon, making this an accessible, visually coherent introduction to the expansion.",
            difficulty: 12,
          },
          {
            title: "Complete the prehistoric collection",
            description:
              "Collect Aerodactyl, the Omanyte, Kabuto, Lileep and Anorith evolutionary families, including Armaldo ex. These nine Pokémon fill one binder page. Three regular holo rares and Armaldo ex create a moderate acquisition challenge while keeping the Gold Stars outside the goal.",
            difficulty: 45,
          },
          {
            title: "Find every Mew",
            description:
              "Combine Fieldworker, Kouki Saitou's Mew 10/92 and Ryo Ueda's Mew ex 88/92. The three illustrations show Mew as a hidden forest inhabitant, a close-up portrait and a powerful Pokémon-ex. The two desirable holographic cards account for most of the difficulty.",
            difficulty: 58,
          },
          {
            title: "Complete the Gold Star trio",
            description:
              "Acquire Regice ☆, Regirock ☆ and Registeel ☆. Their consecutive numbering, shared illustrator and coordinated attack design make them a particularly satisfying three-card collection. All three are scarce and expensive even ungraded, especially with clean foil surfaces.",
            difficulty: 94,
          },
          {
            title: "Complete the booster-only master set",
            description:
              "Collect all 174 eligible printings. The combination of three Gold Stars, seven Pokémon-ex and 82 stamped reverse holos makes this a long-term project. Finding consistently well-preserved copies across every rarity adds considerable difficulty beyond completing the numbered set.",
            difficulty: 98,
          },
        ],
        product_notes:
          "English products included booster packs, booster boxes and the Groundbreaker and Shadowquake theme decks. Pikachu δ 93/92 was distributed as a secret booster-box topper and cannot be obtained from individual booster packs. Buyers of Mew ex should also distinguish the original from the World Championships deck printing and the Celebrations version bearing the 25th anniversary Pikachu logo.",
      },
      interesting_trivia: [
        {
          title: "Three synchronized finishing attacks",
          description:
            "All three Gold Stars have 90 HP and attacks beginning with Final. Final Blizzard, Final Blast and Final Laser become stronger under the same condition, when the opponent has one Prize remaining and the respective Regi is its player's only Pokémon in play.",
        },
        {
          title: "Pikachu's chocolate connection",
          description:
            "The Metal-type Pikachu δ is the expansion's only Delta Species Pokémon. Its artwork originally appeared on Japanese promotional card 112/PCG-P, distributed through a Meiji chocolate campaign in October 2005.",
        },
        {
          title: "Two artists, two interpretations of Mew's adaptability",
          description:
            "Kouki Saitou's Mew 10/92 can change its type to match a Defending Pokémon. Ryo Ueda's Mew ex 88/92 can copy attacks. The two cards express Mew's adaptability through different mechanics and contrasting illustration styles.",
        },
      ],
      collector_verdict:
        "EX Legend Maker is particularly rewarding for collectors who appreciate coordinated artwork, Fossil Pokémon and the original Pokémon-ex era. Its stamped Cosmos holos and interconnected card designs provide worthwhile collecting projects at several budgets. The three Gold Stars make full completion exceptionally demanding, but a carefully selected binder page can capture much of the expansion's identity.",
      related_expansions: [
        {
          name: "Mirage Forest",
          reason:
            "The Japanese source expansion released on June 30, 2005, contains 86 cards. Its checklist differs from the English release, including Swablu and Altaria ex, while the English Mew 10/92 originated in Japan's accompanying Mirage's Mew Constructed Starter Deck.",
        },
        {
          name: "EX Emerald",
          reason:
            "Swablu 67/106 and Altaria ex 90/106 appeared here in English before their Japanese Mirage Forest release. EX Emerald also features Hikaru Koike's consecutive Regice ex, Regirock ex and Registeel ex at 98–100, providing an excellent comparison with the Gold Stars.",
        },
        {
          name: "EX Hidden Legends",
          reason:
            "Mitsuhiro Arita illustrated the three Regi Pokémon-ex at 97–99. Combining these with the EX Emerald trio and EX Legend Maker Gold Stars creates a nine-card display comparing three illustrators' interpretations of the same legendary Pokémon.",
        },
        {
          name: "Celebrations",
          reason:
            "The 2021 Classic Collection revisited Mew ex 88/92 with its original artwork and numbering. The anniversary logo and updated foil treatment make it an accessible companion piece to the 2006 original.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon TCG — EX Legend Maker official checklist and foil variants",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/checklists/legendmaker_checklist.pdf",
        },
        {
          title:
            "Pokémon TCG — EX Legend Maker complete card text, artists and rarities",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Legend_Maker.pdf",
        },
        {
          title: "Pokémon TCG — EX Emerald official card reference",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Emerald.pdf",
        },
        {
          title: "Pokémon TCG — Celebrations Classic Collection checklist",
          url: "https://assets.pokemon.com/assets/cms2/pdf/trading-card-game/checklist/25th_web_cardlist_en.pdf",
        },
      ],
      errors: null,
    },
    cardCount: 93,
    era: "EX",
    releaseYear: 2006,
  },
  "EX Power Keepers": {
    collector_guide: {
      set_snapshot: {
        name: "EX Power Keepers",
        series: "EX Series",
        release_date: "2007-02-14",
        main_set_count: 108,
        secret_rare_count: 0,
        total_card_count: 108,
        master_set_count: 199,
        key_features: [
          "Final EX Series Expansion",
          "Hoenn Elite Four",
          "Gold Star Eeveelutions",
          "Pokémon-ex",
          "Stamped Reverse Holos",
          "Holo Basic Energy",
        ],
        summary: [
          "EX Power Keepers closes the English EX Series with a return to Hoenn and the Elite Four of Pokémon Emerald. The sixteenth expansion combines new Stadium cards, familiar competitive Pokémon with fresh illustrations and the distinctive silver-bordered Pokémon-ex that defined the era. It was also the last main expansion to feature set logos on reverse holo artwork.",
          "Released on February 14, 2007, the expansion contains 108 numbered cards and no secret rares. Its lineup includes eight Pokémon-ex, three Gold Star Eeveelutions and six holographic basic Energy cards. Unusually, its Japanese counterpart, World Champions Pack, followed the English release several months later.",
        ],
        expansion_type: "Standard Expansion",
        subsets: null,
      },
      what_defines_this_set: [
        {
          title: "Hoenn’s Elite Four become part of the battlefield",
          description:
            "Sidney, Phoebe, Glacia and Drake each receive a Stadium illustrated by Ryo Ueda. Six Pokémon explicitly reference these Stadiums in their card text. Mightyena gains attack damage under Sidney’s Stadium, while Altaria gradually heals under Drake’s Stadium. These connections give collectors a way to recreate the Elite Four encounters through complementary cards.",
        },
        {
          title: "A retrospective on the EX Series",
          description:
            "Several established cards return with new illustrations, including Blaziken and Delcatty from EX Ruby & Sapphire and Ninetales from EX Hidden Legends. Comparing their original and final-era printings reveals how the artwork, borders and graphic design evolved across the series.",
        },
        {
          title: "The final stamped reverse holos",
          description:
            "EX Power Keepers concludes the sequence of English expansions featuring reverse holos with the expansion logo inside the illustration. The foil appears behind the illustrated subject, and reverse versions of the 13 regular holo rares also feature gold name and HP lettering. These details make even common cards visually distinctive.",
        },
        {
          title: "Three Shiny Pokémon with matching powers",
          description:
            "The original three Eevee evolutions appear as consecutive Pokémon ☆ cards, each illustrated by Masakazu Fukuda. All three are 70 HP Basic Pokémon with color-themed Poké-Powers that activate when played onto the Bench. The rules permitted just one Pokémon ☆ per deck, giving the trio a shared mechanical identity alongside their coordinated artwork.",
        },
      ],
      key_chase_cards: [
        {
          name: "Vaporeon ☆",
          number: "102/108",
          description:
            "Fukuda depicts Shiny Vaporeon in lavender, surging through a burst of water with its forepaws extending beyond the illustration frame. The dramatic contrast between its unusual coloration and the aquatic background makes this one of the clearest visual expressions of the Gold Star concept.",
        },
        {
          name: "Jolteon ☆",
          number: "101/108",
          description:
            "A green Shiny Jolteon leaps through branching lightning, its angular silhouette echoing the electrical discharge behind it. Its Yellow Ray power places a damage counter on each Active Pokémon, giving the illustration’s explosive energy a fitting gameplay counterpart.",
        },
        {
          name: "Flareon ☆",
          number: "100/108",
          description:
            "Fukuda gives Flareon’s oversized tail the visual weight of a roaring flame. Its golden coloration is subtler than the changes seen on the other two Eeveelutions, making the sweeping fur and energetic composition particularly important to its appeal. It opens the consecutive Gold Star trio.",
        },
        {
          name: "Charizard",
          number: "6/108",
          description:
            "Ken Sugimori’s Charizard spreads its wings beneath a crescent moon, creating a quieter, more atmospheric portrait than many attack-focused Charizard illustrations. The artwork previously appeared on Japanese Meiji Chocolate promotional card 054/ADV-P in 2004. The stamped reverse holo adds a particularly collectible English variation.",
        },
        {
          name: "Salamence ex",
          number: "96/108",
          description:
            "Mitsuhiro Arita captures Salamence diving forward against a deep blue background. Its 160 HP and contrasting Fire and Water attacks reflect the ambitious design of late-era Pokémon-ex. Arita also illustrated Flygon ex in this expansion, creating a natural pairing for collectors of Hoenn’s dragons.",
        },
      ],
      hidden_gems: [
        {
          name: "Ninetales",
          number: "19/108",
          description:
            "Tomoaki Imakuni arranges nine intensely yellow tails into a nearly symmetrical fan against dark, swirling colors. Comparing it with Toshinao Aoki’s rendition in EX Hidden Legends reveals how dramatically two illustrators can reinterpret the same playable card.",
        },
        {
          name: "Skitty",
          number: "62/108",
          description:
            "Tomokazu Komiya uses sharp diagonal lines and exaggerated proportions to capture Skitty chasing its tail. The immediately following card, Slakoth, is also illustrated by Komiya and depicts the Pokémon lying motionless in grass. Together, these consecutive commons make an amusing study of movement and stillness.",
        },
        {
          name: "Glalie",
          number: "30/108",
          description:
            "Glalie offers one of the most satisfying Elite Four pairings. Glacia’s Stadium removes its Weakness while Glalie’s Synergy Effect reduces incoming attack damage by 30. Two inexpensive uncommons reproduce the defensive character of Glacia’s Ice-type team through complementary mechanics.",
        },
        {
          name: "Delcatty",
          number: "8/108",
          description:
            "Gold Star illustrator Masakazu Fukuda also painted this elegant Delcatty. Its Energy Draw power complements Blaziken’s Firestarter by putting Energy into the discard pile for Blaziken to recover. Earlier printings of both cards featured in Chris Fulop’s Blaziken Tech deck at the 2004 World Championships.",
        },
      ],
      collecting_notes: {
        summary: [
          "The numbered set and complete set both contain 108 cards. The Gold Stars occupy regular positions 100–102, followed by six holo basic Energy cards at 103–108. There are no additional secret rares or separately numbered subsets.",
          "Pokémon’s official checklist identifies 91 cards with two available booster finishes and 17 with a single finish. Collecting every eligible version therefore requires 199 cards. A numbered collection fits exactly into twelve nine-pocket binder pages, with the three Gold Stars and six basic Energy cards forming the final page.",
        ],
        variants: [
          "Cards 1–13 have a regular holo and a stamped reverse holo. Look for the EX Power Keepers logo in the lower-right corner of the reverse holo illustration, accompanied by gold name and HP lettering.",
          "Cards 14–91 have a standard non-holo and a stamped reverse holo. This includes Trainers and the five Special Energy cards.",
          "Cards 92–108 have one booster-pack finish each, covering the eight Pokémon-ex, three Gold Stars and six holo basic Energy cards.",
          "Additional product-exclusive versions include non-holo Delcatty and Gardevoir, Cosmos holo Mightyena and Dusclops, and the Prerelease-stamped Cacturne. These are excluded from the 199-card booster master set.",
        ],
        pull_rates: null,
        pull_rates_sources: null,
        completion_difficulty:
          "Very high for the numbered set and exceptionally high for the master set. The three Gold Stars account for much of the acquisition cost, even as ungraded singles. The eight Pokémon-ex and Charizard add further expense. Completing the reverse holo collection requires substantially more searching, particularly for copies with clean foil surfaces, intact stamps and minimal edge wear.",
        suggested_goals: [
          {
            title: "Hoenn Elite Four binder page",
            description:
              "Pair Sidney’s Stadium with Mightyena, Phoebe’s with Sableye, Glacia’s with Glalie and Drake’s with Altaria. Place Scott in the center, reflecting his ability to search for Stadium cards. Eight of these nine cards are available as ordinary non-holos, leaving Altaria as the only required holo rare.",
            difficulty: 15,
          },
          {
            title: "Six holographic basic Energy cards",
            description:
              "Collect cards 103–108 to assemble the complete Grass, Fire, Water, Lightning, Psychic and Fighting Energy sequence. The matching foil designs make a cohesive display. Each card has only one booster version, although finding six clean examples requires some patience.",
            difficulty: 29,
          },
          {
            title: "All eight Pokémon-ex",
            description:
              "Complete positions 92–99 to capture the final main-expansion lineup of original Pokémon-ex. Six illustrations are by Ryo Ueda and two by Mitsuhiro Arita. The limited card count keeps the project focused, while the scarcity and cost of vintage silver-bordered holos make it a substantial undertaking.",
            difficulty: 67,
          },
          {
            title: "The complete numbered expansion",
            description:
              "Collect one copy of every number from 1–108. This preserves every unique card design and the original checklist sequence. Acquiring all three Gold Stars alongside Charizard and the eight Pokémon-ex makes the project demanding despite the relatively modest set size.",
            difficulty: 91,
          },
          {
            title: "The 199-card booster master set",
            description:
              "Add all 91 stamped reverse holos to the numbered collection. This captures the final appearance of the EX-era stamped finish across an entire expansion. The Gold Star expense remains, while finding every reverse holo in consistent condition introduces a second major collecting challenge.",
            difficulty: 96,
          },
        ],
        product_notes:
          "English boosters contained nine cards and were distributed in 36-pack booster displays. Two 60-card theme decks, Dark Blast and Mind Game, accompanied the release. Their exclusive foil and non-holo treatments are worth tracking separately when purchasing singles, particularly because they share collector numbers with booster cards.",
      },
      interesting_trivia: [
        {
          title: "English before Japanese",
          description:
            "Japan received World Champions Pack on July 5, 2007, after the Japanese Diamond & Pearl era had already begun. Its release gave Japanese competitors access to cards introduced internationally ahead of the 2007 World Championships.",
        },
        {
          title: "The Gold Stars were once loyalty rewards",
          description:
            "The Japanese Pokémon Players Club originally offered Vaporeon ☆, Jolteon ☆ and Flareon ☆ at 10,000, 20,000 and 30,000 EXP respectively. Their subsequent English booster release gave collectors a different route to obtaining the same illustrations.",
        },
        {
          title: "Walrein destroys its own Trainer’s advantage",
          description:
            "Glacia’s signature Pokémon appears as Walrein ex, yet Glacia’s Stadium excludes Pokémon-ex from its Weakness-removing effect. Walrein ex can instead use Wreck to deal 20 additional damage and discard the Stadium, creating an unexpected interaction within the Elite Four theme.",
        },
      ],
      collector_verdict:
        "EX Power Keepers has lasting appeal as the closing chapter of the EX Series, combining Hoenn nostalgia, memorable Gold Star artwork and the final generation of stamped reverse holos. Its strongest advantage for budget-conscious collectors is the number of meaningful smaller collections available through the Elite Four, illustrator pairings and holographic Energy cards. Completionists face a considerable financial commitment concentrated in three Eeveelutions, followed by the lengthy search for well-preserved reverse holos.",
      related_expansions: [
        {
          name: "World Champions Pack",
          reason:
            "The Japanese counterpart contains 108 cards with a different numbering order. Flareon ☆ is 011/108, Vaporeon ☆ is 015/108 and Jolteon ☆ is 027/108. Japanese-language collectors can compare these printings with both the English expansion and the earlier PLAY promotional versions.",
        },
        {
          name: "POP Series 5",
          reason:
            "Espeon ☆ and Umbreon ☆ complete the five Gold Star Eeveelutions available during the original EX era. Both share Fukuda’s illustrations, 70 HP and the color-themed Ray powers established by the EX Power Keepers trio. Their English promotional printings are non-holographic.",
        },
        {
          name: "EX Ruby & Sapphire",
          reason:
            "The first and last English EX Series expansions share important cards, including Blaziken and Delcatty. Their updated illustrations provide a particularly rewarding comparison between the beginning and end of the era.",
        },
        {
          name: "EX Dragon Frontiers",
          reason:
            "The immediately preceding expansion features Gold Star Charizard and Mew alongside Delta Species Pokémon. Collecting the two expansions together captures the final transition from unusual type-shifted Pokémon to the Hoenn-focused conclusion of the EX Series.",
        },
      ],
      sources: [
        {
          title:
            "Pokémon TCG — Official EX Power Keepers checklist and foil variants",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/checklists/powerkeepers_checklist.pdf",
        },
        {
          title:
            "Pokémon TCG — EX Power Keepers card text and illustrator guide",
          url: "https://assets.pokemon.com/assets/cms/pdf/tcg/carddex/EX_Power_Keepers.pdf",
        },
        {
          title:
            "Pokémon USA — Original EX Power Keepers release announcement archived by Pojo",
          url: "https://www.pojo.com/pokemon/news/2006/11-27.shtml",
        },
        {
          title: "Pokémon Card Game Japan — World Champions Pack card database",
          url: "https://www.pokemon-card.com/card-search/index.php?mode=statuslist&pg=11",
        },
      ],
      errors: null,
    },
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
