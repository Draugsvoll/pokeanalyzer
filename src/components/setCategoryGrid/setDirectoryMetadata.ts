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
