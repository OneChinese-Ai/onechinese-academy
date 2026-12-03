/**
 * ข้อมูลหลักของเว็บไซต์ — แก้ไขค่าตรงนี้ได้เลย
 * ค่าที่มีเครื่องหมาย TODO เป็นข้อมูลตัวอย่าง ต้องเปลี่ยนเป็นข้อมูลจริงก่อนเปิดใช้งาน
 */
export const site = {
  name: "OneChinese",
  url: "https://onechinese.app",

  /** แสดงแถบ "ข้อมูลตัวอย่าง" ด้านบนเว็บ — เปลี่ยนเป็น false เมื่อใส่ข้อมูลจริงครบแล้ว */
  showDraftNotice: true,

  /** ลิงก์ของปุ่ม "เริ่มเรียนฟรี" (เช่น หน้าสมัครสมาชิก หรือลิงก์ดาวน์โหลดแอป) */
  signupUrl: "#", // TODO

  contact: {
    email: "hello@onechinese.app", // TODO
    lineId: "@onechinese", // TODO
    lineUrl: "https://line.me/R/ti/p/@onechinese", // TODO
    facebookUrl: "https://facebook.com/onechinese", // TODO
  },

  /** ราคาเป็นบาท (THB) — TODO: ใส่ราคาจริง */
  prices: {
    free: 0,
    monthly: 299,
    yearly: 2490,
  },

  /** จำนวนบทเรียน/คำศัพท์ต่อคอร์ส เรียงตาม HSK 1–6 — TODO: ใส่ตัวเลขจริง */
  courseStats: [
    { level: "beginner", lessons: 20, words: 150 },
    { level: "beginner", lessons: 20, words: 300 },
    { level: "intermediate", lessons: 25, words: 600 },
    { level: "intermediate", lessons: 30, words: 1200 },
    { level: "advanced", lessons: 35, words: 2500 },
    { level: "advanced", lessons: 40, words: 5000 },
  ],
} as const;
