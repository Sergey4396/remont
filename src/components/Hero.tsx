"use client";

import Image from "next/image";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Check, RulerIcon, Star } from "@/components/icons";
import { stats } from "@/lib/site";

export function Hero() {
  const { openModal } = useBooking();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-ink pb-10 pt-24 text-paper sm:pt-28 lg:pt-30"
    >
      <div
        aria-hidden
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-80"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-10 h-[520px] w-[520px] rounded-full bg-cobalt/25 blur-[140px]"
      />

      <div className="wrap relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 xl:gap-16">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-lg border border-line-dark bg-paper/[0.05] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-paper/80 sm:text-[11px]">
              <span className="h-2 w-2 bg-cobalt" aria-hidden />
              Ремонт квартир под ключ · Москва
            </p>

            <h1 className="h-display mt-5 text-[clamp(2.6rem,4.7vw,4.2rem)] sm:mt-6">
              Ремонт квартир
              <br />— <span className="text-[#8fa3ff]">ровно</span> в срок
              <br />и в смету
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-paper/70 sm:text-lg">
              Делаем ремонт под ключ: от косметического до дизайнерского.
              Фиксируем цену и даты в договоре, присылаем фотоотчёты каждую
              неделю и даём гарантию 3 года.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center">
              <a href="#calculator" className="btn btn-cobalt">
                Рассчитать смету
                <ArrowRight className="h-[18px] w-[18px]" />
              </a>
              <button
                type="button"
                onClick={() => openModal()}
                className="btn btn-outline-light"
              >
                Вызвать замерщика
              </button>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-[13px] font-semibold text-paper/75 sm:text-sm">
              {[
                "Смета зафиксирована в договоре",
                "Оплата по этапам, без предоплаты",
                "Гарантия 3 года на работы",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#8fa3ff]" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-paper/65">
              <span className="flex gap-0.5 text-sand" aria-hidden>
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4" />
                ))}
              </span>
              <span>
                <strong className="font-bold text-paper">4,9 из 5</strong> ·
                140+ отзывов на Яндекс Картах и 2ГИС
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[24px] border border-line-dark bg-ink-2 shadow-[0_44px_90px_-40px_rgba(0,0,0,0.75)]">
              <Image
                src="/images/hero.webp"
                alt="Интерьер гостиной после ремонта под ключ от бюро «Ровно»"
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            </div>

            <div className="absolute -left-2 top-5 flex items-center gap-3 rounded-xl border border-white/60 bg-paper px-4 py-3 text-ink shadow-[0_22px_50px_-24px_rgba(0,0,0,0.7)] sm:-left-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-cobalt text-white">
                <RulerIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[13px] font-bold leading-tight">
                  Смета зафиксирована
                </span>
                <span className="mt-0.5 block text-xs text-ink/55">
                  в договоре — без доплат
                </span>
              </span>
            </div>

            <div className="absolute -bottom-6 right-2 max-w-[270px] rounded-xl bg-ink-2/95 px-4 py-3.5 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur sm:right-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8fa3ff]">
                Последний объект
              </p>
              <p className="mt-1.5 text-sm font-bold leading-snug">
                Двушка 54 м² · ЖК «Символ»
              </p>
              <p className="mt-1 text-xs text-paper/55">
                9 недель · от 980 000 ₽
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] bg-paper/12 sm:mt-14 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-ink px-5 py-5 sm:px-7 sm:py-6"
            >
              <div className="flex flex-wrap items-baseline gap-x-1.5">
                <span className="font-display text-[32px] font-bold leading-none sm:text-[42px]">
                  {stat.value}
                </span>
                <span className="text-[13px] font-bold text-[#8fa3ff] sm:text-[15px]">
                  {stat.suffix}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-snug text-paper/55 sm:text-[13px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
