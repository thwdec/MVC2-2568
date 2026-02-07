const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

const usersFilePath = path.join(__dirname, '../data/users.csv');

// ดึงผู้ใช้
const getAllUsers = () => {
    try {
        const fileContent = fs.readFileSync(usersFilePath);
        return parse(fileContent, {
            columns: true,
            skip_empty_lines: true,
            trim: true
        });
    } catch (error) {
        console.error("Error reading users file:", error);
        return [];
    }
};

// เช็คผู้ใช้
const authenticate = (username, password) => {
    const users = getAllUsers();
    const user = users.find(u => u.Username === username && u.Password === password);
    if (user) {
        return {
            username: user.Username,
            role: user.Role,
            refId: user.RefID,
            raw: user 
        };
    }
    
    return null;
};

module.exports = { authenticate };