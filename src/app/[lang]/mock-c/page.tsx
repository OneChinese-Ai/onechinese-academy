// MOCKUP C — "สนุกและเป็นมิตร" : bright, playful, rounded, hanzi tiles
const tiles = [
  ["你", "nǐ", "bg-brand-100 text-brand-700 -rotate-6"],
  ["好", "hǎo", "bg-amber-100 text-amber-700 rotate-3"],
  ["学", "xué", "bg-emerald-100 text-emerald-700 rotate-6"],
  ["中", "zhōng", "bg-sky-100 text-sky-700 -rotate-3"],
  ["文", "wén", "bg-violet-100 text-violet-700 rotate-2"],
];

export default function MockC() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 text-center">
        <div className="flex justify-center gap-3 sm:gap-5">
          {tiles.map(([h, p, c]) => (
            <div key={h} className={`grid size-16 place-items-center rounded-2xl shadow-sm sm:size-24 ${c}`}>
              <div>
                <div className="text-3xl font-bold sm:text-5xl">{h}</div>
                <div className="text-[10px] sm:text-xs">{p}</div>
              </div>
            </div>
          ))}
        </div>
        <h1 className="mx-auto mt-12 max-w-3xl text-4xl leading-tight font-bold tracking-tight sm:text-6xl">
          เรียนจีนแบบ<span className="relative whitespace-nowrap text-brand-600"> ตัวต่อตัว
            <svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full" fill="none"><path d="M2 9c50-6 140-8 196-2" stroke="#f4b942" strokeWidth="4" strokeLinecap="round"/></svg>
          </span>
          <br />สนุก เข้าใจง่าย ใช้ได้จริง
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-stone-600">
          เรียนกับผู้ก่อตั้ง OneChinese บทเรียนออกแบบตามจังหวะของคุณ พร้อมแอปช่วยท่องศัพท์
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a className="rounded-2xl bg-brand-600 px-8 py-4 font-semibold text-white shadow-[0_6px_0_#a50d26]">จองทดลองเรียนฟรี 🎉</a>
          <a className="rounded-2xl border-2 border-stone-200 px-8 py-4 font-semibold shadow-[0_6px_0_#e7e5e4]">ดูแอปของเรา</a>
        </div>
      </section>

      {/* Bento */}
      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-20 md:grid-cols-4 md:grid-rows-2">
        <div className="rounded-3xl bg-brand-600 p-8 text-white md:col-span-2 md:row-span-2">
          <div className="text-5xl">👩‍🏫</div>
          <h3 className="mt-6 text-2xl font-bold">เรียนตัวต่อตัว</h3>
          <p className="mt-2 text-brand-100">คาบเรียนออกแบบสำหรับคุณคนเดียว เลือกเวลาเองได้ อธิบายเป็นภาษาไทย</p>
          <a className="mt-8 inline-block rounded-xl bg-white px-5 py-2.5 font-semibold text-brand-700">ดูราคา →</a>
        </div>
        <div className="rounded-3xl bg-amber-50 p-6 md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-xl bg-brand-600 text-xl font-bold text-white">灵</span>
            <div><h3 className="font-bold">Lingxi</h3><p className="text-sm text-stone-600">แอปท่องศัพท์ HSK</p></div>
          </div>
        </div>
        <div className="rounded-3xl bg-emerald-50 p-6">
          <div className="text-3xl">🥥</div>
          <h3 className="mt-2 font-bold">椰子大亨</h3>
          <p className="text-sm text-stone-600">เกมธุรกิจมะพร้าว</p>
        </div>
        <div className="rounded-3xl bg-sky-50 p-6">
          <div className="text-3xl">👥</div>
          <h3 className="mt-2 font-bold">คลาสกลุ่ม</h3>
          <p className="text-sm text-stone-600">เร็วๆ นี้</p>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-stone-50 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-bold">3 ขั้นตอนง่ายๆ</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[["📅", "เลือกเวลา"], ["💬", "คุยเป้าหมาย"], ["🚀", "เริ่มเรียน"]].map(([e, t], i) => (
              <div key={t} className="rounded-3xl bg-white p-8 text-center shadow-sm">
                <div className="text-4xl">{e}</div>
                <div className="mt-4 text-sm font-semibold text-brand-600">ขั้นที่ {i + 1}</div>
                <h3 className="mt-1 text-lg font-bold">{t}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
