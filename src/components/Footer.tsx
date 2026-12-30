import Link from "next/link";
import { Logo } from "@/components/Logo";
import {
  Mail,
  MapPin,
  Phone,
  Telegram,
  WhatsApp,
} from "@/components/icons";
import { nav, site, workServices } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-[#0d1015] pb-28 pt-14 text-paper md:pb-10">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.7fr_1fr_1.1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/55">
              Ремонт-бюро «Ровно» — ремонт квартир под ключ в Москве и
              области. Фиксируем смету и сроки в договоре и доводим объект до
              результата.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-xl border border-paper/15 text-paper/70 transition-colors hover:border-[#8fa3ff] hover:text-[#8fa3ff]"
              >
                <WhatsApp className="h-[18px] w-[18px]" />
              </a>
              <a
                href={site.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в Telegram"
                className="grid h-10 w-10 place-items-center rounded-xl border border-paper/15 text-paper/70 transition-colors hover:border-[#8fa3ff] hover:text-[#8fa3ff]"
              >
                <Telegram className="h-[18px] w-[18px]" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label={`Написать на почту ${site.email}`}
                className="grid h-10 w-10 place-items-center rounded-xl border border-paper/15 text-paper/70 transition-colors hover:border-[#8fa3ff] hover:text-[#8fa3ff]"
              >
                <Mail className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-paper/40">
              Разделы
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-paper/65 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-paper/40">
              Что делаем
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {workServices.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-paper/65 transition-colors hover:text-paper"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#calculator"
                  className="font-semibold text-[#8fa3ff] transition-colors hover:text-paper"
                >
                  Рассчитать смету →
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-paper/40">
              Контакты
            </p>
            <ul className="mt-4 space-y-3 text-sm text-paper/65">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-2.5 font-bold text-paper transition-colors hover:text-[#8fa3ff]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#8fa3ff]" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-paper"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#8fa3ff]" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8fa3ff]" />
                <span>{site.address}</span>
              </li>
              <li className="text-paper/50">{site.hoursShort}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs leading-relaxed text-paper/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Ремонт-бюро «Ровно». ИП Соколов А. В.</p>
          <p className="max-w-md md:text-center">
            Информация на сайте не является публичной офертой. Цены указаны
            ориентировочно и зависят от объёма работ.
          </p>
          <Link
            href="/privacy/"
            className="shrink-0 text-paper/55 underline-offset-4 transition-colors hover:text-paper hover:underline"
          >
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}
