const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

const usersFilePath = path.join(__dirname, '../data/users.csv');

const getAllUsers = () => {
    try {
        const fileContent = fs.readFileSync(usersFilePath);
        return parse(fileContent, {
            columns: true,
            skip_empty_lines: true,
            trim: true // ตัดช่องว่างซ้ายขวาออกเพื่อความชัวร์
        });
    } catch (error) {
        console.error("Error reading users file:", error);
        return [];
    }
};

const authenticate = (username, password) => {
    const users = getAllUsers();
    
    // ค้นหา User
    const user = users.find(u => u.Username === username && u.Password === password);

    if (user) {
        // ✅ จุดสำคัญ: แปลง Key จาก CSV (RefID) ให้เป็นตัวเล็ก (refId) ตามที่ Controller เรียกใช้
        return {
            username: user.Username,
            role: user.Role,
            refId: user.RefID,  // จับคู่ตรงนี้ให้ถูกต้อง
            // เก็บค่าอื่นๆ เผื่อไว้
            raw: user 
        };
    }
    
    return null;
};

module.exports = { authenticate };