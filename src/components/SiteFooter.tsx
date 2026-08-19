import Link from "next/link";
import { SOURCE_URL, contact, member } from "@/data/member";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-lg font-bold text-ink">
              {member.term} {member.name} 의원
            </p>
            <p className="mt-2 text-sm text-muted">
              {member.party} · {member.district}
              <br />
              {member.committee}
            </p>
            <p className="mt-4 text-sm text-muted">
              {contact.assemblyAddress}
              <br />
              대표전화 {contact.assemblyPhone} · 의원실 {contact.phone}
            </p>
          </div>

          <nav aria-label="푸터 메뉴">
            <p className="text-sm font-bold text-ink">바로가기</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <Link href="/profile" className="hover:text-brand-700">
                  의원소개
                </Link>
              </li>
              <li>
                <Link href="/press" className="hover:text-brand-700">
                  보도자료
                </Link>
              </li>
              <li>
                <Link href="/activity" className="hover:text-brand-700">
                  의정활동
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-700">
                  소통·연락처
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="관련 사이트">
            <p className="text-sm font-bold text-ink">관련 사이트</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a
                  href="https://www.ggc.go.kr"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-700"
                >
                  경기도의회
                </a>
              </li>
              <li>
                <a
                  href={SOURCE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-700"
                >
                  공식 의원 홈페이지
                </a>
              </li>
              <li>
                <a
                  href="https://kms.ggc.go.kr"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-700"
                >
                  회의록 시스템
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-line pt-6 text-xs leading-relaxed text-muted">
          <p>
            이 사이트는 경기도의회 공식 의원 홈페이지에 공개된 자료를 바탕으로
            제작한 안내용 페이지입니다. 최신·공식 정보는{" "}
            <a
              href={SOURCE_URL}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-brand-700 underline underline-offset-2"
            >
              경기도의회 김승기 의원 공식 홈페이지
            </a>
            를 확인해 주시기 바랍니다.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} GYEONGGIDO ASSEMBLY. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
