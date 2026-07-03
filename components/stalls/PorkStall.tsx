import SceneEl from "../SceneEl";

interface StallProps {
  left: number;
}

/** แผงหมู — เขียงหมูกลม เนื้อหมูสับ และโคมไฟแดงห้อยส่องเหนือเขียง */
export default function PorkStall({ left }: StallProps) {
  return (
    <div className="stall" style={{ left }}>
      <div
        className="stall-table"
        style={{ position: "absolute", bottom: 0, left: 90, right: 90, height: 40 }}
      >
        <div className="table-front" style={{ top: 0, height: 40 }} />
      </div>

      <div className="stall-label-plate">แผงหมู</div>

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
        style={{ position: "absolute", left: 125, top: 178 }}
      >
        <div className="board-surface" />
      </SceneEl>

      <SceneEl
        id="pork-cuts"
        className="pork-cuts"
        style={{ position: "absolute", left: 145, top: 184 }}
      >
        <span className="cut" style={{ position: "absolute", left: 0, top: 6, transform: "rotate(-6deg)" }} />
        <span className="cut" style={{ position: "absolute", left: 30, top: 0, transform: "rotate(10deg)" }} />
        <span className="cut" style={{ position: "absolute", left: 16, top: 16, transform: "rotate(2deg)" }} />
      </SceneEl>
    </div>
  );
}
