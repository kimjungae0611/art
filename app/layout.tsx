import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "우리 그림 화풍 바꾸기",
  description: "아이들이 업로드한 그림을 여러 미술 화풍으로 바꾸는 수업용 웹앱"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
