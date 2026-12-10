/* =========================================================
   SITE HELPERS — shared by every page.
   You usually don't need to edit this file.
   To add games, edit games.js instead.
   ========================================================= */

/* Pixel pictures. Each one is 10 rows of 10 pixels.
   # = main colour, o = dark, w = white, . = empty */
window.SPRITES = {
  ship: [
    "....##....",
    "....##....",
    "...####...",
    "...#ww#...",
    "..######..",
    ".########.",
    "##########",
    "##.####.##",
    "#..o..o..#",
    "...o..o..."
  ],
  alien: [
    "..#....#..",
    "...#..#...",
    "..######..",
    ".##o##o##.",
    "##########",
    "#.######.#",
    "#.#....#.#",
    "...##.##..",
    "..........",
    ".........."
  ],
  blob: [
    "...####...",
    ".########.",
    ".#ww##ww#.",
    "##wo##wo##",
    "##########",
    "##########",
    "##########",
    "##########",
    "#.##..##.#",
    ".........."
  ],
  star: [
    "....##....",
    "....##....",
    "...####...",
    "##########",
    ".###oo###.",
    "..######..",
    "..######..",
    ".###..###.",
    ".##....##.",
    "#........#"
  ],
  paddle: [
    "ww#ww#ww#w",
    "#ww#ww#ww#",
    "..........",
    "..........",
    "....ww....",
    "....ww....",
    "..........",
    "..........",
    "..######..",
    "..######.."
  ],
  frog: [
    "..ww..ww..",
    ".wow##wow.",
    ".########.",
    "##########",
    "#o######o#",
    ".#oooooo#.",
    "..######..",
    ".##.##.##.",
    "##..##..##",
    ".........."
  ],
  brick: [
    "####......",
    "####......",
    "##########",
    "##########",
    "......####",
    "##..######",
    "##..######",
    "##########",
    "##########",
    ".........."
  ],
  ball: [
    "...####...",
    ".##.##.##.",
    ".#..##..#.",
    "#...##...#",
    "##########",
    "##########",
    "#...##...#",
    ".#..##..#.",
    ".##.##.##.",
    "...####..."
  ],
  rocket: [
    "....##....",
    "...####...",
    "...#ww#...",
    "...####...",
    "...####...",
    "..######..",
    ".##.##.##.",
    "....oo....",
    "...o..o...",
    "....oo...."
  ]
};

/* Turns a sprite name into a little SVG picture. */
window.spriteSVG = function (name, color) {
  const rows = window.SPRITES[name] || window.SPRITES.star;
  const fill = { "#": color, "o": "#1a1440", "w": "#ffffff" };
  let rects = "";
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (fill[ch]) rects += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${fill[ch]}"/>`;
    });
  });
  return `<svg viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
};

/* Makes text safe to put on the page. */
window.esc = function (s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
};

/* The game's picture: its screenshot, or the pixel sprite if there is none yet. */
window.gamePic = function (g, eager) {
  return g.image
    ? `<img src="${esc(g.image)}" alt="Screenshot of ${esc(g.title)}" ${eager ? "" : 'loading="lazy"'} width="960" height="640">`
    : `<span class="sprite">${spriteSVG(g.sprite, g.color)}</span>`;
};

/* Builds one game card. The whole card is a link to the game. */
window.gameCard = function (g) {
  const ready = g.status === "ready" && g.url;
  const meta = [g.type, g.players].filter(Boolean).map(t => `<span>${esc(t)}</span>`).join("");
  const inner = `
      <div class="shot">${gamePic(g)}</div>
      <div class="info">
        <p class="meta" style="--c:${esc(g.color)}">${meta}</p>
        <h3>${esc(g.title)}</h3>
        <p class="blurb">${esc(g.blurb)}</p>
        ${g.keys ? `<p class="keys">${esc(g.keys)}</p>` : ""}
        <span class="go">${ready ? "Play" : "Coming soon"}</span>
      </div>`;
  return ready
    ? `<a class="card" href="${esc(g.url)}">${inner}</a>`
    : `<div class="card off">${inner}</div>`;
};
