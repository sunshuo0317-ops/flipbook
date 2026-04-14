import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "成长气象站",
  description: "书籍设计作品展示",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
