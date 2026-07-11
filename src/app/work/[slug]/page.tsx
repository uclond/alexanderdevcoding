import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Contact, Footer } from "@/components/Contact";
import { CheckIcon, ArrowUpRightIcon } from "@/components/icons";
import { projects } from "@/lib/projects";
import { withBasePath } from "@/lib/base-path";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | alexanderdevcoding`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-6 pb-24 pt-32">
        <Link href="/#work" className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-ink">
          <ArrowUpRightIcon className="h-3.5 w-3.5 rotate-[225deg]" />
          Все работы
        </Link>

        <div className="reveal mt-6 flex items-center gap-3 text-xs uppercase tracking-wider text-muted">
          <span>{project.category}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>

        <h1 className="reveal mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="reveal mt-3 text-lg text-ink-soft">{project.tagline}</p>

        {project.liveNote && (
          <div className="reveal glass mt-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-ink-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
            {project.liveNote}
          </div>
        )}

        <div className="reveal relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border bg-bg-elevated">
          <Image src={withBasePath(project.image)} alt={project.title} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover object-top" />
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-[2fr_1fr]">
          <div className="reveal space-y-5">
            {project.description.map((paragraph, i) => (
              <p key={i} className="text-[15px] leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="reveal space-y-8">
            <div>
              <h3 className="text-xs uppercase tracking-wider text-muted">Стек</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <span key={s} className="rounded-full border border-border px-2.5 py-1 text-[11px] text-ink-soft">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-wider text-muted">Что реализовано</h3>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-ink-soft">
                    <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
      <Contact />
      <Footer />
    </>
  );
}
