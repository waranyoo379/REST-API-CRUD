# REST API ใบงานที่ 2 (NestJS)

ทรัพยากร: `books` (ตัวอย่างในใบงาน) และโจทย์ 6.1–6.3 คือ `equipments`, `menus`, `bookings`
ข้อมูลอยู่ในหน่วยความจำ รีสตาร์ตแล้วกลับเป็นชุดเดิม

## วิธีรัน
```bash
npm install
npm run start:dev      # http://localhost:3000
```
ต้องใช้ Node.js 20 ขึ้นไป เปลี่ยนพอร์ตได้ด้วย `PORT=4000 npm run start:dev`

## ใช้กับ Bruno
1. Bruno → Open Collection → เลือกโฟลเดอร์ `bruno/`
2. เลือก Environment `local` (มุมขวาบน)
3. กด Run ที่โฟลเดอร์ใดก็ได้ ทุกคำขอมี assert รหัสสถานะไว้แล้ว

ถ้าสร้างคำขอเอง **ต้องมี `/v1`** เช่น `http://localhost:3000/v1/books`
การเรียก `http://localhost:3000/books` จะได้ 404 ตามที่ใบงานกำหนด (หัวข้อ 4.3)
ส่วน `http://localhost:3000/` ตอบ 200 ไว้เช็กว่าเซิร์ฟเวอร์ทำงานอยู่

## เส้นทาง (ทุกทรัพยากรเหมือนกัน)
| เมท็อด | เส้นทาง | สำเร็จ |
|---|---|---|
| GET | /v1/{resource}?page=&limit=&ตัวกรอง | 200 `{data, meta}` |
| GET | /v1/{resource}/search?q= | 200 `{data}` |
| GET | /v1/{resource}/:id | 200 |
| POST | /v1/{resource} | 201 |
| PATCH | /v1/{resource}/:id | 200 |
| DELETE | /v1/{resource}/:id | 204 |

ตัวกรอง: books `category` · equipments `type`,`status` · menus `shop`,`maxPrice` · bookings `room`,`date`
ข้อผิดพลาดทุกเส้นทางมี `statusCode` และ `message` (400, 404 และ 409 เมื่อห้องประชุมถูกจองซ้อนเวลา)

ไฟล์ `http/*.http` ใช้กับส่วนขยาย REST Client ใน VS Code
