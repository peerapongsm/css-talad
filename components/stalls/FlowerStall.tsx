import SceneEl from "../SceneEl";

interface StallProps {
  left: number;
}

const GARLAND_X = [16, 60, 176, 220];
const BEAD_COUNT = 6;

function Garland({ x }: { x: number }) {
  return (
    <div className="flower-garland" style={{ position: "absolute", left: x, top: 0 }}>
      {Array.from({ length: BEAD_COUNT }, (_, i) => (
        <span
          key={i}
          className={`garland-bead ${i % 2 === 0 ? "jasmine" : "marigold"}`}
          style={{ top: 14 + i * 18 }}
        />
      ))}
    </div>
  );
}

/** แผงดอกไม้ — พวงมาลัยมะลิ/ดาวเรืองแขวนราว และขันดอกมะลิลอยน้ำ */
export default function FlowerStall({ left }: StallProps) {
  return (
    <div className="stall" style={{ left }}>
      <div className="stall-canopy canopy-flower">
        <div className="canopy-cloth" />
      </div>

      <div
        className="stall-table"
        style={{ position: "absolute", bottom: 0, left: 6, right: 6, height: 84 }}
      >
        <div className="table-front" style={{ top: 0, height: 84 }} />
      </div>

      <div className="stall-label-plate">แผงดอกไม้</div>

      <SceneEl
        id="flower-rack"
        className="flower-rack"
        style={{ position: "absolute", left: 12, top: 40 }}
      />

      <SceneEl
        id="flower-garland"
        className="garland-cluster"
        style={{ position: "absolute", left: 12, top: 54, width: 240, height: 132 }}
      >
        {GARLAND_X.map((x) => (
          <Garland key={x} x={x} />
        ))}
      </SceneEl>

      <SceneEl
        id="flower-jasmine-bowl"
        className="flower-jasmine-bowl"
        style={{ position: "absolute", left: 274, top: 174 }}
      >
        <span className="contact-shadow" />
        <div className="bowl-flowers" />
        <div className="bowl-body" />
      </SceneEl>
    </div>
  );
}
