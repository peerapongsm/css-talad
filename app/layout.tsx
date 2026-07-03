import type { Metadata } from "next";
import { Mitr } from "next/font/google";
import "./globals.css";
import "./scene.css";

const mitr = Mitr({
  subsets: ["thai", "latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CSS ตลาดสด",
  description: "ฉากตลาดสดไทยทั้งฉากวาดด้วย CSS/SVG ล้วนๆ ไม่มีรูปภาพเลย",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={mitr.variable}>
      <head>
        <script
          defer
          src="https://umami-host-peerapongsms-projects.vercel.app/script.js"
          data-website-id="3f09453d-0b39-443e-8845-5e65611cc58a"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
