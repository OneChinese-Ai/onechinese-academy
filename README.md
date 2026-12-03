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
- `/private-lessons` เรียนตัวต่อตัว (บริการหลัก) + ค่าเรียน + จองเรียน
- `/group-classes` คลาสกลุ่ม (กำลังเตรียมเปิด ให้ผู้สนใจแจ้งทางอีเมล)
- `/apps` แอปของ OneChinese (Lingxi, 椰子大亨)
- `/about` เกี่ยวกับเรา + ผู้สอน + ติดต่อ

## ⚠️ สิ่งที่ต้องแก้ก่อนเปิดใช้งานจริง

ข้อมูลทั้งหมดอยู่ใน **`src/content/site.ts`** (ทุกบรรทัดที่มี `TODO`):

1. **ผู้สอน**: ชื่อและรูป (วางรูปไว้ในโฟลเดอร์ `public/`)
2. **ระบบจอง**: ลิงก์ Cal.com ใน `bookingUrl` (ถ้ายังว่าง หน้าเว็บจะให้ติดต่อทางอีเมลแทน)
3. **ราคา**: ทดลองเรียนและราคาต่อชั่วโมง
4. **อีเมล**: ถ้ามี LINE หรือ Facebook ในอนาคต ให้ใส่ลิงก์ แล้วระบบจะแสดงช่องทางนั้นเอง
5. **แอป**: ลิงก์แอป (ตอนนี้ใส่ lingxi.onechinese.app และ tycoon.onechinese.app แล้ว) (ถ้าไม่มีลิงก์ จะแสดงว่า "เร็วๆ นี้")
6. ข้อความแนะนำผู้สอนอยู่ที่ `teacherBio` ใน `src/i18n/dictionaries/*.ts`
7. เมื่อแก้ครบแล้ว ตั้ง `showDraftNotice: false` เพื่อซ่อนแถบสีเหลือง

### เพิ่มแอปใหม่
ใน `site.ts` ส่วน `apps` ให้คัดลอกข้อมูลแอปหนึ่งก้อน `{ ... }` แล้วแก้ชื่อ ไอคอน ลิงก์ และคำอธิบาย 3 ภาษา

### ตั้งค่าระบบจอง (Cal.com)
1. สมัครฟรีที่ [cal.com](https://cal.com) แล้วเชื่อมกับ Google Calendar
2. สร้าง Event Type เช่น "ทดลองเรียน 30 นาที" และตั้งเวลาว่างที่รับสอน
3. คัดลอกลิงก์ (เช่น `https://cal.com/ชื่อของคุณ/trial`) มาใส่ใน `bookingUrl`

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
└── i18n/                ตั้งค่าภาษาและไฟล์แปล
public/index.html        หน้า / ที่พาผู้ชมไปยังภาษาที่ตรงกับเบราว์เซอร์
```

## รันบนเครื่อง

ต้องมี Node.js 20 ขึ้นไป

```bash
npm install
npm run dev      # เปิด http://localhost:3000
npm run build    # ทดสอบ build ก่อน deploy
```

## Deploy (GitHub Pages)

ระบบจะ build เว็บเป็นไฟล์ static (`output: "export"`) แล้ว deploy ขึ้น GitHub Pages เองทุกครั้งที่ push ขึ้น `main` ผ่าน `.github/workflows/deploy.yml`

**ตั้งค่าครั้งแรก**
1. ไปที่ repo → **Settings → Pages**
2. ตรง **Source** เลือก **GitHub Actions**
3. ไปที่แท็บ **Actions** เลือก "Deploy to GitHub Pages" แล้วกด **Run workflow** (หรือ push ขึ้น `main` อีกครั้ง)
4. ระหว่างที่ยังไม่ได้ผูกโดเมน เว็บจะอยู่ที่ `https://onechinese-ai.github.io/onechinese-academy/`

**ผูกโดเมน onechinese.app**
1. ไปที่ **Settings → Pages → Custom domain** ใส่ `onechinese.app` แล้วกด Save
   - ถ้ามี repo อื่นใช้โดเมนนี้อยู่ (เช่น onechinese-city) ต้องลบโดเมนออกจาก repo นั้นก่อน
2. ตั้ง DNS ที่ผู้ให้บริการโดเมนตาม[คู่มือ GitHub](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site)
3. กด Run workflow อีกครั้ง เพื่อ build เว็บใหม่โดยไม่มี `/onechinese-academy` ในลิงก์
4. เปิด **Enforce HTTPS**

**ข้อจำกัดของ static export:** ใช้ Proxy, Server Actions และ API routes ไม่ได้ ถ้าวันหน้าจะทำระบบล็อกอินกลาง ให้ย้ายไปใช้ Vercel หรือบริการที่มี server แล้วลบ `output: "export"` ออก

## แผนในอนาคต (ยังไม่ได้ทำ)

- **ระบบล็อกอินกลางและ Premium:** ผู้เรียนล็อกอินครั้งเดียวที่ onechinese.app แล้วใช้ได้ทุกแอปที่อยู่ใต้ `*.onechinese.app`
  - ผู้เรียนตัวต่อตัวจะได้สิทธิ์ Premium ทุกแอปจากครู โดยรหัสมีวันหมดอายุและใช้ได้หนึ่งบัญชีต่อหนึ่งรหัส
  - อาจขาย Premium แอปแยกสำหรับคนที่ไม่ได้เรียนตัวต่อตัว
- **แอป** อยู่คนละ repo กับเว็บนี้ (เขียนด้วย HTML/CSS/JavaScript)
  - Lingxi → `lingxi.onechinese.app`
  - 椰子大亨 → `tycoon.onechinese.app`
- คลาสกลุ่ม และคอร์สวิดีโอ (ถ้ามี)
