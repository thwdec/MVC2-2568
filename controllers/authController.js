const authModel = require('../models/authModel');

// 1.เรียกหน้า Login
const showLoginPage = (req, res) => {
    res.render('login', { error: null });
};

// 2.เช็คLogin
const handleLogin = async (req, res) => {
    try {
        const { username, password } = req.body;

        // เรียกModelเช็คUser/Pass
        const user = await authModel.authenticate(username, password);

        if (user) { //ผ่าน พาไปหน้าคำขอ
            req.session.user = user;
            res.redirect('/dashboard');
        } else {
            res.render('login', { error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).send("เกิดข้อผิดพลาดในระบบ Authentication");
    }
};

// 3.Logout
const handleLogout = (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('connect.sid');
        res.redirect('/login');
    });
};

module.exports = { showLoginPage, handleLogin, handleLogout };