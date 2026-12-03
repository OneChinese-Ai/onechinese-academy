import type { Locale } from "@/i18n/config";

/**
 * ข้อมูลหลักของเว็บไซต์ — แก้ไขค่าตรงนี้ได้เลย
 * บรรทัดที่มี TODO คือข้อมูลตัวอย่าง ต้องเปลี่ยนเป็นข้อมูลจริงก่อนเปิดใช้งาน
 */
export const site = {
  name: "OneChinese",
  url: "https://onechinese.app",

  /** แสดงแถบ "ข้อมูลตัวอย่าง" ด้านบนเว็บ — เปลี่ยนเป็น false เมื่อใส่ข้อมูลจริงครบแล้ว */
  showDraftNotice: true,

  /** ข้อมูลผู้สอน (เจ้าของสถาบัน) */
  teacher: {
    name: "ชื่อผู้สอน", // TODO: ใส่ชื่อจริง
    photo: "", // TODO: ใส่รูปไว้ใน public/ แล้วใส่ path เช่น "/teacher.jpg" (ว่างไว้ = แสดงตัวอักษร 中 แทน)
  },

  /**
   * ระบบจองเรียน — ลิงก์หน้าจองของ Cal.com (เช่น "https://cal.com/onechinese/trial")
   * ว่างไว้ = แสดงข้อความ "ระบบจองกำลังจะเปิด" และให้ติดต่อทางอีเมลแทน
   */
  bookingUrl: "", // TODO

  /** ราคาเรียนตัวต่อตัว (บาท) — TODO: ใส่ราคาจริง */
  privateLesson: {
    trialPrice: 0, // 0 = ทดลองเรียนฟรี
    trialMinutes: 30,
    pricePerHour: 600,
  },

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
