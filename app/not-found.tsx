import Link from "next/link";

export const metadata = { title: "Страница не найдена" };

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="text-primary-400 font-bold text-xl">404</p>
      <h1 className="my-4 text-3xl font-bold text-white">
        Страница не найдена
      </h1>
      <p>Проверьте адрес или выберите раздел сайта.</p>
      <div className="flex gap-6 mt-8 text-primary-400 underline underline-offset-4">
        <Link href="/">На главную</Link>
        <Link href="/blog">В блог</Link>
      </div>
    </main>
  );
}
