import Link from "next/link";

// Rendered for unknown pages inside a language, e.g. /th/xyz
export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-32 text-center">
        <p className="font-display text-8xl font-semibold text-brand-600">404</p>
        <div className="rule-gold mt-6 w-40" />
        <p className="mt-6 text-lg text-stone-600">Page not found · ไม่พบหน้าที่คุณค้นหา · 找不到该页面</p>
        <Link href="/" className="btn-brand mt-10">
          OneChinese
        </Link>
      </div>
    </section>
  );
}
