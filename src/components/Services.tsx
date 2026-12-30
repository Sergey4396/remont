import type { CSSProperties } from "react";
import { workServices } from "@/lib/site";

export function Services() {
  return (
    <section id="services" className="bg-paper py-20 sm:py-28">
      <div className="wrap">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-3xl">
            <p className="eyebrow text-ink/55">Что входит в ремонт</p>
            <h2 className="h-display mt-5 text-[clamp(2.1rem,4.3vw,3.7rem)]">
              Ремонт под ключ —{" "}
              <span className="text-cobalt">от демонтажа до уборки</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/65 lg:text-right">
            Всё, что нужно для квартиры, — в одной смете и у одной команды. Не
            нужно искать электрика, плиточника и сборщика мебели отдельно.
          </p>
        </div>

        <div className="mt-11 grid gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {workServices.map((service, index) => (
            <article
              key={service.id}
              data-reveal
              style={
                { "--reveal-delay": `${(index % 3) * 70}ms` } as CSSProperties
              }
              className="flex flex-col rounded-[20px] border border-line-light bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/45 hover:shadow-[0_28px_60px_-36px_rgba(20,23,28,0.45)] sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-line-light px-2 font-display text-[13px] font-bold text-cobalt">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="h-display mt-5 text-[22px] leading-tight sm:text-[24px]">
                {service.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/65">
                {service.text}
              </p>

              <ul className="mt-5 space-y-2 border-t border-line-light pt-4 text-[13px] font-medium text-ink/70">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      aria-hidden
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-cobalt"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
