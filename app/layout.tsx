import type { Metadata, Viewport } from "next";
import "./fonts/pretendard.css";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#eef4fb",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: { default: "발명씨앗 Lab", template: "%s · 발명씨앗 Lab" },
  description: "불편한 것을 살펴보고, 트리즈 생각 열쇠로 해결 방법을 스스로 찾는 발명 작업방",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
