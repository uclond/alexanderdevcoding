import { featuredProjects, otherProjects } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

export function Work() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <div className="reveal mb-14 max-w-xl">
        <span className="text-xs uppercase tracking-wider text-muted">Работы</span>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Проекты, которые реально запускались
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
          Ни одного выдуманного кейса. Продуктовые демо ниже: рабочий код с реальным
          интерфейсом. Автоматизации и парсеры реально запускались и присылали
          настоящие данные. Там, где демо обращается к внешним источникам, используются
          открытые данные и публичные API, без обхода защиты и без доступа к закрытым разделам.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {otherProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
