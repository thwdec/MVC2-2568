const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const { stringify } = require('csv-stringify/sync');

const filePath = path.join(__dirname, '../data/claims.csv');

// ฟังก์ชันช่วยอ่านไฟล์ (Helper)
const readClaimsFile = () => {
    if (!fs.existsSync(filePath)) return [];
    const fileContent = fs.readFileSync(filePath);
    return parse(fileContent, { columns: true, skip_empty_lines: true });
};

/**
 * 1. บันทึกคำขอใหม่ (Create)
 * @param {Object} claimData - { ClaimID, ClaimantID, Date, Status }
 */
const saveClaim = (claimData) => {
    try {
        const claims = readClaimsFile();
        claims.push(claimData); // เพิ่มข้อมูลใหม่ต่อท้าย

        // แปลงกลับเป็น CSV แล้วเขียนทับไฟล์เดิม
        const output = stringify(claims, { header: true });
        fs.writeFileSync(filePath, output);
        return true;
    } catch (error) {
        console.error("Error saving claim:", error);
        return false;
    }
};

/**
 * 2. ดึงคำขอทั้งหมด (สำหรับเจ้าหน้าที่)
 */
const getAllClaims = () => {
    return readClaimsFile();
};

/**
 * 3. ดึงคำขอเฉพาะของคนคนหนึ่ง (สำหรับประชาชน)
 */
const getClaimsByClaimant = (claimantId) => {
    const allClaims = readClaimsFile();
    return allClaims.filter(claim => claim.ClaimantID === claimantId);
};

module.exports = { saveClaim, getAllClaims, getClaimsByClaimant };