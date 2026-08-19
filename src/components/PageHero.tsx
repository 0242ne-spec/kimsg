import Link from "next/link";

type Crumb = { label: string; href?: string };

export default function PageHero({
  eyebrow,
  title,
  description,
  crumbs = [],
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="border-b border-line bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        {eyebrow && (
          <p className="text-sm font-bold tracking-wide text-brand-600">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}

        {crumbs.length > 0 && (
          <nav aria-label="현재 위치" className="mt-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
              <li>
                <Link href="/" className="hover:text-brand-700">
                  홈
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <span aria-hidden>›</span>
                  {c.href ? (
                    <Link href={c.href} className="hover:text-brand-700">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="font-semibold text-ink">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>
    </section>
  );
}
