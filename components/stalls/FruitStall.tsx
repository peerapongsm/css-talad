import SceneEl from "../SceneEl";
import { durianSpikePoints } from "@/lib/durianSpikes";

interface StallProps {
  left: number;
}

const DURIAN_SPIKES = durianSpikePoints(22, 42, 39, 22, 36);
const BANANA_ANGLES = [-26, -14, -2, 10, 22];

/** แผงผลไม้ — ทุเรียนหนามแหลม (SVG) มังคุดม่วง กล้วยทั้งหวี */
export default function FruitStall({ left }: StallProps) {
  return (
    <div className="stall" style={{ left }}>
      <SceneEl id="fruit-table" className="stall-table fruit-table">
        <div className="table-top" />
        <div className="table-front" />
      </SceneEl>

      <div className="stall-label-plate">แผงผลไม้</div>

      <SceneEl
        id="fruit-durian"
        className="fruit-durian"
        style={{ position: "absolute", left: 24, top: 132 }}
      >
        <div className="durian-body" />
        <svg width={84} height={78} viewBox="0 0 84 78" style={{ position: "absolute", inset: 0 }}>
          <g fill="#5c6e23">
            {DURIAN_SPIKES.map((pts, i) => (
              <polygon key={i} points={pts} />
            ))}
          </g>
        </svg>
      </SceneEl>

      <SceneEl
        id="fruit-mangosteen"
        className="mangosteen-pile"
        style={{ position: "absolute", left: 128, top: 172, width: 90, height: 60 }}
      >
        <span className="fruit-mangosteen" style={{ position: "absolute", left: 0, top: 10 }}>
          <span className="mango-body" />
          <span className="mango-calyx" />
        </span>
        <span className="fruit-mangosteen" style={{ position: "absolute", left: 40, top: 0 }}>
          <span className="mango-body" />
          <span className="mango-calyx" />
        </span>
      </SceneEl>

      <SceneEl
        id="fruit-banana"
        className="fruit-banana-bunch"
        style={{ position: "absolute", left: 226, top: 118 }}
      >
        {BANANA_ANGLES.map((deg) => (
          <span
            key={deg}
            className="fruit-banana"
            style={{ ["--rot" as string]: `${deg}deg`, left: 38, transform: `rotate(${deg}deg)` }}
          />
        ))}
      </SceneEl>

      <SceneEl
        id="fruit-crate"
        className="fruit-crate"
        style={{ position: "absolute", left: 268, top: 186 }}
      >
        <div className="crate-box" />
      </SceneEl>
    </div>
  );
}
