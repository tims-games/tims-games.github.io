/* =========================================================
   GAME LIST  —  this is the file you edit to add games!

   Each game is one { ... } block. To add a game:
   1. Copy one block (from { to },) and paste it below.
   2. Change the words inside the quotes.
   3. When the game is ready, set status to "ready" and put
      the game's page in url, like "games/space-dodge.html".

   Fields:
   title    the game's name
   blurb    one short sentence about it
   type     "Action", "Puzzle", "Sports" or "Classic"
   status   "ready" (playable) or "soon" (coming soon)
   url      link to the game page ("" if not made yet)
   image    a screenshot of the game, like "img/space-dodge.jpg"
            (3:2 shape works best, e.g. 960 x 640)
   players  "1 player" or "2 players"
   keys     short note on the controls
   sprite   backup pixel picture if there is no image yet:
            "ship", "alien", "blob", "star", "paddle", "frog",
            "brick", "ball" or "rocket"
   color    the card colour (any CSS colour)
   featured true shows it on the homepage
   ========================================================= */

window.GAMES = [
  {
    title: "Space Dodge",
    blurb: "Steer your ship through a falling meteor shower. How long can you last?",
    type: "Action",
    status: "ready",
    url: "games/space-dodge.html",
    image: "img/space-dodge.jpg",
    players: "1 player",
    keys: "Arrow keys or A / D",
    sprite: "ship",
    color: "#ff4f8b",
    featured: true
  },
  {
    title: "Word Links",
    blurb: "Sort 16 words into four secret groups. Three hints per puzzle.",
    type: "Puzzle",
    status: "ready",
    url: "games/word-links.html",
    image: "img/word-links.jpg",
    players: "1 player",
    keys: "Click or tap the words",
    sprite: "brick",
    color: "#3ee0a0",
    featured: true
  },
  {
    title: "Paddle Clash",
    blurb: "Two players, one keyboard. A surprise mode every round, first to 7 wins.",
    type: "Sports",
    status: "ready",
    url: "games/paddle-clash.html",
    image: "img/paddle-clash.jpg",
    players: "2 players",
    keys: "W / S and arrow keys",
    sprite: "paddle",
    color: "#7cc4ff",
    featured: true
  },
  {
    title: "Wobble Hoops",
    blurb: "Two-player basketball with wobbly players. Hold jump, release in the green to score.",
    type: "Sports",
    status: "ready",
    url: "games/wobble-hoops.html",
    image: "img/wobble-hoops.jpg",
    players: "2 players",
    keys: "W and Up arrow",
    sprite: "ball",
    color: "#ff9a3c",
    featured: true
  },
  {
    title: "Tiny Tycoon",
    blurb: "Start with $10,000. Buy businesses, trade stocks and crypto, and watch it grow, even while you're away.",
    type: "Tycoon",
    status: "ready",
    url: "games/tiny-tycoon.html",
    image: "img/tiny-tycoon.jpg",
    players: "1 player",
    keys: "Mouse or tap",
    sprite: "star",
    color: "#ffc83d",
    featured: true
  }
];
