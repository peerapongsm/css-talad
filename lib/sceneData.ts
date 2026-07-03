/**
 * Registry of every interactive scene element in the ตลาดสด scene.
 *
 * Each entry pairs a stable `id` (matches the `data-el-id` attribute
 * rendered on the element in the scene) with a Thai display label and a
 * hand-copied snippet of the *actual* CSS used to draw that element
 * (from app/scene.css). The "ดูโค้ด" popup reads this registry directly —
 * nothing here is computed from the DOM at runtime.
 */

export type SceneGroup =
  | "structure"
  | "vegetable"
  | "fruit"
  | "pork"
  | "fish"
  | "flower"
  | "curry"
  | "cat";

export interface SceneElementInfo {
  id: string;
  label: string;
  group: SceneGroup;
  snippet: string;
}

export const sceneElements: SceneElementInfo[] = [
  // ---- structure ----
  {
    id: "roof-canvas",
    label: "หลังคาผ้าใบ",
    group: "structure",
    snippet: `.roof-canvas {
  background: repeating-linear-gradient(
    100deg,
    var(--canvas-a) 0px, var(--canvas-a) 54px,
    var(--canvas-b) 54px, var(--canvas-b) 108px
  );
  clip-path: polygon(0 0, 100% 0, 100% 78%, 96% 100%, 92% 78%, ...);
}`,
  },
  {
    id: "bulb-string",
    label: "สายไฟหลอดไฟ",
    group: "structure",
    snippet: `.bulb .bulb-glass {
  background: radial-gradient(circle at 35% 30%, #fff4d0, #e8b84b 70%, #a97a1e 100%);
}
.bulb .bulb-glow {
  background: radial-gradient(circle, rgba(255,214,120,.9) 0%, rgba(255,190,90,0) 70%);
  opacity: var(--lamp-glow-op);
  mix-blend-mode: screen;
}
.bulb.animated { animation: bulb-sway 4.2s ease-in-out infinite; }`,
  },
  {
    id: "wet-floor",
    label: "พื้นเปียกสะท้อนแสง",
    group: "structure",
    snippet: `.wet-floor {
  background: linear-gradient(180deg, #33404f 0%, #232c37 40%, #171e26 100%);
}
.wet-floor .floor-sheen {
  background: repeating-linear-gradient(100deg,
    rgba(255,255,255,.08) 0px, rgba(255,255,255,.08) 2px,
    transparent 2px, transparent 140px);
  animation: floor-shimmer 9s linear infinite;
}`,
  },

  // ---- vegetable stall ----
  {
    id: "veg-table",
    label: "แผงผัก",
    group: "vegetable",
    snippet: `.stall-table .table-front {
  background: repeating-linear-gradient(90deg,
    var(--wood) 0px, var(--wood) 30px,
    var(--wood-dark) 30px, var(--wood-dark) 32px);
  border-radius: 0 0 6px 6px;
}`,
  },
  {
    id: "veg-cabbage",
    label: "กะหล่ำปลี",
    group: "vegetable",
    snippet: `.veg-cabbage {
  border-radius: 50%;
  background:
    repeating-radial-gradient(circle at 50% 55%,
      rgba(255,255,255,.18) 0px, rgba(255,255,255,.18) 2px,
      transparent 2px, transparent 8px),
    radial-gradient(circle at 35% 30%, #a8d873, #5f9c3a 60%, #3d6b23 100%);
}`,
  },
  {
    id: "veg-chili",
    label: "พริกสด",
    group: "vegetable",
    snippet: `.veg-chili {
  border-radius: 0 50% 50% 0 / 0 100% 100% 0;
  background: linear-gradient(90deg,
    #4a7a2c 0%, #4a7a2c 12%, #e6412b 12%, #ff6b45 60%, #c22a1e 100%);
}
.scene-el:hover .veg-chili { animation: veg-wiggle .5s ease; }`,
  },
  {
    id: "veg-morning-glory",
    label: "ผักบุ้ง",
    group: "vegetable",
    snippet: `.veg-morning-glory .glory-stalk {
  border-radius: 3px;
  background: linear-gradient(180deg, #7fbf5a 0%, #4f8c33 100%);
}
.veg-morning-glory .glory-leaf {
  border-radius: 0 90% 0 90%;
  background: radial-gradient(circle at 30% 30%, #8fd66a, #4c8a30 90%);
}`,
  },
  {
    id: "veg-basket",
    label: "ตะกร้าผัก",
    group: "vegetable",
    snippet: `.veg-basket .basket-body {
  border-radius: 0 0 40% 40%;
  background: repeating-linear-gradient(115deg,
    var(--wood-light) 0px, var(--wood-light) 6px,
    var(--wood-dark) 6px, var(--wood-dark) 10px);
  box-shadow: inset 0 4px 6px rgba(0,0,0,.3);
}`,
  },
  {
    id: "veg-garlic-braid",
    label: "กระเทียมแขวน",
    group: "vegetable",
    snippet: `.veg-garlic-braid .garlic-bulb {
  border-radius: 50% 50% 45% 45%;
  background: radial-gradient(circle at 35% 30%, #fbf6e6, #e7dcb8 65%, #c9b787 100%);
}
.scene-el:hover .veg-garlic-braid .garlic-bulb { animation: garland-sway .9s ease; }`,
  },

  // ---- fruit stall ----
  {
    id: "fruit-durian",
    label: "ทุเรียน",
    group: "fruit",
    snippet: `.fruit-durian .durian-body {
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #d8dd7f, #93a83c 55%, #5c6e23 100%);
}
/* หนามคำนวณเป็นมุม 0–360° แล้ว render <polygon> ใน SVG รอบวง */`,
  },
  {
    id: "fruit-mangosteen",
    label: "มังคุด",
    group: "fruit",
    snippet: `.fruit-mangosteen .mango-body {
  border-radius: 50%;
  background: radial-gradient(circle at 35% 28%, #9b5fb0, #5c2d6e 65%, #3a1c46 100%);
}
.fruit-mangosteen .mango-calyx {
  background: #6d8a4a;
  clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
}`,
  },
  {
    id: "fruit-banana",
    label: "กล้วยทั้งหวี",
    group: "fruit",
    snippet: `.fruit-banana {
  border-radius: 50% 50% 50% 50% / 65% 65% 35% 35%;
  background: linear-gradient(180deg, #e9d35a 0%, #d8b93f 70%, #7a6a2a 100%);
}
.scene-el:hover .fruit-banana { animation: banana-jiggle .6s ease; }`,
  },
  {
    id: "fruit-table",
    label: "แผงผลไม้",
    group: "fruit",
    snippet: `.fruit-table.stall-table .table-front {
  background: repeating-linear-gradient(90deg,
    var(--wood) 0px, var(--wood) 26px,
    var(--wood-dark) 26px, var(--wood-dark) 28px);
}`,
  },
  {
    id: "fruit-crate",
    label: "ลังไม้ผลไม้",
    group: "fruit",
    snippet: `.fruit-crate .crate-box {
  background: repeating-linear-gradient(0deg,
    var(--wood-light) 0px, var(--wood-light) 8px,
    var(--wood-dark) 8px, var(--wood-dark) 10px);
  border: 3px solid var(--wood-dark);
}`,
  },
  {
    id: "fruit-hanging-bananas",
    label: "กล้วยแขวนขาย",
    group: "fruit",
    snippet: `.hanging-banana-bunch .fruit-banana {
  transform: scale(0.6) rotate(var(--rot, 0deg));
  transform-origin: top center;
}
.hanging-banana-bunch .hang-cord {
  background: #33291c;
}`,
  },

  // ---- pork stall ----
  {
    id: "pork-board",
    label: "เขียงหมู",
    group: "pork",
    snippet: `.pork-board .board-surface {
  border-radius: 50%;
  background: repeating-radial-gradient(circle at 50% 120%,
    var(--wood-light) 0px, var(--wood-light) 4px,
    var(--wood) 4px, var(--wood) 8px);
}`,
  },
  {
    id: "pork-cuts",
    label: "เนื้อหมูสับ",
    group: "pork",
    snippet: `.pork-cuts .cut {
  border-radius: 40%;
  background: repeating-linear-gradient(115deg,
    #e8897e 0px, #e8897e 4px, #f4c7bd 4px, #f4c7bd 6px);
}`,
  },
  {
    id: "pork-lamp",
    label: "โคมไฟแดง",
    group: "pork",
    snippet: `.pork-lamp .lamp-shade {
  clip-path: polygon(28% 0, 72% 0, 100% 100%, 0 100%);
  background: linear-gradient(180deg, #e04b3f 0%, #a3271f 100%);
}
.pork-lamp .lamp-cone {
  background: radial-gradient(ellipse at top, rgba(255,120,90,.55) 0%, rgba(255,120,90,0) 70%);
  opacity: var(--lamp-glow-op);
}
.scene-el:hover .pork-lamp { animation: lamp-hover-sway .8s ease; }`,
  },

  // ---- fish stall ----
  {
    id: "fish-ice",
    label: "น้ำแข็งกอง",
    group: "fish",
    snippet: `.fish-ice .ice-cube {
  border-radius: 4px;
  background: linear-gradient(145deg, rgba(255,255,255,.95), rgba(179,219,235,.65));
  box-shadow: inset 0 0 4px rgba(255,255,255,.8), 0 1px 2px rgba(0,0,0,.2);
}`,
  },
  {
    id: "fish-tilapia",
    label: "ปลานิล",
    group: "fish",
    snippet: `.fish-tilapia .fish-body {
  border-radius: 50% 50% 45% 45% / 60% 60% 40% 40%;
  background: repeating-linear-gradient(100deg,
    #9fb8c4 0px, #9fb8c4 4px, #7d97a6 4px, #7d97a6 7px);
}
.fish-tilapia .fish-tail {
  clip-path: polygon(0 20%, 100% 0, 100% 100%, 0 80%);
}
.scene-el:hover .fish-tilapia { animation: fish-flop .6s ease; }`,
  },
  {
    id: "fish-basin",
    label: "อ่างปลา",
    group: "fish",
    snippet: `.fish-basin .basin-body {
  border-radius: 50%;
  background: linear-gradient(180deg, #9fb2c2 0%, #6c7f90 100%);
  box-shadow: inset 0 6px 10px rgba(0,0,0,.35), 0 4px 6px rgba(0,0,0,.3);
}`,
  },
  {
    id: "fish-table",
    label: "แผงปลา",
    group: "fish",
    snippet: `.fish-table.stall-table .table-front {
  background: repeating-linear-gradient(90deg,
    #7c8a94 0px, #7c8a94 30px, #5c6a74 30px, #5c6a74 32px);
}`,
  },
  {
    id: "fish-price-sign",
    label: "ป้ายราคาปลา",
    group: "fish",
    snippet: `.fish-price-sign .sign-board {
  background: linear-gradient(180deg, #f0d9a8 0%, #cfa85e 100%);
  border: 2px solid #7c5228;
  transform: rotate(-4deg);
}
.scene-el:hover .fish-price-sign .sign-board { animation: bag-swing .8s ease; }`,
  },

  // ---- flower stall ----
  {
    id: "flower-garland",
    label: "พวงมาลัย",
    group: "flower",
    snippet: `.flower-garland .garland-bead.jasmine {
  background: radial-gradient(circle at 35% 30%, #ffffff, #e7e3d4 70%);
}
.flower-garland .garland-bead.marigold {
  background: radial-gradient(circle at 35% 30%, #ffd35c, #e8930f 70%);
}
.scene-el:hover .flower-garland .garland-bead { animation: garland-sway .9s ease; }`,
  },
  {
    id: "flower-rack",
    label: "ราวแขวนมาลัย",
    group: "flower",
    snippet: `.flower-rack {
  background: var(--wood-dark);
  border-radius: 4px;
}`,
  },
  {
    id: "flower-jasmine-bowl",
    label: "ขันดอกมะลิ",
    group: "flower",
    snippet: `.flower-jasmine-bowl .bowl-flowers {
  background:
    repeating-radial-gradient(circle at 20% 30%, #fff 0px, #fff 3px, transparent 3px, transparent 9px),
    repeating-radial-gradient(circle at 70% 60%, #fff 0px, #fff 3px, transparent 3px, transparent 11px),
    #eef0e2;
}`,
  },

  // ---- curry shop ----
  {
    id: "curry-pot",
    label: "หม้อแกง",
    group: "curry",
    snippet: `.curry-pot .pot-body {
  border-radius: 10px 10px 24px 24px;
  background: linear-gradient(180deg, #c7cfd6 0%, #838f99 70%, #626d76 100%);
}
.curry-pot .pot-handle {
  border: 3px solid #7c8891;
  border-radius: 4px;
}`,
  },
  {
    id: "curry-steam",
    label: "ไอน้ำร้อน",
    group: "curry",
    snippet: `.curry-steam .wisp {
  background: radial-gradient(circle, rgba(255,255,255,.55), rgba(255,255,255,0) 70%);
  filter: blur(1px);
}
.scene-el:hover .curry-steam .wisp { animation: steam-burst 1.1s ease-out; }
@keyframes steam-burst {
  0% { transform: translateY(0) scale(.8); opacity: .2; }
  50% { opacity: .85; }
  100% { transform: translateY(-56px) scale(1.5); opacity: 0; }
}`,
  },
  {
    id: "curry-bags",
    label: "ถุงแกง",
    group: "curry",
    snippet: `.curry-bags .bag .bag-body {
  border-radius: 40% 40% 55% 55%;
  background: linear-gradient(180deg,
    rgba(255,255,255,.55) 0%, rgba(255,255,255,.15) 40%,
    var(--bag-color, #d4763a) 42%, var(--bag-color, #d4763a) 100%);
}
.scene-el:hover .curry-bags .bag { animation: bag-swing .8s ease; }`,
  },
  {
    id: "curry-counter",
    label: "เคาน์เตอร์ร้านกับข้าว",
    group: "curry",
    snippet: `.curry-counter .counter-glass {
  background: linear-gradient(180deg, rgba(220,240,255,.35), rgba(220,240,255,.05));
}`,
  },

  // ---- cat ----
  {
    id: "market-cat",
    label: "แมวตลาด",
    group: "cat",
    snippet: `.market-cat .cat-tail {
  border-radius: 40px 40px 40px 4px / 60px 60px 20px 4px;
  background: linear-gradient(100deg, #d99655 0%, #b06f34 100%);
  transform-origin: left center;
}
.scene-el:hover .cat-tail { animation: tail-flick .55s ease-in-out 2; }
@keyframes tail-flick {
  0%, 100% { transform: rotate(8deg); }
  50% { transform: rotate(-14deg); }
}`,
  },
];

export const sceneElementMap: Record<string, SceneElementInfo> = Object.fromEntries(
  sceneElements.map((el) => [el.id, el]),
);

export function getSceneElement(id: string): SceneElementInfo | undefined {
  return sceneElementMap[id];
}
