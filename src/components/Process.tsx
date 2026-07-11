const steps = [
  {
    n: "01",
    title: "Бриф и цель",
    description: "Разбираем задачу, аудиторию и метрику успеха — что именно должно измениться после запуска.",
  },
  {
    n: "02",
    title: "Прототип",
    description: "Каркас или референс согласуется до начала кода, чтобы не переделывать готовое.",
  },
  {
    n: "03",
    title: "Разработка",
    description: "Итерации с промежуточными версиями — видно прогресс, можно скорректировать курс на любом шаге.",
  },
  {
    n: "04",
    title: "Проверка на практике",
    description: "Прогоняю в браузере или на реальных данных, прежде чем считать задачу закрытой.",
  },
  {
    n: "05",
    title: "Запуск и поддержка",
    description: "Помогаю с доработками после запуска: у продукта обычно есть жизнь и после сдачи.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative mx-auto max-w-6xl px-6 py-28">
      <div className="reveal mb-14 max-w-xl">
        <span className="text-xs uppercase tracking-wider text-muted">Процесс</span>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Как проходит работа над проектом
        </h2>
      </div>

      <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-5">
        {steps.map((step, i) => (
          <div
            key={step.n}
            className="reveal glass-hover bg-bg-elevated p-6"
            style={{ animationDelay: `${0.08 * i}s` }}
          >
            <span className="text-2xl font-semibold text-gradient">{step.n}</span>
            <h3 className="mt-4 text-base font-medium">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
