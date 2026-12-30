import { LeadForm } from "@/components/LeadForm";
import { MapCard } from "@/components/MapCard";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Telegram,
  WhatsApp,
} from "@/components/icons";
import { site } from "@/lib/site";

export function Contacts() {
  return (
    <section
      id="contacts"
      className="relative overflow-hidden bg-ink py-20 text-paper sm:py-28"
    >
      <div
        aria-hidden
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 h-[440px] w-[440px] rounded-full bg-cobalt/20 blur-[130px]"
      />

      <div className="wrap relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 xl:gap-16">
        <div data-reveal>
          <p className="eyebrow text-paper/55">Контакты и замер</p>
          <h2 className="h-display mt-5 text-[clamp(2.1rem,4.3vw,3.7rem)]">
            Вызовите замерщика —{" "}
            <span className="text-[#8fa3ff]">это бесплатно</span>
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-paper/65">
            Приедем в удобное время, сделаем замеры и составим подробную смету
            по позициям. Если решите работать с нами — зафиксируем её в
            договоре.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[20px] border border-line-dark bg-paper/[0.05] p-5 backdrop-blur-sm sm:col-span-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/45">
                Телефон
              </p>
              <a
                href={site.phoneHref}
                className="mt-2 inline-flex items-center gap-2.5 whitespace-nowrap font-display text-[27px] font-bold leading-none text-paper transition-colors hover:text-[#8fa3ff] sm:text-[31px]"
              >
                <Phone className="h-6 w-6 shrink-0 text-[#8fa3ff]" />
                {site.phone}
              </a>
              <p className="mt-3 text-sm text-paper/55">
                Прораб на связи в рабочее время и в мессенджерах
              </p>
            </div>

            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-[20px] border border-line-dark bg-paper/[0.05] p-4 transition-colors hover:border-[#8fa3ff]/60 sm:p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-paper/8 text-[#8fa3ff]">
                <WhatsApp className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold">WhatsApp</span>
                <span className="mt-0.5 block text-xs leading-snug text-paper/50">
                  Ответим за 15 минут
                </span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-paper/35 transition-colors group-hover:text-[#8fa3ff]" />
            </a>

            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-[20px] border border-line-dark bg-paper/[0.05] p-4 transition-colors hover:border-[#8fa3ff]/60 sm:p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-paper/8 text-[#8fa3ff]">
                <Telegram className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold">Telegram</span>
                <span className="mt-0.5 block text-xs leading-snug text-paper/50">
                  Фотоотчёты и чат
                </span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-paper/35 transition-colors group-hover:text-[#8fa3ff]" />
            </a>

            <div className="rounded-[20px] border border-line-dark bg-paper/[0.05] p-5 sm:col-span-2">
              <div className="flex items-start gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-paper/8 text-[#8fa3ff]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/45">
                    Офис и шоурум
                  </p>
                  <p className="mt-1.5 text-base font-bold">{site.address}</p>
                  <p className="mt-1 text-sm text-paper/55">{site.metro}</p>
                  <p className="mt-0.5 text-sm text-paper/55">
                    {site.parking}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line-dark pt-4 text-sm">
                <span className="flex items-center gap-2 text-paper/50">
                  <Clock className="h-4 w-4 text-[#8fa3ff]" />
                  Часы работы
                </span>
                {site.hours.map((item) => (
                  <span key={item.days} className="text-paper/50">
                    {item.days}:{" "}
                    <span className="font-semibold text-paper">
                      {item.time}
                    </span>
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-line-dark pt-4 text-sm text-paper/55">
                <Mail className="h-4 w-4 shrink-0 text-[#8fa3ff]" />
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-paper hover:text-[#8fa3ff]"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </div>

          <MapCard />
        </div>

        <div data-reveal className="lg:pt-1">
          <div className="rounded-[24px] bg-paper p-6 text-ink shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)] sm:p-8">
            <p className="eyebrow text-ink/55">Заявка на замер</p>
            <h3 className="h-display mt-4 text-[30px] leading-tight sm:text-[36px]">
              Вызвать замерщика
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/60">
              Оставьте контакты — прораб перезвонит в течение 15 минут в
              рабочее время и согласует удобное время. Или позвоните:{" "}
              <a
                href={site.phoneHref}
                className="font-bold text-ink underline decoration-cobalt decoration-2 underline-offset-4"
              >
                {site.phone}
              </a>
              .
            </p>
            <div className="mt-6">
              <LeadForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
