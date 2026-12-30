import Image from "next/image";
import type { CSSProperties } from "react";
import { projects } from "@/lib/site";

export function Projects() {
  return (
    <section id="projects" className="bg-paper-2 py-20 sm:py-28">
      <div className="wrap">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-3xl">
            <p className="eyebrow text-ink/55">Проекты</p>
            <h2 className="h-display mt-5 text-[clamp(2.1rem,4.3vw,3.7rem)]">
              Сделано <span className="text-cobalt">ровно</span> — посмотрите
              сами
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/65 lg:text-right">
            Несколько квартир, сданных за последнее время. Сроки и бюджеты —
            из договоров, фото — с реальных объектов.
          </p>
        </div>

        <div className="mt-11 grid gap-5 sm:mt-14 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.id}
              data-reveal
              style={
                { "--reveal-delay": `${index * 80}ms` } as CSSProperties
              }
              className="group flex flex-col overflow-hidden rounded-[22px] border border-line-light bg-white"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-paper-3">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 rounded-lg bg-ink/85 px-3 py-1.5 text-xs font-semibold text-paper backdrop-blur-sm">
                  {project.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="h-display text-[21px] leading-snug sm:text-[23px]">
                  {project.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/65">
                  {project.text}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.facts.map((fact) => (
                    <li
                      key={fact}
                      className="rounded-lg border border-line-light bg-paper px-2.5 py-1.5 text-xs font-semibold text-ink/70"
                    >
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
