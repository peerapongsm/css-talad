import Link from "next/link";
import MarketScene from "@/components/MarketScene";

export default function HomePage() {
  return (
    <>
      <header className="app-header">
        <h1>CSS ตลาดสด</h1>
        <p>ฉากตลาดสดไทยทั้งฉาก วาดล้วนด้วย CSS/SVG — ไม่มีรูปภาพเลยแม้แต่ไฟล์เดียว</p>
        <div className="nav-buttons">
          <Link href="/method/" className="btn btn-outline">
            ฉากนี้ทำยังไง?
          </Link>
        </div>
      </header>
      <main>
        <MarketScene />
      </main>
      <footer className="app-footer">
        <p>CSS ตลาดสด · DOM + CSS ล้วนๆ ไม่มี asset ภายนอก</p>
      </footer>
    </>
  );
}
