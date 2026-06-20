import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Instagram Style Modal",
  description: "Next.js Intercepting Routes Example",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal:  React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="max-w-4xl mx-auto p-4">{children}
      {/* 모달이 활성화되면 여기에 렌더링 됩니다 */}
      {modal}
      </body>
    </html>
  );
}
