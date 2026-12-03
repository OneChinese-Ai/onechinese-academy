import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 | OneChinese",
};

// Shown for any URL that doesn't exist (GitHub Pages serves this as 404.html).
export default function GlobalNotFound() {
  return (
    <html lang="th">
      <body className="flex min-h-screen items-center justify-center px-6 text-center">
        <main>
          <p className="text-7xl font-bold text-brand-600">404</p>
          <p className="mt-4 text-lg text-stone-600">ไม่พบหน้าที่คุณค้นหา · Page not found · 找不到该页面</p>
          {/* Plain link: "/" is public/index.html (language redirect), not a Next.js page */}
          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`}
            className="mt-8 inline-block rounded-full bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700"
          >
            OneChinese
          </a>
        </main>
      </body>
    </html>
  );
}
