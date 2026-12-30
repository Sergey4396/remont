"use client";

import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Check, ShieldIcon } from "@/components/icons";
import { advantages } from "@/lib/site";

const contractItems = [
  "Стоимость работ и черновых материалов — по позициям",
  "График этапов с конкретными датами",
  "Штраф за просрочку по нашей вине",
  "Гарантия 3 года на все виды работ",
  "Оплата по факту выполненного этапа",
];

export function About() {
  const { openModal } = useBooking();

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16">
        <div data-reveal>
          <p className="eyebrow text-ink/55">Почему «Ровно»</p>
          <h2 className="h-display mt-5 text-[clamp(2.1rem,4.2vw,3.6rem)]">
            Ремонт без нервов —{" "}
            <span className="text-cobalt">это реально</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-ink/65 sm:text-base">
            Мы знаем, как страшно доверять квартиру незнакомой бригаде. Поэтому
            построили процесс так, чтобы у вас всегда были цена, сроки и
            понятный план — на бумаге и в приложении.
          </p>

          <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {advantages.map((item) => (
              <div key={item.title}>
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-paper text-cobalt">
                  <Check className="h-[18px] w-[18px]" />
                </span>
                <h3 className="mt-3.5 text-[17px] font-bold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              type="button"
              onClick={() => openModal()}
              className="btn btn-ink"
            >
              Вызвать замерщика
              <ArrowRight className="h-[18px] w-[18px]" />
            </button>
            <a
              href="#projects"
              className="text-sm font-bold text-ink underline decoration-cobalt decoration-2 underline-offset-[6px] transition-colors hover:decoration-ink"
            >
              Смотреть проекты
            </a>
          </div>
        </div>

        <div data-reveal className="relative">
          <div
            aria-hidden
            className="absolute -right-3 -top-3 h-full w-full rounded-[24px] border border-cobalt/25 sm:-right-4 sm:-top-4"
          />
          <div className="blueprint-grid relative rounded-[24px] bg-ink p-6 text-paper shadow-[0_36px_80px_-44px_rgba(20,23,28,0.7)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8fa3ff]">
                  Договор с «Ровно»
                </p>
                <h3 className="h-display mt-3 text-[26px] leading-tight sm:text-[30px]">
                  Что мы фиксируем{" "}
                  <span className="text-paper/45">до старта</span>
                </h3>
              </div>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-paper/10 text-[#8fa3ff]">
                <ShieldIcon className="h-5 w-5" />
              </span>
            </div>

            <ul className="mt-6 space-y-3.5 border-t border-line-dark pt-6">
              {contractItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-cobalt text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="leading-relaxed text-paper/80">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-line-dark pt-6">
              <div>
                <p className="font-display text-[38px] font-bold leading-none text-paper">
                  0 ₽
                </p>
                <p className="mt-1.5 text-sm text-paper/60">
                  предоплата за работы
                </p>
              </div>
              <p className="max-w-[220px] text-right text-xs leading-relaxed text-paper/45">
                Платите за уже выполненный и принятый этап
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
