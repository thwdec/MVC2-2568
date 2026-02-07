// เช็ค Login
const isLoggedIn = (req, res, next) => {
    if (req.session.user) {
        return next();
    }
    res.redirect('/login');
};

// เช็คว่าเป็นเจ้าหน้าที่มั้ย
const isStaff = (req, res, next) => {
    if (req.session.user && req.session.user.role === 'Admin') {
        return next();
    }
    res.status(403).render('error', { message: 'คุณไม่มีสิทธิ์เข้าถึงหน้านี้' });
};

module.exports = { isLoggedIn, isStaff };