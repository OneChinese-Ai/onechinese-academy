# OneChinese — เว็บไซต์หลัก onechinese.app

เว็บไซต์ทางการของ OneChinese Academy สร้างด้วย [Next.js](https://nextjs.org) และ Tailwind CSS รองรับ 3 ภาษา

| ภาษา | URL |
| --- | --- |
| ไทย (ค่าเริ่มต้น) | `/th` |
| English | `/en` |
| 中文 | `/zh` |

ผู้เข้าชมที่เปิด `onechinese.app` จะถูกพาไปยังภาษาที่ตรงกับเบราว์เซอร์โดยอัตโนมัติ (ถ้าไม่ตรงภาษาไหนจะใช้ภาษาไทย) และเว็บจะจำภาษาที่ผู้ใช้เลือกไว้

## หน้าเว็บ

- `/` หน้าแรก
- `/courses` คอร์สเรียน (HSK 1–6)
- `/pricing` ราคาและแพ็กเกจ + คำถามที่พบบ่อย
- `/about` เกี่ยวกับเรา + ติดต่อเรา

## ⚠️ สิ่งที่ต้องแก้ก่อนเปิดใช้งานจริง

ข้อมูลต่อไปนี้ยังเป็นข้อมูลตัวอย่าง:

1. **`src/content/site.ts`** — อีเมล, LINE, Facebook, ราคา, จำนวนบทเรียน/คำศัพท์, ลิงก์ปุ่ม "เริ่มเรียนฟรี" (ทุกบรรทัดที่มี `TODO`)
2. **`src/i18n/dictionaries/`** — ข้อความทั้งหมดบนเว็บ (`th.ts`, `en.ts`, `zh.ts`)
3. เมื่อแก้ครบแล้ว ตั้ง `showDraftNotice: false` ใน `site.ts` เพื่อซ่อนแถบสีเหลือง "ข้อมูลตัวอย่าง"

## แก้ไขเนื้อหา

- **ข้อความ:** แก้ใน `src/i18n/dictionaries/th.ts` แล้วแก้ข้อความเดียวกันใน `en.ts` และ `zh.ts` (ถ้าลืมเพิ่มในภาษาใด ระบบจะแจ้ง error ตอน build)
- **สีแบรนด์:** แก้ใน `src/app/globals.css` ส่วน `@theme`
- **โลโก้:** `src/components/Logo.tsx`

## โครงสร้างโปรเจกต์

```
src/
├── app/[lang]/          หน้าเว็บ (layout, page, courses, pricing, about)
├── components/          Header, Footer, ตัวเลือกภาษา ฯลฯ
├── content/site.ts      ข้อมูลหลัก (ติดต่อ, ราคา)
├── i18n/                ตั้งค่าภาษาและไฟล์แปล
└── proxy.ts             เลือกภาษาอัตโนมัติ
```

## รันบนเครื่อง

ต้องมี Node.js 20 ขึ้นไป

```bash
npm install
npm run dev      # เปิด http://localhost:3000
npm run build    # ทดสอบ build ก่อน deploy
```

## Deploy ด้วย Vercel

1. เข้า [vercel.com](https://vercel.com) แล้วล็อกอินด้วย GitHub
2. กด **Add New → Project** แล้วเลือก repo `onechinese-academy` จากนั้นกด **Deploy** (ไม่ต้องตั้งค่าเพิ่ม)
3. ไปที่ **Settings → Domains** แล้วเพิ่ม `onechinese.app` จากนั้นตั้งค่า DNS ที่ผู้ให้บริการโดเมนตามที่ Vercel บอก
4. หลังจากนั้น ทุกครั้งที่ push ขึ้น branch `main` เว็บจะอัปเดตเองอัตโนมัติ
