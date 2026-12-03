import Link from "next/link";

// Rendered for unknown pages inside a language, e.g. /th/xyz
export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-6 py-32 text-center">
      <p className="text-6xl font-bold text-brand-600">404</p>
      <p className="mt-4 text-lg text-stone-600">Page not found · ไม่พบหน้าที่คุณค้นหา · 找不到该页面</p>
      <Link href="/" className="mt-8 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700">
        OneChinese
      </Link>
    </section>
  );
}
