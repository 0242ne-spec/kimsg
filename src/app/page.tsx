import Image from "next/image";
import Link from "next/link";
import {
  contact,
  gallery,
  greeting,
  member,
  minutes,
  pressReleases,
} from "@/data/member";

export default function Home() {
  const latest = pressReleases.slice(0, 3);

  return (
    <>
      {/* 히어로 */}
      <section className="relative overflow-hidden border-b border-line bg-brand-800">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-600/50 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-20 md:grid-cols-[1.35fr_1fr] md:items-center">
          <div className="text-white">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide ring-1 ring-white/20">
              {member.term} · {member.committee}
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              도민 곁에서 실천하는
              <br />
              경기도의원 <span className="text-brand-100">{member.name}</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-brand-100 sm:text-base">
              {member.party} · {member.district}({member.districtDetail})
              <br />
              문화·체육·관광 현장을 직접 확인하고, 경기북부 주민의 삶에 닿는
              정책으로 답하겠습니다.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/profile"
                className="rounded-full bg-white px-6 py-3 text-[15px] font-bold text-brand-700 transition-colors hover:bg-brand-50"
              >
                의원소개 보기
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/40 px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-white/10"
              >
                의견 보내기
              </Link>
            </div>
          </div>

          <div className="justify-self-center md:justify-self-end">
            <div className="relative w-56 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-white/20 sm:w-64">
              <Image
                src={member.photo}
                alt={`${member.name} 의원 프로필 사진`}
                width={263}
                height={368}
                priority
                className="h-auto w-full object-cover"
              />
              <div className="px-5 py-4">
                <p className="text-lg font-bold text-ink">
                  {member.name}{" "}
                  <span className="text-sm font-medium text-muted">
                    {member.hanja}
                  </span>
                </p>
                <p className="mt-1 text-[13px] text-muted">
                  {member.committee}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 핵심 정보 요약 */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="sr-only">의원 기본 정보</h2>
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "소속 정당", value: member.party },
            { label: "선거구", value: member.district },
            { label: "소속 위원회", value: "문화체육관광위원회" },
            { label: "의원실", value: `${contact.office} · ${contact.phone}` },
          ].map((item) => (
            <div key={item.label} className="bg-white px-6 py-6">
              <dt className="text-xs font-semibold tracking-wide text-brand-600">
                {item.label}
              </dt>
              <dd className="mt-2 text-[15px] font-bold text-ink">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 인사말 발췌 */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[auto_1fr] md:items-start">
          <div>
            <p className="text-sm font-bold tracking-wide text-brand-600">
              GREETING
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              인사말
            </h2>
          </div>
          <div>
            <p className="text-xl font-bold leading-relaxed text-ink sm:text-2xl">
              “{greeting.paragraphs[0]}”
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">
              {greeting.paragraphs[3]}
            </p>
            <Link
              href="/profile"
              className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-bold text-brand-700 hover:underline"
            >
              인사말 전문 읽기 <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 보도자료 */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold tracking-wide text-brand-600">
              PRESS
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              보도자료
            </h2>
          </div>
          <Link
            href="/press"
            className="text-[15px] font-bold text-brand-700 hover:underline"
          >
            전체보기 <span aria-hidden>→</span>
          </Link>
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((item) => (
            <li key={item.id}>
              <Link
                href={`/press/${item.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-16/10 overflow-hidden bg-surface">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <time
                    dateTime={item.date}
                    className="text-xs font-semibold text-brand-600"
                  >
                    {item.date}
                  </time>
                  <p className="mt-2 line-clamp-2 text-[17px] font-bold leading-snug text-ink">
                    {item.title}
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 의정활동 요약 */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold tracking-wide text-brand-600">
              ACTIVITY
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              최근 의정활동 회의록
            </h2>
            <ul className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">
              {minutes.map((m) => (
                <li key={m.url}>
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-brand-50"
                  >
                    <span>
                      <span className="block text-[15px] font-bold text-ink">
                        {m.session}
                      </span>
                      <time
                        dateTime={m.date}
                        className="mt-1 block text-xs text-muted"
                      >
                        {m.date}
                      </time>
                    </span>
                    <span aria-hidden className="text-brand-600">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <Link
              href="/activity"
              className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-bold text-brand-700 hover:underline"
            >
              의정활동 전체보기 <span aria-hidden>→</span>
            </Link>
          </div>

          <div>
            <p className="text-sm font-bold tracking-wide text-brand-600">
              GALLERY
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              의정갤러리
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {gallery.map((g) => (
                <li key={g.id}>
                  <a
                    href={g.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group block overflow-hidden rounded-xl border border-line bg-white"
                  >
                    <span className="relative block aspect-4/3 overflow-hidden">
                      <Image
                        src={g.image}
                        alt={g.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 220px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </span>
                    <span className="block px-3 py-3">
                      <span className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">
                        {g.title}
                      </span>
                      <time
                        dateTime={g.date}
                        className="mt-1 block text-[11px] text-muted"
                      >
                        {g.date}
                      </time>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 연락 CTA */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="rounded-3xl bg-brand-700 px-8 py-12 text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            도민 여러분의 의견을 기다립니다
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-brand-100">
            지역 현안이나 정책 제안이 있으시면 언제든 의원실 또는 지역상담소로
            연락 주십시오. 현장에서 직접 확인하고 의정에 반영하겠습니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${contact.phone.replace(/-/g, "")}`}
              className="rounded-full bg-white px-6 py-3 text-[15px] font-bold text-brand-700 hover:bg-brand-50"
            >
              의원실 {contact.phone}
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="rounded-full border border-white/40 px-6 py-3 text-[15px] font-bold text-white hover:bg-white/10"
            >
              이메일 보내기
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
