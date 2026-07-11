import Link from "next/link";
import { ArrowUpRightIcon } from "./icons";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] flex-col items-center justify-center px-6 pt-28 text-center">
      <div className="reveal glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-ink-soft" style={{ animationDelay: "0.05s" }}>
        <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
        Открыт для новых проектов
      </div>

      <h1
        className="reveal max-w-4xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        style={{ animationDelay: "0.15s" }}
      >
        <span className="text-gradient">Пишу код,</span>
        <br />
        <span className="text-gradient">который работает в проде</span>
      </h1>

      <p
        className="reveal mt-7 max-w-xl text-balance text-base text-ink-soft sm:text-lg"
        style={{ animationDelay: "0.28s" }}
      >
        Full-stack разработка, SaaS-дашборды, боты и интеграции между сервисами.
        Ниже — семь проектов, которые я запускал сам: два флагманских продукта
        и рабочие демо автоматизации, парсинга и интеграций.
      </p>

      <div className="reveal mt-10 flex flex-col items-center gap-3 sm:flex-row" style={{ animationDelay: "0.4s" }}>
        <Link
          href="#work"
          className="group inline-flex items-center gap-1.5 rounded-full accent-gradient px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
        >
          Смотреть работы
          <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
        <Link
          href="#contact"
          className="glass glass-hover rounded-full px-6 py-3 text-sm font-medium text-ink"
        >
          Обсудить проект
        </Link>
      </div>

      <div
        className="reveal mt-16 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-wider text-muted"
        style={{ animationDelay: "0.55s" }}
      >
        {["Next.js", "TypeScript", "Python", "Tailwind CSS", "Playwright", "Telegram API"].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </section>
  );
}
