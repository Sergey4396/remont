"use client";

import { useState } from "react";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Plus } from "@/components/icons";
import { faq, site } from "@/lib/site";

export function Faq() {
  const { openModal } = useBooking();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-paper-2 py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
          <p className="eyebrow text-ink/55">Вопросы и ответы</p>
          <h2 className="h-display mt-5 text-[clamp(2.1rem,4.3vw,3.7rem)]">
            Отвечаем <span className="text-cobalt">честно</span>
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/65">
            Собрали вопросы, которые чаще всего задают перед началом ремонта.
            Не нашли свой — позвоните или напишите, ответим без воды.
          </p>

          <div className="mt-8 rounded-[20px] border border-line-light bg-white p-6">
            <p className="h-display text-[23px] leading-tight">
              Остались вопросы?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              Прораб ответит на вопросы по вашей квартире и запишет на
              бесплатный замер.
            </p>
            <a
              href={site.phoneHref}
              className="mt-4 inline-flex items-center gap-2.5 font-display text-[25px] font-bold leading-none text-ink transition-colors hover:text-cobalt"
            >
              {site.phone}
            </a>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => openModal()}
                className="btn btn-cobalt btn-sm"
              >
                Вызвать замерщика
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div data-reveal>
          <div className="border-t border-line-light">
            {faq.map((item, index) => {
              const open = openIndex === index;
              return (
                <div key={item.q} className="border-b border-line-light">
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${index}`}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="flex w-full items-center justify-between gap-5 py-5 text-left text-base font-bold leading-snug text-ink transition-colors hover:text-cobalt sm:text-[18px]"
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-all duration-300 ${
                          open
                            ? "rotate-45 border-ink bg-ink text-paper"
                            : "border-line-light text-ink/55"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    className="faq-panel"
                    data-open={open}
                  >
                    <div>
                      <p className="max-w-2xl pb-6 pr-6 text-[15px] leading-relaxed text-ink/65 sm:pr-12">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
