import { inkStyle, photos, photoStyle, type Photo } from "./photos";

/**
 * Header of an inner page: the title on the left over the picture's own dark tone,
 * the picture itself on the right (behind the text on phones).
 */
export function PageHeader({ title, subtitle, photo = photos.pavilion }: { title: string; subtitle?: string; photo?: Photo }) {
  return (
    <section className="grain relative isolate overflow-hidden text-ivory" style={{ backgroundColor: photo.ink }}>
      <div
        aria-hidden
        className="card-photo absolute inset-0 -z-20 lg:left-[36%] lg:[mask-image:linear-gradient(to_right,transparent,black_40%)]"
        style={photoStyle(photo)}
      />
      <div aria-hidden className="page-header-shade absolute inset-0 -z-10" style={inkStyle(photo)} />
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="max-w-2xl">
          <span className="eyebrow">OneChinese</span>
          <h1 className="text-gold-foil mt-5 pb-2 text-[2rem] leading-tight font-semibold tracking-tight sm:text-6xl">{title}</h1>
          {subtitle && <p className="mt-4 max-w-xl text-lg leading-relaxed text-ivory/75">{subtitle}</p>}
        </div>
      </div>
      <div className="rule-gold" />
    </section>
  );
}
