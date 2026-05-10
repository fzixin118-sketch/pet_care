import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "茸茸间宠物洗护店",
  description: "茸茸间为猫咪和狗狗提供基础洗护、造型修剪、皮毛护理和幼宠适应洗护。",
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
