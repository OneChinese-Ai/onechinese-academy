import type { Locale } from "@/i18n/config";

/**
 * ข้อมูลหลักของเว็บไซต์ — แก้ไขค่าตรงนี้ได้เลย
 * บรรทัดที่มี TODO คือข้อมูลตัวอย่าง ต้องเปลี่ยนเป็นข้อมูลจริงก่อนเปิดใช้งาน
 */
export const site = {
  name: "OneChinese",
  url: "https://onechinese.app",

  /** แสดงแถบ "ข้อมูลตัวอย่าง" ด้านบนเว็บ — เปลี่ยนเป็น false เมื่อใส่ข้อมูลจริงครบแล้ว */
  showDraftNotice: false,

  /** ข้อมูลผู้สอน (เจ้าของสถาบัน) */
  teacher: {
    name: "", // TODO: ใส่ชื่อจริง (ว่างไว้ = แสดงคำว่า "ครูผู้ก่อตั้ง OneChinese" แทน)
    photo: "", // TODO: ใส่รูปไว้ใน public/ แล้วใส่ path เช่น "/teacher.jpg" (ว่างไว้ = แสดงภาพห้องเรียนในกรอบโค้งแทน)
  },

  /**
   * ระบบจองเรียน (หน้า "เรียนตัวต่อตัว")
   * เวลาทั้งหมดเป็นเวลาไทย (UTC+7)
   */
  booking: {
    /**
     * URL ของ Google Apps Script (ดูวิธีตั้งค่าใน apps-script/README.md)
     * ว่างไว้ = ยังเลือกคอร์ส เวลา และสแกนจ่ายได้ แต่ส่งข้อมูลการจองทางอีเมลแทน
     */
    apiUrl: "https://script.google.com/macros/s/AKfycbwTLNyBy4etlXNfOz12NsGzPDaiKWMu1ZGrZHU3aJVvuO80fURB2LOqaXt75LwqcnO6TA/exec",
    /** แพ็กเกจ: จ่ายราคาเหมา ได้จำนวนชั่วโมงตามนี้ (ใช้ได้ทุกคอร์ส) */
    package: { hours: 10, price: 5500 },
    /** คอร์สที่ระบบ Google (Code.gs เวอร์ชันที่ใช้อยู่) รู้จัก — คอร์สอื่นจะส่งในชื่อ hsk แต่บันทึกชื่อและยอดจริงไว้ */
    backendCourseIds: ["hsk", "business", "travel", "daily"],
    /** ข้อมูลใน QR พร้อมเพย์ของคุณ (อ่านจาก QR ของ K PLUS) — เว็บจะใส่ยอดเงินให้อัตโนมัติ */
    promptpayPayload: "00020101021129390016A000000677010111031500499901052432953037645802TH6304999A",
    /** ชื่อบัญชีที่ผู้เรียนจะเห็นตอนโอน */
    accountName: "นาย ธนาทัศน์ สุขชื่น",
    /** ช่วงวันที่เปิดให้จอง (ปี-เดือน-วัน) */
    openFrom: "2026-09-01",
    openTo: "2027-01-31",
    /** เวลาที่รับสอน [เริ่ม, จบ] เป็นชั่วโมง — คาบละ 1 ชั่วโมง คาบสุดท้ายจบตามเวลาจบ */
    weekdayHours: [13, 21] as [number, number], // จันทร์–ศุกร์ 13:00–21:00 (คาบสุดท้าย 20:00–21:00)
    weekendHours: [8, 21] as [number, number], // เสาร์–อาทิตย์ 08:00–21:00 (คาบสุดท้าย 20:00–21:00)
    /** ต้องจองล่วงหน้าอย่างน้อยกี่ชั่วโมง */
    minNoticeHours: 12,
    /** true = จองวันที่ผ่านมาแล้วได้ (สำหรับนักเรียนที่ค้างชั่วโมงเรียน/ค้างชำระ) */
    allowPastDates: true,
  },

  /** คอร์สเรียนตัวต่อตัว — ราคาเป็นบาทต่อชั่วโมง */
  courses: [
    {
      id: "hsk",
      price: 600,
      name: { th: "HSK 1–4 (3.0) ออนไลน์", en: "HSK 1–4 (3.0) Online", zh: "HSK 1–4（3.0）在线课" },
      desc: {
        th: "เตรียมสอบ HSK ระดับ 1–4 ตามหลักสูตรใหม่ 3.0",
        en: "HSK levels 1–4 exam preparation, new 3.0 syllabus",
        zh: "HSK 1–4 级备考，新版 3.0 大纲",
      },
    },
    {
      id: "hsk2",
      price: 500,
      name: { th: "HSK 1–4 (2.0) ออนไลน์", en: "HSK 1–4 (2.0) Online", zh: "HSK 1–4（2.0）在线课" },
      desc: {
        th: "เตรียมสอบ HSK ระดับ 1–4 ตามหลักสูตรเดิม 2.0",
        en: "HSK levels 1–4 exam preparation, 2.0 syllabus",
        zh: "HSK 1–4 级备考，2.0 版大纲",
      },
    },
    {
      id: "business",
      price: 600,
      name: { th: "ภาษาจีนธุรกิจ", en: "Business Chinese", zh: "商务中文" },
      desc: {
        th: "เจรจา ติดต่อลูกค้า และศัพท์ที่ใช้ในการทำงาน",
        en: "Negotiation, client communication and workplace vocabulary",
        zh: "商务谈判、客户沟通和职场词汇",
      },
    },
    {
      id: "travel",
      price: 600,
      name: { th: "ภาษาจีนเพื่อการท่องเที่ยว", en: "Chinese for Traveling", zh: "旅游中文" },
      desc: {
        th: "ถามทาง สั่งอาหาร ซื้อของ และเอาตัวรอดในจีน",
        en: "Directions, ordering food, shopping and getting around in China",
        zh: "问路、点餐、购物，在中国轻松出行",
      },
    },
    {
      id: "daily",
      price: 600,
      name: { th: "ภาษาจีนในชีวิตประจำวัน", en: "Daily Chinese", zh: "日常中文" },
      desc: {
        th: "สนทนาเรื่องทั่วไปในชีวิตประจำวันอย่างเป็นธรรมชาติ",
        en: "Natural conversation for everyday situations",
        zh: "自然流利的日常会话",
      },
    },
  ] satisfies Course[],

  /** ช่องทางติดต่อ — ใส่ "" เพื่อซ่อนช่องทางนั้น */
  contact: {
    email: "hello@onechinese.app", // TODO
    lineId: "", // อนาคต เช่น "@onechinese"
    lineUrl: "",
    facebookUrl: "",
  },

  /**
   * แอปของ OneChinese — เพิ่มแอปใหม่โดยคัดลอกหนึ่งก้อน {...} แล้วแก้ข้อมูล
   * links: ใส่ "" ถ้ายังไม่มี (ถ้าไม่มีลิงก์เลยจะแสดงว่า "เร็วๆ นี้")
   */
  apps: [
    {
      id: "lingxi",
      name: "Lingxi",
      icon: "灵",
      color: "bg-brand-600",
      links: { ios: "", android: "", web: "https://lingxi.onechinese.app" },
      text: {
        th: { tagline: "แอปท่องศัพท์ HSK", desc: "ฝึกจำคำศัพท์ภาษาจีนตามระดับ HSK ทีละนิดทุกวัน" },
        en: { tagline: "HSK vocabulary app", desc: "Build your Chinese vocabulary level by level, a little every day." },
        zh: { tagline: "HSK 词汇学习应用", desc: "按 HSK 等级每天积累中文词汇。" },
      },
    },
    {
      id: "beike",
      name: "备课",
      icon: "备",
      color: "bg-gold-600",
      links: { ios: "", android: "", web: "https://teach.onechinese.app" },
      text: {
        th: { tagline: "เครื่องมือเตรียมสอนสำหรับครูภาษาจีน", desc: "เครื่องมือทำสไลด์ ใบงาน และแผนการสอน สำหรับครูสอนภาษาจีน" },
        en: { tagline: "Lesson prep for Chinese teachers", desc: "A tool for Chinese teachers to make slides, worksheets and lesson plans." },
        zh: { tagline: "中文老师的备课工具", desc: "帮中文老师制作课件、练习单和教案的工具。" },
      },
    },
    {
      id: "coconut-tycoon",
      name: "椰子大亨",
      icon: "🥥",
      color: "bg-emerald-600",
      links: { ios: "", android: "", web: "https://tycoon.onechinese.app" },
      text: {
        th: { tagline: "เกมสำหรับคนทำธุรกิจส่งออกมะพร้าว", desc: "เกมสำหรับผู้ประกอบการและคนที่ทำธุรกิจส่งออกมะพร้าว" },
        en: { tagline: "A game for coconut exporters", desc: "A game for entrepreneurs and people working in the coconut export business." },
        zh: { tagline: "椰子出口从业者的游戏", desc: "为从事椰子出口业务的创业者和从业人员打造的游戏。" },
      },
    },
  ] satisfies AppInfo[],
};

export type AppInfo = {
  id: string;
  name: string;
  /** ตัวอักษรหรืออีโมจิที่แสดงแทนไอคอน */
  icon: string;
  /** สีพื้นหลังไอคอน (Tailwind class) */
  color: string;
  links: { ios: string; android: string; web: string };
  text: Record<Locale, { tagline: string; desc: string }>;
};

export type Course = {
  id: string;
  price: number;
  name: Record<Locale, string>;
  desc: Record<Locale, string>;
};
