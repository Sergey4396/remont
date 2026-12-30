"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { Close } from "@/components/icons";
import { LeadForm } from "@/components/LeadForm";

type BookingContextValue = {
  openModal: (comment?: string) => void;
  closeModal: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking должен использоваться внутри BookingProvider");
  }
  return context;
}

function ModalShell({
  initialComment,
  onClose,
}: {
  initialComment?: string;
  onClose: () => void;
}) {
  const titleId = useId();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const card = cardRef.current;
    const firstField = card?.querySelector<HTMLElement>(
      'input:not([type="hidden"]):not([tabindex="-1"]), textarea',
    );
    (firstField ?? card)?.focus({ preventScroll: true });

    return () => {
      previous?.focus?.({ preventScroll: true });
    };
  }, []);

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;
    const card = cardRef.current;
    if (!card) return;

    const focusable = Array.from(
      card.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([type="hidden"]):not([tabindex="-1"]), textarea, [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.offsetParent !== null);

    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[100] flex items-end justify-center overflow-y-auto bg-ink/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className="modal-card relative max-h-[93svh] w-full max-w-[620px] overflow-y-auto rounded-t-[24px] bg-paper p-6 text-ink shadow-[0_40px_120px_-20px_rgba(0,0,0,0.65)] outline-none sm:rounded-[24px] sm:p-8"
      >
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="eyebrow text-ink/55">Бесплатный замер</p>
            <h2
              id={titleId}
              className="h-display mt-4 text-[32px] leading-[1.02] sm:text-[40px]"
            >
              Вызвать замерщика
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/60">
              Приедем в удобное время, сделаем замеры и составим подробную
              смету. Это бесплатно и ни к чему не обязывает.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line-light text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <Close className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6">
          <LeadForm
            key={initialComment ?? "default"}
            initialComment={initialComment}
            onDone={onClose}
          />
        </div>
      </div>
    </div>
  );
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<{ comment?: string } | null>(null);

  const openModal = useCallback((comment?: string) => {
    setModal({ comment });
  }, []);

  const closeModal = useCallback(() => {
    setModal(null);
  }, []);

  useEffect(() => {
    if (!modal) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modal, closeModal]);

  return (
    <BookingContext.Provider value={{ openModal, closeModal }}>
      {children}
      {modal && (
        <ModalShell initialComment={modal.comment} onClose={closeModal} />
      )}
    </BookingContext.Provider>
  );
}
