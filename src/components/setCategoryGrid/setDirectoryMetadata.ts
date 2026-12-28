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
    collector_guide: {},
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
