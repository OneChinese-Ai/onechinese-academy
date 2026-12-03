// MOCKUP A — "ครูของคุณ" : warm, teacher-first, trust-focused
export default function MockA() {
  return (
    <div className="bg-[#fbf7f2]">
      {/* Hero: split with teacher photo */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="font-medium text-brand-600">สวัสดี 你好 👋</p>
          <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
            เรียนภาษาจีนตัวต่อตัว
            <br />
            กับ<span className="text-brand-600">ครูที่เข้าใจคนไทย</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-600">
            ไม่ต้องกลัวพูดผิด ไม่ต้องเรียนตามหลักสูตรที่ไม่ใช่ของคุณ ทุกคาบออกแบบจากเป้าหมายของคุณเอง
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a className="rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/25">จองทดลองเรียนฟรี</a>
            <span className="text-sm text-stone-500">30 นาที · ไม่มีค่าใช้จ่าย</span>
          </div>
          <div className="mt-10 flex gap-8 border-t border-stone-200 pt-6">
            {[["1:1", "เรียนตัวต่อตัว"], ["TH", "อธิบายเป็นไทย"], ["Online", "เรียนจากที่ไหนก็ได้"]].map(([a, b]) => (
              <div key={a}>
                <div className="text-2xl font-bold">{a}</div>
                <div className="text-sm text-stone-500">{b}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rotate-3 rounded-[2.5rem] bg-brand-100" />
          <div className="relative grid aspect-[4/5] place-items-center rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-900 text-white shadow-2xl">
            <div className="text-center">
              <div className="text-8xl">👩‍🏫</div>
              <div className="mt-4 text-sm opacity-80">[ รูปผู้สอน ]</div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-4 shadow-xl">
            <div className="text-sm font-semibold">ชื่อผู้สอน</div>
            <div className="text-xs text-stone-500">ผู้ก่อตั้ง OneChinese</div>
          </div>
          <div className="absolute -top-4 -right-4 rounded-2xl bg-white px-4 py-3 text-2xl shadow-xl">加油!</div>
        </div>
      </section>

      {/* Pain points */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold">เคยเป็นแบบนี้ไหม?</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[["😵", "ท่องศัพท์เยอะ แต่พูดไม่ออก"], ["🎵", "วรรณยุกต์จีนสับสนไปหมด"], ["⏰", "เรียนกลุ่มแล้วตามไม่ทัน"]].map(([e, t]) => (
              <div key={t} className="rounded-3xl bg-[#fbf7f2] p-8 text-center">
                <div className="text-5xl">{e}</div>
                <p className="mt-4 text-lg font-medium">{t}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-lg text-stone-600">
            การเรียนตัวต่อตัวช่วยแก้ตรงจุด <span className="font-semibold text-brand-600">เพราะทั้งคาบเป็นของคุณคนเดียว</span>
          </p>
        </div>
      </section>

      {/* Testimonial */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <div className="text-6xl text-brand-200">“</div>
        <p className="-mt-6 text-2xl leading-relaxed font-medium">
          จากที่พูดจีนไม่ได้เลย ตอนนี้คุยกับซัพพลายเออร์ได้เองแล้ว
        </p>
        <p className="mt-6 text-stone-500">— ชื่อผู้เรียน, เจ้าของธุรกิจ <span className="text-xs">(ตัวอย่างรีวิว)</span></p>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 rounded-[2rem] bg-ink px-8 py-14 text-center text-white md:flex-row md:text-left">
          <div className="flex-1">
            <h2 className="text-3xl font-bold">เริ่มคาบแรกกันเลย</h2>
            <p className="mt-2 text-stone-300">คุยเรื่องเป้าหมาย ประเมินระดับ และวางแผนให้คุณ ฟรี</p>
          </div>
          <a className="rounded-full bg-brand-600 px-8 py-4 font-semibold">จองทดลองเรียน →</a>
        </div>
      </section>
    </div>
  );
}
