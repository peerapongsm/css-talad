import SceneEl from "../SceneEl";

interface StallProps {
  left: number;
}

const BAG_COLORS = ["#3f7a3a", "#c0392b", "#d99a1e"];

/** ร้านกับข้าว — หม้อแกงบนเคาน์เตอร์ ไอน้ำลอยขึ้น และถุงแกงหลากสีแขวนขาย */
export default function CurryShop({ left }: StallProps) {
  return (
    <div className="stall" style={{ left }}>
      <div className="stall-canopy canopy-curry">
        <div className="canopy-cloth" />
      </div>

      <SceneEl id="curry-counter" className="stall-table curry-counter">
        <div className="table-top" />
        <div className="table-front" />
        <div className="counter-glass" />
      </SceneEl>

      <div className="stall-label-plate">ร้านกับข้าว</div>

      <SceneEl
        id="curry-bags"
        className="curry-bags"
        style={{ position: "absolute", left: 40, top: 12 }}
      >
        {BAG_COLORS.map((color, i) => (
          <span
            key={color}
            className="bag"
            style={{ ["--bag-color" as string]: color, left: i * 30, transform: `rotate(${(i - 1) * 5}deg)` }}
          >
            <span className="bag-knot" />
            <span className="bag-body" />
          </span>
        ))}
      </SceneEl>

      <SceneEl
        id="curry-pot"
        className="curry-pot"
        style={{ position: "absolute", left: 150, top: 142 }}
      >
        <span className="contact-shadow" />
        <div className="pot-lid" />
        <div className="pot-knob" />
        <div className="pot-handle left" />
        <div className="pot-handle right" />
        <div className="pot-body" />
      </SceneEl>

      <SceneEl
        id="curry-steam"
        className="curry-steam"
        style={{ position: "absolute", left: 165, top: 72 }}
      >
        <span className="wisp animated" style={{ position: "absolute", left: 6, animationDelay: "0s" }} />
        <span className="wisp animated" style={{ position: "absolute", left: 24, animationDelay: "1.1s" }} />
        <span className="wisp animated" style={{ position: "absolute", left: 42, animationDelay: "2.2s" }} />
      </SceneEl>
    </div>
  );
}
