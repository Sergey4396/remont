import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ArrowRight, Mail, Phone } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description:
    "Политика обработки персональных данных пользователей сайта ремонт-бюро «Ровно».",
  alternates: { canonical: "/privacy/" },
};

const sections = [
  {
    title: "1. Общие положения",
    paragraphs: [
      "Настоящая Политика определяет порядок обработки и защиты персональных данных пользователей сайта ремонт-бюро «Ровно» (далее — Сайт) и разработана в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных».",
      "Оператор персональных данных — индивидуальный предприниматель, осуществляющий деятельность под наименованием «Ремонт-бюро „Ровно“», адрес: 105120, г. Москва, ул. Нижняя Сыромятническая, 10, стр. 4 (далее — Оператор).",
      "Используя Сайт и отправляя заявку через формы обратной связи, пользователь подтверждает согласие с условиями настоящей Политики.",
    ],
  },
  {
    title: "2. Какие данные мы обрабатываем",
    paragraphs: [
      "Данные, которые пользователь указывает сам: имя, номер телефона, адрес объекта, площадь квартиры, комментарий к заявке.",
      "Обезличенные технические данные, которые передаёт браузер: IP-адрес, сведения о браузере и устройстве, файлы cookie, данные о посещённых страницах. Они используются только для корректной работы Сайта и статистики.",
    ],
  },
  {
    title: "3. Цели обработки",
    paragraphs: [
      "Обработка заявки, обратный звонок, согласование времени бесплатного замера, подготовка сметы и консультирование по услугам ремонта.",
      "Улучшение работы Сайта и качества сервиса. Мы не используем контактные данные для рассылок без отдельного согласия пользователя.",
    ],
  },
  {
    title: "4. Правовые основания",
    paragraphs: [
      "Согласие пользователя на обработку персональных данных, выраженное при отправке формы на Сайте, а также необходимость подготовки и заключения договора об оказании услуг.",
    ],
  },
  {
    title: "5. Хранение и защита",
    paragraphs: [
      "Персональные данные хранятся не дольше, чем это необходимо для целей обработки, либо до отзыва согласия пользователем. Оператор принимает необходимые организационные и технические меры для защиты данных от неправомерного доступа, изменения, раскрытия или уничтожения.",
      "Передача данных третьим лицам не осуществляется, за исключением случаев, прямо предусмотренных законодательством Российской Федерации.",
    ],
  },
  {
    title: "6. Файлы cookie",
    paragraphs: [
      "Сайт может использовать файлы cookie, чтобы запоминать пользовательские предпочтения и собирать обезличенную статистику. Пользователь может отключить cookie в настройках браузера — при этом отдельные функции Сайта могут работать некорректно.",
    ],
  },
  {
    title: "7. Права пользователя",
    paragraphs: [
      "Пользователь вправе запросить информацию об обработке своих данных, потребовать их уточнения, блокирования или удаления, а также отозвать согласие на обработку. Для этого достаточно направить обращение на электронную почту Оператора.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-paper">
      <header className="bg-ink text-paper">
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <Logo />
          <div className="flex items-center gap-4">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 text-sm font-bold text-paper transition-colors hover:text-[#8fa3ff] sm:inline-flex"
            >
              <Phone className="h-4 w-4 text-[#8fa3ff]" />
              {site.phone}
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-paper/20 px-4 py-2.5 text-[13px] font-semibold text-paper/85 transition-colors hover:border-paper/60 hover:text-paper"
            >
              <ArrowRight className="h-4 w-4 rotate-180" />
              На сайт
            </Link>
          </div>
        </div>
      </header>

      <main className="wrap max-w-3xl py-14 sm:py-20">
        <p className="eyebrow text-ink/55">Документы</p>
        <h1 className="h-display mt-5 text-[clamp(2.1rem,4.8vw,3.5rem)]">
          Политика <span className="text-cobalt">конфиденциальности</span>
        </h1>
        <p className="mt-4 text-sm text-ink/50">
          Редакция от 1 декабря 2026 года
        </p>

        <div className="mt-10 space-y-9">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="h-display text-[24px] leading-tight text-ink">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="mt-3 text-[15px] leading-relaxed text-ink/70"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <section>
            <h2 className="h-display text-[24px] leading-tight text-ink">
              8. Контакты
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
              По вопросам обработки персональных данных и отзыва согласия
              свяжитесь с нами:
            </p>
            <div className="mt-6 rounded-[20px] border border-line-light bg-white p-6">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2.5 whitespace-nowrap font-display text-[25px] font-bold leading-none text-ink transition-colors hover:text-cobalt"
              >
                <Phone className="h-5 w-5 text-cobalt" />
                {site.phone}
              </a>
              <p className="mt-4 flex items-center gap-2.5 text-[15px] text-ink/65">
                <Mail className="h-4 w-4 text-cobalt" />
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-ink underline decoration-line-light underline-offset-4 hover:decoration-cobalt"
                >
                  {site.email}
                </a>
              </p>
              <p className="mt-3 text-[15px] text-ink/65">{site.address}</p>
            </div>
          </section>
        </div>

        <Link href="/" className="btn btn-cobalt mt-10">
          <ArrowRight className="h-4 w-4 rotate-180" />
          Вернуться на главную
        </Link>
      </main>
    </div>
  );
}
