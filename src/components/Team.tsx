import Image from "next/image";
import type { CSSProperties } from "react";
import { team } from "@/lib/site";

export function Team() {
  return (
    <section id="team" className="bg-paper py-20 sm:py-28">
      <div className="wrap">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-3xl">
            <p className="eyebrow text-ink/55">Команда</p>
            <h2 className="h-display mt-5 text-[clamp(2.1rem,4.3vw,3.7rem)]">
              Люди, которые{" "}
              <span className="text-cobalt">отвечают за результат</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/65 lg:text-right">
            Свои бригады, прораб на объекте и технадзор с чек-листом из 42
            пунктов. Не передаём квартиры на субподряд.
          </p>
        </div>

        <div className="mt-11 grid gap-5 sm:mt-14 md:grid-cols-3">
          {team.map((member, index) => (
            <article
              key={member.name}
              data-reveal
              style={
                { "--reveal-delay": `${index * 80}ms` } as CSSProperties
              }
              className="group rounded-[22px] border border-line-light bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-36px_rgba(20,23,28,0.45)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-paper-2">
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-lg bg-ink/85 px-2.5 py-1.5 text-[11px] font-semibold text-paper backdrop-blur-sm">
                  {member.experience}
                </span>
              </div>
              <div className="px-2 pb-2 pt-5">
                <h3 className="h-display text-[22px] leading-tight">
                  {member.name}
                </h3>
                <p className="mt-1.5 text-sm font-semibold leading-snug text-cobalt">
                  {member.role}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-ink/60">
                  {member.education}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
