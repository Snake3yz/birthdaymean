import React, { useRef, useState, useEffect, useCallback } from "react";
import { m } from "framer-motion";
import confetti from "canvas-confetti";
import {
  RotateCcw,
  Sparkles,
  Heart,
  Snowflake,
  Pause,
  Play,
  SkipForward,
  ChevronLeft,
  ChevronRight,
  Users,
} from "lucide-react";
import { BIRTHDAY_CONFIG } from "../data/config";
import { SPRING_HOVER } from "../animations/motionVariants";

// ==============================================================================
// 4px-Grid Pixel-Art Helpers & Retro 16-Bit Palette (Zero Gradients, Zero Paths)
// ==============================================================================
const GRID = 4;
const snap = (v) => Math.round(v / GRID) * GRID;

const LEFT_PATCH_X = 384;
const RIGHT_PATCH_X = 816;
const CENTER_BUILD_X = 600;
const WALK_MIN_X = 316;
const WALK_MAX_X = 884;
const YUTH_HOME_X = 448;
const MEAN_HOME_X = 752;

const PALETTE = {
  O: "#22130e", // Hard dark pixel outline
  W: "#ffffff", // Pure snow highlight
  S: "#f5eee6", // Snow mid
  s: "#dfd1c4", // Snow shade
  d: "#cbb8a8", // Snow deep shade
  H: "#3a221a", // Dark hair base
  h: "#543428", // Hair highlight
  K: "#ffe2d0", // Skin bright
  k: "#f3c3aa", // Skin mid/shade
  P: "#f0a1b3", // Rosy cheeks / pink accent
  p: "#ff85a1", // Bright blush cheeks
  G: "#245942", // Yuth forest-green sweater mid
  g: "#163b2b", // Yuth sweater shade
  L: "#38785b", // Yuth sweater highlight
  R: "#9e2638", // Burgundy scarf / hat / skirt
  r: "#6e1624", // Burgundy shade
  B: "#c7354d", // Bright crimson accent / bow
  Y: "#f2d497", // Warm gold
  y: "#c9a45c", // Deep gold
  A: "#fffaf2", // Mean white winter hat & apron
  a: "#e8ded2", // White hat/apron shade
  F: "#f6d2dc", // Mean soft blush-pink sweater
  f: "#dca8b8", // Blush sweater shade
  M: "#6a4230", // Brown winter boots / tree trunk / sticks
  m: "#472a1e", // Dark boots / pants / tights
  C: "#ee6c26", // Carrot orange mid
  c: "#ffa24a", // Carrot highlight
  N: "#c44712", // Carrot shade
  T: "#2a6147", // Pine mid
  t: "#183e2d", // Pine shade
  U: "#3d7c5e", // Pine highlight
};

/**
 * Converts an ASCII pixel-art grid into run-length-merged <rect> blocks
 * strictly aligned to the 4px grid.
 */
function renderPixelMap(rows, originX, originY, pxSize = 8, paletteOverrides) {
  const ox = snap(originX);
  const oy = snap(originY);
  const ps = snap(pxSize);
  const rects = [];

  for (let rowIdx = 0; rowIdx < rows.length; rowIdx++) {
    const row = rows[rowIdx];
    let col = 0;
    while (col < row.length) {
      const ch = row[col];
      if (ch === "." || ch === " ") {
        col++;
        continue;
      }
      let run = 1;
      while (col + run < row.length && row[col + run] === ch) {
        run++;
      }
      const fill = paletteOverrides?.[ch] || PALETTE[ch];
      if (fill) {
        rects.push(
          <rect
            key={`${rowIdx}-${col}`}
            x={ox + col * ps}
            y={oy + rowIdx * ps}
            width={run * ps}
            height={ps}
            fill={fill}
          />
        );
      }
      col += run;
    }
  }

  return rects;
}

/**
 * Builds a blocky stepped pixel snowball disc on the 4px grid
 * with hard #22130e 1-cell outline and 3-tone flat snow shading.
 */
function buildPixelSnowball(cx, cy, radiusCells) {
  const gx = snap(cx);
  const gy = snap(cy);
  const r = radiusCells;
  const rows = [];

  for (let dy = -r; dy <= r; dy++) {
    let line = "";
    for (let dx = -r; dx <= r; dx++) {
      const distSq = dx * dx + dy * dy;
      const inOuter = distSq <= (r + 0.35) * (r + 0.35);
      if (!inOuter) {
        line += ".";
        continue;
      }
      const inInner = distSq <= (r - 0.72) * (r - 0.72);
      if (!inInner) {
        line += "O";
      } else if (dx <= -r * 0.2 && dy <= -r * 0.25 && distSq >= r * r * 0.16) {
        line += "W";
      } else if (dx + dy > r * 0.65) {
        line += "d";
      } else if (dx + dy > r * 0.22) {
        line += "s";
      } else {
        line += "S";
      }
    }
    rows.push(line);
  }

  return renderPixelMap(rows, gx - r * GRID, gy - r * GRID, GRID);
}

/**
 * Builds a blocky stepped pine tree tier on the 4px grid
 * with #22130e dark outline, 3-tone green shading, and white pixel snow tips.
 */
function buildPixelTreeTier(cx, topY, heightCells, halfWidthBottom) {
  const gx = snap(cx);
  const gy = snap(topY);
  const rows = [];
  const totalCols = halfWidthBottom * 2 + 1;

  for (let row = 0; row < heightCells; row++) {
    const progress = (row + 1) / heightCells;
    const hw = Math.max(1, Math.round(progress * halfWidthBottom));
    let line = "";
    for (let col = 0; col < totalCols; col++) {
      const dx = col - halfWidthBottom;
      const adx = Math.abs(dx);
      if (adx > hw) {
        line += ".";
      } else if (row === 0 || row === heightCells - 1 || adx === hw) {
        line += "O";
      } else if (row === heightCells - 2 && adx >= hw - 2) {
        line += "S";
      } else if (dx < -Math.floor(hw * 0.25)) {
        line += "U";
      } else if (dx > Math.floor(hw * 0.32) || row === heightCells - 2) {
        line += "t";
      } else {
        line += "T";
      }
    }
    rows.push(line);
  }

  return renderPixelMap(rows, gx - halfWidthBottom * GRID, gy, GRID);
}

function buildSteppedHillColumns(stepW, totalW, fn) {
  const cols = [];
  for (let x = 0; x < totalW; x += stepW) {
    const y = Math.round(fn(x + stepW / 2) / 8) * 8;
    cols.push({ x, w: stepW, y });
  }
  return cols;
}

// High snow horizon so characters, snowman, trees & patches all sit firmly ON the white snow!
const DISTANT_RIDGE_COLS = buildSteppedHillColumns(32, 1600, (x) =>
  236 - Math.sin((x / 1600) * Math.PI * 3.1) * 16 - Math.cos((x / 1600) * Math.PI * 1.6) * 10
);
const BACK_DRIFT_COLS = buildSteppedHillColumns(32, 1600, (x) =>
  264 - Math.sin((x / 1600) * Math.PI * 2.6 + 0.4) * 14 + Math.cos((x / 1600) * Math.PI * 1.4) * 8
);
const MID_DRIFT_COLS = buildSteppedHillColumns(32, 1600, (x) =>
  292 + Math.sin((x / 1600) * Math.PI * 2.2 - 0.5) * 10
);
const FRONT_SNOW_COLS = buildSteppedHillColumns(32, 1600, (x) =>
  320 - Math.sin((x / 1600) * Math.PI) * 10
);

// ==============================================================================
// Static Pixel-Art Sprites (All Grounded Firmly ON the White Snow, y ≈ 364..396)
// ==============================================================================
const PIXEL_STAR_MAP = [
  "..O..",
  ".OYO.",
  "OYWYO",
  ".OYO.",
  "..O..",
];

const PIXEL_BIG_STAR_MAP = [
  "...O...",
  "..OYO..",
  ".OYYYO.",
  "OYYWYYO",
  ".OYYYO.",
  "..OyO..",
  "...O...",
];

const PIXEL_HEART_MAP = [
  ".OO.OO.",
  "OPPOPPO",
  "OWPPPPO",
  ".OPPPO.",
  "..OPO..",
  "...O...",
];

const CANVAS_HEART_BITMAP = [
  [0, 1, 1, 0, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 0, 0, 0],
];

// Snowman pixel discs grounded on white snow (base bottom at y=388)
const SNOWMAN_BASE_RECTS = buildPixelSnowball(600, 344, 11);
const SNOWMAN_MID_RECTS = buildPixelSnowball(600, 284, 8);
const SNOWMAN_HEAD_RECTS = buildPixelSnowball(600, 228, 6);

// Auto-mode rolling snowballs & decorative scattered snowballs on foreground snow
const COLLECT_BALL_YUTH_RECTS = buildPixelSnowball(508, 364, 7);
const COLLECT_BALL_MEAN_RECTS = buildPixelSnowball(692, 368, 6);
const SMALL_BALL_L1_RECTS = buildPixelSnowball(340, 388, 3);
const SMALL_BALL_L2_RECTS = buildPixelSnowball(364, 396, 2);
const SMALL_BALL_R1_RECTS = buildPixelSnowball(852, 388, 3);
const SMALL_BALL_R2_RECTS = buildPixelSnowball(876, 396, 2);

// Manual-mode carried snowballs (3 scoop sizes, centered at local hand coords)
const YUTH_CARRY_BALLS = {
  1: buildPixelSnowball(524, 312, 2),
  2: buildPixelSnowball(524, 308, 3),
  3: buildPixelSnowball(528, 300, 5),
};

const MEAN_CARRY_BALLS = {
  1: buildPixelSnowball(672, 316, 2),
  2: buildPixelSnowball(672, 312, 3),
  3: buildPixelSnowball(668, 304, 5),
};

// Blocky snow patch sprite for Build It Myself mode (18x5 cells on 4px grid = 72x20)
const SNOW_PATCH_MAP = [
  "....OOOOOOOOOO....",
  "..OOWWWWSSSSSSOO..",
  ".OWWWSSSSSSSSssSO.",
  "OSSSSSSsssssddddSO",
  "OOOOOOOOOOOOOOOOOO",
];

// Snowman pixel decorations (4px grid)
const SNOWMAN_CARROT_MAP = [
  "OOOOO.",
  "OcccOO",
  "OCCCOO",
  "ONNO..",
  "OOO...",
];

const SNOWMAN_HAT_MAP = [
  "....OOOOOOO.....",
  "...OBBRRRRRRO...",
  "..OBRRRRRRRRRO..",
  "..ORRRRRRRrRROO.",
  ".ORRRRRRRrrROAAO",
  "OAAAAAAAAAAAOOAO",
  "OAAAAAAAAAAAOO..",
  "OOOOOOOOOOOOO...",
];

const SNOWMAN_SCARF_BAND_MAP = [
  "OOOOOOOOOOOOOOO",
  "OBBRYRRRYRRYRRO",
  "ORRRRRRRRRRRRRO",
  "OOOOOOOOOOOOOOO",
];

const SNOWMAN_SCARF_TAIL_MAP = [
  "OOOO",
  "ORRO",
  "ORrO",
  "ORRO",
  "ORrO",
  "OYYO",
  "ORRO",
  "OOOO",
];

const SNOWMAN_LEFT_ARM_MAP = [
  "..OO.....",
  ".OMMO....",
  "OO.OMO...",
  ".O..OMO..",
  ".....OMO.",
  "......OMO",
  ".......OO",
];

const SNOWMAN_RIGHT_ARM_MAP = [
  ".....OO..",
  "....OMMO.",
  "...OMO.OO",
  "..OMO..O.",
  ".OMO.....",
  "OMO......",
  "OO.......",
];

// Flanking pixel Christmas trees planted firmly in the snow
const TREE_FAR_LEFT = (
  <>
    <rect x={60} y={356} width={96} height={8} fill="#bba596" />
    <rect x={96} y={324} width={24} height={36} fill="#22130e" />
    <rect x={100} y={328} width={16} height={28} fill="#6a4230" />
    <rect x={112} y={328} width={4} height={28} fill="#472a1e" />
    {buildPixelTreeTier(108, 256, 18, 14)}
    {buildPixelTreeTier(108, 204, 17, 11)}
    {buildPixelTreeTier(108, 164, 14, 8)}
    <rect x={92} y={292} width={8} height={8} fill="#c7354d" />
    <rect x={120} y={284} width={8} height={8} fill="#f2d497" />
    <rect x={100} y={240} width={8} height={8} fill="#f2d497" />
    <rect x={116} y={196} width={8} height={8} fill="#c7354d" />
    {renderPixelMap(PIXEL_STAR_MAP, 100, 144, 4)}
  </>
);

const TREE_MID_LEFT = (
  <>
    <rect x={184} y={344} width={64} height={8} fill="#bba596" />
    <rect x={208} y={320} width={16} height={28} fill="#22130e" />
    <rect x={212} y={324} width={8} height={20} fill="#6a4230" />
    {buildPixelTreeTier(216, 268, 14, 10)}
    {buildPixelTreeTier(216, 236, 12, 7)}
    <rect x={204} y={296} width={8} height={8} fill="#c7354d" />
    <rect x={224} y={272} width={8} height={8} fill="#f2d497" />
    {renderPixelMap(PIXEL_STAR_MAP, 208, 216, 4)}
  </>
);

const TREE_MID_RIGHT = (
  <>
    <rect x={952} y={344} width={64} height={8} fill="#bba596" />
    <rect x={976} y={320} width={16} height={28} fill="#22130e" />
    <rect x={980} y={324} width={8} height={20} fill="#6a4230" />
    {buildPixelTreeTier(984, 268, 14, 10)}
    {buildPixelTreeTier(984, 236, 12, 7)}
    <rect x={972} y={296} width={8} height={8} fill="#f2d497" />
    <rect x={992} y={272} width={8} height={8} fill="#c7354d" />
    {renderPixelMap(PIXEL_STAR_MAP, 976, 216, 4)}
  </>
);

const TREE_FAR_RIGHT = (
  <>
    <rect x={1028} y={368} width={128} height={8} fill="#bba596" />
    <rect x={1076} y={332} width={28} height={40} fill="#22130e" />
    <rect x={1080} y={336} width={20} height={32} fill="#6a4230" />
    <rect x={1092} y={336} width={8} height={32} fill="#472a1e" />
    {buildPixelTreeTier(1092, 260, 20, 17)}
    {buildPixelTreeTier(1092, 212, 18, 14)}
    {buildPixelTreeTier(1092, 168, 16, 11)}
    {buildPixelTreeTier(1092, 128, 14, 8)}
    <rect x={1060} y={312} width={8} height={8} fill="#c7354d" />
    <rect x={1112} y={308} width={8} height={8} fill="#f2d497" />
    <rect x={1072} y={260} width={8} height={8} fill="#f2d497" />
    <rect x={1104} y={256} width={8} height={8} fill="#c7354d" />
    <rect x={1084} y={212} width={8} height={8} fill="#fffaf2" />
    <rect x={1096} y={172} width={8} height={8} fill="#c7354d" />
    {renderPixelMap(PIXEL_BIG_STAR_MAP, 1080, 100, 4)}
  </>
);

// Vintage Pixel Lamp Post planted on snow (x=288)
const PIXEL_LAMP_POST = (
  <>
    <rect x={272} y={372} width={32} height={8} fill="#bba596" />
    <rect x={276} y={364} width={24} height={12} fill="#22130e" />
    <rect x={280} y={368} width={16} height={4} fill="#473028" />
    <rect x={284} y={280} width={8} height={84} fill="#22130e" />
    <rect x={288} y={280} width={4} height={84} fill="#473028" />
    <rect x={272} y={252} width={32} height={28} fill="#22130e" />
    <rect x={276} y={256} width={24} height={20} fill="#f2d497" />
    <rect x={280} y={260} width={16} height={12} fill="#fff8d6" />
    <rect x={268} y={248} width={40} height={4} fill="#22130e" />
    <rect x={276} y={244} width={24} height={4} fill="#22130e" />
    <rect x={284} y={240} width={8} height={4} fill="#22130e" />
    <rect x={284} y={264} width={8} height={4} fill="#ffffff" className="tree-light-bulb twinkle-1" />
    <rect x={264} y={264} width={4} height={4} fill="#f2d497" className="tree-light-bulb twinkle-2" />
    <rect x={308} y={264} width={4} height={4} fill="#f2d497" className="tree-light-bulb twinkle-2" />
    <rect x={288} y={232} width={4} height={4} fill="#f2d497" className="tree-light-bulb twinkle-3" />
  </>
);

// Wrapped Pixel Christmas Gift Boxes planted on snow under Right Tree
const PIXEL_GIFTS = (
  <>
    <rect x={1024} y={352} width={36} height={32} fill="#22130e" />
    <rect x={1028} y={356} width={28} height={24} fill="#9e2638" />
    <rect x={1028} y={356} width={28} height={4} fill="#c7354d" />
    <rect x={1040} y={356} width={4} height={24} fill="#f2d497" />
    <rect x={1028} y={364} width={28} height={4} fill="#f2d497" />
    <rect x={1032} y={348} width={8} height={4} fill="#f2d497" />
    <rect x={1044} y={348} width={8} height={4} fill="#f2d497" />

    <rect x={1064} y={360} width={32} height={24} fill="#22130e" />
    <rect x={1068} y={364} width={24} height={16} fill="#d9b36c" />
    <rect x={1068} y={364} width={24} height={4} fill="#f2d497" />
    <rect x={1076} y={364} width={8} height={16} fill="#9e2638" />
    <rect x={1068} y={368} width={24} height={4} fill="#9e2638" />
    <rect x={1072} y={356} width={16} height={4} fill="#9e2638" />

    <rect x={1100} y={348} width={36} height={36} fill="#22130e" />
    <rect x={1104} y={352} width={28} height={28} fill="#245942" />
    <rect x={1104} y={352} width={28} height={4} fill="#38785b" />
    <rect x={1116} y={352} width={4} height={28} fill="#fffaf2" />
    <rect x={1104} y={364} width={28} height={4} fill="#fffaf2" />
    <rect x={1108} y={344} width={8} height={4} fill="#fffaf2" />
    <rect x={1120} y={344} width={8} height={4} fill="#fffaf2" />
  </>
);

// ==============================================================================
// YUTH (BOY — Short Spiky Boy Hair, Green Sweater, Pants & Boots; grounded y=384)
// ==============================================================================
const YUTH_LEFT_LEG_MAP = [
  "....OmmO",
  "....OmmO",
  "...OAAAO",
  "..OMMMMO",
  "..OMmmMO",
  "..OOOOOO",
];

const YUTH_RIGHT_LEG_MAP = [
  ".OmmO...",
  ".OmmO...",
  ".OAAAO..",
  ".OMMMMO.",
  ".OMmmMO.",
  ".OOOOOO.",
];

const YUTH_BODY_MAP = [
  "....OO.OOOO.....",
  "...OHHOHHHHO....",
  "..OHhhHHHHHHHO..",
  "..OHHHHHHHHHHO..",
  "..OHKHKHHHKKHO..",
  "..OKKKKKKKKKKO..",
  "..OKKKKKKKKKKO..",
  "..OKKKKKKKKKKO..",
  "...OKKkkkkKKO...",
  "...ORRRRRRRRO...",
  "..ORRYRRRRRYRO..",
  "..OGGGGGGGGGGO..",
  "..OGGLGGYGGGGO..",
  "..OGGGGYGYGGGO..",
  "..OGGGGGYGGGGO..",
  "..OGgGGGGGGgGO..",
  "..OYYYYYYYYYYO..",
  "...OOOOOOOOOO...",
];

const YUTH_SCARF_TAIL_MAP = [
  "OO.",
  "ORO",
  "ORO",
  "OYO",
  "ORO",
  "OO.",
];

const YUTH_LEFT_ARM_MAP = [
  ".OO.",
  "OGGO",
  "OGgO",
  "OGGO",
  "OAAO",
  "ORRO",
  ".OO.",
];

const YUTH_RIGHT_ARM_MAP = [
  ".OO.",
  "OGGO",
  "OgGO",
  "OGGO",
  "OAAO",
  "ORRO",
  ".OO.",
];

// ==============================================================================
// MEAN (GIRL — Long Flowing Dark Hair, White Hat + Ribbon Bow, Eyelashes,
// Blush Sweater, White Apron w/ Heart & Flared Burgundy Skirt; grounded y=384)
// ==============================================================================
const MEAN_LEFT_LEG_MAP = [
  "....OmmO.",
  "...OAAAO.",
  "..OMMMMO.",
  "..OMmmMO.",
  "..OOOOOO.",
];

const MEAN_RIGHT_LEG_MAP = [
  ".OmmO....",
  ".OAAAO...",
  ".OMMMMO..",
  ".OMmmMO..",
  ".OOOOOO..",
];

// 18x19 chibi girl sprite (originX=680, originY=192, center=752)
const MEAN_BODY_MAP = [
  ".......OOOO.......",
  "......OAAAAO......",
  ".....OAAaAAAO.....",
  "....OAAAAAAAAO....",
  "...OAAAAAAAABBO...",
  "...OHHHHHHHHBRO...",
  "..OHHhKHHKHHhHHO..",
  "..OHHKKKKKKKKHHO..",
  "..OHHKKKKKKKKHHO..",
  "..OHHKKKKKKKKHHO..",
  "..OHHORRRRRROHHO..",
  "..OHHORYRRYROHHO..",
  "..OHHFOAAAAOFHHO..",
  "..OHFFOAPPAOFFHO..",
  "..OHFfOAAAAOfFHO..",
  "..ORRRAAAAAAARRO..",
  ".ORRRAAAAAAAAARRO.",
  ".ORrOaaaaAAAAOrRO.",
  ".OOOOOOOOOOOOOOOO.",
];

const MEAN_SCARF_TAIL_MAP = [
  ".OO",
  "ORO",
  "ORO",
  "OYO",
  "ORO",
  ".OO",
];

const MEAN_LEFT_ARM_MAP = [
  ".OO.",
  "OFFO",
  "OFfO",
  "OFFO",
  "OAAO",
  "ORRO",
  ".OO.",
];

const MEAN_RIGHT_ARM_MAP = [
  ".OO.",
  "OFFO",
  "OfFO",
  "OFFO",
  "OAAO",
  "ORRO",
  ".OO.",
];

const SKY_STARS = [
  { x: 92, y: 40, big: true, delay: "0.0s", cls: "twinkle-1" },
  { x: 216, y: 24, big: false, delay: "0.8s", cls: "twinkle-2" },
  { x: 356, y: 52, big: true, delay: "1.4s", cls: "twinkle-3" },
  { x: 484, y: 28, big: false, delay: "0.4s", cls: "twinkle-4" },
  { x: 600, y: 20, big: true, delay: "0.7s", cls: "twinkle-1" },
  { x: 724, y: 32, big: false, delay: "1.2s", cls: "twinkle-2" },
  { x: 856, y: 52, big: true, delay: "0.2s", cls: "twinkle-3" },
  { x: 988, y: 28, big: false, delay: "1.6s", cls: "twinkle-4" },
  { x: 1112, y: 44, big: true, delay: "0.5s", cls: "twinkle-1" },
];

const TREE_LIGHTS = [
  { x: 96, y: 208, color: "#ffe29e", delay: "0.1s", cls: "twinkle-1" },
  { x: 120, y: 220, color: "#e8445f", delay: "0.9s", cls: "twinkle-2" },
  { x: 84, y: 260, color: "#fffdf8", delay: "1.5s", cls: "twinkle-3" },
  { x: 112, y: 272, color: "#ffe29e", delay: "0.4s", cls: "twinkle-4" },
  { x: 136, y: 264, color: "#e8445f", delay: "1.2s", cls: "twinkle-1" },
  { x: 96, y: 308, color: "#ffe29e", delay: "0.7s", cls: "twinkle-2" },
  { x: 128, y: 312, color: "#fffdf8", delay: "1.8s", cls: "twinkle-3" },
  { x: 208, y: 260, color: "#ffe29e", delay: "0.5s", cls: "twinkle-2" },
  { x: 228, y: 280, color: "#e8445f", delay: "1.3s", cls: "twinkle-4" },
  { x: 204, y: 308, color: "#fffdf8", delay: "0.2s", cls: "twinkle-1" },
  { x: 228, y: 312, color: "#ffe29e", delay: "1.0s", cls: "twinkle-3" },
  { x: 972, y: 260, color: "#e8445f", delay: "0.6s", cls: "twinkle-3" },
  { x: 996, y: 284, color: "#ffe29e", delay: "1.4s", cls: "twinkle-1" },
  { x: 972, y: 308, color: "#fffdf8", delay: "0.8s", cls: "twinkle-2" },
  { x: 996, y: 312, color: "#ffe29e", delay: "1.7s", cls: "twinkle-4" },
  { x: 1076, y: 180, color: "#ffe29e", delay: "0.3s", cls: "twinkle-2" },
  { x: 1104, y: 192, color: "#e8445f", delay: "1.1s", cls: "twinkle-4" },
  { x: 1064, y: 236, color: "#fffdf8", delay: "0.6s", cls: "twinkle-1" },
  { x: 1092, y: 248, color: "#ffe29e", delay: "1.5s", cls: "twinkle-3" },
  { x: 1120, y: 236, color: "#e8445f", delay: "0.2s", cls: "twinkle-2" },
  { x: 1052, y: 288, color: "#ffe29e", delay: "1.2s", cls: "twinkle-4" },
  { x: 1084, y: 296, color: "#fffdf8", delay: "0.7s", cls: "twinkle-1" },
  { x: 1116, y: 288, color: "#e8445f", delay: "1.6s", cls: "twinkle-3" },
  { x: 1068, y: 332, color: "#fffdf8", delay: "0.4s", cls: "twinkle-2" },
  { x: 1104, y: 332, color: "#ffe29e", delay: "1.0s", cls: "twinkle-4" },
];

const DECOR_ITEMS = [
  { key: "carrot", emoji: "🥕", label: "Nose", shortLabel: "Carrot" },
  { key: "hat", emoji: "🎩", label: "Hat", shortLabel: "Hat" },
  { key: "scarf", emoji: "🧣", label: "Scarf", shortLabel: "Scarf" },
  { key: "face", emoji: "👀", label: "Eyes & Buttons", shortLabel: "Face" },
];

const INITIAL_DECOR = {
  carrot: false,
  hat: false,
  scarf: false,
  face: false,
};

const STAGE_STEPS = [
  { id: 1, label: "Collect" },
  { id: 2, label: "Build" },
  { id: 3, label: "Decorate" },
  { id: 4, label: "Celebrate" },
];

const AUTO_TIMINGS_MS = [
  1150, // 0: walk to snow patches
  1350, // 1: scoop 1
  1400, // 2: roll & scoop 2
  1450, // 3: Yuth pushes base to center
  1450, // 4: Mean stacks middle
  1450, // 5: Stack head
  1250, // 6: Decorate scarf
  1250, // 7: Decorate hat
  1250, // 8: Decorate carrot
  1100, // 9: Decorate face & buttons -> celebrate
];

// ==============================================================================
// Interactive Pixel-Art Winter Wonderland Simulator (Auto Build + Build It Myself)
// ==============================================================================
const WinterWonderlandSimulator = React.memo(function WinterWonderlandSimulator({
  lightsEnabled = true,
  snowEnabled = true,
}) {
  const cfg = BIRTHDAY_CONFIG.CHRISTMAS?.coupleScene || {};
  const instruction = cfg.instruction || "Let's build a snowman together! ☃️";
  const coupleNames = cfg.names || "Mean ♡ Yuth";
  const modeLabels = cfg.modes || { auto: "Auto Build", manual: "Build It Myself" };
  const autoLabels = cfg.autoControls || { pause: "Pause", resume: "Resume", skip: "Skip Step" };
  const manualLabels = cfg.manualControls || {
    switchToMean: "Switch to Mean",
    switchToYuth: "Switch to Yuth",
    playingYuth: "Playing: Yuth",
    playingMean: "Playing: Mean",
    scoop: "Scoop ❄️",
    place: "Place ☃️",
    decorate: "Decorate ✨",
    moveLeft: "Walk left",
    moveRight: "Walk right",
  };
  const manualHints = cfg.manualHints || {
    walkToSnow: "Walk to a snow patch ← / → (or tap ground)",
    scoopSnow: "Scoop snow!",
    carryToCenter: "Carry the snowball to the center →",
    carryToCenterLeft: "← Carry the snowball to the center",
    placeBase: "Place the base snowball! (Space / Place)",
    placeMid: "Place the middle snowball! (Space / Place)",
    placeHead: "Place the snowman head! (Space / Place)",
    decorate: "Tap a decoration or press Space to dress up the snowman! ✨",
    complete: "Snowman complete! Celebrate with Cute Moment ♡",
  };
  const interactions = cfg.interactions || [
    "Mean & Yuth cheer together beside their cozy snowman! ✨",
    "A warm winter lean and rosy smiles in the falling snow. ♡",
    "Yuth tosses a fluffy snow puff and makes Mean giggle! ❄️",
  ];

  const sectionRef = useRef(null);
  const stageSvgRef = useRef(null);
  const canvasRef = useRef(null);
  const burstsRef = useRef([]);
  const interactionTimerRef = useRef(null);
  const partnerTimerRef = useRef(null);
  const celebrateTimeoutRef = useRef(null);

  const keysRef = useRef({ left: false, right: false });
  const touchDirRef = useRef(0);
  const walkTargetXRef = useRef(null);
  const playerPosRef = useRef({ yuth: YUTH_HOME_X, mean: MEAN_HOME_X });
  const walkAccumRef = useRef(0);

  const [isOffscreen, setIsOffscreen] = useState(false);

  // Mode: "auto" (Auto Build) or "manual" (Build It Myself)
  const [mode, setMode] = useState("auto");
  const [autoPaused, setAutoPaused] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [autoStep, setAutoStep] = useState(-1);
  const [autoWalking, setAutoWalking] = useState(false);

  // Shared Simulator Story State
  const [stage, setStage] = useState(1);
  const [collectLevel, setCollectLevel] = useState(0);
  const [buildStep, setBuildStep] = useState(0);
  const [decor, setDecor] = useState(INITIAL_DECOR);
  const [actionPulse, setActionPulse] = useState(null);
  const [partnerCheer, setPartnerCheer] = useState(false);
  const [interactionIdx, setInteractionIdx] = useState(0);
  const [statusMessage, setStatusMessage] = useState(
    cfg.stages?.collect?.status || "Yuth scoops fresh snow while Mean rolls a snowball."
  );

  // Playable "Build It Myself" State
  const [controlledChar, setControlledChar] = useState("yuth");
  const [yuthX, setYuthX] = useState(YUTH_HOME_X);
  const [meanX, setMeanX] = useState(MEAN_HOME_X);
  const [yuthFacing, setYuthFacing] = useState(1);
  const [meanFacing, setMeanFacing] = useState(-1);
  const [isWalking, setIsWalking] = useState(false);
  const [walkFrame, setWalkFrame] = useState(0);
  const [carriedScoops, setCarriedScoops] = useState(0);

  useEffect(() => {
    playerPosRef.current.yuth = yuthX;
    playerPosRef.current.mean = meanX;
  }, [yuthX, meanX]);

  const emitBurst = useCallback((normX, normY, type = "snow", count = 16) => {
    const arr = burstsRef.current;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const speed =
        type === "heart"
          ? 24 + Math.random() * 44
          : type === "sparkle"
            ? 38 + Math.random() * 72
            : 28 + Math.random() * 58;
      arr.push({
        nx: normX,
        ny: normY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (type === "heart" ? 42 : 24),
        life: 0,
        maxLife: type === "heart" ? 1.55 + Math.random() * 0.5 : 0.85 + Math.random() * 0.45,
        size: i % 2 === 0 ? 4 : 6,
        type,
        color:
          type === "heart"
            ? i % 3 === 0
              ? "#f2d497"
              : "#f0a1b3"
            : type === "sparkle"
              ? i % 2 === 0
                ? "#ffe5a3"
                : "#ffffff"
              : "#fffcf7",
      });
    }
    if (arr.length > 140) {
      arr.splice(0, arr.length - 140);
    }
  }, []);

  const triggerPulse = useCallback((pulseName, durationMs = 1150) => {
    setActionPulse(pulseName);
    if (interactionTimerRef.current) {
      window.clearTimeout(interactionTimerRef.current);
    }
    interactionTimerRef.current = window.setTimeout(() => {
      setActionPulse(null);
    }, durationMs);
  }, []);

  const triggerPartnerCheer = useCallback((durationMs = 1100) => {
    setPartnerCheer(true);
    if (partnerTimerRef.current) {
      window.clearTimeout(partnerTimerRef.current);
    }
    partnerTimerRef.current = window.setTimeout(() => {
      setPartnerCheer(false);
    }, durationMs);
  }, []);

  useEffect(() => {
    return () => {
      if (interactionTimerRef.current) window.clearTimeout(interactionTimerRef.current);
      if (partnerTimerRef.current) window.clearTimeout(partnerTimerRef.current);
      if (celebrateTimeoutRef.current) window.clearTimeout(celebrateTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsOffscreen(!entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pixelated Snow & Square Particle Canvas (fillRect only, imageSmoothingEnabled = false)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let lastTime = performance.now();
    let windPhase = 0;

    const isCompact = typeof window !== "undefined" && window.innerWidth < 768;
    const flakeCount = isCompact ? 34 : 68;
    const flakes = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    };

    resize();

    for (let i = 0; i < flakeCount; i++) {
      const layer = i % 3;
      const dir = i % 5 === 0 ? -1 : 1;
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: layer === 2 ? 6 : 4,
        vy:
          layer === 0
            ? 16 + Math.random() * 12
            : layer === 1
              ? 26 + Math.random() * 16
              : 38 + Math.random() * 20,
        vx: (layer === 0 ? 8 : layer === 1 ? 16 : 24) * dir * (0.4 + Math.random() * 0.8),
        swayAmp: 8 + Math.random() * 16,
        swaySpeed: 0.7 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        alpha: layer === 0 ? 0.42 : layer === 1 ? 0.68 : 0.9,
        isGold: i % 13 === 0,
      });
    }

    const drawPixelHeart = (cx, cy, cellSize, color, alpha) => {
      const s = cellSize >= 6 ? 3 : 2;
      const ox = Math.round(cx - (7 * s) / 2);
      const oy = Math.round(cy - (6 * s) / 2);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#22130e";
      for (let r = 0; r < CANVAS_HEART_BITMAP.length; r++) {
        const row = CANVAS_HEART_BITMAP[r];
        for (let c = 0; c < row.length; c++) {
          if (row[c]) ctx.fillRect(ox + c * s + 1, oy + r * s + 1, s, s);
        }
      }
      ctx.fillStyle = color;
      for (let r = 0; r < CANVAS_HEART_BITMAP.length; r++) {
        const row = CANVAS_HEART_BITMAP[r];
        for (let c = 0; c < row.length; c++) {
          if (row[c]) ctx.fillRect(ox + c * s, oy + r * s, s, s);
        }
      }
      ctx.globalAlpha = 1;
    };

    const drawPixelSparkle = (cx, cy, size, color, alpha) => {
      const s = size >= 6 ? 4 : 2;
      const ix = Math.round(cx);
      const iy = Math.round(cy);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.fillRect(ix - s, iy, s * 3, s);
      ctx.fillRect(ix, iy - s, s, s * 3);
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      if (document.hidden || isOffscreen) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      windPhase += dt * 0.65;

      ctx.clearRect(0, 0, width, height);
      ctx.imageSmoothingEnabled = false;

      if (snowEnabled && !prefersReduced) {
        const gust = Math.sin(windPhase) * 14 + Math.cos(windPhase * 0.43) * 8;
        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          f.phase += dt * f.swaySpeed;
          f.x += (f.vx + gust * (f.size / 6) + Math.sin(f.phase) * f.swayAmp) * dt;
          f.y += f.vy * dt;

          if (f.y > height + 8) {
            f.y = -8;
            f.x = Math.random() * width;
          }
          if (f.x > width + 12) f.x = -12;
          if (f.x < -12) f.x = width + 12;

          const floorFade =
            f.y > height * 0.88
              ? Math.max(0, 1 - (f.y - height * 0.88) / (height * 0.12))
              : 1;
          ctx.globalAlpha = f.alpha * floorFade;
          ctx.fillStyle = f.isGold ? "#f2d497" : "#fffcf6";
          ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size);
        }
        ctx.globalAlpha = 1;
      }

      const bursts = burstsRef.current;
      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        if (p.px === undefined) {
          p.px = p.nx * width;
          p.py = p.ny * height;
        }
        p.px += p.vx * dt;
        p.py += p.vy * dt;
        p.vx *= 0.96;
        p.vy += (p.type === "heart" ? -18 : 68) * dt;

        const progress = p.life / p.maxLife;
        const alpha =
          progress < 0.18 ? progress / 0.18 : 1 - (progress - 0.18) / 0.82;
        const clampedAlpha = Math.max(0, alpha);

        if (p.type === "heart") {
          drawPixelHeart(p.px, p.py, p.size, p.color, clampedAlpha);
        } else if (p.type === "sparkle") {
          drawPixelSparkle(p.px, p.py, p.size, p.color, clampedAlpha);
        } else {
          const sq = progress > 0.65 ? 4 : p.size;
          const ix = Math.round(p.px);
          const iy = Math.round(p.py);
          ctx.globalAlpha = clampedAlpha * 0.92;
          ctx.fillStyle = "#22130e";
          ctx.fillRect(ix + 1, iy + 1, sq, sq);
          ctx.fillStyle = p.color;
          ctx.fillRect(ix, iy, sq, sq);
          ctx.globalAlpha = 1;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && !document.hidden && !isOffscreen) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibility = () => {
      if (!document.hidden) startLoop();
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    startLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isOffscreen, snowEnabled]);

  const triggerCelebration = useCallback(() => {
    if (celebrateTimeoutRef.current) {
      window.clearTimeout(celebrateTimeoutRef.current);
      celebrateTimeoutRef.current = null;
    }
    setStage(4);
    setAutoWalking(false);
    setStatusMessage(
      cfg.stages?.complete?.status ||
        "Your snowman is ready — Mean & Yuth are celebrating! ✨"
    );
    triggerPulse("cheer", 1800);
    triggerPartnerCheer(1800);
    emitBurst(0.5, 0.52, "heart", 18);
    emitBurst(0.5, 0.46, "sparkle", 18);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      confetti({
        particleCount: 42,
        spread: 68,
        shapes: ["square"],
        origin: { x: 0.5, y: 0.78 },
        colors: ["#f2d497", "#fffaf2", "#f0a1b3", "#9e2638", "#2d6a4f"],
        disableForReducedMotion: true,
      });
    }
  }, [cfg.stages?.complete?.status, emitBurst, triggerPartnerCheer, triggerPulse]);

  const handleAddDecor = useCallback(
    (decorKey) => {
      setDecor((prev) => {
        if (prev[decorKey]) return prev;
        const next = { ...prev, [decorKey]: true };

        if (decorKey === "carrot") {
          triggerPulse("carrot", 1050);
          setStatusMessage("Mean carefully adds the cute carrot nose! 🥕");
          emitBurst(0.51, 0.52, "sparkle", 14);
        } else if (decorKey === "hat") {
          triggerPulse("hat", 1050);
          setStatusMessage("Yuth pops a cozy Christmas hat right on top! 🎩");
          emitBurst(0.5, 0.4, "sparkle", 16);
        } else if (decorKey === "scarf") {
          triggerPulse("stack", 1000);
          setStatusMessage("They wrap a warm burgundy scarf around its neck! 🧣");
          emitBurst(0.5, 0.58, "sparkle", 14);
        } else if (decorKey === "face") {
          triggerPulse("carrot", 1000);
          setStatusMessage("Coal eyes, rosy smile, stick arms & buttons — adorable! ✨");
          emitBurst(0.5, 0.54, "sparkle", 16);
        }
        triggerPartnerCheer(900);

        const allDone = Object.values(next).every(Boolean);
        if (allDone) {
          if (celebrateTimeoutRef.current) {
            window.clearTimeout(celebrateTimeoutRef.current);
          }
          celebrateTimeoutRef.current = window.setTimeout(() => {
            triggerCelebration();
          }, 520);
        }
        return next;
      });
    },
    [emitBurst, triggerCelebration, triggerPartnerCheer, triggerPulse]
  );

  const handleCoupleInteraction = useCallback(() => {
    const nextIdx = (interactionIdx + 1) % interactions.length;
    setInteractionIdx(nextIdx);
    const pulseTypes = ["cheer", "lean", "toss"];
    const pulse = pulseTypes[nextIdx % pulseTypes.length];
    setYuthFacing(1);
    setMeanFacing(-1);
    triggerPulse(pulse, 1600);
    triggerPartnerCheer(1600);
    setStatusMessage(interactions[nextIdx]);

    if (pulse === "toss") {
      emitBurst(0.46, 0.48, "snow", 22);
      emitBurst(0.54, 0.46, "sparkle", 10);
    } else if (pulse === "lean") {
      emitBurst(0.5, 0.44, "heart", 16);
    } else {
      emitBurst(0.5, 0.46, "heart", 14);
      emitBurst(0.5, 0.5, "sparkle", 12);
    }
  }, [emitBurst, interactionIdx, interactions, triggerPartnerCheer, triggerPulse]);

  // ============================================================================
  // AUTO BUILD MODE: Timed Story Sequence + Pause / Skip
  // ============================================================================
  const executeAutoStep = useCallback(
    (stepNum) => {
      if (stepNum === 0) {
        setStage(1);
        setCollectLevel(0);
        setBuildStep(0);
        setAutoWalking(true);
        setYuthFacing(-1);
        setMeanFacing(1);
        setYuthX(392);
        setMeanX(808);
        setStatusMessage(
          cfg.stages?.collect?.status ||
            "Yuth scoops fresh snow while Mean rolls a snowball."
        );
      } else if (stepNum === 1) {
        setAutoWalking(false);
        setYuthFacing(1);
        setMeanFacing(-1);
        setCollectLevel(1);
        triggerPulse("scoop", 950);
        emitBurst(0.38, 0.82, "snow", 14);
        emitBurst(0.62, 0.82, "snow", 14);
        setStatusMessage("The snowballs are getting bigger as Yuth scoops & Mean rolls! ❄️");
      } else if (stepNum === 2) {
        setAutoWalking(true);
        setYuthX(432);
        setMeanX(768);
        setCollectLevel(2);
        triggerPulse("scoop", 950);
        emitBurst(0.42, 0.82, "snow", 16);
        emitBurst(0.58, 0.82, "snow", 16);
        setStatusMessage("Big fluffy snowballs ready — let's build the snowman! ☃️");
      } else if (stepNum === 3) {
        setAutoWalking(false);
        setStage(2);
        setBuildStep(1);
        setYuthX(480);
        setMeanX(756);
        setYuthFacing(1);
        setMeanFacing(-1);
        triggerPulse("push", 1050);
        emitBurst(0.5, 0.8, "snow", 22);
        setStatusMessage(
          cfg.stages?.build?.statusBase ||
            "Yuth pushes the big base snowball to the center!"
        );
      } else if (stepNum === 4) {
        setBuildStep(2);
        setYuthX(464);
        setMeanX(716);
        triggerPulse("stack", 1050);
        emitBurst(0.5, 0.66, "snow", 20);
        setStatusMessage(
          cfg.stages?.build?.statusMid ||
            "Mean helps stack the middle snowball on top!"
        );
      } else if (stepNum === 5) {
        setBuildStep(3);
        setStage(3);
        setYuthX(468);
        setMeanX(732);
        triggerPulse("stack", 1050);
        emitBurst(0.5, 0.54, "snow", 18);
        emitBurst(0.5, 0.52, "sparkle", 12);
        setStatusMessage(
          cfg.stages?.build?.statusHead ||
            "Together they place the little snowman head!"
        );
      } else if (stepNum === 6) {
        handleAddDecor("scarf");
      } else if (stepNum === 7) {
        handleAddDecor("hat");
      } else if (stepNum === 8) {
        handleAddDecor("carrot");
      } else if (stepNum === 9) {
        handleAddDecor("face");
      } else if (stepNum >= 10) {
        setYuthX(468);
        setMeanX(732);
        setYuthFacing(1);
        setMeanFacing(-1);
        triggerCelebration();
      }
    },
    [
      cfg.stages?.build?.statusBase,
      cfg.stages?.build?.statusHead,
      cfg.stages?.build?.statusMid,
      cfg.stages?.collect?.status,
      emitBurst,
      handleAddDecor,
      triggerCelebration,
      triggerPulse,
    ]
  );

  useEffect(() => {
    if (mode !== "auto" || autoPaused || isOffscreen || stage >= 4) return undefined;
    if (autoStep >= AUTO_TIMINGS_MS.length) return undefined;

    const delay = autoStep < 0 ? 700 : AUTO_TIMINGS_MS[autoStep];
    const timer = window.setTimeout(() => {
      if (document.hidden) return;
      const nextStep = autoStep + 1;
      setAutoStep(nextStep);
      executeAutoStep(nextStep);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [autoPaused, autoStep, executeAutoStep, isOffscreen, mode, stage]);

  useEffect(() => {
    if (mode !== "auto" || !autoWalking || autoPaused || isOffscreen) return undefined;
    const id = window.setInterval(() => {
      setWalkFrame((f) => (f === 0 ? 1 : 0));
    }, 170);
    return () => window.clearInterval(id);
  }, [autoPaused, autoWalking, isOffscreen, mode]);

  const handleAutoSkip = useCallback(() => {
    if (stage >= 4) {
      handleCoupleInteraction();
      return;
    }
    const nextStep = Math.min(autoStep + 1, AUTO_TIMINGS_MS.length);
    setAutoStep(nextStep);
    executeAutoStep(nextStep);
  }, [autoStep, executeAutoStep, handleCoupleInteraction, stage]);

  // ============================================================================
  // BUILD IT MYSELF MODE: Keyboard / Touch D-Pad / Tap-to-Walk + Scoop & Place
  // ============================================================================
  const playerX = controlledChar === "yuth" ? yuthX : meanX;
  const nearLeftPatch = Math.abs(playerX - LEFT_PATCH_X) <= 64;
  const nearRightPatch = Math.abs(playerX - RIGHT_PATCH_X) <= 64;
  const onSnowPatch = nearLeftPatch || nearRightPatch;
  const atCenterSpot = Math.abs(playerX - CENTER_BUILD_X) <= 92;

  const handleManualAction = useCallback(() => {
    if (stage === 4) {
      handleCoupleInteraction();
      return;
    }

    if (stage === 3) {
      const nextMissing = DECOR_ITEMS.find((item) => !decor[item.key]);
      if (nextMissing) {
        handleAddDecor(nextMissing.key);
      }
      return;
    }

    const curX =
      controlledChar === "yuth"
        ? playerPosRef.current.yuth
        : playerPosRef.current.mean;
    const inPatch =
      Math.abs(curX - LEFT_PATCH_X) <= 64 ||
      Math.abs(curX - RIGHT_PATCH_X) <= 64;
    const inCenter = Math.abs(curX - CENTER_BUILD_X) <= 92;

    if (carriedScoops < 3) {
      if (inPatch) {
        const nextScoops = carriedScoops + 1;
        setCarriedScoops(nextScoops);
        triggerPulse("scoop", 540);
        emitBurst(Math.min(0.92, Math.max(0.08, curX / 1200)), 0.82, "snow", 14);
        if (nextScoops === 3) {
          triggerPartnerCheer(1100);
          setStatusMessage(
            curX < CENTER_BUILD_X
              ? manualHints.carryToCenter
              : manualHints.carryToCenterLeft
          );
        } else {
          setStatusMessage(`Scooped snow! (${nextScoops}/3 — keep scooping!) ❄️`);
        }
      } else {
        const targetPatch = curX < CENTER_BUILD_X ? LEFT_PATCH_X : RIGHT_PATCH_X;
        walkTargetXRef.current = targetPatch;
        setStatusMessage("Walking to the nearest snow patch… ❄️");
      }
      return;
    }

    if (inCenter) {
      setCarriedScoops(0);
      if (buildStep === 0) {
        setStage(2);
        setBuildStep(1);
        triggerPulse("push", 900);
        triggerPartnerCheer(1200);
        emitBurst(0.5, 0.8, "snow", 22);
        setStatusMessage(
          cfg.stages?.build?.statusBase ||
            "Yuth pushes the big base snowball to the center!"
        );
      } else if (buildStep === 1) {
        setBuildStep(2);
        triggerPulse("stack", 900);
        triggerPartnerCheer(1200);
        emitBurst(0.5, 0.66, "snow", 20);
        setStatusMessage(
          cfg.stages?.build?.statusMid ||
            "Mean helps stack the middle snowball on top!"
        );
      } else {
        setBuildStep(3);
        setStage(3);
        triggerPulse("stack", 900);
        triggerPartnerCheer(1300);
        emitBurst(0.5, 0.54, "snow", 18);
        emitBurst(0.5, 0.52, "sparkle", 14);
        setStatusMessage(
          cfg.stages?.decorate?.status ||
            "Tap each decoration to dress up your snowman together!"
        );
      }
    } else {
      walkTargetXRef.current = curX < CENTER_BUILD_X ? 520 : 680;
      setStatusMessage("Carrying the snowball to the center… ☃️");
    }
  }, [
    buildStep,
    carriedScoops,
    cfg.stages?.build?.statusBase,
    cfg.stages?.build?.statusMid,
    cfg.stages?.decorate?.status,
    controlledChar,
    decor,
    emitBurst,
    handleAddDecor,
    handleCoupleInteraction,
    manualHints.carryToCenter,
    manualHints.carryToCenterLeft,
    stage,
    triggerPartnerCheer,
    triggerPulse,
  ]);

  useEffect(() => {
    if (mode !== "manual") return undefined;

    const isEditable = (target) => {
      if (!target) return false;
      const tag = target.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
    };

    const onKeyDown = (e) => {
      if (isOffscreen || isEditable(e.target)) return;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault();
        keysRef.current.left = true;
        walkTargetXRef.current = null;
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault();
        keysRef.current.right = true;
        walkTargetXRef.current = null;
      } else if (e.code === "Space" || e.key === " ") {
        e.preventDefault();
        if (!e.repeat) {
          handleManualAction();
        }
      }
    };

    const onKeyUp = (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        keysRef.current.left = false;
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        keysRef.current.right = false;
      }
    };

    const onBlur = () => {
      keysRef.current.left = false;
      keysRef.current.right = false;
      touchDirRef.current = 0;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      keysRef.current.left = false;
      keysRef.current.right = false;
    };
  }, [handleManualAction, isOffscreen, mode]);

  useEffect(() => {
    if (mode !== "manual" || isOffscreen) {
      setIsWalking(false);
      return undefined;
    }

    let rafId = 0;
    let lastTime = performance.now();
    const SPEED_PX_PER_SEC = 235;

    const step = (now) => {
      if (document.hidden) {
        lastTime = now;
        rafId = window.requestAnimationFrame(step);
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      let dir = 0;
      if (keysRef.current.left || touchDirRef.current === -1) dir -= 1;
      if (keysRef.current.right || touchDirRef.current === 1) dir += 1;

      const curX =
        controlledChar === "yuth"
          ? playerPosRef.current.yuth
          : playerPosRef.current.mean;

      if (dir === 0 && walkTargetXRef.current !== null) {
        const diff = walkTargetXRef.current - curX;
        if (Math.abs(diff) <= 6) {
          walkTargetXRef.current = null;
        } else {
          dir = diff > 0 ? 1 : -1;
        }
      }

      if (dir !== 0) {
        let nextX = curX + dir * SPEED_PX_PER_SEC * dt;
        if (walkTargetXRef.current !== null) {
          if (
            (dir > 0 && nextX >= walkTargetXRef.current) ||
            (dir < 0 && nextX <= walkTargetXRef.current)
          ) {
            nextX = walkTargetXRef.current;
            walkTargetXRef.current = null;
          }
        }
        nextX = Math.max(WALK_MIN_X, Math.min(WALK_MAX_X, nextX));

        if (controlledChar === "yuth") {
          playerPosRef.current.yuth = nextX;
          setYuthX(nextX);
          setYuthFacing(dir);
          setMeanFacing(nextX < playerPosRef.current.mean ? -1 : 1);
        } else {
          playerPosRef.current.mean = nextX;
          setMeanX(nextX);
          setMeanFacing(dir);
          setYuthFacing(nextX > playerPosRef.current.yuth ? 1 : -1);
        }

        setIsWalking(true);
        walkAccumRef.current += dt;
        if (walkAccumRef.current >= 0.16) {
          walkAccumRef.current = 0;
          setWalkFrame((f) => (f === 0 ? 1 : 0));
        }
      } else {
        walkAccumRef.current = 0;
        setIsWalking(false);
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [controlledChar, isOffscreen, mode]);

  const handleReset = useCallback(() => {
    if (celebrateTimeoutRef.current) {
      window.clearTimeout(celebrateTimeoutRef.current);
    }
    walkTargetXRef.current = null;
    touchDirRef.current = 0;
    setStage(1);
    setCollectLevel(0);
    setBuildStep(0);
    setDecor(INITIAL_DECOR);
    setCarriedScoops(0);
    setActionPulse(null);
    setPartnerCheer(false);
    setAutoStep(-1);
    setAutoWalking(false);
    setYuthX(YUTH_HOME_X);
    setMeanX(MEAN_HOME_X);
    playerPosRef.current = { yuth: YUTH_HOME_X, mean: MEAN_HOME_X };
    setYuthFacing(1);
    setMeanFacing(-1);
    setStatusMessage(
      mode === "manual"
        ? manualHints.walkToSnow
        : cfg.stages?.collect?.status ||
            "Yuth scoops fresh snow while Mean rolls a snowball."
    );
    emitBurst(0.5, 0.72, "snow", 26);
  }, [cfg.stages?.collect?.status, emitBurst, manualHints.walkToSnow, mode]);

  const handleModeSwitch = useCallback(
    (nextMode) => {
      if (nextMode === mode) return;
      walkTargetXRef.current = null;
      touchDirRef.current = 0;
      setAutoWalking(false);
      setIsWalking(false);
      setMode(nextMode);

      if (nextMode === "manual") {
        if (stage === 1) {
          setYuthX(460);
          setMeanX(740);
          playerPosRef.current = { yuth: 460, mean: 740 };
          setYuthFacing(1);
          setMeanFacing(-1);
          setCarriedScoops(0);
          setStatusMessage(manualHints.walkToSnow);
        } else if (stage === 2) {
          setStatusMessage(manualHints.walkToSnow);
        } else if (stage === 3) {
          setStatusMessage(manualHints.decorate);
        } else {
          setStatusMessage(manualHints.complete);
        }
      } else {
        const syncedAutoStep =
          stage >= 4
            ? AUTO_TIMINGS_MS.length
            : stage === 3
              ? 5 + Object.values(decor).filter(Boolean).length
              : stage === 2
                ? 2 + buildStep
                : -1;
        setAutoStep(syncedAutoStep);
        if (stage < 4) {
          setStatusMessage(
            cfg.stages?.collect?.status ||
              "Yuth scoops fresh snow while Mean rolls a snowball."
          );
        }
      }
    },
    [
      buildStep,
      cfg.stages?.collect?.status,
      decor,
      manualHints.complete,
      manualHints.decorate,
      manualHints.walkToSnow,
      mode,
      stage,
    ]
  );

  const handleSwitchCharacter = useCallback(() => {
    walkTargetXRef.current = null;
    setCarriedScoops(0);
    setControlledChar((prev) => {
      const next = prev === "yuth" ? "mean" : "yuth";
      triggerPartnerCheer(750);
      return next;
    });
  }, [triggerPartnerCheer]);

  const handleStageCanvasClick = useCallback(
    (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = Math.min(0.95, Math.max(0.05, (e.clientX - rect.left) / rect.width));
      const ny = Math.min(0.9, Math.max(0.1, (e.clientY - rect.top) / rect.height));

      if (mode === "manual") {
        const svgEl = stageSvgRef.current;
        if (svgEl) {
          const svgRect = svgEl.getBoundingClientRect();
          const scale = Math.min(svgRect.width / 1200, svgRect.height / 440);
          const renderedW = 1200 * scale;
          const offsetX = svgRect.left + (svgRect.width - renderedW) / 2;
          const svgX = (e.clientX - offsetX) / scale;
          const targetX = Math.max(WALK_MIN_X, Math.min(WALK_MAX_X, snap(svgX)));
          const curX =
            controlledChar === "yuth"
              ? playerPosRef.current.yuth
              : playerPosRef.current.mean;

          if (Math.abs(targetX - curX) <= 56) {
            handleManualAction();
          } else {
            walkTargetXRef.current = targetX;
            emitBurst(nx, ny, "snow", 8);
          }
          return;
        }
      }

      emitBurst(nx, ny, stage === 4 ? "heart" : "snow", 12);
      handleAutoSkip();
    },
    [controlledChar, emitBurst, handleAutoSkip, handleManualAction, mode, stage]
  );

  // ============================================================================
  // Derived Character Kinematics (100% view-box pivots — grounded firmly on snow!)
  // ============================================================================
  const yuthIsPlayer = mode === "manual" && controlledChar === "yuth";
  const meanIsPlayer = mode === "manual" && controlledChar === "mean";

  const yuthWalkingNow =
    (mode === "manual" && yuthIsPlayer && isWalking) ||
    (mode === "auto" && autoWalking && !autoPaused);
  const meanWalkingNow =
    (mode === "manual" && meanIsPlayer && isWalking) ||
    (mode === "auto" && autoWalking && !autoPaused);

  const yuthPartnerCheering =
    mode === "manual" && !yuthIsPlayer && (partnerCheer || stage === 4);
  const meanPartnerCheering =
    mode === "manual" && !meanIsPlayer && (partnerCheer || stage === 4);

  const yuthCarrying = mode === "manual" && yuthIsPlayer && carriedScoops > 0;
  const meanCarrying = mode === "manual" && meanIsPlayer && carriedScoops > 0;

  const yuthOffsetX = snap(yuthX - YUTH_HOME_X);
  const meanOffsetX = snap(meanX - MEAN_HOME_X);

  const yuthOffsetY =
    actionPulse === "cheer" || (yuthPartnerCheering && partnerCheer)
      ? -12
      : actionPulse === "hat"
        ? -4
        : actionPulse === "scoop" && (mode === "auto" || yuthIsPlayer)
          ? 4
          : yuthWalkingNow && walkFrame === 1
            ? -4
            : 0;

  const meanOffsetY =
    actionPulse === "cheer" || (meanPartnerCheering && partnerCheer)
      ? -12
      : actionPulse === "carrot"
        ? -4
        : actionPulse === "scoop" && (mode === "auto" || meanIsPlayer)
          ? 4
          : meanWalkingNow && walkFrame === 1
            ? -4
            : 0;

  const yuthLeanDeg =
    actionPulse === "lean"
      ? 6
      : actionPulse === "scoop" && (mode === "auto" || yuthIsPlayer)
        ? 6
        : actionPulse === "push" && (mode === "auto" || yuthIsPlayer)
          ? 6
          : 0;

  const meanLeanDeg =
    actionPulse === "lean"
      ? -6
      : actionPulse === "scoop" && (mode === "auto" || meanIsPlayer)
        ? -6
        : actionPulse === "stack" && (mode === "auto" || meanIsPlayer)
          ? -4
          : 0;

  const yuthScaleX = yuthFacing >= 0 ? 1 : -1;
  const meanScaleX = meanFacing <= 0 ? 1 : -1;

  // Shoulder-locked arm rotations (Yuth pivots at y=292, Mean pivots at y=300)
  const yuthLeftArmDeg =
    actionPulse === "cheer" || actionPulse === "toss" || yuthPartnerCheering
      ? 126
      : yuthWalkingNow
        ? walkFrame === 0
          ? 22
          : -22
        : stage === 4
          ? 24
          : 0;

  const yuthRightArmDeg = yuthCarrying
    ? -64
    : actionPulse === "cheer" || actionPulse === "toss" || yuthPartnerCheering
      ? -132
      : actionPulse === "hat"
        ? -116
        : actionPulse === "stack" && (mode === "auto" || yuthIsPlayer)
          ? -82
          : actionPulse === "push" && (mode === "auto" || yuthIsPlayer)
            ? -56
            : actionPulse === "scoop" && (mode === "auto" || yuthIsPlayer)
              ? -36
              : yuthWalkingNow
                ? walkFrame === 0
                  ? -22
                  : 22
                : -10;

  const meanRightArmDeg =
    actionPulse === "cheer" || actionPulse === "toss" || meanPartnerCheering
      ? -126
      : meanWalkingNow
        ? walkFrame === 0
          ? -22
          : 22
        : stage === 4
          ? -24
          : 0;

  const meanLeftArmDeg = meanCarrying
    ? 64
    : actionPulse === "cheer" || meanPartnerCheering
      ? 132
      : actionPulse === "carrot" || (stage === 3 && mode === "auto")
        ? 104
        : actionPulse === "stack" && (mode === "auto" || meanIsPlayer)
          ? 80
          : actionPulse === "push" && (mode === "auto" || meanIsPlayer)
            ? 56
            : actionPulse === "scoop" && (mode === "auto" || meanIsPlayer)
              ? 36
              : meanWalkingNow
                ? walkFrame === 0
                  ? 22
                  : -22
                : 10;

  const yuthLeftLegY = yuthWalkingNow && walkFrame === 0 ? -4 : 0;
  const yuthRightLegY = yuthWalkingNow && walkFrame === 1 ? -4 : 0;
  const meanLeftLegY = meanWalkingNow && walkFrame === 0 ? -4 : 0;
  const meanRightLegY = meanWalkingNow && walkFrame === 1 ? -4 : 0;

  const yuthBallScale = 0.65 + collectLevel * 0.22;
  const meanBallScale = 0.6 + collectLevel * 0.2;

  const cheekColor = actionPulse === "lean" || stage === 4 ? "#ff85a1" : "#f0a1b3";
  const yuthHappyEyes =
    actionPulse === "cheer" || actionPulse === "lean" || yuthPartnerCheering;
  const meanHappyEyes =
    actionPulse === "cheer" ||
    actionPulse === "lean" ||
    actionPulse === "toss" ||
    meanPartnerCheering;

  const currentManualHint =
    stage === 4
      ? manualHints.complete
      : stage === 3
        ? manualHints.decorate
        : carriedScoops === 3
          ? atCenterSpot
            ? buildStep === 0
              ? manualHints.placeBase
              : buildStep === 1
                ? manualHints.placeMid
                : manualHints.placeHead
            : playerX < CENTER_BUILD_X
              ? manualHints.carryToCenter
              : manualHints.carryToCenterLeft
          : onSnowPatch
            ? `${manualHints.scoopSnow} (${carriedScoops}/3 — Space / Scoop)`
            : manualHints.walkToSnow;

  const manualActionLabel =
    stage === 4
      ? cfg.stages?.complete?.ctaInteract || "Cute Moment ♡"
      : stage === 3
        ? manualLabels.decorate
        : carriedScoops === 3
          ? manualLabels.place
          : `${manualLabels.scoop} (${carriedScoops}/3)`;

  const showReset =
    stage > 1 || collectLevel > 0 || carriedScoops > 0 || autoStep > 0;

  const moveTransition =
    mode === "auto" ? "transform 520ms steps(8)" : "none";

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive Winter Wonderland Simulator with Mean and Yuth building a snowman"
      className={`wonderland-sim ${isOffscreen ? "is-offscreen" : ""} ${
        lightsEnabled ? "lights-on" : "lights-off"
      }`}
    >
      {/* Shared Scene World Container: Landscape, Particles & Stage Share Exact Same Bounds so Characters Always Walk ON the Snow! */}
      <div className="wonderland-world">
        {/* LAYER 1: Full-Bleed Stepped Pixel Snow Hills + Tiled Snow Ground */}
        <svg
          viewBox="0 0 1600 440"
          fill="none"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
          className="wonderland-landscape-svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="wlPixelSnowTile" width="32" height="32" patternUnits="userSpaceOnUse">
              <rect width="32" height="32" fill="#f5eee6" />
              <rect x="0" y="0" width="4" height="4" fill="#ffffff" />
              <rect x="16" y="12" width="4" height="4" fill="#ffffff" />
              <rect x="8" y="28" width="4" height="4" fill="#ffffff" />
              <rect x="4" y="8" width="4" height="4" fill="#e6d9cd" />
              <rect x="20" y="4" width="4" height="4" fill="#e6d9cd" />
              <rect x="12" y="20" width="4" height="4" fill="#e6d9cd" />
              <rect x="28" y="24" width="4" height="4" fill="#ddd0c3" />
            </pattern>

            <pattern id="wlPixelMidTile" width="32" height="32" patternUnits="userSpaceOnUse">
              <rect width="32" height="32" fill="#e6d9cd" />
              <rect x="4" y="4" width="4" height="4" fill="#f5eee6" />
              <rect x="20" y="16" width="4" height="4" fill="#f5eee6" />
              <rect x="12" y="12" width="4" height="4" fill="#d7c7ba" />
              <rect x="24" y="28" width="4" height="4" fill="#d7c7ba" />
            </pattern>
          </defs>

          <g shapeRendering="crispEdges">
            {DISTANT_RIDGE_COLS.map((c) => (
              <React.Fragment key={`dr-${c.x}`}>
                <rect x={c.x} y={c.y - 4} width={c.w} height={4} fill="#22130e" />
                <rect x={c.x} y={c.y} width={c.w} height={440 - c.y} fill="#2c1711" />
              </React.Fragment>
            ))}
          </g>

          <g shapeRendering="crispEdges">
            {BACK_DRIFT_COLS.map((c) => (
              <React.Fragment key={`bd-${c.x}`}>
                <rect x={c.x} y={c.y - 4} width={c.w} height={4} fill="#22130e" />
                <rect x={c.x} y={c.y} width={c.w} height={4} fill="#f5eee6" />
                <rect x={c.x} y={c.y + 4} width={c.w} height={440 - c.y} fill="#d7c7ba" />
              </React.Fragment>
            ))}
          </g>

          <g shapeRendering="crispEdges">
            {MID_DRIFT_COLS.map((c) => (
              <React.Fragment key={`md-${c.x}`}>
                <rect x={c.x} y={c.y - 4} width={c.w} height={4} fill="#cbb8a8" />
                <rect x={c.x} y={c.y} width={c.w} height={4} fill="#ffffff" />
                <rect x={c.x} y={c.y + 4} width={c.w} height={440 - c.y} fill="url(#wlPixelMidTile)" />
              </React.Fragment>
            ))}
          </g>

          <g shapeRendering="crispEdges">
            {FRONT_SNOW_COLS.map((c) => (
              <React.Fragment key={`fs-${c.x}`}>
                <rect x={c.x} y={c.y - 4} width={c.w} height={4} fill="#cbb8a8" />
                <rect x={c.x} y={c.y} width={c.w} height={4} fill="#ffffff" />
                <rect x={c.x} y={c.y + 4} width={c.w} height={440 - c.y} fill="url(#wlPixelSnowTile)" />
              </React.Fragment>
            ))}
            <rect x={0} y={428} width={1600} height={4} fill="#cbb8a8" />
            <rect x={0} y={432} width={1600} height={8} fill="#d7c7ba" />
          </g>
        </svg>

        {/* LAYER 2: Interactive Pixelated Canvas */}
        <canvas ref={canvasRef} className="wonderland-particle-canvas" aria-hidden="true" />

        {/* LAYER 3: Centered 16-Bit Pixel-Art Winter Stage */}
        <div
          className="wonderland-stage-wrap"
          onClick={handleStageCanvasClick}
          role="button"
          tabIndex={0}
          aria-label={
            mode === "manual"
              ? "Interactive winter scene — tap the snow to walk, or use Arrow keys / A-D and Space"
              : "Interactive winter scene — tap to advance Mean and Yuth building their snowman"
          }
          onKeyDown={(e) => {
            if (mode === "auto" && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              handleAutoSkip();
            }
          }}
        >
          <svg
            ref={stageSvgRef}
            viewBox="0 0 1200 440"
            fill="none"
            preserveAspectRatio="xMidYMax meet"
            shapeRendering="crispEdges"
            className="wonderland-stage-svg"
          >
            {/* Twinkling Pixel Sky Stars */}
            <g aria-hidden="true" shapeRendering="crispEdges">
              {SKY_STARS.map((st, i) => (
                <g
                  key={i}
                  shapeRendering="crispEdges"
                  className={`tree-light-bulb ${st.cls}`}
                  style={{ animationDelay: st.delay }}
                >
                  {st.big ? (
                    <>
                      <rect x={st.x - 4} y={st.y} width={12} height={4} fill="#f2d497" />
                      <rect x={st.x} y={st.y - 4} width={4} height={12} fill="#f2d497" />
                      <rect x={st.x} y={st.y} width={4} height={4} fill="#fffdf5" />
                    </>
                  ) : (
                    <rect x={st.x} y={st.y} width={4} height={4} fill="#f2d497" />
                  )}
                </g>
              ))}
            </g>

            {/* Flanking Pixel Trees, Lamp Post & Gifts */}
            <g
              shapeRendering="crispEdges"
              className="wonderland-tree-sway"
              style={{ transformOrigin: "108px 344px", transformBox: "view-box" }}
            >
              {TREE_FAR_LEFT}
            </g>

            <g shapeRendering="crispEdges">{TREE_MID_LEFT}</g>
            <g shapeRendering="crispEdges">{PIXEL_LAMP_POST}</g>
            <g shapeRendering="crispEdges">{TREE_MID_RIGHT}</g>

            <g
              shapeRendering="crispEdges"
              className="wonderland-tree-sway"
              style={{ transformOrigin: "1092px 360px", transformBox: "view-box" }}
            >
              {TREE_FAR_RIGHT}
            </g>

            <g shapeRendering="crispEdges">{PIXEL_GIFTS}</g>

            {/* Twinkling 4x4 Pixel Fairy Lights */}
            <g aria-hidden="true" shapeRendering="crispEdges">
              {TREE_LIGHTS.map((b, i) => (
                <rect
                  key={i}
                  x={b.x}
                  y={b.y}
                  width={4}
                  height={4}
                  fill={b.color}
                  className={`tree-light-bulb ${b.cls}`}
                  style={{ animationDelay: b.delay }}
                />
              ))}
            </g>

            {/* ====== MANUAL MODE: SNOW PATCHES & GLOWING CENTER BUILD MARKER ====== */}
            {mode === "manual" && stage < 3 && (
              <g shapeRendering="crispEdges">
                <g shapeRendering="crispEdges">
                  {renderPixelMap(SNOW_PATCH_MAP, LEFT_PATCH_X - 36, 380, 4)}
                  {carriedScoops < 3 && (
                    <g shapeRendering="crispEdges" className="pixel-marker-blink">
                      <rect x={LEFT_PATCH_X - 4} y={360} width={8} height={4} fill="#f2d497" />
                      <rect x={LEFT_PATCH_X - 8} y={364} width={16} height={4} fill="#f2d497" />
                      <rect x={LEFT_PATCH_X - 4} y={368} width={8} height={4} fill="#22130e" />
                    </g>
                  )}
                </g>

                <g shapeRendering="crispEdges">
                  {renderPixelMap(SNOW_PATCH_MAP, RIGHT_PATCH_X - 36, 380, 4)}
                  {carriedScoops < 3 && (
                    <g shapeRendering="crispEdges" className="pixel-marker-blink">
                      <rect x={RIGHT_PATCH_X - 4} y={360} width={8} height={4} fill="#f2d497" />
                      <rect x={RIGHT_PATCH_X - 8} y={364} width={16} height={4} fill="#f2d497" />
                      <rect x={RIGHT_PATCH_X - 4} y={368} width={8} height={4} fill="#22130e" />
                    </g>
                  )}
                </g>

                {/* Glowing Pixel Center Build Marker (x=600) */}
                <g
                  shapeRendering="crispEdges"
                  className={carriedScoops === 3 ? "pixel-marker-blink" : ""}
                >
                  <rect x={548} y={380} width={104} height={16} fill="#22130e" />
                  <rect
                    x={552}
                    y={384}
                    width={96}
                    height={8}
                    fill={carriedScoops === 3 ? "#f2d497" : "#dfd1c4"}
                  />
                  <rect x={560} y={384} width={80} height={4} fill="#fff8d6" />
                  {carriedScoops === 3 && (
                    <>
                      <rect x={596} y={buildStep === 0 ? 336 : buildStep === 1 ? 280 : 228} width={8} height={16} fill="#f2d497" />
                      <rect x={588} y={buildStep === 0 ? 348 : buildStep === 1 ? 292 : 240} width={24} height={4} fill="#f2d497" />
                      <rect x={592} y={buildStep === 0 ? 352 : buildStep === 1 ? 296 : 244} width={16} height={4} fill="#f2d497" />
                      <rect x={596} y={buildStep === 0 ? 356 : buildStep === 1 ? 300 : 248} width={8} height={4} fill="#22130e" />
                    </>
                  )}
                </g>
              </g>
            )}

            {/* Auto-mode Stage 1 Snow Track Hints */}
            {mode === "auto" && stage === 1 && (
              <g shapeRendering="crispEdges">
                <rect x={448} y={392} width={60} height={8} fill="#d7c7ba" />
                <rect x={692} y={392} width={60} height={8} fill="#d7c7ba" />
                <rect x={556} y={388} width={88} height={8} fill="#dfd1c4" />
                <rect x={564} y={388} width={12} height={4} fill="#ffffff" />
                <rect x={592} y={388} width={16} height={4} fill="#ffffff" />
                <rect x={624} y={388} width={12} height={4} fill="#ffffff" />
              </g>
            )}

            {/* Scattered Small Decorative Pixel Snowballs */}
            <g shapeRendering="crispEdges">
              <rect x={328} y={396} width={24} height={4} fill="#bba596" />
              {SMALL_BALL_L1_RECTS}
              <rect x={356} y={404} width={16} height={4} fill="#bba596" />
              {SMALL_BALL_L2_RECTS}

              <rect x={840} y={396} width={24} height={4} fill="#bba596" />
              {SMALL_BALL_R1_RECTS}
              <rect x={868} y={404} width={16} height={4} fill="#bba596" />
              {SMALL_BALL_R2_RECTS}
            </g>

            {/* Dynamic Blocky Ground Shadows Tracking Characters & Snowman ON the Snow */}
            <g shapeRendering="crispEdges">
              <rect x={snap(yuthX) - 40} y={384} width={80} height={8} fill="#bba596" />
              {stage >= 2 && buildStep >= 1 && (
                <rect x={548} y={384} width={104} height={8} fill="#bba596" />
              )}
              <rect x={snap(meanX) - 44} y={384} width={88} height={8} fill="#bba596" />
            </g>

            {/* ====== AUTO MODE: STAGE 1 GROWING PIXEL SNOWBALLS ====== */}
            {mode === "auto" && stage === 1 && collectLevel > 0 && (
              <g shapeRendering="crispEdges">
                <g
                  shapeRendering="crispEdges"
                  style={{
                    transform: `translate(${collectLevel * 12}px, 0px) scale(${yuthBallScale})`,
                    transformOrigin: "508px 392px",
                    transformBox: "view-box",
                    transition: "transform 280ms steps(6)",
                  }}
                >
                  <rect x={484} y={388} width={48} height={8} fill="#bba596" />
                  {COLLECT_BALL_YUTH_RECTS}
                </g>

                <g
                  shapeRendering="crispEdges"
                  style={{
                    transform: `translate(${-collectLevel * 12}px, 0px) scale(${meanBallScale})`,
                    transformOrigin: "692px 392px",
                    transformBox: "view-box",
                    transition: "transform 280ms steps(6)",
                  }}
                >
                  <rect x={668} y={388} width={48} height={8} fill="#bba596" />
                  {COLLECT_BALL_MEAN_RECTS}
                </g>
              </g>
            )}

            {/* ====== CENTERPIECE: DYNAMIC 4-STAGE PIXEL SNOWMAN ====== */}
            <g
              shapeRendering="crispEdges"
              className={stage === 4 ? "wonderland-snowman-happy" : ""}
              style={{ transformOrigin: "600px 384px", transformBox: "view-box" }}
            >
              {decor.face && (
                <g
                  shapeRendering="crispEdges"
                  className="pixel-pop-in"
                  style={{ transformOrigin: "600px 288px", transformBox: "view-box" }}
                >
                  {renderPixelMap(SNOWMAN_LEFT_ARM_MAP, 532, 260, 4)}
                  {renderPixelMap(SNOWMAN_RIGHT_ARM_MAP, 632, 260, 4)}
                </g>
              )}

              {stage >= 2 && buildStep >= 1 && (
                <g
                  shapeRendering="crispEdges"
                  className="pixel-slide-left"
                  style={{ transformOrigin: "600px 344px", transformBox: "view-box" }}
                >
                  {SNOWMAN_BASE_RECTS}
                </g>
              )}

              {stage >= 2 && buildStep >= 2 && (
                <g
                  shapeRendering="crispEdges"
                  className="pixel-slide-right"
                  style={{ transformOrigin: "600px 284px", transformBox: "view-box" }}
                >
                  <rect x={576} y={312} width={48} height={4} fill="#cbb8a8" />
                  {SNOWMAN_MID_RECTS}
                </g>
              )}

              {decor.face && (
                <g
                  shapeRendering="crispEdges"
                  className="pixel-pop-in"
                  style={{ transformOrigin: "600px 288px", transformBox: "view-box" }}
                >
                  <rect x={596} y={276} width={8} height={8} fill="#22130e" />
                  <rect x={596} y={276} width={4} height={4} fill="#4d352c" />
                  <rect x={596} y={292} width={8} height={8} fill="#22130e" />
                  <rect x={596} y={292} width={4} height={4} fill="#4d352c" />
                </g>
              )}

              {decor.scarf && (
                <g
                  shapeRendering="crispEdges"
                  className="pixel-pop-in"
                  style={{ transformOrigin: "600px 256px", transformBox: "view-box" }}
                >
                  <g
                    shapeRendering="crispEdges"
                    className="couple-scarf-sway"
                    style={{ transformOrigin: "580px 260px", transformBox: "view-box" }}
                  >
                    {renderPixelMap(SNOWMAN_SCARF_TAIL_MAP, 572, 260, 4)}
                  </g>
                  {renderPixelMap(SNOWMAN_SCARF_BAND_MAP, 572, 248, 4)}
                </g>
              )}

              {((stage === 2 && buildStep >= 3) || stage >= 3) && (
                <g
                  shapeRendering="crispEdges"
                  className="pixel-drop-in"
                  style={{ transformOrigin: "600px 228px", transformBox: "view-box" }}
                >
                  {SNOWMAN_HEAD_RECTS}
                </g>
              )}

              {decor.face && (
                <g
                  shapeRendering="crispEdges"
                  className="pixel-pop-in"
                  style={{ transformOrigin: "600px 228px", transformBox: "view-box" }}
                >
                  <rect x={588} y={220} width={8} height={8} fill="#22130e" />
                  <rect x={588} y={220} width={4} height={4} fill="#ffffff" />
                  <rect x={604} y={220} width={8} height={8} fill="#22130e" />
                  <rect x={604} y={220} width={4} height={4} fill="#ffffff" />
                  <rect x={584} y={228} width={4} height={4} fill="#f0a1b3" />
                  <rect x={612} y={228} width={4} height={4} fill="#f0a1b3" />
                  <rect x={588} y={236} width={4} height={4} fill="#22130e" />
                  <rect x={592} y={240} width={16} height={4} fill="#22130e" />
                  <rect x={608} y={236} width={4} height={4} fill="#22130e" />
                </g>
              )}

              {decor.carrot && (
                <g
                  shapeRendering="crispEdges"
                  className="pixel-pop-in"
                  style={{ transformOrigin: "604px 228px", transformBox: "view-box" }}
                >
                  {renderPixelMap(SNOWMAN_CARROT_MAP, 600, 220, 4)}
                </g>
              )}

              {decor.hat && (
                <g
                  shapeRendering="crispEdges"
                  className="pixel-drop-in"
                  style={{ transformOrigin: "600px 204px", transformBox: "view-box" }}
                >
                  {renderPixelMap(SNOWMAN_HAT_MAP, 572, 176, 4)}
                </g>
              )}
            </g>

            {/* ====== YUTH (BOY — Short Spiky Hair, Green Sweater, Pants & Boots; grounded y=384) ====== */}
            <g
              shapeRendering="crispEdges"
              style={{
                transform: `translate(${yuthOffsetX}px, ${yuthOffsetY}px)`,
                transition: moveTransition,
              }}
            >
              {yuthIsPlayer && (
                <g shapeRendering="crispEdges" className="pixel-marker-blink">
                  <rect x={440} y={168} width={16} height={4} fill="#f2d497" />
                  <rect x={444} y={172} width={8} height={4} fill="#f2d497" />
                  <rect x={444} y={176} width={8} height={4} fill="#22130e" />
                </g>
              )}

              <g
                shapeRendering="crispEdges"
                style={{
                  transform: `scaleX(${yuthScaleX}) rotate(${yuthLeanDeg}deg)`,
                  transformOrigin: "448px 384px",
                  transformBox: "view-box",
                  transition: "transform 240ms steps(6)",
                }}
              >
                <g
                  shapeRendering="crispEdges"
                  style={{ transform: `translateY(${yuthLeftLegY}px)` }}
                >
                  {renderPixelMap(YUTH_LEFT_LEG_MAP, 384, 336, 8)}
                </g>
                <g
                  shapeRendering="crispEdges"
                  style={{ transform: `translateY(${yuthRightLegY}px)` }}
                >
                  {renderPixelMap(YUTH_RIGHT_LEG_MAP, 448, 336, 8)}
                </g>

                <g shapeRendering="crispEdges" className="couple-yuth-body">
                  {/* Yuth Left Arm — Shoulder-locked at (404, 292) */}
                  <g
                    shapeRendering="crispEdges"
                    style={{
                      transform: `rotate(${yuthLeftArmDeg}deg)`,
                      transformOrigin: "404px 292px",
                      transformBox: "view-box",
                      transition: "transform 280ms steps(6)",
                    }}
                  >
                    {renderPixelMap(YUTH_LEFT_ARM_MAP, 384, 280, 8)}
                  </g>

                  {/* Yuth Head, Green Sweater & Scarf */}
                  {renderPixelMap(YUTH_BODY_MAP, 384, 192, 8)}

                  {/* Scarf Tail */}
                  <g
                    shapeRendering="crispEdges"
                    className="couple-scarf-sway"
                    style={{ transformOrigin: "412px 272px", transformBox: "view-box" }}
                  >
                    {renderPixelMap(YUTH_SCARF_TAIL_MAP, 400, 272, 8)}
                  </g>

                  {/* Yuth Right Arm — Shoulder-locked at (492, 292) */}
                  <g
                    shapeRendering="crispEdges"
                    style={{
                      transform: `rotate(${yuthRightArmDeg}deg)`,
                      transformOrigin: "492px 292px",
                      transformBox: "view-box",
                      transition: "transform 280ms steps(6)",
                    }}
                  >
                    {renderPixelMap(YUTH_RIGHT_ARM_MAP, 480, 280, 8)}
                    {actionPulse === "toss" && (
                      <g shapeRendering="crispEdges">
                        <rect x={496} y={320} width={16} height={16} fill="#22130e" />
                        <rect x={500} y={324} width={8} height={8} fill="#ffffff" />
                      </g>
                    )}
                  </g>

                  {yuthCarrying && (
                    <g shapeRendering="crispEdges">
                      {YUTH_CARRY_BALLS[carriedScoops]}
                    </g>
                  )}

                  {/* Rosy Cheeks */}
                  <rect x={412} y={248} width={12} height={8} fill={cheekColor} />
                  <rect x={472} y={248} width={12} height={8} fill={cheekColor} />

                  {/* Boy Eyes */}
                  {yuthHappyEyes ? (
                    <g shapeRendering="crispEdges">
                      <rect x={424} y={240} width={4} height={4} fill="#22130e" />
                      <rect x={428} y={236} width={8} height={4} fill="#22130e" />
                      <rect x={436} y={240} width={4} height={4} fill="#22130e" />
                      <rect x={456} y={240} width={4} height={4} fill="#22130e" />
                      <rect x={460} y={236} width={8} height={4} fill="#22130e" />
                      <rect x={468} y={240} width={4} height={4} fill="#22130e" />
                    </g>
                  ) : (
                    <g
                      shapeRendering="crispEdges"
                      className="couple-eye-blink"
                      style={{ transformOrigin: "448px 240px", transformBox: "view-box" }}
                    >
                      <rect x={424} y={236} width={8} height={12} fill="#22130e" />
                      <rect x={424} y={236} width={4} height={4} fill="#ffffff" />
                      <rect x={464} y={236} width={8} height={12} fill="#22130e" />
                      <rect x={464} y={236} width={4} height={4} fill="#ffffff" />
                    </g>
                  )}

                  {/* Warm Boy Grin */}
                  <rect x={440} y={252} width={16} height={4} fill="#8e3b3a" />
                  <rect x={436} y={248} width={4} height={4} fill="#8e3b3a" />
                  <rect x={456} y={248} width={4} height={4} fill="#8e3b3a" />
                </g>
              </g>
            </g>

            {/* ====== MEAN (GIRL — Long Dark Hair, White Hat w/ Bow, Eyelashes, Blush Sweater, White Apron & Flared Skirt; grounded y=384) ====== */}
            <g
              shapeRendering="crispEdges"
              style={{
                transform: `translate(${meanOffsetX}px, ${meanOffsetY}px)`,
                transition: moveTransition,
              }}
            >
              {meanIsPlayer && (
                <g shapeRendering="crispEdges" className="pixel-marker-blink">
                  <rect x={744} y={168} width={16} height={4} fill="#f2d497" />
                  <rect x={748} y={172} width={8} height={4} fill="#f2d497" />
                  <rect x={748} y={176} width={8} height={4} fill="#22130e" />
                </g>
              )}

              <g
                shapeRendering="crispEdges"
                style={{
                  transform: `scaleX(${meanScaleX}) rotate(${meanLeanDeg}deg)`,
                  transformOrigin: "752px 384px",
                  transformBox: "view-box",
                  transition: "transform 240ms steps(6)",
                }}
              >
                {/* 2-Frame Walking Girl Legs & Fur-Trimmed Boots */}
                <g
                  shapeRendering="crispEdges"
                  style={{ transform: `translateY(${meanLeftLegY}px)` }}
                >
                  {renderPixelMap(MEAN_LEFT_LEG_MAP, 680, 344, 8)}
                </g>
                <g
                  shapeRendering="crispEdges"
                  style={{ transform: `translateY(${meanRightLegY}px)` }}
                >
                  {renderPixelMap(MEAN_RIGHT_LEG_MAP, 752, 344, 8)}
                </g>

                <g shapeRendering="crispEdges" className="couple-mean-body">
                  {/* Mean Right Arm — Shoulder-locked at (792, 300) */}
                  <g
                    shapeRendering="crispEdges"
                    style={{
                      transform: `rotate(${meanRightArmDeg}deg)`,
                      transformOrigin: "792px 300px",
                      transformBox: "view-box",
                      transition: "transform 280ms steps(6)",
                    }}
                  >
                    {renderPixelMap(MEAN_RIGHT_ARM_MAP, 780, 288, 8)}
                  </g>

                  {/* Mean 18x19 Girl Sprite (Long Flowing Hair, White Hat w/ Crimson Bow, White Apron & Flared Skirt) */}
                  {renderPixelMap(MEAN_BODY_MAP, 680, 192, 8)}

                  {/* Fluttering Burgundy Scarf Tail */}
                  <g
                    shapeRendering="crispEdges"
                    className="couple-scarf-sway-alt"
                    style={{ transformOrigin: "784px 280px", transformBox: "view-box" }}
                  >
                    {renderPixelMap(MEAN_SCARF_TAIL_MAP, 776, 280, 8)}
                  </g>

                  {/* Mean Left Arm — Shoulder-locked at (712, 300) */}
                  <g
                    shapeRendering="crispEdges"
                    style={{
                      transform: `rotate(${meanLeftArmDeg}deg)`,
                      transformOrigin: "712px 300px",
                      transformBox: "view-box",
                      transition: "transform 280ms steps(6)",
                    }}
                  >
                    {renderPixelMap(MEAN_LEFT_ARM_MAP, 692, 288, 8)}
                    {stage === 3 && (
                      <g shapeRendering="crispEdges" className="tree-light-bulb twinkle-1">
                        <rect x={688} y={344} width={12} height={4} fill="#f2d497" />
                        <rect x={692} y={340} width={4} height={12} fill="#f2d497" />
                      </g>
                    )}
                  </g>

                  {meanCarrying && (
                    <g shapeRendering="crispEdges">
                      {MEAN_CARRY_BALLS[carriedScoops]}
                    </g>
                  )}

                  {/* Rosy Girl Cheeks */}
                  <rect x={720} y={264} width={12} height={8} fill={cheekColor} />
                  <rect x={772} y={264} width={12} height={8} fill={cheekColor} />

                  {/* Girl Eyes with Cute Pixel Eyelashes */}
                  {meanHappyEyes ? (
                    <g shapeRendering="crispEdges">
                      <rect x={728} y={256} width={4} height={4} fill="#22130e" />
                      <rect x={732} y={252} width={8} height={4} fill="#22130e" />
                      <rect x={740} y={256} width={4} height={4} fill="#22130e" />
                      <rect x={760} y={256} width={4} height={4} fill="#22130e" />
                      <rect x={764} y={252} width={8} height={4} fill="#22130e" />
                      <rect x={772} y={256} width={4} height={4} fill="#22130e" />
                    </g>
                  ) : (
                    <g
                      shapeRendering="crispEdges"
                      className="couple-eye-blink-alt"
                      style={{ transformOrigin: "752px 256px", transformBox: "view-box" }}
                    >
                      {/* Left Eye + Outward Eyelash Flick */}
                      <rect x={728} y={252} width={4} height={4} fill="#22130e" />
                      <rect x={732} y={252} width={8} height={12} fill="#22130e" />
                      <rect x={736} y={256} width={4} height={4} fill="#ffffff" />
                      {/* Right Eye + Outward Eyelash Flick */}
                      <rect x={772} y={252} width={4} height={4} fill="#22130e" />
                      <rect x={764} y={252} width={8} height={12} fill="#22130e" />
                      <rect x={764} y={256} width={4} height={4} fill="#ffffff" />
                    </g>
                  )}

                  {/* Sweet Girl Smile */}
                  <rect x={744} y={268} width={16} height={4} fill="#b52d43" />
                </g>
              </g>
            </g>

            {/* ====== FLOATING PIXEL HEARTS ABOVE MEAN & YUTH WHEN COMPLETED ====== */}
            {stage === 4 && (
              <g
                shapeRendering="crispEdges"
                className="pixel-pop-in"
                style={{ transformOrigin: "600px 164px", transformBox: "view-box" }}
              >
                <g
                  shapeRendering="crispEdges"
                  className="couple-floating-heart"
                  style={{ transformOrigin: "600px 156px", transformBox: "view-box" }}
                >
                  {renderPixelMap(PIXEL_HEART_MAP, 584, 144, 4)}
                </g>
                <g
                  shapeRendering="crispEdges"
                  className="couple-floating-heart"
                  style={{ transformOrigin: "548px 172px", transformBox: "view-box", animationDelay: "1.1s" }}
                >
                  {renderPixelMap(PIXEL_HEART_MAP, 536, 160, 4, { P: "#f2d497", W: "#fffdf5" })}
                </g>
                <g
                  shapeRendering="crispEdges"
                  className="couple-floating-heart"
                  style={{ transformOrigin: "652px 172px", transformBox: "view-box", animationDelay: "1.8s" }}
                >
                  {renderPixelMap(PIXEL_HEART_MAP, 640, 160, 4)}
                </g>
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* ====== COMPACT INTERACTIVE SIMULATOR CONTROLS ====== */}
      <div className="wonderland-hud" onClick={(e) => e.stopPropagation()}>
        <div className="wonderland-hud-header">
          <span className="wonderland-instruction">{instruction}</span>
          <span className="wonderland-names">{coupleNames}</span>
        </div>

        {/* Mode Toggle: [ Auto Build ] [ Build It Myself ] */}
        <div className="wonderland-mode-toggle" role="tablist" aria-label="Snowman builder mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "auto"}
            onClick={() => handleModeSwitch("auto")}
            className={`wonderland-mode-btn ${mode === "auto" ? "is-active" : ""}`}
          >
            {modeLabels.auto}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "manual"}
            onClick={() => handleModeSwitch("manual")}
            className={`wonderland-mode-btn ${mode === "manual" ? "is-active" : ""}`}
          >
            {modeLabels.manual}
          </button>
        </div>

        {mode === "manual" && (
          <div className="wonderland-manual-hint" role="status" aria-live="polite">
            {currentManualHint}
          </div>
        )}

        <div className="wonderland-controls-bar">
          <div className="wonderland-stage-dots" aria-label={`Stage ${stage} of 4`}>
            {STAGE_STEPS.map((st) => {
              const isDone = stage > st.id || (stage === 4 && st.id === 4);
              const isCurrent = stage === st.id;
              return (
                <span
                  key={st.id}
                  className={`wonderland-stage-dot ${
                    isCurrent ? "is-current" : isDone ? "is-done" : ""
                  }`}
                  title={st.label}
                />
              );
            })}
          </div>

          {mode === "auto" ? (
            <>
              {stage < 4 ? (
                <>
                  <button
                    type="button"
                    onClick={() => setAutoPaused((p) => !p)}
                    className="wonderland-secondary-btn"
                    aria-label={autoPaused ? autoLabels.resume : autoLabels.pause}
                  >
                    {autoPaused ? <Play size={14} /> : <Pause size={14} />}
                    <span>{autoPaused ? autoLabels.resume : autoLabels.pause}</span>
                  </button>

                  <m.button
                    type="button"
                    onClick={handleAutoSkip}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    transition={SPRING_HOVER}
                    className="wonderland-primary-btn"
                  >
                    <SkipForward size={15} />
                    <span>{autoLabels.skip}</span>
                  </m.button>
                </>
              ) : (
                <m.button
                  type="button"
                  onClick={handleCoupleInteraction}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_HOVER}
                  className="wonderland-primary-btn"
                >
                  <Heart size={15} fill="currentColor" />
                  <span>{cfg.stages?.complete?.ctaInteract || "Cute Moment ♡"}</span>
                </m.button>
              )}
            </>
          ) : (
            <>
              <div className="wonderland-dpad" role="group" aria-label="Walk controls">
                <button
                  type="button"
                  className="wonderland-dpad-btn"
                  aria-label={manualLabels.moveLeft}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    walkTargetXRef.current = null;
                    touchDirRef.current = -1;
                  }}
                  onPointerUp={() => {
                    touchDirRef.current = 0;
                  }}
                  onPointerLeave={() => {
                    touchDirRef.current = 0;
                  }}
                  onPointerCancel={() => {
                    touchDirRef.current = 0;
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="wonderland-dpad-btn"
                  aria-label={manualLabels.moveRight}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    walkTargetXRef.current = null;
                    touchDirRef.current = 1;
                  }}
                  onPointerUp={() => {
                    touchDirRef.current = 0;
                  }}
                  onPointerLeave={() => {
                    touchDirRef.current = 0;
                  }}
                  onPointerCancel={() => {
                    touchDirRef.current = 0;
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <m.button
                type="button"
                onClick={handleManualAction}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_HOVER}
                className="wonderland-primary-btn"
              >
                {stage === 4 ? (
                  <Heart size={15} fill="currentColor" />
                ) : stage === 3 ? (
                  <Sparkles size={15} />
                ) : (
                  <Snowflake size={15} />
                )}
                <span>{manualActionLabel}</span>
              </m.button>

              <button
                type="button"
                onClick={handleSwitchCharacter}
                className="wonderland-secondary-btn"
                title={
                  controlledChar === "yuth"
                    ? manualLabels.switchToMean
                    : manualLabels.switchToYuth
                }
              >
                <Users size={14} />
                <span>
                  {controlledChar === "yuth"
                    ? manualLabels.playingYuth
                    : manualLabels.playingMean}
                </span>
              </button>
            </>
          )}

          {stage === 3 && (
            <div className="wonderland-decor-chips" role="group" aria-label="Snowman decorations">
              {DECOR_ITEMS.map((item) => {
                const active = decor[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleAddDecor(item.key)}
                    disabled={active}
                    className={`wonderland-decor-chip ${active ? "is-added" : ""}`}
                    title={active ? `${item.label} added` : `Add ${item.label}`}
                  >
                    <span aria-hidden="true">{item.emoji}</span>
                    <span>{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          )}

          {showReset && (
            <button
              type="button"
              onClick={handleReset}
              className="wonderland-reset-btn"
              title="Reset snowman and start again"
              aria-label="Reset snowman and build again"
            >
              <RotateCcw size={15} />
              <span className="wonderland-reset-label">Reset</span>
            </button>
          )}
        </div>

        <p className="wonderland-status-text" aria-live="polite">
          {statusMessage}
        </p>
      </div>
    </section>
  );
});

export default WinterWonderlandSimulator;
