import { ArrowUpRight, MapPin } from "@/components/icons";
import { site } from "@/lib/site";

const horizontalRoads = [-20, 40, 96, 152, 208, 264, 320, 378];
const verticalRoads = [
  -80, -10, 58, 126, 194, 262, 330, 398, 466, 534, 602, 670, 738, 806,
  874,
];

export function MapCard() {
  return (
    <a
      href={site.mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Открыть адрес ремонт-бюро «Ровно» на Яндекс Картах"
      className="group relative mt-3 block h-[260px] overflow-hidden rounded-[20px] border border-line-dark bg-ink-2 sm:h-[280px]"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 800 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <rect width="800" height="360" fill="#1b1f26" />

        <g transform="rotate(-16 400 180)">
          <rect
            x="610"
            y="-30"
            width="150"
            height="105"
            rx="10"
            fill="#232b3a"
          />
          <path
            d="M-60 40 C 110 10, 250 95, 420 55 S 700 5, 880 60 L 880 -60 L -60 -60 Z"
            fill="#20242d"
          />

          {horizontalRoads.map((y, index) => (
            <line
              key={`h-${y}`}
              x1="-120"
              x2="920"
              y1={y}
              y2={y}
              stroke={index % 3 === 1 ? "#39414f" : "#282d37"}
              strokeWidth={index % 3 === 1 ? 12 : 4}
            />
          ))}
          {verticalRoads.map((x, index) => (
            <line
              key={`v-${x}`}
              x1={x}
              x2={x}
              y1="-140"
              y2="500"
              stroke={index % 4 === 2 ? "#39414f" : "#282d37"}
              strokeWidth={index % 4 === 2 ? 12 : 4}
            />
          ))}

          <text
            x="296"
            y="140"
            fill="#7f8ca3"
            fontSize="11"
            letterSpacing="2.4"
            fontFamily="Arial, sans-serif"
          >
            НИЖНЯЯ СЫРОМЯТНИЧЕСКАЯ
          </text>
          <text
            x="140"
            y="238"
            fill="#6b778d"
            fontSize="10"
            letterSpacing="2.2"
            fontFamily="Arial, sans-serif"
          >
            КУРСКИЙ ВОКЗАЛ
          </text>
          <text
            x="650"
            y="12"
            fill="#6f8199"
            fontSize="10"
            letterSpacing="2.2"
            fontFamily="Arial, sans-serif"
          >
            АРТПЛЕЙ
          </text>
        </g>

        <path
          d="M26 342 C 150 322, 214 268, 320 258 S 466 214, 552 156"
          fill="none"
          stroke="#8fa3ff"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="1 11"
        />
        <circle cx="26" cy="342" r="6" fill="#f2f1ed" opacity="0.75" />

        <circle cx="552" cy="156" r="34" fill="#2b4be0" opacity="0.28" />
        <circle cx="552" cy="156" r="21" fill="#2b4be0" opacity="0.45" />
        <circle cx="552" cy="156" r="13" fill="#f2f1ed" />
        <circle cx="552" cy="156" r="4.5" fill="#2b4be0" />
      </svg>

      <span className="absolute left-4 top-4 rounded-lg border border-line-dark bg-ink/75 px-3 py-1.5 text-[11px] font-semibold text-paper/85 backdrop-blur-sm">
        м. «Курская» · 7 минут
      </span>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink via-ink/85 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-paper/50">
            <MapPin className="h-3.5 w-3.5 text-[#8fa3ff]" />
            Мы на карте
          </p>
          <p className="mt-1.5 text-[15px] font-bold text-paper">
            ул. Нижняя Сыромятническая, 10, стр. 4
          </p>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cobalt text-white transition-transform group-hover:scale-110">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
    </a>
  );
}
