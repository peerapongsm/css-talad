import SceneEl from "../SceneEl";

interface StallProps {
  left: number;
}

/** แผงปลา — อ่างเหล็กใส่น้ำแข็งกอง ปลานิลวางแช่เย็น */
export default function FishStall({ left }: StallProps) {
  return (
    <div className="stall" style={{ left }}>
      <div className="stall-canopy canopy-fish">
        <div className="canopy-cloth" />
      </div>

      <SceneEl
        id="fish-price-sign"
        className="fish-price-sign"
        style={{ position: "absolute", left: 30, top: 6 }}
      >
        <span className="sign-cord" />
        <span className="sign-board">ปลาสด
          <br />฿80/กก.
        </span>
      </SceneEl>

      <SceneEl id="fish-table" className="stall-table fish-table">
        <div className="table-top" />
        <div className="table-front" />
      </SceneEl>

      <div className="stall-label-plate">แผงปลา</div>

      <SceneEl
        id="fish-basin"
        className="fish-basin"
        style={{ position: "absolute", left: 88, top: 150 }}
      >
        <span className="contact-shadow" />
        <div className="basin-body" />
      </SceneEl>

      <SceneEl
        id="fish-ice"
        className="fish-ice"
        style={{ position: "absolute", left: 96, top: 156 }}
      >
        <span className="ice-cube" style={{ position: "absolute", left: 0, top: 8, transform: "rotate(-8deg)" }} />
        <span className="ice-cube" style={{ position: "absolute", left: 20, top: 0, transform: "rotate(6deg)" }} />
        <span className="ice-cube" style={{ position: "absolute", left: 42, top: 6, transform: "rotate(-4deg)" }} />
        <span className="ice-cube" style={{ position: "absolute", left: 64, top: 2, transform: "rotate(10deg)" }} />
        <span className="ice-cube" style={{ position: "absolute", left: 86, top: 10, transform: "rotate(-2deg)" }} />
      </SceneEl>

      <SceneEl
        id="fish-tilapia"
        className="tilapia-pair"
        style={{ position: "absolute", left: 134, top: 170, width: 190, height: 40 }}
      >
        <span className="contact-shadow" />
        <span className="fish-tilapia" style={{ position: "absolute", left: 0, top: 2 }}>
          <span className="fish-body" />
          <span className="fish-tail" />
          <span className="fish-eye" />
        </span>
        <span
          className="fish-tilapia"
          style={{ position: "absolute", left: 66, top: 4, transform: "scaleX(-1)" }}
        >
          <span className="fish-body" />
          <span className="fish-tail" />
          <span className="fish-eye" />
        </span>
        <span
          className="fish-tilapia"
          style={{ position: "absolute", left: 128, top: 6, transform: "scale(0.85)", transformOrigin: "top left" }}
        >
          <span className="fish-body" />
          <span className="fish-tail" />
          <span className="fish-eye" />
        </span>
      </SceneEl>
    </div>
  );
}
