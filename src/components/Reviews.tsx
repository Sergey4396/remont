import { Quote, Star } from "@/components/icons";
import { reviews } from "@/lib/site";

export function Reviews() {
  return (
    <section id="reviews" className="bg-white py-20 sm:py-28">
      <div className="wrap">
        <div
          className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-2xl">
            <p className="eyebrow text-ink/55">Отзывы</p>
            <h2 className="h-display mt-5 text-[clamp(2.1rem,4.3vw,3.7rem)]">
              Что говорят <span className="text-cobalt">заказчики</span>
            </h2>
          </div>

          <div className="flex items-center gap-5 self-start rounded-[20px] border border-line-light bg-paper px-5 py-4 lg:self-auto">
            <p className="font-display text-[42px] font-bold leading-none">
              4,9
            </p>
            <div>
              <div
                className="flex gap-0.5 text-cobalt"
                role="img"
                aria-label="Средняя оценка 4,9 из 5"
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4" />
                ))}
              </div>
              <p className="mt-1.5 max-w-[230px] text-sm leading-snug text-ink/60">
                140+ отзывов на Яндекс Картах, 2ГИС и Авито
              </p>
            </div>
          </div>
        </div>

        <div
          className="no-bar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 xl:grid-cols-3"
          data-reveal
        >
          {reviews.map((review) => (
            <article
              key={review.name + review.detail}
              className="flex w-[86vw] max-w-[380px] shrink-0 snap-start flex-col rounded-[20px] border border-line-light bg-paper p-6 md:w-auto md:max-w-none"
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className="flex gap-0.5 text-cobalt"
                  role="img"
                  aria-label="Оценка 5 из 5"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4" />
                  ))}
                </div>
                <Quote className="h-7 w-7 shrink-0 text-ink/15" />
              </div>

              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/75">
                {review.text}
              </p>

              <footer className="mt-6 flex items-center gap-3 border-t border-line-light pt-5">
                <span
                  aria-hidden
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-ink font-display text-base font-bold text-paper"
                >
                  {review.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-snug text-ink">
                    {review.name}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-ink/50">
                    {review.detail}
                  </p>
                </div>
                <div className="ml-auto shrink-0 text-right">
                  <p className="text-[11px] font-semibold text-ink/60">
                    {review.source}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink/40">
                    {review.date}
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
