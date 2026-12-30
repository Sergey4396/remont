import Link from "next/link";

export function Logo({
  inverted = true,
  className = "",
  onClick,
}: {
  inverted?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const tileLight = inverted ? "bg-paper" : "bg-ink";
  const tileDark = inverted ? "bg-ink" : "bg-paper";

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Ремонт-бюро «Ровно» — на главную"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span
        className={`grid h-9 w-9 shrink-0 grid-cols-2 gap-[3px] p-[3px] transition-transform duration-300 group-hover:rotate-90 ${tileLight}`}
      >
        <span className="bg-cobalt" />
        <span className={tileDark} />
        <span className={tileDark} />
        <span className="bg-cobalt" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[25px] font-extrabold uppercase leading-none tracking-[-0.04em] ${
            inverted ? "text-paper" : "text-ink"
          }`}
        >
          Ровно
        </span>
        <span
          className={`mt-1.5 text-[8px] font-bold uppercase tracking-[0.28em] ${
            inverted ? "text-paper/50" : "text-ink/50"
          }`}
        >
          ремонт-бюро
        </span>
      </span>
    </Link>
  );
}
