export const rulesData = [
  {
    "id": "base",
    "title": "Base Rules",
    "subsections": [
      {
        "id": "base-overview",
        "title": "Overview of the Game",
        "content": [
          "A game spans **3 rounds (Ages)**. In each Age, players simultaneously draft and play cards to develop their City.",
          "Cards represent Buildings across seven categories: resource production, culture structures, commercial buildings, military structures, scientific buildings, and guilds.",
          "At the end of each Age, players resolve military conflicts with their two adjacent neighbors. After Age III, players tally victory points from their Wonder stages, constructed buildings, military conflict tokens, and treasury. The player with the highest score wins.",
          "Definitions: Key terminology used throughout the rules:",
          "• **Neighbors**: The player seated directly to your left and the player seated directly to your right.",
          "• **City**: The sum of your developments, consisting of your Wonder board and all constructed cards."
        ]
      },
      {
        "id": "base-elements",
        "title": "Elements of the Game",
        "content": [
          "• **Wonder Board**: Each board represents an ancient Wonder with a **Day side** and a **Night side**, featuring 2 to 4 construction stages. Each stage specifies a construction cost and granted effect. The top-left corner indicates your City's permanent starting resource.",
          "• **Age Cards**: Represent buildings constructed throughout the game across **seven categories**:",
          "- **Brown cards (Raw Materials)**: Produce common resources: **Clay**, **Stone**, **Ore**, or **Wood**.",
          "- **Grey cards (Manufactured Goods)**: Produce rare resources: **Glass**, **Cloth**, or **Papyrus**.",
          "- **Red cards (Military)**: Provide shields that increase military strength.",
          "- **Blue cards (Culture)**: Provide direct victory points.",
          "- **Yellow cards (Commercial)**: Provide coins, trade discounts, or commercial resource options.",
          "- **Green cards (Scientific)**: Provide scientific symbols in three disciplines: **Tablet**, **Compass**, or **Gear**.",
          "- **Purple cards (Guilds)**: Provide end-game victory points based on specific criteria in your City and/or neighboring Cities.",
          "• **Card Anatomy**: The card front displays construction cost (top-left), card effect (top-right/center), card name, colorblind symbol, chain symbols (if applicable), and minimum player count requirement (bottom). The card back displays the Age number (I, II, III) and drafting direction arrow.",
          "• **Coins**: Denominations are 1 and 3, representing treasury wealth.",
          "Note: In rules and card texts, **x Coins** refers to total coin value, not token count (e.g., 'Take 3 Coins' means gain 3 total coin value).",
          "• **Military Conflict Tokens**: Awarded at the end of each Age based on combat outcomes against neighbors:",
          "- **Military Defeat**: -1 VP (all Ages).",
          "- **Military Victory**: +1 VP (Age I), +3 VP (Age II), and +5 VP (Age III)."
        ]
      },
      {
        "id": "base-setup",
        "title": "Setup",
        "content": [
          "1. **Wonder Board**: Each player randomly receives a Wonder board. All players agree beforehand to play either the **Day side** or the **Night side**.",
          "2. **Starting Treasury**: Each player takes **3 Coins** (value 1) and places them on their Wonder board. Place remaining coins in the center of the table as the bank reserve.",
          "3. **Military Tokens**: Sort all Military Conflict tokens into a central reserve.",
          "4. **Prepare Age Decks**:",
          "• Separate the cards into three decks: Age I, Age II, and Age III.",
          "• **Filter by Player Count**: For each deck, retain only cards marked with a player count less than or equal to the active number of players. Return higher-count cards to the box (e.g., in a 4-player game, remove cards marked 5+, 6+, and 7+).",
          "• **Prepare Age III Guilds**: Randomly draw Purple cards equal to **player count + 2** without revealing them. Shuffle these into the Age III deck and return unused Guilds to the box.",
          "• **Shuffle**: Shuffle each Age deck thoroughly and place them face down.",
          "Example: In a 5-player game, keep cards marked 3+, 4+, and 5+ in all decks. For Age III, shuffle 7 randomly drawn Guild cards (5 + 2) into the deck.",
          "Important: **8-Player Games (Cities Expansion)**: The base game supports up to 7 players. The **Cities expansion** allows up to **8 players**; in an 8-player game, deck setup is identical to a 7-player game (only cards marked 3+ to 7+ are used, plus 7 Black cards per Age and 9 Guild cards), but players are dealt **7 cards each** (instead of 8)."
        ]
      },
      {
        "id": "base-gameplay",
        "title": "Gameplay & Turn Structure",
        "content": [
          "The game plays over 3 successive rounds (**Age I**, **Age II**, and **Age III**). At the start of each Age, deal **7 cards** face down to each player.",
          "Each Age consists of **6 turns** played simultaneously. Every turn follows three sequential steps:",
          "1. **Choose a Card**: Examine your hand secretly, select 1 card, and place it face down in front of you. Set your remaining cards aside.",
          "2. **Play the Card**: Once all players have chosen, reveal cards simultaneously and resolve **one** of three actions:",
          "• **A. Construct the Building**: Pay the card's cost (if any) and place it face up in your City. Stack cards of the same color with names and effects clearly visible.",
          "• **B. Construct a Wonder Stage**: Pay the cost shown on the next available Wonder stage (from left to right, with the exception of the **Great Wall** (萬里長城), which may be constructed in any order). Slide the chosen card face down beneath that stage so it is partially covered. The card's printed identity, cost, and effects are ignored.",
          "• **C. Discard for 3 Coins**: Discard the card face down into the central discard pile and take **3 Coins** from the reserve.",
          "3. **Pass Remaining Cards**: Pass your remaining hand to your adjacent neighbor:",
          "• **Age I & Age III**: Pass to the **left** (clockwise).",
          "• **Age II**: Pass to the **right** (counterclockwise).",
          "Last Turn: On Turn 6, you receive 2 cards from your neighbor. Choose 1 to play normally, then discard the unchosen 7th card face down to the discard pile without taking coins. Then proceed to Military Conflicts.",
          "Important: You can **never** construct two identical buildings—no two cards in your City may share the same name.",
          "Clarification: When retrieving and constructing a card from the discard pile (e.g., via Halicarnassus or Manneken Pis), the duplicate building rule still strictly applies—you cannot construct a card that shares a name with one already in your City.",
          "Reminder: Wonder stages must be constructed strictly from left to right (Stage 1, then Stage 2, etc.), with the exception of the **Great Wall** (萬里長城) Wonder board, whose stages may be constructed in any order. Building Wonder stages is optional and can be completed during any Age."
        ]
      },
      {
        "id": "base-constructing",
        "title": "Constructing & Commerce",
        "content": [
          "To construct a Building or Wonder stage, you must pay its listed cost from your City's resources, coins, or neighbor trade:",
          "• **Free (No Cost)**: If the cost area is empty, the card is constructed for free.",
          "• **Coin Cost**: Pay the required coin value directly to the bank reserve.",
          "• **Resource Cost**: Requires specific resources produced by your City and/or bought from adjacent neighbors.",
          "• **Chains (Free Construction)**: Starting in Age II, cards may show a chain prerequisite icon. If your City already contains the building named or symbolized, you construct the card for free, bypassing all resource and coin costs.",
          "Clarification: Buildings constructed for free (e.g., via Olympia's Wonder ability) still provide their printed chain prerequisite icons for free construction in future Ages.",
          "Clarification: **Resources are never consumed or discarded.** Each resource icon in your City (Wonder base, Brown cards, Grey cards, Yellow cards, Wonder stages) produces 1 unit of that resource every turn for the rest of the game.",
          "Commerce (Buying from Neighbors):",
          "• **Base Price**: Pay **2 Coins** directly to the neighboring owner for each resource purchased (reduced to **1 Coin** with relevant commercial buildings like East/West Trading Post or Marketplace).",
          "• **Non-Depleting**: The owner retains full use of their resources that turn, and both neighbors can buy the same resource simultaneously.",
          "• **Multi-Resource Purchases**: You may purchase multiple resources from the *same* neighbor on a single turn, provided they produce multiple distinct eligible resource symbols (e.g., 1 on their Wonder board and 1 on a Brown card). Each individual printed symbol can only be bought once per turn.",
          "• **Eligible Resources**: You may only buy a neighbor's starting Wonder resource, Brown cards (raw materials), and Grey cards (manufactured goods).",
          "• **Ineligible Resources**: You **cannot** buy resources produced by commercial cards (Yellow), Wonder stage abilities, or buildings constructed during the current turn.",
          "• **Multi-Resource Cards**: For dual-resource cards (e.g., Clay/Stone), the buyer selects which resource to produce for that transaction, independent of the owner's choice.",
          "• **Trade Timing & Rules**: Coins spent on trade must come from your treasury at the start of the turn. You cannot spend coins earned from neighbors buying from you during that same turn. A player can **never** refuse to sell an eligible resource.",
          "House Rule: Distant Commerce allows buying from a neighbor's neighbor for **4 Coins**, and from a neighbor's neighbor's neighbor for **6 Coins**. Commercial discounts do not apply to distant purchases.",
          "Example: In Age I, building the **Theater** provides the mask chain icon. In Age III, you can construct the **Gardens** for free instead of paying 2 Clay + 1 Ore."
        ]
      },
      {
        "id": "base-military",
        "title": "Resolution of Military Conflicts",
        "content": [
          "Each Age ends with the Resolution of Military Conflicts.",
          "Count all shield icons on your constructed cards and Wonder stages to determine your military strength. Compare your total strength against each adjacent neighbor independently.",
          "For each neighbor comparison:",
          "• **Victory (Higher Strength)**: Take a Military Victory token for the current Age: **+1 VP** in Age I, **+3 VP** in Age II, or **+5 VP** in Age III.",
          "• **Defeat (Lower Strength)**: Take a **Military Defeat token (-1 VP)**.",
          "• **Tie (Equal Strength)**: Neither player takes a token.",
          "Note: Each player receives at most two tokens per Age (one per neighbor). After resolving conflicts, proceed to the next Age (or end-game scoring after Age III).",
          "Example: At the end of Age II, your military strength is 4. Your left neighbor has strength 5 and your right neighbor has strength 2. You suffer a defeat on the left (take a -1 Defeat token) and win on the right (take a +3 Victory token)."
        ]
      },
      {
        "id": "base-scoring",
        "title": "End of the Game & Scoring",
        "content": [
          "The game ends at the conclusion of Age III, following the Resolution of Military Conflicts. Tally victory points across 7 categories. The player with the highest total score wins:",
          "Clarification: **Tie-Breaker**: Ties are broken strictly by leftover coins in your treasury that were not counted for victory points (i.e., 1 or 2 leftover coins). If leftover coins are also equal, the victory is shared.",
          "1. **Wonder**: Victory points printed on all constructed stages of your Wonder board.",
          "2. **Treasury (Wealth)**: **1 VP per complete set of 3 Coins** (rounded down; leftover coins score 0).",
          "3. **Military Conflicts**: Sum of all Military Victory tokens (+1, +3, +5) and Military Defeat tokens (-1). The total may be negative.",
          "4. **Culture Structures (Blue)**: Sum of printed victory points on Blue cards.",
          "5. **Commercial Structures (Yellow)**: Victory points from Yellow cards based on their individual scoring conditions.",
          "6. **Guilds (Purple)**: Victory points from Purple cards based on specific conditions in your City and/or adjacent Cities.",
          "7. **Scientific Structures (Green)**: Scientific symbols (**Tablet**, **Compass**, **Gear**) score via two cumulative methods:",
          "• **Identical Symbols (Squared Sets)**: For each distinct symbol type, score the count squared: 1 symbol = 1 VP, 2 = 4 VP, 3 = 9 VP, 4 = 16 VP, 5 = 25 VP, 6 = 36 VP (n²).",
          "• **Complete Sets of 3 Unique Symbols**: Earn **7 VP** for each set containing 1 Tablet, 1 Compass, and 1 Gear.",
          "Clarification: **Science Wildcards & Copying**: Scientific wildcards (e.g., Babylon Wonder stage 2, Scientists Guild) and copied science symbols are not declared during the game. At the end of the game, each wildcard is automatically assigned to whichever symbol maximizes your total science score.",
          "Example: A player with 3 Tablets, 1 Compass, and 1 Gear scores:\n• Identical symbols: 3² (Tablets) + 1² (Compass) + 1² (Gear) = 9 + 1 + 1 = 11 VP.\n• Complete sets: 1 set of 3 distinct symbols = 7 VP.\n• Total scientific score: 11 + 7 = **18 VP**."
        ]
      }
    ]
  },
  {
    "id": "cities",
    "title": "Cities Expansion",
    "subsections": [
      {
        "id": "cities-elements",
        "title": "Game Elements",
        "content": [
          "• **8-Player Capacity**: The Cities expansion expands 7 Wonders to accommodate up to **8 players** (individually or in teams).",
          "• **Wonder Boards**: Introduces **Byzantium** (Diplomacy) and **Petra** (Treasury and debt mechanics).",
          "• **Cities Cards (Black)**: An 8th card category introducing espionage, debt penalties, and diplomacy.",
          "• **Debt Tokens**: Negative victory point tokens (**-1 VP** and **-5 VP**) taken when unable or unwilling to pay forced coin losses.",
          "• **Diplomacy Tokens**: Dove-shaped tokens that exempt players from Military Conflicts.",
          "• **Coins**: High-value coins worth 6 added to the reserve bank."
        ]
      },
      {
        "id": "cities-setup",
        "title": "Setup Adjustments",
        "content": [
          "Follow standard 7 Wonders setup with these adjustments:",
          "1. **Prepare Black Cards**: Separate Black cards by Age and shuffle each group. Randomly add **Black cards equal to the player count** to each corresponding Age deck. Return unused Black cards to the box.",
          "2. **Prepare Guilds**: Draw Purple cards equal to **player count + 2** and shuffle into the Age III deck.",
          "3. **Stock Token Reserves**: Place Debt tokens (-1, -5) and Diplomacy tokens in the central supply.",
          "Important: **8-Player Game Setup & Dealing**: The Cities expansion allows up to **8 players**. In an 8-player game, deck setup is identical to a **7-player game** (only cards marked 3+ through 7+ are used, plus exactly **7 Black cards** per Age and **9 Guild cards** in Age III), but players are dealt **7 cards each** (instead of 8) and play standard 6 turns per Age.",
          "Example: In a 5-player game, shuffle 5 random Black cards into each of Decks I, II, and III, and shuffle 7 Guild cards (5 + 2) into Deck III."
        ]
      },
      {
        "id": "cities-gameplay",
        "title": "New Gameplay Mechanics",
        "content": [
          "Cities introduces three new core mechanics to standard gameplay:",
          "• **A. Hand Size & Extra Turn**: Deal **8 cards** per player at the start of each Age (instead of 7). Players play **7 turns** per Age, discarding the unchosen 8th card on turn 7.",
          "Important: **8-Player Hand Size**: When playing with 8 players, setup is like for 7 players and each player is dealt **7 cards each** (instead of 8), playing standard 6 turns.",
          "• **B. Forced Coin Loss & Debt**:",
          "- **Timing**: Coin loss effects trigger at the very end of the turn, strictly after all players have played cards, resolved costs, and collected coin gains.",
          "- **Resolving Loss**: Pay the required coins to the reserve. Paying coins is mandatory—you cannot choose to keep coins and take debt. For each coin you are strictly unable to pay, you must take **one -1 Debt token**.",
          "- **Debt Rules**: Debt tokens deduct victory points at end of game and can **never** be paid off or discarded.",
          "• **C. Diplomacy**:",
          "- **Conflict Exemption**: Holding a Diplomacy token at the end of an Age exempts you from the Resolution of Military Conflicts. You receive neither Victory nor Defeat tokens.",
          "- **Neighbor Conflict**: Your adjacent neighbors resolve combat directly against each other as if they were seated side-by-side.",
          "- **Discard**: Discard 1 active Diplomacy token to the reserve after combat resolves.",
          "Clarification: **Chained Diplomacy**: If multiple consecutive players activate Diplomacy, conflicts 'skip' them until two active, non-diplomacy players face each other (e.g., if Players B and C both hold Diplomacy, Player A and Player D fight directly). If diplomacy reduces the table to only 2 active players, they fight each other once; if only 1 player remains active, no combat takes place.",
          "House Rule: Diplomacy activation is optional. A player holding a token may choose whether or not to sit out before military resolution. In either case, the token is discarded at the end of the Age."
        ]
      },
      {
        "id": "cities-science",
        "title": "Science Card Clarification",
        "content": [
          "Clarification: Cities introduces additional scientific cards and card-copy abilities (Spy cards). A Spy card copies a green scientific card from an adjacent neighbor at the end of the game. It **cannot** copy another Spy card (it must copy a printed scientific symbol). If neither neighbor owns a green card, the Spy card provides 0 symbols. The science scoring formula remains identical: sum of squares for each symbol type (n²) plus **7 VP** per complete set of 3 unique symbols."
        ]
      }
    ]
  },
  {
    "id": "edifices",
    "title": "Edifices Expansion",
    "subsections": [
      {
        "id": "edifices-elements",
        "title": "Overview & Game Elements",
        "content": [
          "Edifices allows players to collaborate on communal construction projects across each Age, earning rewards if completed or suffering penalties if abandoned.",
          "• **Wonder Boards**: **Ur** (interacts directly with Edifices) and **Carthage** (modular stage construction; compatible with any set).",
          "• **Edifice Cards**: 3 communal project cards (1 per Age) with a **Project side** (cost and failure penalty) and a **Constructed side** (completion reward).",
          "• **Participation Pawns**: Track player contributions toward the active Edifice across Ages I, II, and III.",
          "• **Debt Tokens**: Age-specific penalty tokens (**-2 VP** for Age I, **-3 VP** for Age II, **-5 VP** for Age III) assigned to non-participants if an Edifice fails.",
          "• **Reserves**: Additional coins and military conflict tokens to support expanded components."
        ]
      },
      {
        "id": "edifices-setup",
        "title": "Edifice Setup",
        "content": [
          "Follow standard setup with these additions:",
          "1. **Prepare Edifice Cards**: Separate Edifice cards by Age. Draw **1 random Edifice card per Age** and place all 3 in the center of the table, **Project side up**. Return remaining cards to the box.",
          "2. **Stock Participation Pawns**: Place pawns equal to **Player Count - 1** on each corresponding Edifice card:",
          "- **3 players**: 2 pawns",
          "- **4 players**: 3 pawns",
          "- **5 players**: 4 pawns",
          "- **6 players**: 5 pawns",
          "- **7 players**: 6 pawns",
          "3. **Token Reserve**: Place Edifice Debt tokens in the central supply.",
          "Easy Mode: Each player begins the game with +1 extra Coin (**4 Coins** instead of 3; or **7 Coins** if playing with Leaders) to afford participating in early Edifice construction projects."
        ]
      },
      {
        "id": "edifices-project",
        "title": "Participating in a Project",
        "content": [
          "When you construct a Wonder stage during an Age, you may optionally participate in that Age's Edifice project, provided at least **1 Participation pawn** remains on the card.",
          "Important: A player may only participate **once per Age / per Edifice project**, even if their Wonder allows constructing multiple Wonder stages in the same Age.",
          "• **Combined Cost**: Pay both your **Wonder stage cost** AND the **Edifice participation cost** simultaneously during turn resolution.",
          "• **Pawn Claim**: Take 1 Participation pawn from the Edifice card and place it onto your Wonder board.",
          "Note: If multiple players participate on the exact same turn and the remaining pawns are insufficient, draw extra pawns from the box so every contributing player receives one.",
          "Example: In Age I, building your Wonder stage costs 2 Wood, and the active Edifice (Belvedere) requires 1 Coin. You pay 2 Wood and 1 Coin, advance your Wonder stage, and claim 1 Participation pawn."
        ]
      },
      {
        "id": "edifices-resolution",
        "title": "Construction Resolution & Penalties",
        "content": [
          "An Edifice project resolves in one of two ways:",
          "• **1. Project Completed (All Pawns Claimed)**:",
          "- The moment the last pawn is claimed, the Edifice is immediately finished. Flip the card to its **Constructed side**.",
          "- Each player holding a Participation pawn for this Edifice **immediately gains its printed Reward** (e.g., victory points, coins, military victory tokens, or discarding defeat tokens).",
          "• **2. Project Failed (Pawns Remain at Age End)**:",
          "- At the end of the Age (before Military Conflicts), if any pawns remain on the Edifice card, construction fails and rewards are voided.",
          "- **Non-Participants (0 pawns)**: Must suffer the printed **Penalty** on the Project card (e.g., losing coins, discarding military victories, or trashing cards).",
          "- **Participants (≥1 pawn)**: Protected from all penalties.",
          "Clarification: For non-coin penalties (e.g., discarding military victory tokens, shields, or cards), players discard whatever they can. If you possess none of the required items, you suffer no alternative penalty (Debt tokens are strictly taken only for unpaid coins).",
          "Important: If an Edifice penalty requires paying coins that you cannot fully afford, take a single **Debt token for the current Age** (**-2 VP** in Age I, **-3 VP** in Age II, or **-5 VP** in Age III), regardless of the number of unpaid coins."
        ]
      }
    ]
  },
  {
    "id": "team",
    "title": "Team Play Variant",
    "subsections": [
      {
        "id": "team-overview",
        "title": "Introduction & Seating",
        "content": [
          "Designed for **4, 6, or 8 players** (requiring the Cities expansion). Players form 2-person teams and sit side-by-side.",
          "• **Communication**: Teammates may freely discuss strategy and view each other's hands and Leader cards at any time.",
          "Restrictions: Teammates may **never** exchange or swap cards directly.",
          "Important: The card **Gamers Guild** must be removed from the Age III deck. If playing with the Leaders expansion, **Midas**, **Makeda**, **Hatshepsut**, and **Archimedes** must also be removed from the Leader deck."
        ]
      },
      {
        "id": "team-gameplay",
        "title": "Gameplay Adjustments",
        "content": [
          "Follow standard rules with three team-specific adjustments:",
          "• **Coin Sharing**: Teammates may transfer coins between their treasuries freely, from the **start of a turn** (once all costs, effects, and debt of the previous turn have been fully resolved) **up until the moment right before cards are revealed**. Each player must be able to fully afford their played card from their own treasury at the moment it is played. No transfers are allowed once cards are revealed. The same timing applies during the Leaders **Recruitment Phase**: transfers are allowed up until the moment right before Leader cards are revealed.",
          "• **Commerce Between Teammates**: You may buy resources from your teammate following normal trade rules (2 Coins per resource, unless discounted). Both teammates must have adequate funds in their own treasuries at the moment cards are played to cover all planned purchases.",
          "• **Forced Coin Losses**: When a card effect forces coin loss on other players (e.g., Black cards), your teammate is also affected and must resolve the loss independently."
        ]
      },
      {
        "id": "team-military",
        "title": "Team Military Conflicts",
        "content": [
          "Teammates never enter military conflict against each other. Instead, each player resolves conflicts against **two opposing players**:",
          "1. The opposing neighbor seated on their other side.",
          "2. The player seated diametrically opposite them across the table.",
          "• **Conflict Resolution**: Compare military strength against each opponent individually, taking a Victory token (+1, +3, +5 VP) or Defeat token (-1 VP) for each match.",
          "• **Diplomacy in Team Play**: A player activating a Diplomacy token sits out of combat entirely. Their two designated opponents resolve combat against each other instead."
        ]
      },
      {
        "id": "team-scoring",
        "title": "Scoring & Victory",
        "content": [
          "At the end of Age III, combine individual scores for each team. The team with the highest combined total wins.",
          "Clarification: **Team Tie-Breaker**: Ties between teams are broken strictly by combined leftover coins not counted for victory points (1 or 2 leftover coins per teammate). If combined leftover coins are also equal, the victory is shared."
        ]
      },
      {
        "id": "team-removals",
        "title": "Mandatory Card Removals",
        "content": [
          "Important: **Mandatory Removals for Team Play**: The card **Gamers Guild** (Age III Guild) must be removed from the deck. When playing with Leaders, **Midas**, **Makeda**, **Hatshepsut**, and **Archimedes** must also be removed from the Leader deck."
        ]
      }
    ]
  },
  {
    "id": "leaders",
    "title": "Leaders Expansion",
    "subsections": [
      {
        "id": "leaders-overview",
        "title": "Overview of Leaders",
        "content": [
          "The Leaders expansion introduces historical personality cards that provide strategic abilities, resource advantages, and end-game scoring opportunities.",
          "• **Contents**:",
          "- 2 Wonder boards: **Roma** and **Abu Simbel**",
          "- 55 Leader cards: 34 Standard, 15 Expert, and 6 Cities bonus cards",
          "- 18 Coins (value 6)",
          "- 1 Leaders scoring pad"
        ]
      },
      {
        "id": "leaders-elements",
        "title": "Elements of the Expansion",
        "content": [
          "• **Wonder Boards**: **Roma** (recruits extra Leaders at reduced cost) and **Abu Simbel** (mummifies Leaders for end-game points).",
          "• **Leader Cards**: Distinct cards featuring white marble backs. Leader recruitment costs are **always paid in Coins** (never resources).",
          "Note: The 6 Cities bonus Leaders require both the Leaders and Cities expansions.",
          "• **Coins**: 6-value coins added to the central supply.",
          "• **Score Pad**: Includes a dedicated row for Leader victory points."
        ]
      },
      {
        "id": "leaders-setup",
        "title": "Setup & Selection Phase",
        "content": [
          "Follow standard setup with two modifications:",
          "1. **Starting Treasury**: Each player begins with **6 Coins** instead of 3.",
          "2. **Selection Phase (Pre-Game Draft)**:",
          "• Deal **4 Leader cards** face down to each player. Return unused Leaders to the box.",
          "• Each player secretly selects 1 Leader and places it face down.",
          "• Pass the remaining 3 cards to the neighbor on your **right** (counterclockwise).",
          "• Repeat drafting and passing to the right until each player holds exactly 4 drafted Leaders.",
          "Note: For beginner games, use only the 34 Standard Leader cards. Add the 15 Expert cards once players are familiar with the expansion.",
          "House Rule: **5-Card Leader Draft**: Deal **5 Leader cards** to each player instead of 4. The pre-game draft proceeds as normal until 2 cards remain: each player secretly drafts 1 Leader and discards the remaining unchosen Leader face down to the box (leaving each player with 4 drafted Leaders)."
        ]
      },
      {
        "id": "leaders-recruitment",
        "title": "Recruitment Phase (Each Age)",
        "content": [
          "At the beginning of each Age, before Age cards are dealt, players perform a **Recruitment Phase**.",
          "Simultaneously choose 1 Leader card from your hand face down, then reveal and execute **one** of three actions:",
          "• **A. Recruit the Leader**: Pay the cost in Coins to the reserve. Place the Leader face up beside your Wonder board; its effect is immediately active.",
          "• **B. Construct a Wonder Stage**: Pay the Wonder stage cost and tuck the Leader face down beneath that stage following base Wonder rules.",
          "• **C. Discard for 3 Coins**: Discard the Leader face down to the box/discard and take **3 Coins** from the reserve.",
          "Clarification: Abilities granting free building construction (such as Olympia's Wonder ability) cannot be used to recruit Leaders. Leaders are not Buildings.",
          "Clarification: When a Leader card is used face down to construct a Wonder stage, it functions strictly as a construction marker; its name, card type, and abilities are completely nullified and do not trigger Leader-related effects.",
          "Clarification: Leaders marked with an **'A Coins'** cost require coins equal to the current Age number: **1 Coin in Age I**, **2 Coins in Age II**, and **3 Coins in Age III**.",
          "• **Age III Recruitment**: During Age III Recruitment, players hold 2 Leaders. Select 1 to play as normal, and return the unchosen 4th Leader to the box.",
          "Note: If playing **Roma (Night side)**, retain the unchosen 4th Leader in front of you to recruit later using Roma's Wonder ability."
        ]
      },
      {
        "id": "leaders-endgame",
        "title": "End of Game",
        "content": [
          "Scoring follows base rules, recording victory points scored by recruited Leaders onto the Leaders line of the score pad."
        ]
      }
    ]
  },
  {
    "id": "house-rules",
    "title": "House Rules & Variants",
    "subsections": [
      {
        "id": "optional-excluded-cards",
        "title": "Optional Excluded Cards",
        "content": [
          "House Rule: **Optional Excluded Cards**: The following cards may optionally be removed from the deck during setup in any game:",
          "• **City**:",
          "- **Smuggler's Cache**",
          "- **Pigeonhole**",
          "- **Band of Spies**",
          "- **Torture Chamber**",
          "• **Leaders**:",
          "- **Aganis**",
          "- **Telesilla**"
        ]
      },
      {
        "id": "diplomacy-free-variant",
        "title": "Diplomacy-Free Variant",
        "content": [
          "House Rule: **Diplomacy-Free Variant**: For a game without the Diplomacy mechanic, remove all cards and Wonder boards featuring Diplomacy:",
          "- **Aspasia**",
          "- **Residence**",
          "- **Consulate**",
          "- **Embassy**",
          "- **Great Wall** (萬里長城)",
          "- **Byzantium**"
        ]
      }
    ]
  }
];
