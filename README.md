# ZURFRK — Footwear showcase

เว็บไซต์คอนเซปต์รองเท้าสำหรับแสดงผลงาน ปรับจากเว็บเดิมโดยใช้ Next.js App Router และ CSS ปกติ

## เริ่มใช้งาน (Node.js 20 ขึ้นไป)

```bash
npm ci
npm run dev
```

เปิด http://localhost:3000

## Production

```bash
npm run typecheck
npm run build
```

Next.js จะ export เว็บสถิติเข้าโฟลเดอร์ `out/` ที่สามารถ deploy ได้โดยไม่ต้องเชื่อม Database หรือ API

หลังแก้ไข `src/` หรือ `public/` ทุกครั้ง ต้องรัน `npm run build` ใหม่ก่อน deploy โฟลเดอร์ `out/` ทั้งชุด ห้ามนำไฟล์ CSS หรือ HTML จาก Build คนละรุ่นมาผสมกัน และหากปรับรูปหรือวิดีโอ ให้แก้ใน `public/` ไม่ใช่ใน `out/` เพราะ Build ครั้งถัดไปจะสร้าง `out/` ใหม่

ทดสอบผล Build ในเครื่องได้ด้วย `npx serve out` (หรือเปิดด้วย static HTTP server อื่นจากโฟลเดอร์ out)

## โครงสร้าง

- `src/app/page.tsx` — Hero, Collection, Features, Why, About, Style notes, FAQ, Footer
- `src/app/globals.css` — โทนสีม่วง, responsive, animation และ CSS coverflow
- `src/components/Product.tsx` — รูปและข้อมูลแกลเลอรีรองเท้า 12 ภาพในเครื่อง
- `src/components/Carousel.tsx` — CSS coverflow แบบกึ่งสามมิติและปุ่มควบคุม เล่นอัตโนมัติทุก 3 วินาทีเมื่อมองเห็น ปัดบนมือถือ หรือกดลูกศรบนคีย์บอร์ด
- `src/components/HeroMedia.tsx` — Hero และ Features ใช้ WebM จาก HTML โดยตรงด้วย muted autoplay พร้อม MP4 สำรองทั้งสองส่วน มี poster และปุ่มที่ปรากฏเฉพาะเมื่อโฟกัสด้วยคีย์บอร์ด
- `public/` — รูปและวิดีโอจากโปรเจกต์เดิมที่ใช้จริง

## หมายเหตุ

- Hero เต็ม viewport ข้อความอยู่ด้านขวาบน Desktop และด้านล่างบน Mobile เผยขึ้นหลัง 2 วินาที ไม่มีปุ่ม Shop Now หรือปุ่ม Play video ที่แสดงตามปกติ
- เนื้อหา Features, Why และ About นำแนวคิดและรูปจากต้นฉบับมาเรียบเรียงให้มีหน้าที่ต่างกัน ไม่ใช้ภาพ Hero ซ้ำใน About
- ส่วน Newsletter เปลี่ยนเป็น Style notes ที่ให้ข้อมูลจริงโดยไม่เก็บอีเมล และ FAQ ใช้ HTML details/summary
- ไม่ต้องใช้ DATABASE_URL, Prisma, NextAuth, Swiper, Lucide หรือ Tailwind; ไม่มีระบบซื้อขาย ราคา สต็อก หรือสถิติธุรกิจสมมติ
- ทั้งสองวิดีโอเล่นอัตโนมัติแบบปิดเสียง พร้อม MP4 สำรอง หากเบราว์เซอร์บล็อก autoplay จะยังเห็นภาพ poster และกด Tab เพื่อเข้าถึงปุ่มควบคุมวิดีโอได้
- ถ้าต้องการ social preview ที่มีรูป ให้ตั้ง `NEXT_PUBLIC_SITE_URL=https://โดเมนจริงของคุณ` ก่อน build

## การย้ายจากเวอร์ชันเก่า

แนะนำให้แตก ZIP ลงในโฟลเดอร์ใหม่แล้วรันก่อน ห้าม merge src หรือ public ทับโปรเจกต์เก่าโดยไม่ลบไฟล์เดิม เพราะ API, Prisma, Auth, shop, product detail และ components เก่าอาจค้างอยู่ หากใช้ Git repository เดิมให้สำรองไฟล์และเปลี่ยนชุด source/config ทั้งโปรเจกต์ โดยเก็บ .git/ ไว้
