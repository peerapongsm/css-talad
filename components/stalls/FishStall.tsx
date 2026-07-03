import SceneEl from "../SceneEl";

interface StallProps {
  left: number;
}

/** แผงปลา — อ่างเหล็กใส่น้ำแข็งกอง ปลานิลวางแช่เย็น */
export default function FishStall({ left }: StallProps) {
  return (
    <div className="stall" style={{ left }}>
      <SceneEl id="fish-table" className="stall-table fish-table">
        <div className="table-top" />
        <div className="table-front" />
      </SceneEl>

      <div className="stall-label-plate">แผงปลา</div>

      <SceneEl
        id="fish-basin"
        className="fish-basin"
        style={{ position: "absolute", left: 110, top: 172 }}
      >
        <div className="basin-body" />
      </SceneEl>

      <SceneEl
        id="fish-ice"
        className="fish-ice"
        style={{ position: "absolute", left: 122, top: 158 }}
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
        style={{ position: "absolute", left: 128, top: 172, width: 140, height: 40 }}
      >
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
      </SceneEl>
    </div>
  );
}
