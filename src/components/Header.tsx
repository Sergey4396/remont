"use client";

import { useEffect, useState } from "react";
import { useBooking } from "@/components/BookingProvider";
import { Logo } from "@/components/Logo";
import {
  ArrowRight,
  Close,
  Menu,
  Phone,
  Telegram,
  WhatsApp,
} from "@/components/icons";
import { nav, site } from "@/lib/site";

export function Header() {
  const { openModal } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  function handleCall() {
    setMenuOpen(false);
    openModal();
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
          scrolled || menuOpen
            ? "border-b border-line-dark bg-ink/92 shadow-[0_18px_50px_-28px_rgba(0,0,0,0.7)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="wrap flex h-20 items-center justify-between gap-5">
          <Logo onClick={() => setMenuOpen(false)} />

          <nav
            aria-label="Основная навигация"
            className="hidden items-center gap-4 lg:flex xl:gap-7"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] font-medium text-paper/65 transition-colors hover:text-paper"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 text-[15px] font-bold text-paper transition-colors hover:text-[#8fa3ff] xl:inline-flex"
              aria-label={`Позвонить: ${site.phone}`}
            >
              <Phone className="h-[17px] w-[17px] text-[#8fa3ff]" />
              {site.phone}
            </a>

            <a
              href={site.phoneHref}
              className="grid h-10 w-10 place-items-center rounded-xl border border-line-dark text-paper transition-colors hover:border-paper/50 xl:hidden"
              aria-label={`Позвонить: ${site.phone}`}
            >
              <Phone className="h-[18px] w-[18px]" />
            </a>

            <button
              type="button"
              onClick={handleCall}
              className="btn btn-cobalt btn-sm hidden sm:inline-flex"
            >
              Замер бесплатно
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-xl border border-line-dark text-paper transition-colors hover:border-paper/50 lg:hidden"
            >
              {menuOpen ? (
                <Close className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Мобильное меню */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`blueprint-grid fixed inset-0 z-[45] overflow-y-auto bg-ink text-paper transition-all duration-300 lg:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="relative flex min-h-full flex-col px-5 pb-8 pt-[92px] sm:px-8">
          <nav aria-label="Мобильная навигация" className="flex flex-col">
            {nav.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? undefined : -1}
                className="group flex items-baseline justify-between gap-4 border-b border-line-dark py-3 transition-colors hover:text-[#8fa3ff]"
              >
                <span className="font-display text-[24px] font-bold uppercase leading-none sm:text-[32px]">
                  {item.label}
                </span>
                <span className="font-display text-[12px] font-bold text-[#8fa3ff]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? undefined : -1}
              className="btn btn-outline-light py-3.5 text-sm"
            >
              <WhatsApp className="h-[18px] w-[18px]" />
              WhatsApp
            </a>
            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? undefined : -1}
              className="btn btn-outline-light py-3.5 text-sm"
            >
              <Telegram className="h-[18px] w-[18px]" />
              Telegram
            </a>
          </div>

          <div className="mt-2.5 grid gap-2.5">
            <button
              type="button"
              onClick={handleCall}
              tabIndex={menuOpen ? undefined : -1}
              className="btn btn-cobalt w-full"
            >
              Вызвать замерщика
              <ArrowRight className="h-[18px] w-[18px]" />
            </button>
            <a
              href={site.phoneHref}
              tabIndex={menuOpen ? undefined : -1}
              className="btn btn-outline-light w-full"
            >
              <Phone className="h-[18px] w-[18px]" />
              {site.phone}
            </a>
          </div>

          <div className="mt-auto pt-7 text-sm leading-relaxed text-paper/55">
            <p>{site.address}</p>
            <p className="mt-1">{site.hoursShort}</p>
          </div>
        </div>
      </div>
    </>
  );
}
