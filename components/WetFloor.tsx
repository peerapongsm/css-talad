import SceneEl from "./SceneEl";

const GLOW_LEFT = [180, 900, 1620, 2340];

/** พื้นตลาดเปียกน้ำ สะท้อนแสงหลอดไฟเป็นทางยาว */
export default function WetFloor() {
  return (
    <SceneEl id="wet-floor" className="wet-floor" style={{ left: 0, bottom: 0 }}>
      <div className="floor-sheen animated" />
      {GLOW_LEFT.map((left) => (
        <div
          key={left}
          className="floor-glow"
          style={{
            left,
            background: "radial-gradient(ellipse at top, rgba(255,200,110,.55) 0%, rgba(255,200,110,0) 70%)",
          }}
        />
      ))}
    </SceneEl>
  );
}
