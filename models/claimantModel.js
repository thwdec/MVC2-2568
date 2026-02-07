const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

// ระบุที่อยู่ไฟล์ CSV
const filePath = path.join(__dirname, '../data/claimants.csv');

/**
 * ดึงข้อมูลผู้ยื่นคำขอจาก ID
 * @param {string} claimantId - รหัสประชาชน/ผู้ยื่น
 * @returns {Object|null} ข้อมูลผู้ยื่น หรือ null ถ้าไม่เจอ
 */
const getClaimantById = (claimantId) => {
    try {
        const fileContent = fs.readFileSync(filePath);
        const records = parse(fileContent, {
            columns: true, // ใช้บรรทัดแรกเป็นชื่อ Key
            skip_empty_lines: true
        });

        // ค้นหา record ที่ ClaimantID ตรงกัน
        const claimant = records.find(record => record.ClaimantID === claimantId);
        return claimant || null;

    } catch (error) {
        console.error("Error reading claimants file:", error);
        return null;
    }
};

module.exports = { getClaimantById };