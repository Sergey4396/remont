"use client";

import { useId, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "@/components/icons";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

type LeadFormProps = {
  initialComment?: string;
  onDone?: () => void;
};

type FieldErrors = Partial<Record<"name" | "phone" | "consent" | "form", string>>;

type Summary = {
  id: string;
  name: string;
  phone: string;
  comment: string;
};

/** Маска телефона: +7 (999) 123-45-67 */
export function formatPhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
  if (!digits.startsWith("7")) digits = `7${digits}`;
  digits = digits.slice(0, 11);

  const rest = digits.slice(1);
  let out = "+7";
  if (rest.length > 0) out += ` (${rest.slice(0, 3)}`;
  if (rest.length >= 3) out += ")";
  if (rest.length > 3) out += ` ${rest.slice(3, 6)}`;
  if (rest.length > 6) out += `-${rest.slice(6, 8)}`;
  if (rest.length > 8) out += `-${rest.slice(8, 10)}`;
  return out;
}

async function sendLead(payload: Record<string, unknown>) {
  const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error(`Lead endpoint responded with ${response.status}`);
    }
    return;
  }

  // Демо-режим: без endpoint заявка сохраняется в localStorage браузера.
  await new Promise((resolve) => setTimeout(resolve, 650));
  try {
    const key = "rovno:demo-leads";
    const previous = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown[];
    previous.unshift(payload);
    localStorage.setItem(key, JSON.stringify(previous.slice(0, 20)));
  } catch {
    // localStorage может быть недоступен — для демо это не критично.
  }
}

export function LeadForm({ initialComment = "", onDone }: LeadFormProps) {
  const uid = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState(initialComment);
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [summary, setSummary] = useState<Summary | null>(null);

  function clearError(field: keyof FieldErrors) {
    setErrors((prev) => {
      if (!prev[field] && !prev.form) return prev;
      const next = { ...prev };
      delete next[field];
      delete next.form;
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const next: FieldErrors = {};
    const trimmedName = name.trim();
    if (trimmedName.length < 2 || !/[A-Za-zА-Яа-яЁё]/.test(trimmedName)) {
      next.name = "Укажите имя — как к вам обращаться";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length !== 11 || !digits.startsWith("7")) {
      next.phone = "Введите телефон полностью: +7 (___) ___-__-__";
    }
    if (!consent) {
      next.consent = "Нужно согласие на обработку персональных данных";
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      const targetId = next.name
        ? `${uid}-name`
        : next.phone
          ? `${uid}-phone`
          : `${uid}-consent`;
      document.getElementById(targetId)?.focus();
      return;
    }

    setStatus("sending");
    setErrors({});

    const id = `R-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      id,
      createdAt: new Date().toISOString(),
      name: trimmedName,
      phone: `+${digits}`,
      comment: comment.trim(),
      source: "Сайт «Ровно»",
    };

    try {
      if (!company) {
        await sendLead(payload);
      }
      setSummary({
        id,
        name: trimmedName,
        phone: `+${digits}`,
        comment: comment.trim(),
      });
      setStatus("success");
    } catch {
      setStatus("error");
      setErrors({
        form: "Не удалось отправить заявку. Позвоните нам — так быстрее.",
      });
    }
  }

  function reset() {
    setName("");
    setPhone("");
    setComment(initialComment);
    setConsent(false);
    setCompany("");
    setErrors({});
    setSummary(null);
    setStatus("idle");
  }

  if (status === "success" && summary) {
    return (
      <div className="panel-in" role="status" aria-live="polite">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-cobalt text-white">
          <Check className="h-7 w-7" />
        </div>
        <h3 className="h-display mt-5 text-[32px] sm:text-[38px]">
          Заявка принята!
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/65">
          Спасибо, {summary.name}! Прораб перезвонит на номер{" "}
          {formatPhone(summary.phone)} в течение 15 минут в рабочее время,
          чтобы согласовать удобное время бесплатного замера.
        </p>

        <dl className="mt-6 space-y-2.5 rounded-2xl border border-line-light bg-paper p-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-ink/50">Номер заявки</dt>
            <dd className="font-semibold">{summary.id}</dd>
          </div>
          {summary.comment && (
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-ink/50">Комментарий</dt>
              <dd className="text-right font-semibold">{summary.comment}</dd>
            </div>
          )}
        </dl>

        <p className="mt-4 text-[13px] leading-relaxed text-ink/50">
          Если удобнее в мессенджере — напишите нам в{" "}
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink underline decoration-cobalt decoration-2 underline-offset-4"
          >
            WhatsApp
          </a>{" "}
          или{" "}
          <a
            href={site.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink underline decoration-cobalt decoration-2 underline-offset-4"
          >
            Telegram
          </a>
          .
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {onDone ? (
            <button type="button" className="btn btn-ink" onClick={onDone}>
              Готово
            </button>
          ) : null}
          <button
            type="button"
            className="btn btn-outline-ink"
            onClick={reset}
          >
            Отправить ещё одну заявку
          </button>
        </div>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="field-label">
            Ваше имя
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Например, Алексей"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              clearError("name");
            }}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            className="field"
            required
          />
          {errors.name && (
            <p id={`${uid}-name-error`} className="field-error">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className="field-label">
            Телефон
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 (___) ___-__-__"
            value={phone}
            onChange={(event) => {
              setPhone(formatPhone(event.target.value));
              clearError("phone");
            }}
            aria-invalid={errors.phone ? "true" : undefined}
            aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
            className="field"
            required
          />
          {errors.phone && (
            <p id={`${uid}-phone-error`} className="field-error">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-comment`} className="field-label">
          Комментарий{" "}
          <span className="font-normal text-ink/40">— необязательно</span>
        </label>
        <textarea
          id={`${uid}-comment`}
          name="comment"
          rows={3}
          placeholder="Адрес объекта, площадь, что хотите сделать"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          className="field resize-none"
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-company`}>Компания</label>
        <input
          id={`${uid}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor={`${uid}-consent`}
          className="flex cursor-pointer items-start gap-3 text-[13px] leading-snug text-ink/60"
        >
          <input
            id={`${uid}-consent`}
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(event) => {
              setConsent(event.target.checked);
              clearError("consent");
            }}
            aria-invalid={errors.consent ? "true" : undefined}
            aria-describedby={
              errors.consent ? `${uid}-consent-error` : undefined
            }
            className="mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer"
          />
          <span>
            Соглашаюсь с{" "}
            <Link
              href="/privacy/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline decoration-line-light underline-offset-2 hover:decoration-ink"
            >
              политикой конфиденциальности
            </Link>{" "}
            и обработкой персональных данных
          </span>
        </label>
        {errors.consent && (
          <p id={`${uid}-consent-error`} className="field-error">
            {errors.consent}
          </p>
        )}
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-[#e5b7af] bg-[#fdf1ee] px-4 py-3 text-sm text-[#8f2610]"
        >
          <span className="mt-0.5 shrink-0">
            <Phone className="h-4 w-4" />
          </span>
          <span>
            Не удалось отправить заявку. Позвоните нам:{" "}
            <a
              href={site.phoneHref}
              className="font-bold underline underline-offset-2"
            >
              {site.phone}
            </a>{" "}
            или попробуйте ещё раз.
          </span>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={sending}
          className="btn btn-cobalt w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        >
          {sending ? (
            "Отправляем…"
          ) : (
            <>
              Вызвать замерщика
              <ArrowRight className="h-[18px] w-[18px]" />
            </>
          )}
        </button>
        <p className="text-xs leading-relaxed text-ink/50">
          Бесплатный замер и смета. Перезвоним в течение 15 минут в рабочее
          время
        </p>
      </div>
    </form>
  );
}
