"use client";

import { useState, type ReactNode } from "react";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Check, Clock, Phone } from "@/components/icons";
import {
  areaPresets,
  bathroomOptions,
  bathroomPrice,
  calcAddons,
  calcTypes,
  site,
  type CalcAddonId,
  type CalcTypeId,
} from "@/lib/site";

function formatPrice(value: number) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function plural(count: number, forms: [string, string, string]) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return forms[1];
  return forms[2];
}

function StepTitle({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-md bg-cobalt px-1.5 font-display text-[12px] font-bold text-white">
        {number}
      </span>
      <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-paper/75">
        {children}
      </h3>
    </div>
  );
}

const INITIAL_ADDONS: Set<CalcAddonId> = new Set<CalcAddonId>([
  "electrics",
  "leveling",
  "cleaning",
]);

export function Calculator() {
  const { openModal } = useBooking();
  const [typeId, setTypeId] = useState<CalcTypeId>("capital");
  const [area, setArea] = useState(54);
  const [bathrooms, setBathrooms] = useState(1);
  const [addons, setAddons] = useState<Set<CalcAddonId>>(
    () => new Set(INITIAL_ADDONS),
  );

  function toggleAddon(id: CalcAddonId) {
    setAddons((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const type = calcTypes.find((item) => item.id === typeId) ?? calcTypes[1];
  const perM2Addons = calcAddons.filter(
    (item) => addons.has(item.id) && item.perM2 > 0,
  );
  const flatAddons = calcAddons.filter(
    (item) => addons.has(item.id) && item.flat > 0,
  );

  const perM2Total =
    type.rate + perM2Addons.reduce((sum, item) => sum + item.perM2, 0);
  const areaCost = area * perM2Total;
  const flatTotal = flatAddons.reduce((sum, item) => sum + item.flat, 0);
  const bathsCost = bathrooms * bathroomPrice;
  const rawTotal = areaCost + flatTotal + bathsCost;

  const min = Math.round(rawTotal / 1000) * 1000;
  const max = Math.round((rawTotal * 1.08) / 1000) * 1000;
  const perM2 = Math.round(min / area);
  const designOn = addons.has("design");
  const weeks = Math.max(
    type.minWeeks,
    Math.ceil(area / type.m2PerWeek) + (designOn ? 3 : 0) + (bathrooms - 1),
  );

  const addonLabels = calcAddons
    .filter((item) => addons.has(item.id))
    .map((item) => item.label)
    .join(", ");

  const prefill = `Ремонт: ${type.label}, ${area} м², санузлов: ${bathrooms}. Доп.: ${
    addonLabels || "нет"
  }. Предварительный расчёт: от ${formatPrice(min)} ₽, срок ≈ ${weeks} ${plural(
    weeks,
    ["неделя", "недели", "недель"],
  )}.`;

  return (
    <section
      id="calculator"
      className="relative overflow-hidden bg-ink py-20 text-paper sm:py-28"
    >
      <div
        aria-hidden
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-cobalt/25 blur-[140px]"
      />

      <div className="wrap relative">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-3xl">
            <p className="eyebrow text-paper/55">Калькулятор сметы</p>
            <h2 className="h-display mt-5 text-[clamp(2.1rem,4.3vw,3.7rem)]">
              Узнайте стоимость ремонта{" "}
              <span className="text-[#8fa3ff]">за минуту</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-paper/65 lg:text-right">
            Выберите тип ремонта, площадь и дополнительные работы. Покажем
            ориентир по цене и сроку — точную смету прораб составит после
            замера.
          </p>
        </div>

        <div
          className="mt-11 grid grid-cols-1 gap-8 rounded-[24px] border border-line-dark bg-ink-2/80 p-5 backdrop-blur sm:p-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:p-10"
          data-reveal
        >
          <div className="min-w-0 space-y-7">
            {/* 01 Тип ремонта */}
            <div>
              <StepTitle number="01">Тип ремонта</StepTitle>
              <div
                role="group"
                aria-label="Тип ремонта"
                className="mt-3.5 grid gap-2.5 sm:grid-cols-3"
              >
                {calcTypes.map((item) => {
                  const active = item.id === typeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTypeId(item.id)}
                      className={`rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                        active
                          ? "border-cobalt bg-cobalt text-white"
                          : "border-line-dark bg-paper/[0.04] text-paper hover:border-paper/35 hover:bg-paper/[0.07]"
                      }`}
                    >
                      <span className="block text-sm font-bold">
                        {item.label}
                      </span>
                      <span
                        className={`mt-1 block text-xs leading-snug ${
                          active ? "text-white/75" : "text-paper/55"
                        }`}
                      >
                        {item.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 02 Площадь */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <StepTitle number="02">Площадь квартиры</StepTitle>
                <span className="font-display text-[22px] font-bold leading-none text-[#8fa3ff]">
                  {area} м²
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={200}
                step={1}
                value={area}
                onChange={(event) => setArea(Number(event.target.value))}
                aria-label="Площадь квартиры, квадратные метры"
                className="mt-4 h-2 w-full cursor-pointer accent-cobalt"
              />
              <div
                role="group"
                aria-label="Быстрый выбор площади"
                className="mt-4 flex flex-wrap gap-2"
              >
                {areaPresets.map((preset) => {
                  const active = area === preset.area;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setArea(preset.area)}
                      className={`rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                        active
                          ? "border-paper bg-paper text-ink"
                          : "border-line-dark text-paper/70 hover:border-paper/40 hover:text-paper"
                      }`}
                    >
                      {preset.label} · {preset.area} м²
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 03 Санузлы */}
            <div>
              <StepTitle number="03">
                Санузлы под ключ · {formatPrice(bathroomPrice)} ₽ за один
              </StepTitle>
              <div
                role="group"
                aria-label="Количество санузлов"
                className="mt-3.5 grid grid-cols-3 gap-2.5"
              >
                {bathroomOptions.map((option) => {
                  const active = option === bathrooms;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBathrooms(option)}
                      className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors ${
                        active
                          ? "border-cobalt bg-cobalt text-white"
                          : "border-line-dark bg-paper/[0.04] text-paper hover:border-paper/35"
                      }`}
                    >
                      {option} {plural(option, ["санузел", "санузла", "санузлов"])}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 04 Дополнительно */}
            <div>
              <StepTitle number="04">Дополнительно</StepTitle>
              <div
                role="group"
                aria-label="Дополнительные работы"
                className="mt-3.5 grid gap-2.5 sm:grid-cols-2"
              >
                {calcAddons.map((item) => {
                  const active = addons.has(item.id);
                  const priceHint =
                    item.perM2 > 0
                      ? `+${formatPrice(item.perM2)} ₽/м²`
                      : `+${formatPrice(item.flat)} ₽`;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleAddon(item.id)}
                      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
                        active
                          ? "border-cobalt/80 bg-cobalt/15"
                          : "border-line-dark bg-paper/[0.03] hover:border-paper/30"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-md border transition-colors ${
                          active
                            ? "border-cobalt bg-cobalt text-white"
                            : "border-paper/25 text-transparent"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-snug text-paper">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-snug text-paper/50">
                          {item.note}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 whitespace-nowrap text-xs font-bold ${
                          active ? "text-[#8fa3ff]" : "text-paper/55"
                        }`}
                      >
                        {priceHint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="flex h-full min-w-0 flex-col rounded-[20px] bg-paper p-6 text-ink sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/45">
              Предварительная смета
            </p>
            <p className="mt-4 font-display text-[40px] font-bold leading-none sm:text-[52px]">
              от {formatPrice(min)} ₽
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/60">
              Ориентир: {formatPrice(min)}–{formatPrice(max)} ₽ ·{" "}
              <strong className="font-bold text-ink">
                ≈ {formatPrice(perM2)} ₽/м²
              </strong>
            </p>

            <div className="mt-3 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-bold text-ink">
              <Clock className="h-4 w-4 text-cobalt" />
              Срок: ≈ {weeks} {plural(weeks, ["неделя", "недели", "недель"])}
            </div>

            <ul className="mt-5 space-y-2.5 border-t border-line-light pt-5 text-sm">
              <li className="flex items-start justify-between gap-4">
                <span className="text-ink/65">
                  {type.label} ремонт: {area} м² × {formatPrice(type.rate)} ₽
                </span>
                <span className="shrink-0 font-semibold">
                  {formatPrice(area * type.rate)} ₽
                </span>
              </li>
              {perM2Addons.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-4"
                >
                  <span className="text-ink/65">
                    {item.label}: {area} м² × {formatPrice(item.perM2)} ₽
                  </span>
                  <span className="shrink-0 font-semibold">
                    {formatPrice(area * item.perM2)} ₽
                  </span>
                </li>
              ))}
              {flatAddons.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-4"
                >
                  <span className="text-ink/65">{item.label}</span>
                  <span className="shrink-0 font-semibold">
                    {formatPrice(item.flat)} ₽
                  </span>
                </li>
              ))}
              <li className="flex items-start justify-between gap-4">
                <span className="text-ink/65">
                  Санузлы под ключ × {bathrooms}
                </span>
                <span className="shrink-0 font-semibold">
                  {formatPrice(bathsCost)} ₽
                </span>
              </li>
            </ul>

            <div className="mt-5 rounded-xl bg-white/75 px-4 py-3.5 text-xs leading-relaxed text-ink/55">
              В смету входят работы и черновые материалы. Чистовые материалы и
              мебель согласуем отдельно. Расчёт ориентировочный — точная смета
              после бесплатного замера.
            </div>

            <div className="mt-auto pt-6">
              <button
                type="button"
                onClick={() => openModal(prefill)}
                className="btn btn-cobalt w-full"
              >
                Получить точную смету
                <ArrowRight className="h-[18px] w-[18px]" />
              </button>
              <a
                href={site.phoneHref}
                className="mt-3.5 flex items-center justify-center gap-2 text-sm font-semibold text-ink/65 transition-colors hover:text-ink"
              >
                <Phone className="h-4 w-4 text-cobalt" />
                Или позвоните: {site.phone}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
