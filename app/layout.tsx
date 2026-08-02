import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// preview 빌드가 자기 정체를 밝힌다 — 익스텐션이 이 값으로 대상 PR을 정한다.
// 실제 파이프라인에서는 CI가 알고 있는 값을 환경변수로 넘긴다.
const DQA_REPO = process.env.NEXT_PUBLIC_DQA_REPO;
const DQA_PR = process.env.NEXT_PUBLIC_DQA_PR;

export const metadata: Metadata = {
  title: "design-qa-bridge PoC",
  description: "Loader + extension PoC",
  other: {
    ...(DQA_REPO ? { "design-qa:repo": DQA_REPO } : {}),
    ...(DQA_PR ? { "design-qa:pr": DQA_PR } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
