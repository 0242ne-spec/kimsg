import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { pressReleases } from "@/data/member";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return pressReleases.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const item = pressReleases.find((p) => p.id === id);
  if (!item) return { title: "보도자료를 찾을 수 없습니다" };

  return {
    title: item.title,
    description: item.summary,
    openGraph: {
      title: item.title,
      description: item.summary,
      images: [{ url: item.image }],
    },
  };
}

export default async function PressDetailPage({ params }: Params) {
  const { id } = await params;
  const index = pressReleases.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const item = pressReleases[index];
  const newer = pressReleases[index - 1];
  const older = pressReleases[index + 1];

  return (
    <>
      <PageHero
        eyebrow="PRESS"
        title="보도자료"
        crumbs={[{ label: "보도자료", href: "/press" }, { label: item.title }]}
      />

      <article className="mx-auto max-w-3xl px-5 py-14">
        <header className="border-b border-line pb-8">
          <h2 className="text-2xl font-bold leading-snug text-ink sm:text-3xl">
            {item.title}
          </h2>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
            <span>
              등록일{" "}
              <time dateTime={item.date} className="font-semibold text-ink">
                {item.date}
              </time>
            </span>
            <span>작성자 {item.author}</span>
            <span>조회수 {item.views}</span>
          </div>
        </header>

        <figure className="mt-10">
          <Image
            src={item.image}
            alt={item.imageAlt}
            width={1200}
            height={800}
            sizes="(max-width: 768px) 100vw, 768px"
            className="h-auto w-full rounded-2xl border border-line object-cover"
          />
          <figcaption className="mt-3 text-center text-[13px] text-muted">
            {item.imageAlt}
          </figcaption>
        </figure>

        <div className="mt-10 space-y-6 text-[16px] leading-[1.9] text-ink">
          {item.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <p className="mt-10 rounded-xl bg-surface px-5 py-4 text-[13px] leading-relaxed text-muted">
          이 보도자료의 원문 및 첨부파일(HWPX·이미지)은{" "}
          <a
            href={item.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-brand-700 underline underline-offset-2"
          >
            경기도의회 공식 홈페이지
          </a>
          에서 확인하실 수 있습니다.
        </p>

        <nav
          aria-label="이전·다음 글"
          className="mt-12 divide-y divide-line border-y border-line"
        >
          <div className="flex items-center gap-4 py-4">
            <span className="w-16 shrink-0 text-sm font-bold text-brand-700">
              이전글
            </span>
            {older ? (
              <Link
                href={`/press/${older.id}`}
                className="line-clamp-1 text-[15px] text-ink hover:underline"
              >
                {older.title}
              </Link>
            ) : (
              <span className="text-[15px] text-muted">이전글이 없습니다.</span>
            )}
          </div>
          <div className="flex items-center gap-4 py-4">
            <span className="w-16 shrink-0 text-sm font-bold text-brand-700">
              다음글
            </span>
            {newer ? (
              <Link
                href={`/press/${newer.id}`}
                className="line-clamp-1 text-[15px] text-ink hover:underline"
              >
                {newer.title}
              </Link>
            ) : (
              <span className="text-[15px] text-muted">다음글이 없습니다.</span>
            )}
          </div>
        </nav>

        <div className="mt-10 text-center">
          <Link
            href="/press"
            className="inline-flex rounded-full border border-line px-7 py-3 text-[15px] font-bold text-ink transition-colors hover:bg-surface"
          >
            목록으로
          </Link>
        </div>
      </article>
    </>
  );
}
