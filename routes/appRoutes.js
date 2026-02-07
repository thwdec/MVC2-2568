const express = require('express');
const router = express.Router();

// --- 1. Import Controllers (ผู้จัดการ) ---
const authController = require('../controllers/authController');
const reliefController = require('../controllers/reliefController');

// --- 2. Import Middleware (ด่านตรวจความปลอดภัย) ---
const { isLoggedIn, isStaff } = require('../middleware/authMiddleware');

// ส่วนที่ 1: Authentication (ไม่ต้อง Login ก็เข้าได้)

// หน้าแรกสุด (Redirect ไป Login ถ้ายังไม่เข้าสู่ระบบ)
router.get('/', (req, res) => {
    res.redirect('/login');
});

// แสดงหน้า Login
router.get('/login', authController.showLoginPage);
// รับข้อมูลจากฟอร์ม Login (POST)
router.post('/login', authController.handleLogin);
// ออกจากระบบ
router.get('/logout', authController.handleLogout);


// ส่วนที่ 2: Dashboard & รายการคำขอ (ต้อง Login ก่อน)

// แสดงหน้า Dashboard (หน้ารวมคำขอ)
// Logic: Controller จะเช็ค Role เองว่าถ้าเป็น Staff ให้ไปหน้า dashboard_staff 
// ถ้าเป็น User ให้ไปหน้า dashboard_user
router.get('/dashboard', isLoggedIn, reliefController.showDashboard);


// ส่วนที่ 3: การยื่นคำขอเยียวยา (ต้อง Login ก่อน)

// แสดงหน้าฟอร์มยื่นคำขอ (GET)
router.get('/submit-claim', isLoggedIn, reliefController.showSubmitClaimPage);

// รับข้อมูลการยื่นคำขอเพื่อคำนวณเงินและบันทึก (POST)
// นี่คือจุดที่จะเรียกใช้ Factory Pattern ใน Controller
router.post('/submit-claim', isLoggedIn, reliefController.handleSubmitClaim);


// ส่วนที่ 4: สำหรับเจ้าหน้าที่เท่านั้น (ตัวอย่างเพิ่มเติม)

// สมมติ: ดูรายละเอียดคำขอแบบเจาะลึก (เฉพาะ Staff)
// router.get('/claim-detail/:id', isLoggedIn, isStaff, reliefController.showClaimDetail);


module.exports = router;