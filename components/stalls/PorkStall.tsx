import SceneEl from "../SceneEl";

interface StallProps {
  left: number;
}

/** แผงหมู — เขียงหมูกลม เนื้อหมูสับ และโคมไฟแดงห้อยส่องเหนือเขียง */
export default function PorkStall({ left }: StallProps) {
  return (
    <div className="stall" style={{ left }}>
      <div className="stall-canopy canopy-pork">
        <div className="canopy-cloth" />
      </div>

      <div
        className="stall-table"
        style={{ position: "absolute", bottom: 0, left: 90, right: 90, height: 64 }}
      >
        <div className="table-front" style={{ top: 0, height: 64 }} />
      </div>

      <div className="stall-label-plate">แผงหมู</div>

      <div className="hanging-sausages" style={{ left: 82, top: 6 }}>
        <span className="sausage-cord" />
        <span className="sausage-link" style={{ top: 8 }} />
        <span className="sausage-link" style={{ top: 26 }} />
        <span className="sausage-link" style={{ top: 44 }} />
      </div>

      <div className="hanging-sausages" style={{ left: 268, top: 6 }}>
        <span className="sausage-cord" />
        <span className="sausage-link" style={{ top: 8 }} />
        <span className="sausage-link" style={{ top: 26 }} />
        <span className="sausage-link" style={{ top: 44 }} />
      </div>

      <SceneEl
        id="pork-lamp"
        className="pork-lamp animated"
        style={{ position: "absolute", left: 175, top: 0 }}
      >
        <div className="lamp-cord" />
        <div className="lamp-shade" />
        <div className="lamp-cone" />
      </SceneEl>

      <SceneEl
        id="pork-board"
        className="pork-board"
        style={{ position: "absolute", left: 125, top: 180 }}
      >
        <span className="contact-shadow" />
        <div className="board-surface" />
      </SceneEl>

      <SceneEl
        id="pork-cuts"
        className="pork-cuts"
        style={{ position: "absolute", left: 145, top: 200 }}
      >
        <span className="contact-shadow" />
        <span className="cut" style={{ position: "absolute", left: 0, top: 6, transform: "rotate(-6deg)" }} />
        <span className="cut" style={{ position: "absolute", left: 30, top: 0, transform: "rotate(10deg)" }} />
        <span className="cut" style={{ position: "absolute", left: 16, top: 16, transform: "rotate(2deg)" }} />
        <span className="cut" style={{ position: "absolute", left: 48, top: 12, transform: "rotate(-4deg)" }} />
      </SceneEl>
    </div>
  );
}
