import SceneEl from "../SceneEl";

interface StallProps {
  left: number;
}

/** แผงผัก — กะหล่ำปลี พริก ผักบุ้ง ในตะกร้าไม้ */
export default function VegetableStall({ left }: StallProps) {
  return (
    <div className="stall" style={{ left }}>
      <div className="stall-canopy canopy-veg">
        <div className="canopy-cloth" />
      </div>

      <SceneEl
        id="veg-garlic-braid"
        className="veg-garlic-braid"
        style={{ position: "absolute", left: 96, top: 8 }}
      >
        <span className="braid-cord" />
        <span className="garlic-bulb" style={{ top: 14 }} />
        <span className="garlic-bulb" style={{ top: 36 }} />
        <span className="garlic-bulb" style={{ top: 58 }} />
        <span className="garlic-bulb" style={{ top: 80 }} />
      </SceneEl>

      <SceneEl id="veg-table" className="stall-table">
        <div className="table-top" />
        <div className="table-front" />
      </SceneEl>

      <div className="stall-label-plate">แผงผัก</div>

      <SceneEl
        id="veg-cabbage"
        className="veg-cabbage-pile"
        style={{ position: "absolute", left: 16, top: 134, width: 110, height: 70 }}
      >
        <span className="contact-shadow" />
        <span className="veg-cabbage" style={{ position: "absolute", left: 0, top: 14 }} />
        <span
          className="veg-cabbage"
          style={{ position: "absolute", left: 42, top: -4, width: 54, height: 48 }}
        />
        <span
          className="veg-cabbage"
          style={{ position: "absolute", left: 30, top: 28, width: 50, height: 44 }}
        />
      </SceneEl>

      <SceneEl
        id="veg-chili"
        className="veg-chili-cluster"
        style={{ position: "absolute", left: 148, top: 158 }}
      >
        <span className="contact-shadow" />
        <span
          className="veg-chili"
          style={{ ["--rot" as string]: "-8deg", position: "absolute", left: 0, top: 6, transform: "rotate(-8deg)" }}
        />
        <span
          className="veg-chili"
          style={{ ["--rot" as string]: "6deg", position: "absolute", left: 6, top: 20, transform: "rotate(6deg)" }}
        />
        <span
          className="veg-chili"
          style={{ ["--rot" as string]: "-2deg", position: "absolute", left: 14, top: 34, transform: "rotate(-2deg)" }}
        />
      </SceneEl>

      <SceneEl
        id="veg-morning-glory"
        className="veg-morning-glory"
        style={{ position: "absolute", left: 232, top: 140 }}
      >
        <span className="contact-shadow" />
        <span className="glory-stalk" style={{ position: "absolute", left: 10, transform: "rotate(-6deg)" }} />
        <span className="glory-stalk" style={{ position: "absolute", left: 24, transform: "rotate(4deg)" }} />
        <span className="glory-stalk" style={{ position: "absolute", left: 38, transform: "rotate(-2deg)" }} />
        <span className="glory-leaf" style={{ position: "absolute", left: 4, top: 0 }} />
        <span className="glory-leaf" style={{ position: "absolute", left: 30, top: -4 }} />
      </SceneEl>

      <SceneEl
        id="veg-basket"
        className="veg-basket"
        style={{ position: "absolute", left: 280, top: 150 }}
      >
        <span className="contact-shadow" />
        <div className="basket-body" />
        <div className="basket-rim" />
      </SceneEl>
    </div>
  );
}
