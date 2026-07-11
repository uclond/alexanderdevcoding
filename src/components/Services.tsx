import { BoltIcon, GridIcon, LayersIcon, OrbitIcon } from "./icons";

const services = [
  {
    icon: LayersIcon,
    title: "Веб-платформы",
    description:
      "Сайты и лендинги на продажу: структура, лид-формы, калькуляторы стоимости, контент, который снимает возражения клиента.",
  },
  {
    icon: GridIcon,
    title: "SaaS-дашборды",
    description:
      "Админки, CRM-панели, аналитика поверх ваших данных: канбан-доски, графики, таблицы с фильтрами.",
  },
  {
    icon: BoltIcon,
    title: "Автоматизация и боты",
    description:
      "Telegram-боты, мониторинг источников, парсинг данных: задачи, которые раньше делались руками, а теперь работают по расписанию сами.",
  },
  {
    icon: OrbitIcon,
    title: "Интеграции API",
    description:
      "Соединяю сервисы между собой: внешние API, вебхуки, экспорт в Excel, Telegram, CRM. Данные приходят туда, где они нужны, без ручного переноса.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <div className="reveal mb-14 max-w-xl">
        <span className="text-xs uppercase tracking-wider text-muted">Возможности</span>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Чем занимаюсь
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="glass glass-hover reveal rounded-3xl p-7"
            style={{ animationDelay: `${0.1 + i * 0.08}s` }}
          >
            <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-accent">
              <s.icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-medium">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
