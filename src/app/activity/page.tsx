import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { gallery, minutes, officialLinks } from "@/data/member";

export const metadata: Metadata = {
  title: "의정활동",
  description:
    "김승기 의원의 상임위원회 회의록, 발의의안, 의정갤러리 등 의정활동 기록",
};

export default function ActivityPage() {
  return (
    <>
      <PageHero
        eyebrow="ACTIVITY"
        title="의정활동"
        description="문화체육관광위원회 활동을 중심으로 한 회의 참여 기록과 현장 활동입니다."
        crumbs={[{ label: "의정활동" }]}
      />

      {/* 회의록 */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl font-bold text-ink sm:text-3xl">
          의정활동 회의록
        </h2>
        <p className="mt-3 text-[15px] text-muted">
          발언이 포함된 회의의 속기록입니다. 제목을 누르면 경기도의회 회의록
          시스템으로 이동합니다.
        </p>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <caption className="sr-only">
              김승기 의원 참여 회의록 목록 (총 {minutes.length}건)
            </caption>
            <thead className="bg-surface">
              <tr>
                <th scope="col" className="px-6 py-4 text-sm font-bold text-ink">
                  회의명
                </th>
                <th
                  scope="col"
                  className="w-40 px-6 py-4 text-sm font-bold text-ink"
                >
                  회의일자
                </th>
                <th
                  scope="col"
                  className="w-28 px-6 py-4 text-sm font-bold text-ink"
                >
                  회의록
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {minutes.map((m) => (
                <tr key={m.url}>
                  <th
                    scope="row"
                    className="px-6 py-5 text-[15px] font-semibold text-ink"
                  >
                    {m.session}
                  </th>
                  <td className="px-6 py-5 text-sm text-muted">
                    <time dateTime={m.date}>{m.date}</time>
                  </td>
                  <td className="px-6 py-5">
                    <a
                      href={m.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex rounded-full bg-brand-50 px-4 py-1.5 text-[13px] font-bold text-brand-700 hover:bg-brand-100"
                    >
                      바로보기 ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 발의의안 */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">발의의안</h2>
          <div className="mt-8 rounded-2xl border border-dashed border-line bg-white px-6 py-12 text-center">
            <p className="text-[15px] font-semibold text-ink">
              현재 등록된 발의의안이 없습니다.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">
              2026년 7월 16일 문화체육관광위원회 위원으로 선임된 이후 상임위
              업무보고 질의를 시작으로 의정활동을 이어가고 있습니다. 발의 의안은
              등록되는 대로 이곳에 안내해 드리겠습니다.
            </p>
            <a
              href="https://www.ggc.go.kr/site/lwmkr/blog/app/motionBillList"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex rounded-full bg-brand-700 px-6 py-3 text-[15px] font-bold text-white hover:bg-brand-800"
            >
              공식 발의의안 페이지 확인 ↗
            </a>
          </div>
        </div>
      </section>

      {/* 의정갤러리 */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl font-bold text-ink sm:text-3xl">의정갤러리</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((g) => (
            <li key={g.id}>
              <a
                href={g.url}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg"
              >
                <span className="relative block aspect-4/3 overflow-hidden bg-surface">
                  <Image
                    src={g.image}
                    alt={g.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
                <span className="block px-5 py-4">
                  <span className="block text-[15px] font-bold leading-snug text-ink">
                    {g.title}
                  </span>
                  <time
                    dateTime={g.date}
                    className="mt-1 block text-xs text-muted"
                  >
                    {g.date}
                  </time>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 공식 자료 바로가기 */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">
            공식 자료 바로가기
          </h2>
          <p className="mt-3 text-[15px] text-muted">
            경기도의회 공식 홈페이지에서 원문 자료를 확인하실 수 있습니다.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {officialLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-full flex-col rounded-2xl border border-line bg-white px-6 py-5 transition-colors hover:border-brand-300 hover:bg-brand-50"
                >
                  <span className="flex items-center justify-between gap-2 text-[15px] font-bold text-ink">
                    {l.label}
                    <span aria-hidden className="text-brand-600">
                      ↗
                    </span>
                  </span>
                  <span className="mt-2 text-sm text-muted">
                    {l.description}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
