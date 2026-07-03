import SceneEl from "./SceneEl";

interface MarketCatProps {
  left: number;
}

/** แมวตลาด 1 ตัว — นั่งเฝ้าแผง สะบัดหางเวลา hover/tap */
export default function MarketCat({ left }: MarketCatProps) {
  return (
    <SceneEl id="market-cat" className="market-cat" style={{ left, bottom: 90 }}>
      <div className="cat-tail animated" />
      <div className="cat-body">
        <span className="cat-stripe" style={{ left: 8, top: 8 }} />
        <span className="cat-stripe" style={{ left: 12, top: 20 }} />
      </div>
      <div className="cat-head">
        <span className="cat-ear left" />
        <span className="cat-ear right" />
        <span className="cat-eye" style={{ left: 10 }} />
        <span className="cat-eye" style={{ left: 22 }} />
      </div>
    </SceneEl>
  );
}
