import SceneEl from "../SceneEl";
import { durianSpikePoints } from "@/lib/durianSpikes";

interface StallProps {
  left: number;
}

const DURIAN_SPIKES = durianSpikePoints(22, 42, 39, 22, 36);
const BANANA_ANGLES = [-26, -14, -2, 10, 22];
const HANGING_BANANAS = [
  { deg: -46, x: 18 },
  { deg: -8, x: 40 },
  { deg: 30, x: 62 },
];

/** แผงผลไม้ — ทุเรียนหนามแหลม (SVG) มังคุดม่วง กล้วยทั้งหวี */
export default function FruitStall({ left }: StallProps) {
  return (
    <div className="stall" style={{ left }}>
      <div className="stall-canopy canopy-fruit">
        <div className="canopy-cloth" />
      </div>

      <SceneEl
        id="fruit-hanging-bananas"
        className="hanging-banana-bunch"
        style={{ position: "absolute", left: 76, top: 6 }}
      >
        <span className="hang-cord" />
        {HANGING_BANANAS.map(({ deg, x }) => (
          <span
            key={deg}
            className="fruit-banana"
            style={{
              ["--rot" as string]: `${deg}deg`,
              left: x,
              top: 14,
              transform: `scale(0.78) rotate(${deg}deg)`,
              transformOrigin: "top center",
            }}
          />
        ))}
      </SceneEl>

      <SceneEl id="fruit-table" className="stall-table fruit-table">
        <div className="table-top" />
        <div className="table-front" />
      </SceneEl>

      <div className="stall-label-plate">แผงผลไม้</div>

      <SceneEl
        id="fruit-durian"
        className="durian-pile"
        style={{ position: "absolute", left: 16, top: 112, width: 120, height: 92 }}
      >
        <span className="contact-shadow" />
        <span className="fruit-durian" style={{ position: "absolute", left: 0, top: 14 }}>
          <div className="durian-body" />
          <svg width={84} height={78} viewBox="0 0 84 78" style={{ position: "absolute", inset: 0 }}>
            <g fill="#5c6e23">
              {DURIAN_SPIKES.map((pts, i) => (
                <polygon key={i} points={pts} />
              ))}
            </g>
          </svg>
        </span>
        <span
          className="fruit-durian"
          style={{ position: "absolute", left: 66, top: 0, transform: "scale(0.6)", transformOrigin: "top left" }}
        >
          <div className="durian-body" />
          <svg width={84} height={78} viewBox="0 0 84 78" style={{ position: "absolute", inset: 0 }}>
            <g fill="#5c6e23">
              {DURIAN_SPIKES.map((pts, i) => (
                <polygon key={i} points={pts} />
              ))}
            </g>
          </svg>
        </span>
      </SceneEl>

      <SceneEl
        id="fruit-mangosteen"
        className="mangosteen-pile"
        style={{ position: "absolute", left: 140, top: 130, width: 96, height: 74 }}
      >
        <span className="contact-shadow" />
        <span className="fruit-mangosteen" style={{ position: "absolute", left: 0, top: 24 }}>
          <span className="mango-body" />
          <span className="mango-calyx" />
        </span>
        <span className="fruit-mangosteen" style={{ position: "absolute", left: 40, top: 14 }}>
          <span className="mango-body" />
          <span className="mango-calyx" />
        </span>
        <span className="fruit-mangosteen" style={{ position: "absolute", left: 20, top: 0 }}>
          <span className="mango-body" />
          <span className="mango-calyx" />
        </span>
      </SceneEl>

      <SceneEl
        id="fruit-banana"
        className="fruit-banana-bunch"
        style={{ position: "absolute", left: 250, top: 124 }}
      >
        <span className="contact-shadow" />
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
        style={{ position: "absolute", left: 276, top: 160 }}
      >
        <span className="contact-shadow" />
        <div className="crate-box" />
      </SceneEl>
    </div>
  );
}
