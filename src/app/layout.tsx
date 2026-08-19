import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SITE_DESCRIPTION, SITE_NAME, member } from "@/data/member";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-noto-sans-kr",
});

/** 배포 도메인. Vercel 프로젝트 환경변수 NEXT_PUBLIC_SITE_URL 로 덮어쓸 수 있다. */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ggc-kimseunggi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} 홈페이지`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "김승기",
    "경기도의회",
    "남양주시 제3선거구",
    "문화체육관광위원회",
    "더불어민주당",
    "진접읍",
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: SITE_NAME,
    title: `${SITE_NAME} 홈페이지`,
    description: SITE_DESCRIPTION,
    images: [{ url: member.photo, width: 263, height: 368, alt: `${member.name} 의원` }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={notoSansKr.variable}>
      <body className="min-h-dvh antialiased">
        <a
          href="#main"
          className="sr-only-focusable bg-brand-700 px-4 py-2 text-sm font-semibold text-white"
        >
          본문 바로가기
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
