const express = require('express');
const router = express.Router();

// 1. Controllers 
const authController = require('../controllers/authController');
const reliefController = require('../controllers/reliefController');

// 2. Middleware
const { isLoggedIn, isStaff } = require('../middleware/authMiddleware');

// ส่วน1: Authentication
// Login
router.get('/', (req, res) => {
    res.redirect('/login');
});

// แสดงหน้า Login
router.get('/login', authController.showLoginPage);
// รับข้อมูลจากฟอร์ม Login (POST)
router.post('/login', authController.handleLogin);
// ออกจากระบบ
router.get('/logout', authController.handleLogout);


// ส่วน2: รายการคำขอ

//แสดงรายการคำขอ
router.get('/dashboard', isLoggedIn, reliefController.showDashboard);


// ส่วน3: การยื่นคำขอเยียวยา

// แสดงหน้าฟอร์มยื่นคำขอ
router.get('/submit-claim', isLoggedIn, reliefController.showSubmitClaimPage);

// รับข้อมูลการยื่นคำ
router.post('/submit-claim', isLoggedIn, reliefController.handleSubmitClaim);

module.exports = router;