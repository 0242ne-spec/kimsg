import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { pressReleases } from "@/data/member";

export const metadata: Metadata = {
  title: "보도자료",
  description: "김승기 의원의 의정활동 보도자료 목록",
};

export default function PressListPage() {
  return (
    <>
      <PageHero
        eyebrow="PRESS"
        title="보도자료"
        description="경기도의회 언론홍보과가 배포한 김승기 의원 관련 보도자료입니다."
        crumbs={[{ label: "보도자료" }]}
      />

      <section className="mx-auto max-w-6xl px-5 py-14">
        <p className="text-sm text-muted">
          총 <strong className="font-bold text-ink">{pressReleases.length}</strong>
          건
        </p>

        <ul className="mt-6 space-y-6">
          {pressReleases.map((item) => (
            <li key={item.id}>
              <Link
                href={`/press/${item.id}`}
                className="group grid gap-6 overflow-hidden rounded-2xl border border-line bg-white p-5 transition-shadow hover:shadow-lg sm:grid-cols-[260px_1fr] sm:p-6"
              >
                <span className="relative block aspect-16/10 overflow-hidden rounded-xl bg-surface">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 260px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
                <span className="flex flex-col justify-center">
                  <span className="flex flex-wrap items-center gap-3 text-xs">
                    <time
                      dateTime={item.date}
                      className="font-semibold text-brand-600"
                    >
                      {item.date}
                    </time>
                    <span className="text-muted">작성 {item.author}</span>
                    <span className="text-muted">조회 {item.views}</span>
                  </span>
                  <span className="mt-2 text-xl font-bold leading-snug text-ink group-hover:text-brand-700">
                    {item.title}
                  </span>
                  <span className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted">
                    {item.summary}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
