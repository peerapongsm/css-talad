import Link from "next/link";
import { sceneElements } from "@/lib/sceneData";

export const metadata = {
  title: "ฉากนี้ทำยังไง? — CSS ตลาดสด",
};

const STATS = [
  { number: sceneElements.length, label: "ชิ้นส่วนที่ hover/tap ได้" },
  { number: 6, label: "แผงตลาด" },
  { number: "~1,200", label: "บรรทัด CSS (scene.css)" },
  { number: 13, label: "@keyframes แอนิเมชัน" },
  { number: 12, label: "CSS custom properties" },
  { number: 42, label: "gradient ที่ใช้วาดของ" },
  { number: 6, label: "clip-path รูปทรง" },
  { number: 1, label: "รูป <img> ในทั้งฉาก" },
];

export default function MethodPage() {
  return (
    <>
      <header className="app-header">
        <h1>ฉากนี้ทำยังไง?</h1>
        <div className="nav-buttons">
          <Link href="/" className="btn btn-outline">
            กลับไปเดินตลาด
          </Link>
        </div>
      </header>
      <main>
        <div className="method-content">
          <p>
            ทั้งฉากตลาดสดนี้ <strong>ไม่มีรูปภาพหรือ asset ภายนอกแม้แต่ไฟล์เดียว</strong> ทุกอย่าง —
            ทุเรียน มังคุด กล้วย หมู ปลา พวงมาลัย หม้อแกง แมว — เป็น <code>&lt;div&gt;</code> ธรรมดาที่วาดรูปทรงด้วย
            CSS ล้วนๆ (มีข้อยกเว้นเดียวคือหนามทุเรียน ที่ยากเกินจะทำด้วย <code>clip-path</code> ล้วนๆ เลยใช้ SVG
            สร้าง polygon 22 แฉกรอบวงด้วยสูตรตรีโกณมิติแทน)
          </p>

          <h2>เทคนิคหลักที่ใช้</h2>
          <ul>
            <li>
              <strong>Gradient</strong> — <code>radial-gradient</code> ทำผลไม้/ผักทรงกลมให้มีมิติแสงเงา,{" "}
              <code>repeating-linear-gradient</code>/<code>repeating-radial-gradient</code> ทำลายไม้ ลายเขียงหมู
              ลายเกล็ดปลา และผ้าใบลายทาง
            </li>
            <li>
              <strong>clip-path polygon</strong> — ชายผ้าใบหลังคาหยักฟันปลา, หน้าจั่วโคมไฟ, หางปลา,
              ดาวกลีบมังคุด (calyx)
            </li>
            <li>
              <strong>border-radius แบบไม่สมมาตร</strong> — ทรงกล้วยโค้ง ทรงปลารูปหยดน้ำ ทรงหางแมว
            </li>
            <li>
              <strong>CSS custom properties + attribute selector</strong> — สลับโหมดเช้า/ค่ำด้วย{" "}
              <code>[data-time=&quot;day&quot;]</code>/<code>[data-time=&quot;dusk&quot;]</code> เปลี่ยนค่าตัวแปรสี
              ท้องฟ้า ความสว่างหลอดไฟ (<code>--lamp-on</code>, <code>--lamp-glow-op</code>) และโทนผ้าใบทั้งฉากในจุด
              เดียว
            </li>
            <li>
              <strong><code>mix-blend-mode: screen</code> / <code>multiply</code></strong> — เลเยอร์แสงหลอดไฟห้อย
              ทับความมืดของโหมดค่ำแบบสมจริง โดยไม่ต้องสลับสีทีละจุด
            </li>
            <li>
              <strong>pure CSS tooltip</strong> — ป้ายชื่อของ (เช่น &quot;ทุเรียน&quot;) มาจาก{" "}
              <code>content: attr(data-label)</code> ล้วนๆ ไม่มี JS วาด tooltip เลย
            </li>
            <li>
              <strong>transform/opacity animation เท่านั้น</strong> — สะบัดหาง, ไฟแกว่ง, ไอน้ำลอย ใช้แค่{" "}
              <code>transform</code>/<code>opacity</code> เพื่อให้ลื่นและปิดง่ายด้วย{" "}
              <code>prefers-reduced-motion</code>
            </li>
          </ul>

          <h2>โหมด &quot;ดูโค้ด&quot;</h2>
          <p>
            กดปุ่ม &quot;ดูโค้ด&quot; แล้วคลิกของชิ้นไหนก็ได้ในฉาก — popup จะโชว์ CSS จริงของชิ้นนั้น ดึงมาจาก
            registry เดียวใน <code>lib/sceneData.ts</code> ที่ผูก id ของแต่ละชิ้นเข้ากับชื่อไทยและ snippet CSS
            ที่ก็อปมาจาก <code>scene.css</code> ตรงๆ — ไม่ได้อ่าน computed style runtime เพราะฉากนี้ไม่มี JS
            framework หนักๆ มาช่วยคำนวณ
          </p>

          <h2>ส่วนที่วาดยากที่สุด</h2>
          <p>
            <strong>หนามทุเรียน</strong> คือจุดที่ยอมเปิดให้ SVG เข้ามาช่วย — พยายามทำด้วย <code>box-shadow</code>{" "}
            ซ้อนเป็นแฉกรอบวงด้วย CSS ล้วนๆ ก่อน แต่ควบคุมทิศทางปลายแหลมแต่ละอันให้ชี้ออกจากจุดศูนย์กลางไม่ได้
            สุดท้ายจึงคำนวณพิกัดแฉกด้วยตรีโกณมิติ (<code>lib/durianSpikes.ts</code>) แล้ว render เป็น{" "}
            <code>&lt;polygon&gt;</code> 22 แฉกใน SVG แทน. รองลงมาคือ <strong>พื้นเปียกสะท้อนแสง</strong> —
            การสะท้อนภาพจริงต้อง duplicate DOM ทั้งฉากกลับหัวแล้วเบลอ ซึ่งหนักเกินไป จึงจำลองด้วย gradient
            มืดๆ ผสม highlight เฉียงที่ขยับ (shimmer) แทนการสะท้อนจริง
          </p>

          <h2>สถิติสนุกๆ</h2>
          <div className="stat-grid">
            {STATS.map((s) => (
              <div className="stat-tile" key={s.label}>
                <span className="stat-number">{s.number}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>

          <h2>แรงบันดาลใจ</h2>
          <p>
            ได้แรงบันดาลใจจากชุมชน CSS art ที่พิสูจน์มานานว่า <code>&lt;div&gt;</code> เปล่าๆ กับ gradient/clip-path
            วาดอะไรก็ได้ — อย่างงานสาย <strong>#CSSArt</strong>/<strong>single-div art</strong> บน CodePen ของศิลปิน
            อย่าง Lynn Fisher, Ben Evans และ Diana Smith ที่ผลักดันว่า CSS ล้วนๆ ไปได้ไกลกว่าที่คนทั่วไปคิดไว้มาก
          </p>
        </div>
      </main>
      <footer className="app-footer">
        <p>CSS ตลาดสด · DOM + CSS ล้วนๆ ไม่มี asset ภายนอก</p>
      </footer>
    </>
  );
}
