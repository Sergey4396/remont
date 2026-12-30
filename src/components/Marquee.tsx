import { marqueeItems } from "@/lib/site";

export function Marquee() {
  return (
    <section
      aria-label="Виды работ"
      className="overflow-hidden bg-cobalt py-3.5 text-white sm:py-4"
    >
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className="marquee-list"
              aria-hidden={copy === 1 ? true : undefined}
            >
              {marqueeItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center whitespace-nowrap font-display text-[14px] font-bold uppercase tracking-[0.06em] sm:text-[16px]"
                >
                  <span>{item}</span>
                  <span
                    aria-hidden
                    className="mx-6 h-1.5 w-1.5 rounded-full bg-white/70"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
