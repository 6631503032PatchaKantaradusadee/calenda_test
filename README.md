# 📅 ปฏิทินกิจกรรม (Calendar App)

เว็บแอพพลิเคชันปฏิทินที่สร้างด้วย React และ Vite สำหรับจัดการกิจกรรมประจำวัน

## ✨ ฟีเจอร์หลัก

- 📅 แสดงปฏิทินรายเดือนพร้อมการนำทางระหว่างเดือน
- ➕ เพิ่มกิจกรรมใหม่โดยคลิกที่วันที่
- 🗑️ ลบกิจกรรมโดยคลิกที่กิจกรรมที่ต้องการลบ
- ⏰ กำหนดเวลาสำหรับกิจกรรม
- 📱 รองรับการใช้งานบนมือถือ (Responsive Design)
- 🎨 ออกแบบ UI ที่สวยงามและใช้งานง่าย
- 🌐 รองรับภาษาไทย

## 🚀 วิธีเริ่มต้นใช้งาน

### ข้อกำหนดระบบ

- Node.js เวอร์ชัน 20.19+ หรือ 22.12+
- npm หรือ yarn

### การติดตั้ง

1. Clone โปรเจกต์หรือดาวน์โหลดซอร์สโค้ด
2. เปิด Terminal และไปยังโฟลเดอร์โปรเจกต์
3. ติดตั้ง dependencies:
   ```bash
   npm install
   ```

### การรันโปรเจกต์

1. รันคำสั่งเพื่อเริ่ม development server:
   ```bash
   npm run dev
   ```

2. เปิดเบราว์เซอร์และไปที่ `http://localhost:5173`

### การ Build สำหรับ Production

```bash
npm run build
```

## 🎯 วิธีการใช้งาน

1. **การดูปฏิทิน**: ปฏิทินจะแสดงเดือนปัจจุบัน
2. **การนำทาง**: ใช้ปุ่มลูกศรซ้าย/ขวาเพื่อเปลี่ยนเดือน
3. **เพิ่มกิจกรรม**: คลิกที่วันที่ที่ต้องการเพิ่มกิจกรรม
4. **กรอกข้อมูล**: ใส่ชื่อกิจกรรมและเวลา (ถ้าต้องการ)
5. **ลบกิจกรรม**: คลิกที่กิจกรรมที่ต้องการลบ

## 🛠️ เทคโนโลยีที่ใช้

- **React** - JavaScript library สำหรับสร้าง UI
- **Vite** - Build tool ที่รวดเร็วสำหรับพัฒนา web applications
- **CSS3** - สำหรับการจัดแต่ง UI
- **JavaScript (ES6+)** - ภาษาโปรแกรมหลัก

## 📂 โครงสร้างโปรเจกต์

```
src/
├── components/
│   ├── Calendar.jsx     # Component หลักของปฏิทิน
│   └── Calendar.css     # Styles สำหรับปฏิทิน
├── App.jsx              # Component หลักของแอพ
├── App.css              # Styles หลักของแอพ
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## 🎨 การปรับแต่ง

### เปลี่ยนสีธีม
แก้ไขไฟล์ `src/components/Calendar.css` และ `src/App.css` เพื่อเปลี่ยนสีและสไตล์

### เพิ่มฟีเจอร์ใหม่
- เพิ่มการบันทึกข้อมูลลง localStorage
- เพิ่มการซิงค์ข้อมูลกับ API
- เพิ่มการแจ้งเตือน
- เพิ่มการ import/export ข้อมูล

## 🤝 การพัฒนาต่อ

หากต้องการพัฒนาฟีเจอร์เพิ่มเติม สามารถ:

1. Fork โปรเจกต์
2. สร้าง feature branch
3. Commit การเปลี่ยนแปลง
4. Push ไปยัง branch
5. สร้าง Pull Request

## 📝 License

โปรเจกต์นี้เป็น open source และสามารถใช้งานได้อย่างอิสระ

## 🐛 รายงานปัญหา

หากพบปัญหาหรือมีข้อเสนอแนะ กรุณาสร้าง issue ในโปรเจกต์นี้

---

สร้างด้วย ❤️ โดยใช้ React และ Vite+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
