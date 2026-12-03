// MOCKUP B — "หมึกจีน" : bold, dark, calligraphy-inspired, premium
export default function MockB() {
  return (
    <div className="bg-[#14110f] text-stone-100">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute top-1/2 right-[-4rem] -translate-y-1/2 font-serif text-[28rem] leading-none text-brand-600/15 select-none">
          学
        </div>
        <div className="relative mx-auto max-w-6xl px-6 py-28 lg:py-36">
          <div className="flex items-center gap-3 text-sm tracking-[0.3em] text-gold-400 uppercase">
            <span className="h-px w-10 bg-gold-400" /> OneChinese Academy
          </div>
          <h1 className="mt-8 max-w-3xl text-5xl leading-[1.1] font-bold tracking-tight sm:text-7xl">
            ภาษาจีน
            <br />
            <span className="text-brand-500">ที่ใช้ได้จริง</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-stone-400">
            เรียนตัวต่อตัวกับผู้ก่อตั้ง OneChinese บทเรียนออกแบบเฉพาะคุณ เพื่อการสนทนา สอบ HSK และธุรกิจ
          </p>
          <div className="mt-12 flex flex-wrap gap-4">
            <a className="bg-brand-600 px-8 py-4 font-semibold text-white">จองทดลองเรียน</a>
            <a className="border border-stone-600 px-8 py-4 font-semibold text-stone-200">ดูรายละเอียด</a>
          </div>
        </div>
      </section>

      {/* Numbered pillars */}
      <section className="border-t border-stone-800">
        <div className="mx-auto grid max-w-6xl md:grid-cols-3">
          {[
            ["一", "ตัวต่อตัว", "ทุกคาบเป็นของคุณคนเดียว ฝึกพูดได้เต็มที่"],
            ["二", "ตรงเป้าหมาย", "สนทนา HSK หรือธุรกิจ เลือกได้ตามที่ต้องการ"],
            ["三", "มีแอปช่วยฝึก", "ทบทวนคำศัพท์ด้วย Lingxi ระหว่างคาบเรียน"],
          ].map(([n, t, d]) => (
            <div key={n} className="border-stone-800 p-10 md:border-r md:last:border-r-0">
              <div className="font-serif text-5xl text-brand-500">{n}</div>
              <h3 className="mt-6 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-stone-400">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ecosystem */}
      <section className="bg-[#1c1815] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold">ระบบนิเวศ OneChinese</h2>
          <div className="mt-12 grid gap-px overflow-hidden bg-stone-800 md:grid-cols-3">
            {[
              ["เรียนตัวต่อตัว", "เปิดรับแล้ว", true],
              ["คลาสกลุ่ม", "เร็วๆ นี้", false],
              ["แอป Lingxi · 椰子大亨", "ใช้งานได้", true],
            ].map(([t, s, on]) => (
              <div key={t as string} className="bg-[#1c1815] p-8">
                <span className={`text-xs tracking-widest uppercase ${on ? "text-gold-400" : "text-stone-500"}`}>{s}</span>
                <h3 className="mt-3 text-xl font-semibold">{t}</h3>
                <div className="mt-8 text-brand-500">→</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-28 text-center">
        <div className="font-serif text-6xl text-gold-400">开始吧</div>
        <h2 className="mt-4 text-3xl font-bold">เริ่มต้นวันนี้</h2>
        <a className="mt-10 inline-block bg-brand-600 px-10 py-4 font-semibold text-white">จองทดลองเรียน</a>
      </section>
    </div>
  );
}
