import Link from "next/link";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="blueprint-grid relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink px-5 text-center text-paper">
      <div className="relative">
        <p className="h-display text-[26vw] leading-none text-paper/10 sm:text-[200px]">
          404
        </p>
        <h1 className="h-display mt-2 text-4xl sm:text-6xl">
          Такой страницы нет
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-paper/65">
          Возможно, ссылка устарела или в адресе опечатка. Вернитесь на
          главную — там услуги, калькулятор сметы и проекты.
        </p>
        <Link href="/" className="btn btn-cobalt mt-8">
          На главную
        </Link>
        <p className="mt-5 text-sm text-paper/55">
          Или позвоните:{" "}
          <a
            href={site.phoneHref}
            className="font-bold text-paper underline decoration-cobalt decoration-2 underline-offset-4"
          >
            {site.phone}
          </a>
        </p>
      </div>
    </main>
  );
}
