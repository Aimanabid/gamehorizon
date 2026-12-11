export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: number;
  image: string;
  tags: string[];
  featured?: boolean;
  coverImage?: string;
  gallery?: { src: string; alt: string }[];
  // True when the gallery images are phone-shaped (9:16) screenshots.
  galleryPortrait?: boolean;
  // YouTube video ID (Shorts are 9:16) shown as an embedded player.
  videoId?: string;
  // True for a regular 16:9 video rather than a Short.
  videoLandscape?: boolean;
  cta?: { label: string; href: string };
  // Answers support "[text](url)" links.
  faqs?: { question: string; answer: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "carrom-disc",
    title: "Carrom Disc: Board Game 2027 Is Out Now on Google Play",
    excerpt:
      "Aim, flick and pocket. Our carrom board game for Android is live, with play against the computer, local two-player and trick-shot levels.",
    content: `[Carrom Disc: Board Game 2027](/games/carrom-disc) is out now on Google Play. It brings the tabletop game of carrom to your Android phone: drag to aim, release to shoot and send your pieces into the corner pockets.

## Ways to play

- Play against the computer at your own pace
- Play local two-player on one device, passing the phone between turns
- Work through levels with up to three stars each, including trick-shot challenges

## What is in the game

- Three game modes: Disc Pool, Carrom and Freestyle
- Strikers to collect and upgrade, plus pucks and board themes
- Traditional rules, including covering the queen, fouls and penalties
- Simple drag-to-aim, release-to-shoot controls

## New to carrom?

Our [beginner's guide to carrom](/blog/how-to-play-carrom) covers the rules, the queen and the first shots to learn.

## Free to download

Carrom Disc is free to download and is rated Everyone. It contains ads. [Download Carrom Disc on Google Play](https://play.google.com/store/apps/details?id=com.pgh.carom.disc.board.game).`,
    category: "Launches",
    author: "PlayGame Horizon Team",
    authorRole: "Studio",
    date: "2026-12-11",
    readTime: 2,
    videoId: "WPPZVkL7RZI",
    videoLandscape: true,
    image: "/images/blog/carrom-disc/feature-graphic.jpg",
    tags: ["Launch", "Carrom", "Board Game", "Android"],
    featured: true,
    coverImage: "/images/blog/carrom-disc/feature-graphic.jpg",
    cta: {
      label: "Get it on Google Play",
      href: "https://play.google.com/store/apps/details?id=com.pgh.carom.disc.board.game",
    },
    galleryPortrait: true,
    gallery: [
      { src: "/images/blog/carrom-disc/screenshot-1.jpg", alt: "Carrom Disc menu: play vs computer, play local or play levels" },
      { src: "/images/blog/carrom-disc/screenshot-2.jpg", alt: "Carrom Disc mode selection: Disc Pool, Carrom and Freestyle" },
      { src: "/images/blog/carrom-disc/screenshot-3.jpg", alt: "Carrom Disc level selection with star ratings" },
      { src: "/images/blog/carrom-disc/screenshot-4.jpg", alt: "A collection of striker designs in Carrom Disc" },
      { src: "/images/blog/carrom-disc/screenshot-5.jpg", alt: "Carrom Disc striker upgrade screen" },
    ],
    faqs: [
      {
        question: "What is Carrom Disc: Board Game 2027?",
        answer: "It is a carrom board game for Android. See the full [Carrom Disc game page](/games/carrom-disc) for details.",
      },
      {
        question: "Is it free?",
        answer: "It is free to download from [Google Play](https://play.google.com/store/apps/details?id=com.pgh.carom.disc.board.game) and contains ads.",
      },
      {
        question: "Who makes Carrom Disc?",
        answer: "It is made by PlayGame Horizon, a small game studio in Lahore, Pakistan. Learn more [about the studio](/about) or see [our other games](/games).",
      },
    ],
  },
  {
    id: "block-puzzle-strategy-guide",
    title: "Block Puzzle Strategy: How to Keep Your 8x8 Board Alive",
    excerpt:
      "Build from the edges, avoid holes and set up double clears. Practical habits for longer runs in 8x8 block puzzles.",
    content: `Block puzzles look simple: drag a shape onto the board, fill a line, watch it clear. The difficulty is that every piece you place changes where the next one can go. These habits help you last longer in [Block Combo: Blast!](/games/block-combo-blast) and in 8x8 block puzzles generally.

## Know when the game ends

There is no timer, so nothing forces you to move quickly. A run ends only when none of your remaining blocks fits on the board. That means the thing to protect is space, and in particular space in useful shapes. Twenty empty squares scattered one at a time are worth far less than nine empty squares in a single 3x3 area.

## Build from the edges

Place pieces against the walls and corners first. A piece in the middle of an empty board splits it into awkward strips, while a piece in a corner leaves one large open region. As the board fills, keep growing your shapes outward from what is already there so that gaps stay connected.

## Avoid single-square holes

A lone empty square surrounded by blocks can only be filled by a tiny piece or by clearing the row or column that runs through it. Before you drop a piece, look at what it leaves behind. If a move creates a hole, check whether you can clear that line soon. If you cannot, look for another spot.

## Pieces do not rotate, so plan for shapes

You have to use each block the way it arrives. Keep room for the shapes that are hardest to place:

- A long straight piece needs a clear run, both across and down
- A large square needs an open block of the same size
- Corner and zigzag shapes need an uneven edge that matches their direction

A good check before every move is to ask where a long piece would go afterwards, in each direction. If the answer is nowhere, make space first.

## Order matters when you have a choice

Look at all the blocks you are holding before placing any of them. Often the biggest one should be placed first, while there is still room for it. Sometimes a small one should go first because it completes a line and opens the space the big one needs. Trying the order in your head costs nothing without a clock.

## Set up two lines at once

Clearing several lines together earns a combo bonus. A simple way to set one up is to fill two neighboring rows while leaving the same column empty in both. A vertical piece dropped into that gap clears both rows together. The same works with columns turned sideways.

Do not wait too long for it. A setup that needs one exact shape is a gamble, and a half-filled board with a narrow slot can quickly become a full board. Take a single clear when space is getting tight.

## Clear rows and columns, not just rows

Many players think only in rows. Columns clear in exactly the same way, and a piece that finishes a row and a column in one move opens a cross of free squares. Check both directions every time you place a block.

## When the board is nearly full

Stop chasing points and look for any move that clears a line, even a small one. Then use the new space to break up the most crowded corner. Recovery usually takes a few careful turns rather than one big move.

## Classic and Adventure

Classic mode is endless, so the goal is simply to keep the board healthy. Adventure mode gives each level its own goal, so read it before your first move and spend your placements on it.

Block Combo: Blast! is free to play on Android. It contains ads and offers optional in-app purchases, including a one-time purchase to remove ads. [Get it on Google Play](https://play.google.com/store/apps/details?id=com.pgh.block.combo.blast).`,
    category: "Guides",
    author: "PlayGame Horizon Team",
    authorRole: "Studio",
    date: "2026-12-07",
    readTime: 3,
    image: "/images/blog/block-combo/feature-graphic.jpg",
    tags: ["Guide","Block Puzzle","Puzzle"],
    coverImage: "/images/blog/block-combo/feature-graphic.jpg",
    galleryPortrait: true,
    gallery: [
      { src: "/images/blog/block-combo/screenshot-2.jpg", alt: "Placing a purple piece to fill a row in Block Combo: Blast!" },
      { src: "/images/blog/block-combo/screenshot-4.jpg", alt: "Lining up a green piece to clear lines in Block Combo: Blast!" },
    ],
  },
  {
    id: "how-to-play-carrom",
    title: "How to Play Carrom: Rules and First Shots for Beginners",
    excerpt:
      "The pieces, the queen and the cover, common fouls and the three shots to learn first.",
    content: `Carrom is easy to explain and takes real practice to play well. This guide covers the rules most casual games share and the shots a new player should learn first. House rules differ from place to place, so agree on them before a friendly match.

## The board and the pieces

The board is square with a pocket in each corner. A standard set has nine white pieces, nine black pieces and one red queen. They start in a tight cluster in the middle, with the queen at the center. You also use a striker, which is larger and heavier than the pieces. On your turn you place it on your baseline and flick it.

## How a turn works

Each player or team is given one color. If you pocket one of your own pieces, you shoot again. If you pocket nothing, the turn passes. The side that clears all of its pieces first, with the queen settled, wins the board.

## The queen and the cover

Pocketing the queen does not make it yours. You have to cover it by pocketing one of your own pieces with your next shot. If you miss the cover, the queen returns to the center. Beginners often grab the queen at the first chance. It is usually better to wait until you have an easy piece of your own lined up to follow it.

## Common fouls

Pocketing the striker is the foul you will meet most. The usual penalty is returning one of your pocketed pieces to the center of the board. If you have not pocketed one yet, the penalty is normally owed until you do.

## The straight shot

Start here. When a piece, the striker and a pocket form a line, hit the center of the piece along that line. Slide the striker along the baseline until the line is as straight as you can make it. Practise this until you can pocket it at a gentle speed.

## The cut shot

Most pieces are not perfectly lined up. To send a piece off at an angle, picture the line from the pocket back through the piece. The striker should make contact on the far side of the piece from the pocket, on that line. A thinner contact sends the piece out at a wider angle and gives it less speed, so cut shots often need a little more force.

## The rebound shot

When your path is blocked, or a piece sits behind your baseline, bounce the striker off a side of the board. As a first estimate, the striker leaves the cushion at about the same angle it arrived. Spin, speed and the surface change this, so treat it as a starting point and adjust.

## Control your power

Hard shots feel satisfying, but they move many pieces at once, open chances for your opponent and make it more likely that the striker follows a piece into a pocket. Use only as much power as the shot needs.

## Think one shot ahead

- Clear pieces that block your own path to a pocket
- Leave your striker's next position in mind, since you shoot again after a pocket
- When you have no good shot, move one of your pieces closer to a pocket
- Avoid leaving your opponent's pieces sitting at the mouth of a pocket

## Practising on a phone

On a touch screen you drag to aim and release to shoot, so the skills that carry over are reading angles and judging power. Our [Carrom Disc: Board Game 2027](/games/carrom-disc) includes play against the computer and levels with trick-shot challenges, and it is [out now on Google Play](https://play.google.com/store/apps/details?id=com.pgh.carom.disc.board.game).`,
    category: "Guides",
    author: "PlayGame Horizon Team",
    authorRole: "Studio",
    date: "2026-12-07",
    readTime: 3,
    image: "/images/blog/carrom-disc/feature-graphic.jpg",
    tags: ["Guide","Carrom","Board Game"],
    coverImage: "/images/blog/carrom-disc/feature-graphic.jpg",
    galleryPortrait: true,
    gallery: [
      { src: "/images/blog/carrom-disc/screenshot-2.jpg", alt: "Carrom Disc mode selection: Disc Pool, Carrom and Freestyle" },
      { src: "/images/blog/carrom-disc/screenshot-3.jpg", alt: "Carrom Disc level selection with star ratings" },
    ],
  },
  {
    id: "block-combo-blast",
    title: "Block Combo: Blast! Is Out Now on Google Play",
    excerpt: "Drop blocks, clear lines and chain combos in our new block puzzle game for Android.",
    content: `Block Combo: Blast! is our new block puzzle game. Drag blocks onto the 8x8 board, fill complete rows or columns to clear them, and keep clearing turn after turn to build combos. It is out now on Google Play for Android.

## How to play

- Drag the pieces onto the board
- Fill a full row or column to clear it
- Clear multiple lines together for combo bonuses
- Plan ahead, because pieces can't be rotated

## Features

- Classic mode: play endlessly and chase your best score
- Adventure mode: hundreds of levels with goals to complete
- Combo and streak bonuses
- Daily bonus rewards and coins to collect
- No timer, so you can play at your own pace

## Free to play

The game is free to play and contains ads. Optional in-app purchases are available, including a one-time purchase to remove ads. [Download Block Combo: Blast! on Google Play](https://play.google.com/store/apps/details?id=com.pgh.block.combo.blast).`,
    category: "Launches",
    author: "PlayGame Horizon Team",
    authorRole: "Studio",
    date: "2026-11-28",
    readTime: 2,
    videoId: "U5ZVaDwj6GA",
    videoLandscape: true,
    image: "/images/blog/block-combo/feature-graphic.jpg",
    tags: ["Launch", "Block Puzzle", "Puzzle", "Android"],
    featured: true,
    coverImage: "/images/blog/block-combo/feature-graphic.jpg",
    cta: {
      label: "Get it on Google Play",
      href: "https://play.google.com/store/apps/details?id=com.pgh.block.combo.blast",
    },
    galleryPortrait: true,
    gallery: [
      { src: "/images/blog/block-combo/screenshot-1.jpg", alt: "Block Combo: Blast! a high score run on the 8x8 board" },
      { src: "/images/blog/block-combo/screenshot-2.jpg", alt: "Block Combo: Blast! placing a purple piece to fill a row" },
      { src: "/images/blog/block-combo/screenshot-3.jpg", alt: "Block Combo: Blast! dropping a square block into place" },
      { src: "/images/blog/block-combo/screenshot-4.jpg", alt: "Block Combo: Blast! lining up a green piece to clear lines" },
    ],
  },
  {
    id: "carrom-disc-pre-registration",
    title: "Carrom Disc: Pre-Registration Is Open on Google Play",
    excerpt:
      "Our carrom board game for Android is on the way. Here is what is in it, plus a quick refresher on how carrom is played.",
    content: `Update: Carrom Disc is now out. Read the [launch announcement](/blog/carrom-disc) or [get it on Google Play](https://play.google.com/store/apps/details?id=com.pgh.carom.disc.board.game).

Our next game is [Carrom Disc: Board Game 2027](/games/carrom-disc), a carrom board for your Android phone. It is not out yet, but pre-registration is open.

## A quick refresher on carrom

Carrom is played on a square board with a pocket in each corner. Players flick a heavier disc, the striker, to knock smaller pieces into the pockets. A standard set has nine white pieces, nine black pieces and one red piece called the queen. Each player goes after one colour.

The queen is the interesting part. Pocketing it is not enough: you also have to cover it by pocketing one of your own pieces on the following shot. If you miss, the queen goes back on the board. Mistakes such as pocketing the striker are fouls and carry a penalty.

## What is in the game

- Three game modes: Disc Pool, Carrom and Freestyle
- Play against the computer, or local two-player on one device
- Levels with up to three stars each, including trick-shot challenges
- Strikers to collect and upgrade, plus pucks and board themes
- Drag-to-aim, release-to-shoot controls

## Pre-register

[Pre-register on Google Play](https://play.google.com/store/apps/details?id=com.pgh.carom.disc.board.game) and you will be told when the game launches. It is rated Everyone and contains ads.`,
    category: "Announcements",
    author: "PlayGame Horizon Team",
    authorRole: "Studio",
    date: "2026-11-28",
    readTime: 2,
    image: "/images/blog/carrom-disc/feature-graphic.jpg",
    tags: ["Carrom", "Board Game", "Pre-registration", "Android"],
    coverImage: "/images/blog/carrom-disc/feature-graphic.jpg",
    cta: { label: "Get it on Google Play", href: "https://play.google.com/store/apps/details?id=com.pgh.carom.disc.board.game" },
    galleryPortrait: true,
    gallery: [
      { src: "/images/blog/carrom-disc/screenshot-1.jpg", alt: "Carrom Disc menu: play vs computer, play local or play levels" },
      { src: "/images/blog/carrom-disc/screenshot-2.jpg", alt: "Carrom Disc mode selection: Disc Pool, Carrom and Freestyle" },
      { src: "/images/blog/carrom-disc/screenshot-3.jpg", alt: "Carrom Disc level selection with star ratings" },
      { src: "/images/blog/carrom-disc/screenshot-4.jpg", alt: "A collection of striker designs in Carrom Disc" },
      { src: "/images/blog/carrom-disc/screenshot-5.jpg", alt: "Carrom Disc striker upgrade screen" },
    ],
  },
  {
    id: "dessert-crush-guide",
    title: "Dessert Crush Guide: How to Plan Better Moves",
    excerpt:
      "Read the goal, watch your move count and set up bigger chains. A practical guide to clearing more Dessert Crush levels.",
    content: `Swapping the first match you see will carry you through an easy board. Later boards ask for more thought. This guide covers habits that help in [Dessert Crush](/games/dessert-crush) and in match-3 puzzles generally.

## Read the top of the screen first

Before your first swap, look at the panel above the board: the goal, the number of moves left and the star meter next to your score. The goal tells you what actually finishes the level. A move that scores points but does nothing for the goal still costs you a move.

## Spend moves on the goal

If a level asks you to collect a particular dessert, look for matches that include it, or that bring others of its kind into line. When your moves run low, stop building elaborate setups and take whatever moves the goal forward.

## Start low when you can

Desserts fall to fill the gaps you leave. A match near the bottom of the board shifts the pieces above it, which gives you a good chance of free follow-up matches. A match at the very top moves very little.

## Use high matches to stay in control

The reverse is useful too. When you have spotted a promising arrangement near the bottom and do not want to disturb it, make your next match higher up, so the pieces you are saving stay where they are.

## Look for four or more

Before settling for three, scan for a line of four or five, or for two lines that cross. Bigger matches are worth setting up when you have moves to spare.

## Mind the shape of the board

Many boards are not simple squares. Gaps, narrow arms and separate sections limit which pieces can ever meet. Corners and thin sections are the hardest places to make a match, so take an opportunity there when one appears.

## Deal with blocks early

Frozen pieces and other blocks take up space and cut down your options. Clearing them early usually makes every later move easier. If you leave them to the end, you may have few moves left to reach them.

## Save boosters for the right moment

The buttons under the board are your boosters, each with a limited count. It is tempting to use one as soon as you are stuck. First check whether an ordinary swap elsewhere would change the board enough to open up the spot you want. Keep boosters for the situation a normal move cannot solve, such as a single awkward piece standing between you and the goal.

## When a level keeps beating you

If a level beats you, change one thing on the next attempt: try clearing the blocks first, or start from the bottom, and see which helps. A short break often helps as well.

Dessert Crush is free to download and contains ads and in-app purchases. [Get it on Google Play](https://play.google.com/store/apps/details?id=com.pgh.dessert.crush.puzzel&hl=en&gl=US).`,
    category: "Guides",
    author: "PlayGame Horizon Team",
    authorRole: "Studio",
    date: "2026-11-28",
    readTime: 2,
    image: "/images/blog/dessert-crush/feature-graphic.jpg",
    tags: ["Guide","Match 3","Puzzle"],
    coverImage: "/images/blog/dessert-crush/feature-graphic.jpg",
    galleryPortrait: true,
    gallery: [
      { src: "/images/blog/dessert-crush/screenshot-6.jpg", alt: "Dessert Crush level screen showing the score, moves left, goal and boosters" },
      { src: "/images/blog/dessert-crush/screenshot-7.jpg", alt: "Dessert Crush level with frozen blocks beside the main board" },
      { src: "/images/blog/dessert-crush/screenshot-2.jpg", alt: "Dessert Crush boosters moving across a shaped puzzle board" },
    ],
  },
  {
    id: "football-league-27-penalty-guide",
    title: "Football Strike: Soccer League Penalty Guide: Score More, Save More",
    excerpt:
      "Placement, power and patience. How to take better penalties and make more saves in Football Strike: Soccer League.",
    content: `A shootout in [Football Strike: Soccer League](/games/football-league-27) has two halves: you shoot, then you keep goal. Winning means being good enough at both. Here is how to approach each one.

## Shooting: get the swipe right

Your swipe sets the direction, length and speed of the shot. Because all three come from one motion, it pays to practise a swipe you can repeat. Change one thing at a time, so you can tell what made the ball go where it did.

## Aim away from the keeper

A shot down the middle gives the keeper the least to do. The areas close to the posts take longer to reach. The top corners are the hardest of all to save, but they also leave the smallest margin for error.

## Accuracy before power

A hard shot that misses the goal is worth nothing. Start with controlled shots that land on target, then add speed once you can place the ball reliably.

## Mix up your placement

If you shoot to the same side every time, you become easy to read. Vary the side and the height. A change after two or three similar shots is a simple way to stay unpredictable.

## Goalkeeping: watch before you dive

As the keeper you drag to dive. A common mistake is committing too early, which leaves the other side of the goal open. Watch the striker's run-up, wait, then move.

## Pick a side with intent

When you cannot read the shot, choose a side and commit to it fully. A half-hearted dive covers neither the middle nor the corner.

## Think about the whole shootout

One miss or one conceded goal does not decide a match. Rushing the next shot to make up for it often leads to a second mistake. Treat every kick on its own.

## Manage your coins

Each league tier has an in-game coin entry fee, and beating your rival doubles your coins. Higher tiers bring tougher opponents. Move up when you are winning comfortably where you are, and try not to spend nearly everything on one entry. Keeping some coins back gives you another chance if a match goes against you.

## Use the level map

The level map shows the stars you earned on each stage as you work towards the final. If a new stage feels too hard, take a moment to look at what went wrong: your placement, your power or the timing of your dives.

Football Strike: Soccer League is a single-player game for Android. [Download it on Google Play](https://play.google.com/store/apps/details?id=com.Pgh.Football.league).`,
    category: "Guides",
    author: "PlayGame Horizon Team",
    authorRole: "Studio",
    date: "2026-11-28",
    readTime: 2,
    image: "/images/blog/football-league-27/feature-graphic.jpg",
    tags: ["Guide","Football","Penalty Shootout"],
    coverImage: "/images/blog/football-league-27/feature-graphic.jpg",
    galleryPortrait: true,
    gallery: [
      { src: "/images/blog/football-league-27/screenshot-1.jpg", alt: "Aiming a penalty in Football Strike: Soccer League with target rings in the goal" },
      { src: "/images/blog/football-league-27/screenshot-2.jpg", alt: "Goalkeeper diving to reach a shot in Football Strike: Soccer League" },
      { src: "/images/blog/football-league-27/screenshot-4.jpg", alt: "Football Strike: Soccer League level map with star ratings and a final" },
    ],
  },
  {
    id: "village-farm-beginners-guide",
    title: "Village Farm Simulator 2027 Beginner's Guide: Your First Days on the Farm",
    excerpt:
      "Where to go, what to do first and how to keep your farm earning. A starting guide for new Village Farm Simulator 2027 players.",
    content: `[Village Farm Simulator 2027](/games/village-farm-2027) gives you fields to work, animals to look after and loads to move. This guide suggests an order to learn them in.

## Follow the waypoint marker

The blue marker points to where you need to go and shows how far away it is. In your first sessions, let it lead. It takes you around the farm and shows you where things are.

## Prepare the field

Crops start with the soil. Plough the field before you sow. Take your time on the turns and work in rows, so you do not keep covering ground you have already done.

## Grow your crops

Once the field is ready, sow your seeds, water them and wait for them to grow. Wheat, corn and tomatoes are among the crops you can grow.

## Look after the animals

Cows can be milked and chickens give eggs, and there are pigs and goats to care for too. Keeping the cattle yard swept is part of the work as well.

## Choose how to haul

You have two ways to move hay and harvest: the bullock cart and the red tractor. The cart is the traditional choice and part of the village feel. The tractor suits bigger loads and longer trips. Try both and use whichever fits the job.

## A simple routine to start with

- Check the marker for your current mission.
- Harvest anything that is ready.
- Plough and sow the empty fields, so something is always growing.
- Visit the animals.
- Load up and haul your produce, then sell it.

## Spend coins with a plan

Selling crops and produce earns coins, and coins upgrade your farm. Decide what you are saving for before you spend. An upgrade that helps with a job you do constantly is usually worth more than one you will rarely notice.

## Good to know before you start

The game is free to download and shows ads, which you can remove with a one-time No Ads purchase. You need an internet connection to play. [Get Village Farm Simulator 2027 on Google Play](https://play.google.com/store/apps/details?id=com.pgh.village.farm.game2027&hl=en&gl=US).`,
    category: "Guides",
    author: "PlayGame Horizon Team",
    authorRole: "Studio",
    date: "2026-11-28",
    readTime: 2,
    image: "/images/blog/village-farm/feature-graphic.jpg",
    tags: ["Guide","Farming","Simulation"],
    coverImage: "/images/blog/village-farm/feature-graphic.jpg",
    gallery: [
      { src: "/images/blog/village-farm/screenshot-8.jpg", alt: "Ploughing a field with an ox in Village Farm Simulator 2027" },
      { src: "/images/blog/village-farm/screenshot-4.jpg", alt: "Hauling round hay bales on a bullock cart towards a waypoint marker" },
      { src: "/images/blog/village-farm/screenshot-2.jpg", alt: "Milking a cow in the cattle yard in Village Farm Simulator 2027" },
    ],
  },
  {
    id: "dessert-crush",
    title: "Dessert Crush: Match 3 Puzzle Is Out Now on Google Play",
    excerpt:
      "Swap, match and crush your way through cakes, cupcakes and cookies. Our new match-3 puzzle game is live on Android.",
    content: `Dessert Crush: Match 3 Puzzle is our new puzzle game, full of cakes, cookies, cupcakes and other tasty treats. Swap neighboring desserts, line up three or more of the same kind and keep the sweet chain going. It is out now on Google Play for Android.

## How to play

- Swipe to swap neighboring desserts
- Match three or more of the same treat to clear them
- Plan your moves and clear each puzzle board
- Move on to the next level

## What is on the menu

- Classic match-3 gameplay with a dessert twist
- Dessert combos and boosters for the tricky moments
- Blocks to blast and boards in many shapes
- A colorful level map to travel through
- Simple one-finger controls for all ages

## Play at your own pace

Dessert Crush is easy to pick up and a relaxing way to spend a few minutes. Play one level on a short break, or keep going and see how far along the map you can get.

## Free to download

The game is free to download and is rated Everyone. It contains ads and offers in-app purchases.

If you enjoy match-3 games, sweet puzzles or a relaxing dessert puzzle to unwind with, this one is for you. [Download Dessert Crush on Google Play](https://play.google.com/store/apps/details?id=com.pgh.dessert.crush.puzzel&hl=en&gl=US) and start matching today.`,
    category: "Launches",
    author: "PlayGame Horizon Team",
    authorRole: "Studio",
    date: "2026-11-26",
    readTime: 2,
    image: "/images/blog/dessert-crush/feature-graphic.jpg",
    tags: ["Launch", "Match 3", "Puzzle", "Android"],
    featured: true,
    coverImage: "/images/blog/dessert-crush/feature-graphic.jpg",
    cta: {
      label: "Get it on Google Play",
      href: "https://play.google.com/store/apps/details?id=com.pgh.dessert.crush.puzzel&hl=en&gl=US",
    },
    videoId: "EbdfjK8raK0",
    videoLandscape: true,
    galleryPortrait: true,
    gallery: [
      { src: "/images/blog/dessert-crush/screenshot-1.jpg", alt: "Dessert Crush: a cupcake combo blasting across the board" },
      { src: "/images/blog/dessert-crush/screenshot-2.jpg", alt: "Dessert Crush: fish boosters swimming across the puzzle board" },
      { src: "/images/blog/dessert-crush/screenshot-3.jpg", alt: "Dessert Crush: waffle and chocolate blocks around a match-3 board" },
      { src: "/images/blog/dessert-crush/screenshot-4.jpg", alt: "Dessert Crush: a shaped challenge level with cakes and candies" },
      { src: "/images/blog/dessert-crush/screenshot-5.jpg", alt: "Dessert Crush: a burst booster clearing desserts in the dessert world" },
      { src: "/images/blog/dessert-crush/screenshot-6.jpg", alt: "Dessert Crush: level screen with score, moves, goal and boosters" },
      { src: "/images/blog/dessert-crush/screenshot-7.jpg", alt: "Dessert Crush: a level with frozen desserts and a strawberry booster" },
      { src: "/images/blog/dessert-crush/screenshot-8.jpg", alt: "Dessert Crush: level map through a candy village with a castle" },
    ],
    faqs: [
      {
        question: "What is Dessert Crush: Match 3 Puzzle?",
        answer: "It is a dessert-themed match-3 puzzle game for Android. See the full [Dessert Crush game page](/games/dessert-crush) for details.",
      },
      {
        question: "Is it free?",
        answer: "It is free to download from [Google Play](https://play.google.com/store/apps/details?id=com.pgh.dessert.crush.puzzel&hl=en&gl=US). The game contains ads and offers in-app purchases.",
      },
      {
        question: "Who makes Dessert Crush?",
        answer: "It is made by PlayGame Horizon, a small game studio in Lahore, Pakistan. Learn more [about the studio](/about) or see [our other games](/games).",
      },
    ],
  },
  {
    id: "football-league-27",
    title: "Football Strike: Soccer League Is Out Now on Google Play",
    excerpt:
      "Take the penalty, make the save, win the trophy. Our new football penalty shootout game is live on Google Play for Android.",
    content: `Update: this game launched as Football Penalty Shootout 27 and is now called Football Strike: Soccer League. It now also includes free kick challenges. See the [game page](/games/football-league-27) for the latest details.

Football Strike: Soccer League is a football game where every shot and every save decides the match. Take your kick, watch the cinematic replay, then switch sides and defend the goal as the AI strikes back. Outscore your rival and take the trophy. It is out now on Google Play for Android.

## How the penalty shootout works

- Alternate between striker and goalkeeper every round
- Take your shot: aim, power and placement
- Enjoy the cinematic replay of your strike
- Dive, stretch and save as the keeper
- Outscore the AI to win the shootout

## Climb the league tiers

Start at the entry league and climb your way up through the ranks. Each tier has an in-game coin entry: pay to play, win to earn. Beat your rival to double your coins, then move up to higher tiers with bigger rewards.

## Be the striker. Be the keeper.

Half the game is scoring and the other half is stopping. Read your opponent's body language, pick the right side and pull off the match-winning save.

## Simple controls

Swipe to shoot and drag to dive. Easy to learn, hard to master. One perfectly placed shot into the top corner feels unbeatable.

## Single-player focused

No matchmaking and no waiting for opponents. It is just you against the AI, round after round, whenever you want to play.

If you love football penalty games, soccer shootouts and goalkeeper games, this one is for you. [Download Football Strike: Soccer League on Google Play](https://play.google.com/store/apps/details?id=com.Pgh.Football.league) and step up to the spot today.`,
    category: "Launches",
    author: "PlayGame Horizon Team",
    authorRole: "Studio",
    date: "2026-11-14",
    readTime: 3,
    image: "/images/blog/football-league-27/feature-graphic.jpg",
    tags: ["Launch", "Football", "Penalty Shootout", "Android"],
    featured: true,
    coverImage: "/images/blog/football-league-27/feature-graphic.jpg",
    cta: {
      label: "Get it on Google Play",
      href: "https://play.google.com/store/apps/details?id=com.Pgh.Football.league",
    },
    videoId: "vlpD_Yt_rSc",
    galleryPortrait: true,
    gallery: [
      { src: "/images/blog/football-league-27/screenshot-1.jpg", alt: "Football Strike: Soccer League penalty kick: aiming a shot at the target zones in the goal" },
      { src: "/images/blog/football-league-27/screenshot-2.jpg", alt: "Football Strike: Soccer League goalkeeper diving to save a penalty" },
      { src: "/images/blog/football-league-27/screenshot-3.jpg", alt: "Football Strike: Soccer League free kick against a wall of defenders" },
      { src: "/images/blog/football-league-27/screenshot-4.jpg", alt: "Football Strike: Soccer League level map with stars and a trophy" },
      { src: "/images/blog/football-league-27/screenshot-5.jpg", alt: "Football Strike: Soccer League goalkeeper stretching to stop the ball" },
      { src: "/images/blog/football-league-27/screenshot-6.jpg", alt: "Football Strike: Soccer League striker attempting an acrobatic kick in front of goal" },
      { src: "/images/blog/football-league-27/screenshot-7.jpg", alt: "Football Strike: Soccer League select country screen" },
      { src: "/images/blog/football-league-27/screenshot-8.jpg", alt: "Football Strike: Soccer League team lineup screen" },
    ],
    faqs: [
      {
        question: "What is Football Strike: Soccer League?",
        answer:
          "Football Strike: Soccer League is a single-player penalty shootout game for Android. You take penalties as the striker, then defend the goal as the keeper, against smart AI opponents. See the full [Football Strike: Soccer League game page](/games/football-league-27) for details.",
      },
      {
        question: "Which platforms can I play it on?",
        answer:
          "Football Strike: Soccer League is available for Android phones and tablets. [Download it on Google Play](https://play.google.com/store/apps/details?id=com.Pgh.Football.league).",
      },
      {
        question: "Is there online multiplayer?",
        answer:
          "No. Football Strike: Soccer League is single-player. There is no matchmaking and no waiting for opponents, you play against the AI whenever you want.",
      },
      {
        question: "How does progression work?",
        answer:
          "You start in the entry league and climb through the tiers. Each tier has an in-game coin entry, and beating your rival wins you coins so you can move up to higher tiers with bigger rewards.",
      },
      {
        question: "How do the controls work?",
        answer:
          "Swipe to shoot, choosing your aim, power and placement. As the goalkeeper, drag to dive and make the save.",
      },
      {
        question: "Who makes Football Strike: Soccer League?",
        answer:
          "It is made by PlayGame Horizon, a small game studio in Lahore, Pakistan. Learn more [about the studio](/about) or see [our other games](/games).",
      },
    ],
  },
  {
    id: "village-farm-2027",
    title: "Village Farm Simulator 2027 Is Out Now on Google Play",
    excerpt:
      "Grow crops, milk cows, drive tractors and bullock carts in our new 3D farm life game. Free to play on Android.",
    content: `Village Farm Simulator 2027 is a 3D farm life game where you run your own village farm from sunrise to sunset. Grow crops, take care of your animals, drive tractors and bullock carts, sell your harvest and build your dream farm. It is free to download on Google Play.

## Live the farmer's life

- Plough your fields, sow seeds and grow wheat, corn, tomatoes and more
- Milk cows, collect eggs and look after cows, pigs, chickens and goats
- Drive a classic bullock cart or a powerful red tractor
- Carry hay bales and haul your harvest across the farm
- Sell your crops and produce to earn coins
- Build and upgrade your farm to make it your dream farm

## Explore a living village

Walk through golden wheat fields, red barns, rivers and open countryside in detailed 3D graphics. Follow the waypoint markers to your next farming mission and keep your village farm running.

## Game features

- Realistic 3D farming simulator gameplay
- Farm animals: cows, pigs, chickens and goats
- Tractor farming and bullock cart farming
- Crop farming: plant, water, harvest and sell
- Village missions to complete
- Easy controls for all ages
- Beautiful countryside environment

## Free to play

Village Farm Simulator 2027 is free to download and play. The game shows ads, and you can remove them at any time with the one-time No Ads purchase. An internet connection is required to play.

If you love farming games, farm simulators, tractor games, animal farm games or village life games, this one is for you. [Download Village Farm Simulator 2027 on Google Play](https://play.google.com/store/apps/details?id=com.pgh.village.farm.game2027&hl=en&gl=US) and start your farming adventure today!`,
    category: "Launches",
    author: "PlayGame Horizon Team",
    authorRole: "Studio",
    date: "2026-10-29",
    readTime: 3,
    videoId: "kOSSf6gtpcw",
    videoLandscape: true,
    image: "/images/blog/village-farm/feature-graphic.jpg",
    tags: ["Launch", "Farming", "Android"],
    featured: true,
    coverImage: "/images/blog/village-farm/feature-graphic.jpg",
    cta: {
      label: "Get it on Google Play",
      href: "https://play.google.com/store/apps/details?id=com.pgh.village.farm.game2027&hl=en&gl=US",
    },
    gallery: [
      { src: "/images/blog/village-farm/screenshot-1.jpg", alt: "Walking through golden wheat fields past the scarecrow" },
      { src: "/images/blog/village-farm/screenshot-2.jpg", alt: "Village Farm Simulator 2027 gameplay screenshot 2" },
      { src: "/images/blog/village-farm/screenshot-3.jpg", alt: "Village Farm Simulator 2027 gameplay screenshot 3" },
      { src: "/images/blog/village-farm/screenshot-4.jpg", alt: "Village Farm Simulator 2027 gameplay screenshot 4" },
      { src: "/images/blog/village-farm/screenshot-5.jpg", alt: "Village Farm Simulator 2027 gameplay screenshot 5" },
      { src: "/images/blog/village-farm/screenshot-6.jpg", alt: "Village Farm Simulator 2027 gameplay screenshot 6" },
      { src: "/images/blog/village-farm/screenshot-7.jpg", alt: "Village Farm Simulator 2027 gameplay screenshot 7" },
      { src: "/images/blog/village-farm/screenshot-8.jpg", alt: "Village Farm Simulator 2027 gameplay screenshot 8" },
      { src: "/images/blog/village-farm/screenshot-9.jpg", alt: "Village Farm Simulator 2027 gameplay screenshot 9" },
    ],
    faqs: [
      {
        question: "What is Village Farm Simulator 2027?",
        answer:
          "Village Farm Simulator 2027 is a free 3D farm simulator for Android. You run your own village farm: plough fields, grow crops, look after animals, drive a tractor or bullock cart, and sell your harvest. See the full [Village Farm Simulator 2027 game page](/games/village-farm-2027) for details.",
      },
      {
        question: "Is Village Farm Simulator 2027 free to play?",
        answer:
          "Yes. It is a free farming game and costs nothing to download from [Google Play](https://play.google.com/store/apps/details?id=com.pgh.village.farm.game2027&hl=en&gl=US). The game shows ads, and you can remove them with a one-time No Ads purchase.",
      },
      {
        question: "Which platforms can I play this farming game on?",
        answer:
          "Village Farm Simulator 2027 is a farming game for Android phones and tablets. [Download it on Google Play](https://play.google.com/store/apps/details?id=com.pgh.village.farm.game2027&hl=en&gl=US).",
      },
      {
        question: "Do I need an internet connection to play?",
        answer:
          "Yes, an internet connection is required to play Village Farm Simulator 2027.",
      },
      {
        question: "What can I do in this farm simulator?",
        answer:
          "Grow wheat, corn and tomatoes, milk cows, collect eggs, care for pigs, chickens and goats, carry hay bales, complete village missions and upgrade your farm. It combines crop farming, animal farm gameplay and tractor farming in one village life game.",
      },
      {
        question: "Can I drive a tractor in Village Farm Simulator 2027?",
        answer:
          "Yes. You can drive a powerful red tractor as well as a classic bullock cart to haul your harvest around the farm. Browse the [screenshots](/press) to see them in action.",
      },
      {
        question: "How do I remove ads from the game?",
        answer:
          "Use the one-time No Ads purchase inside the game. If you have trouble with a purchase, [contact us](/contact) and we will help.",
      },
      {
        question: "Who makes Village Farm Simulator 2027?",
        answer:
          "It is made by PlayGame Horizon, a small game studio in Lahore, Pakistan. Learn more [about the studio](/about) or see [our other games](/games).",
      },
    ],
  },
];
