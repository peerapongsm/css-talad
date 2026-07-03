import SceneEl from "./SceneEl";

const BULB_COUNT = 14;
const bulbPositions = Array.from({ length: BULB_COUNT }, (_, i) => 3 + i * (94 / (BULB_COUNT - 1)));

/** หลังคาผ้าใบตลาดสด + สายไฟหลอดไฟห้อยตลอดแนว */
export default function RoofBulbs() {
  return (
    <>
      <SceneEl id="roof-canvas" className="roof-canvas" style={{ left: 0, top: 0 }}>
        <span className="roof-seam" style={{ left: "25%" }} />
        <span className="roof-seam" style={{ left: "50%" }} />
        <span className="roof-seam" style={{ left: "75%" }} />
      </SceneEl>

      <SceneEl
        id="bulb-string"
        className="bulb-string"
        style={{ left: 0, top: 0, width: "100%", height: 160 }}
      >
        <div className="bulb-wire" />
        {bulbPositions.map((pct, i) => (
          <div key={i} className="bulb animated" style={{ left: `${pct}%`, animationDelay: `${i * 0.3}s` }}>
            <div className="bulb-cord" />
            <div className="bulb-glass" />
            <div className="bulb-glow" />
          </div>
        ))}
      </SceneEl>
    </>
  );
}
