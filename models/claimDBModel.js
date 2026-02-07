const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const { stringify } = require('csv-stringify/sync');

const filePath = path.join(__dirname, '../data/claims.csv');

// ฟังก์ชันอ่านไฟล์
const readClaimsFile = () => {
    if (!fs.existsSync(filePath)) return [];
    const fileContent = fs.readFileSync(filePath);
    return parse(fileContent, { columns: true, skip_empty_lines: true });
};

// 1. บันทึกคำขอใหม่

const saveClaim = (claimData) => {
    try { // เพิ่มข้อมูลใหม่
        const claims = readClaimsFile();
        claims.push(claimData); 

        // แปลงกลับเป็น CSV แล้วเขียนทับไฟล์เดิม
        const output = stringify(claims, { header: true });
        fs.writeFileSync(filePath, output);
        return true;
    } catch (error) {
        console.error("Error saving claim:", error);
        return false;
    }
};

//2. ดึงคำขอทั้งหมดสำหรับเจ้าหน้าที่
const getAllClaims = () => {
    return readClaimsFile();
};


// 3. ดึงคำขอเฉพาะของคนคนหนึ่งสำหรับผู้ยื่น
const getClaimsByClaimant = (claimantId) => {
    const allClaims = readClaimsFile();
    return allClaims.filter(claim => claim.ClaimantID === claimantId);
};

module.exports = { saveClaim, getAllClaims, getClaimsByClaimant };