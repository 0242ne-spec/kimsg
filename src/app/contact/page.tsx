import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { contact, member } from "@/data/member";

export const metadata: Metadata = {
  title: "소통·연락처",
  description:
    "김승기 의원실 및 남양주 지역상담소 연락처, 이메일, 방문 안내",
};

const channels = [
  {
    label: "의원실 전화",
    value: contact.phone,
    href: `tel:${contact.phone.replace(/-/g, "")}`,
    note: `경기도의회 ${contact.office}`,
  },
  {
    label: "정책지원관",
    value: contact.policyPhone,
    href: `tel:${contact.policyPhone.replace(/-/g, "")}`,
    note: "정책·입법 지원 문의",
  },
  {
    label: "휴대전화",
    value: contact.mobile,
    href: `tel:${contact.mobile.replace(/-/g, "")}`,
    note: "긴급 현안 연락",
  },
  {
    label: "지역상담소",
    value: contact.counselingPhone,
    href: `tel:${contact.counselingPhone.replace(/-/g, "")}`,
    note: contact.counselingCenter,
  },
  {
    label: "이메일",
    value: contact.email,
    href: `mailto:${contact.email}`,
    note: "정책 제안 및 민원 접수",
  },
  {
    label: "팩스",
    value: contact.fax,
    href: null,
    note: "서류 송부",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT"
        title="소통·연락처"
        description="지역 현안과 정책 제안은 언제든 의원실 또는 남양주 지역상담소로 연락 주십시오."
        crumbs={[{ label: "소통·연락처" }]}
      />

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="sr-only">연락 수단</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((c) => (
            <li
              key={c.label}
              className="rounded-2xl border border-line bg-white px-6 py-6"
            >
              <p className="text-xs font-bold tracking-wide text-brand-600">
                {c.label}
              </p>
              {c.href ? (
                <a
                  href={c.href}
                  className="mt-2 block break-all text-lg font-bold text-ink hover:text-brand-700 hover:underline"
                >
                  {c.value}
                </a>
              ) : (
                <p className="mt-2 break-all text-lg font-bold text-ink">
                  {c.value}
                </p>
              )}
              <p className="mt-2 text-sm text-muted">{c.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              방문 안내
            </h2>
            <dl className="mt-6 space-y-5 rounded-2xl border border-line bg-white px-6 py-6">
              <div>
                <dt className="text-sm font-bold text-brand-700">의원실</dt>
                <dd className="mt-1 text-[15px] text-ink">
                  경기도의회 {contact.office}
                  <br />
                  {contact.assemblyAddress}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-bold text-brand-700">
                  {contact.counselingCenter}
                </dt>
                <dd className="mt-1 text-[15px] text-ink">
                  {member.district}({member.districtDetail}) 주민 상담
                  <br />
                  전화 {contact.counselingPhone}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-bold text-brand-700">
                  경기도의회 대표전화
                </dt>
                <dd className="mt-1 text-[15px] text-ink">
                  {contact.assemblyPhone}
                </dd>
              </div>
            </dl>
            <a
              href="https://map.naver.com/p/search/경기도의회"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex rounded-full bg-brand-700 px-6 py-3 text-[15px] font-bold text-white hover:bg-brand-800"
            >
              지도에서 위치 보기 ↗
            </a>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              의견 보내기
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              아래 버튼을 누르면 메일 작성 화면이 열립니다. 성함과 연락처, 거주
              지역을 함께 적어 주시면 더 정확하게 답변드릴 수 있습니다.
            </p>
            <div className="mt-6 rounded-2xl border border-line bg-white px-6 py-6">
              <p className="text-sm font-bold text-brand-700">
                메일 작성 시 안내
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] text-muted">
                <li>제목에 지역명과 현안을 함께 적어 주세요.</li>
                <li>개인정보는 민원 처리 목적으로만 사용됩니다.</li>
                <li>
                  긴급한 사안은 의원실({contact.phone})로 전화 주시기 바랍니다.
                </li>
              </ul>
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent(
                  "[의견 제안] ",
                )}`}
                className="mt-6 inline-flex w-full justify-center rounded-full bg-brand-700 px-6 py-3 text-[15px] font-bold text-white hover:bg-brand-800"
              >
                {contact.email} 로 메일 쓰기
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
