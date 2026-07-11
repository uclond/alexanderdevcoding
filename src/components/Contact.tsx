import { siteConfig } from "@/lib/site-config";
import { MailIcon, SendIcon } from "./icons";

export function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <div className="glass reveal relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center sm:px-16">
        <div
          className="pointer-events-none absolute -top-1/2 left-1/2 h-[140%] w-[140%] -translate-x-1/2 rounded-full opacity-25 blur-[100px]"
          style={{ background: "radial-gradient(circle, #4f7dff 0%, transparent 60%)" }}
        />
        <div className="relative">
          <span className="text-xs uppercase tracking-wider text-muted">Контакты</span>
          <h2 className="mx-auto mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Есть задача? Расскажите, что нужно. Отвечу с честной оценкой сроков
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-ink-soft">{siteConfig.locationNote}</p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${siteConfig.email}`}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full accent-gradient px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.03] sm:w-auto"
            >
              <MailIcon className="h-4 w-4" />
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.telegram}
              target="_blank"
              rel="noreferrer"
              className="glass glass-hover inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-ink sm:w-auto"
            >
              <SendIcon className="h-4 w-4" />
              Написать в Telegram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-10 pt-6 text-center text-xs text-muted">
      © 2026 {siteConfig.brand}. В этом портфолио только рабочий код.
    </footer>
  );
}
