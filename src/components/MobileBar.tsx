import { ArrowRight, Phone } from "@/components/icons";
import { site } from "@/lib/site";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-dark bg-ink/95 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-lg gap-2.5">
        <a
          href={site.phoneHref}
          className="btn btn-outline-light flex-1 px-4 py-3.5 text-sm"
        >
          <Phone className="h-[17px] w-[17px]" />
          Позвонить
        </a>
        <a href="#calculator" className="btn btn-cobalt flex-[1.15] px-4 py-3.5 text-sm">
          Рассчитать смету
          <ArrowRight className="h-[17px] w-[17px]" />
        </a>
      </div>
    </div>
  );
}
