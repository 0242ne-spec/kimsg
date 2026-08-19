import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-28 text-center">
      <p className="text-sm font-bold tracking-wide text-brand-600">404</p>
      <h1 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
        요청하신 페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">
        주소가 변경되었거나 삭제된 페이지입니다. 홈으로 이동해 원하시는 내용을
        찾아보세요.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-brand-700 px-7 py-3 text-[15px] font-bold text-white hover:bg-brand-800"
      >
        홈으로 이동
      </Link>
    </section>
  );
}
