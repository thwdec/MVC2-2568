const express = require('express');
const session = require('express-session');
const path = require('path');
const appRoutes = require('./routes/appRoutes'); // เรียกใช้เส้นทางที่เราสร้างไว้

const app = express();
const PORT = process.env.PORT || 3000;

// ==============================================
// ⚙️ 1. การตั้งค่า View Engine (EJS)
// ==============================================
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ==============================================
// 📦 2. Middleware (ตัวกลางจัดการข้อมูล)
// ==============================================

// จัดการไฟล์ Static (เช่น css, images) - สร้างโฟลเดอร์ public ไว้เผื่ออนาคต
app.use(express.static(path.join(__dirname, 'public')));

// อ่านข้อมูลจากฟอร์ม (POST request) **สำคัญมากสำหรับการ Login และ Submit Form**
app.use(express.urlencoded({ extended: true })); 
app.use(express.json());

// ==============================================
// 🔐 3. Session Management (ระบบจัดการการล็อคอิน)
// ==============================================
app.use(session({
    secret: 'my_secret_key_relief_fund_2024', // กุญแจลับสำหรับเข้ารหัส Session (ของจริงควรซ่อนใน .env)
    resave: false,              // ไม่ต้องบันทึกซ้ำถ้าไม่มีอะไรเปลี่ยน
    saveUninitialized: false,   // ไม่สร้าง Session จนกว่าจะมีข้อมูล (ประหยัดเมมโมรี่)
    cookie: { 
        secure: false,          // ถ้าขึ้น Production (HTTPS) ให้แก้เป็น true
        maxAge: 3600000         // อายุ Session (ตัวอย่าง: 1 ชั่วโมง)
    }
}));

// (Optional) Middleware สำหรับ Log ดูว่าใครเรียก URL อะไรบ้าง (ช่วย Debug)
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
    next();
});

// ==============================================
// 🚦 4. Routes (เส้นทางเดินรถ)
// ==============================================

// เรียกใช้ไฟล์ appRoutes.js ที่เรารวมทุกเส้นทางไว้แล้ว
app.use('/', appRoutes);

// จัดการกรณีพิมพ์ URL มั่ว (404 Not Found)
app.use((req, res) => {
    res.status(404).render('error', { message: 'ไม่พบหน้าที่คุณต้องการ (404 Not Found)' });
});

// ==============================================
// 🚀 5. Start Server
// ==============================================
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`🚀 Relief Fund System is running!`);
    console.log(`👉 Access: http://localhost:${PORT}`);
    console.log(`=========================================`);
});