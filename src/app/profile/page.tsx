import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { contact, greeting, member } from "@/data/member";

export const metadata: Metadata = {
  title: "의원소개",
  description: `${member.name} 의원의 인사말과 프로필, 약력 및 연락처 안내`,
};

const profileRows: { label: string; value: string }[] = [
  { label: "의원명", value: `${member.name} (${member.hanja})` },
  { label: "출생연도", value: `${member.birthYear}년` },
  { label: "소속 정당", value: member.party },
  { label: "교섭단체", value: member.negotiationGroup },
  { label: "선거구", value: member.district },
  { label: "선거구 구역", value: member.districtDetail },
  { label: "소속 위원회", value: member.committee },
  { label: "의원실", value: contact.office },
];

export default function ProfilePage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT"
        title="의원소개"
        description="경기도의회 문화체육관광위원회 김승기 의원의 인사말과 프로필입니다."
        crumbs={[{ label: "의원소개" }]}
      />

      {/* 인사말 */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-[280px_1fr] md:items-start">
          <figure className="mx-auto w-56 md:mx-0 md:w-full">
            <Image
              src={member.photo}
              alt={`${member.name} 의원 프로필 사진`}
              width={263}
              height={368}
              priority
              className="h-auto w-full rounded-2xl border border-line object-cover shadow-sm"
            />
            <figcaption className="mt-4 text-center md:text-left">
              <span className="block text-lg font-bold text-ink">
                경기도의원 {member.name}
              </span>
              <span className="mt-1 block text-sm text-muted">
                {member.party} · {member.district}
              </span>
            </figcaption>
          </figure>

          <div>
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              {greeting.title}
            </h2>
            <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-muted sm:text-base">
              {greeting.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === 0 ? "text-lg font-bold text-ink sm:text-xl" : undefined
                  }
                >
                  {p}
                </p>
              ))}
            </div>
            <p className="mt-8 text-right text-[15px] font-bold text-ink">
              {greeting.signature}
            </p>
          </div>
        </div>
      </section>

      {/* 프로필 표 */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">프로필</h2>

          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {profileRows.map((row) => (
              <div
                key={row.label}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1 bg-white px-6 py-5"
              >
                <dt className="w-28 shrink-0 text-sm font-bold text-brand-700">
                  {row.label}
                </dt>
                <dd className="text-[15px] text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-14 text-xl font-bold text-ink">약력 및 경력</h3>
          <ul className="mt-5 space-y-3">
            {member.career.map((c) => (
              <li
                key={c.text}
                className="flex items-start gap-3 rounded-xl border border-line bg-white px-5 py-4"
              >
                <span className="mt-0.5 shrink-0 rounded-md bg-brand-50 px-2 py-1 text-xs font-bold text-brand-700">
                  {c.period}
                </span>
                <span className="text-[15px] text-ink">{c.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
