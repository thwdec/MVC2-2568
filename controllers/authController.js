const authModel = require('../models/authModel');

// 1. แสดงหน้า Login
const showLoginPage = (req, res) => {
    // ส่ง error: null ไปด้วย เพื่อกัน EJS error ในครั้งแรก
    res.render('login', { error: null });
};

// 2. จัดการการ Login (Process)
const handleLogin = async (req, res) => {
    try {
        const { username, password } = req.body;

        // เรียก Model ให้ตรวจสอบ (Logic การเช็ค User/Pass อยู่ใน Model)
        const user = await authModel.authenticate(username, password);

        if (user) {
            // สำเร็จ: สร้าง Session
            req.session.user = user;
            
            // Redirect ไปที่ Route กลาง (เดี๋ยว reliefController จะตัดสินใจต่อเองว่าไปไหน)
            res.redirect('/dashboard');
        } else {
            // ล้มเหลว: กลับไปหน้าเดิมพร้อมแจ้งเตือน
            res.render('login', { error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).send("เกิดข้อผิดพลาดในระบบ Authentication");
    }
};

// 3. จัดการ Logout
const handleLogout = (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('connect.sid'); // ลบ Cookie
        res.redirect('/login');
    });
};

module.exports = { showLoginPage, handleLogin, handleLogout };