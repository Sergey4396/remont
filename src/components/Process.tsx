"use client";

import type { CSSProperties } from "react";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight } from "@/components/icons";
import { steps } from "@/lib/site";

export function Process() {
  const { openModal } = useBooking();

  return (
    <section id="process" className="bg-white py-20 sm:py-28">
      <div className="wrap">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-3xl">
            <p className="eyebrow text-ink/55">Этапы работы</p>
            <h2 className="h-display mt-5 text-[clamp(2.1rem,4.3vw,3.7rem)]">
              Прозрачный процесс{" "}
              <span className="text-cobalt">на каждом этапе</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/65 lg:text-right">
            Вы всегда знаете, что происходит на объекте сегодня и что будет
            дальше. Каждый этап принимаете лично или по видеосвязи.
          </p>
        </div>

        <ol className="mt-11 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal
              style={
                { "--reveal-delay": `${index * 70}ms` } as CSSProperties
              }
              className="flex flex-col rounded-[20px] border border-line-light bg-paper p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-display text-[13px] font-bold text-paper">
                  {index + 1}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink/45">
                  {step.time}
                </span>
              </div>
              <h3 className="h-display mt-4 text-[19px] leading-tight">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-ink/65">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div
          className="blueprint-grid mt-11 flex flex-col items-start justify-between gap-6 rounded-[20px] bg-ink px-6 py-7 text-paper sm:flex-row sm:items-center sm:px-8"
          data-reveal
        >
          <div className="max-w-xl">
            <p className="h-display text-[24px] leading-tight sm:text-[28px]">
              Начните с бесплатного замера
            </p>
            <p className="mt-2 text-sm leading-relaxed text-paper/65">
              Приедем в удобное время, измерим квартиру и составим подробную
              смету по позициям. Без навязывания и обязательств.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openModal()}
            className="btn btn-cobalt shrink-0"
          >
            Вызвать замерщика
            <ArrowRight className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </section>
  );
}
