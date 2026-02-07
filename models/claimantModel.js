const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

const filePath = path.join(__dirname, '../data/claimants.csv');

/**
 * ดึงข้อมูลผู้ยื่นคำขอจาก ID
 * @param {string} claimantId - รหัสผู้ยื่น
 * @returns {Object|null} ข้อมูลผู้ยื่น
 */
const getClaimantById = (claimantId) => {
    try {
        const fileContent = fs.readFileSync(filePath);
        const records = parse(fileContent, {
            columns: true,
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