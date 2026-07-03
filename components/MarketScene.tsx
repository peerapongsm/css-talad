"use client";

import { useMemo, useState } from "react";
import { SceneContext } from "./SceneContext";
import CodePopup from "./CodePopup";
import RoofBulbs from "./RoofBulbs";
import WetFloor from "./WetFloor";
import MarketCat from "./MarketCat";
import VegetableStall from "./stalls/VegetableStall";
import FruitStall from "./stalls/FruitStall";
import PorkStall from "./stalls/PorkStall";
import FishStall from "./stalls/FishStall";
import FlowerStall from "./stalls/FlowerStall";
import CurryShop from "./stalls/CurryShop";
import { usePanScroll } from "./usePanScroll";

type TimeMode = "day" | "dusk";

const STALL_LEFT = [60, 488, 916, 1344, 1772, 2200];
const CLOUDS = [
  { left: 120, top: 8, width: 90 },
  { left: 620, top: 20, width: 70 },
  { left: 1280, top: 6, width: 100 },
  { left: 1900, top: 18, width: 80 },
  { left: 2380, top: 10, width: 76 },
];
const STARS = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 97) % 2600,
  top: (i * 53) % 90,
}));

const MARQUEE_CHEVRONS = Array.from({ length: 24 }, () => "›").join("  ");

export default function MarketScene() {
  const [timeMode, setTimeMode] = useState<TimeMode>("day");
  const [codeMode, setCodeMode] = useState(false);
  const [popupId, setPopupId] = useState<string | null>(null);
  const { ref, dragging, handlers } = usePanScroll<HTMLDivElement>();

  const contextValue = useMemo(
    () => ({
      codeMode,
      openPopup: (id: string) => setPopupId(id),
    }),
    [codeMode],
  );

  return (
    <SceneContext.Provider value={contextValue}>
      <div className={`market-scene${codeMode ? " code-mode" : ""}`} data-time={timeMode}>
        <div className="scene-toolbar">
          <button
            type="button"
            className="btn"
            aria-pressed={timeMode === "dusk"}
            onClick={() => setTimeMode((m) => (m === "day" ? "dusk" : "day"))}
          >
            {timeMode === "day" ? "☀️ เช้า" : "🌆 ค่ำ"} — สลับเวลา
          </button>
          <button
            type="button"
            className="btn btn-outline"
            aria-pressed={codeMode}
            onClick={() => setCodeMode((m) => !m)}
          >
            {"</> ดูโค้ด"}
          </button>
        </div>
        <p className="scene-hint">
          {codeMode
            ? "โหมดดูโค้ด: คลิกชิ้นส่วนที่มีกรอบประ เพื่อดู CSS จริงของมัน"
            : "ลาก/เลื่อนดูฉากทั้งหมด — hover หรือแตะของแต่ละชิ้นเพื่อดูชื่อและแอนิเมชันสั้นๆ"}
        </p>
        {!codeMode && (
          <div className="scroll-marquee" aria-hidden="true">
            <div className="marquee-track">
              <span className="marquee-set">{MARQUEE_CHEVRONS}</span>
              <span className="marquee-set">{MARQUEE_CHEVRONS}</span>
            </div>
          </div>
        )}

        <div
          className={`scene-viewport${dragging ? " dragging" : ""}`}
          ref={ref}
          {...handlers}
        >
          <div className="scene-track">
            <div className="sky-layer">
              {CLOUDS.map((c, i) => (
                <span key={i} className="cloud" style={{ left: c.left, top: c.top, width: c.width }} />
              ))}
              {STARS.map((s, i) => (
                <span key={i} className="star" style={{ left: s.left, top: s.top }} />
              ))}
            </div>
            <div className="dusk-overlay" />

            <RoofBulbs />

            <VegetableStall left={STALL_LEFT[0]} />
            <FruitStall left={STALL_LEFT[1]} />
            <PorkStall left={STALL_LEFT[2]} />
            <FishStall left={STALL_LEFT[3]} />
            <FlowerStall left={STALL_LEFT[4]} />
            <CurryShop left={STALL_LEFT[5]} />

            <MarketCat left={1870} />

            <WetFloor />
          </div>
        </div>
      </div>

      {popupId && <CodePopup elementId={popupId} onClose={() => setPopupId(null)} />}
    </SceneContext.Provider>
  );
}
