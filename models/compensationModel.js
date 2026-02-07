const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const { stringify } = require('csv-stringify/sync');

const filePath = path.join(__dirname, '../data/compensations.csv');

const readCompensationsFile = () => {
    if (!fs.existsSync(filePath)) return [];
    const fileContent = fs.readFileSync(filePath);
    return parse(fileContent, { columns: true, skip_empty_lines: true });
};

/**
 * 1. บันทึกผลการคำนวณเงิน
 * @param {Object} compData - { ClaimID, Amount, CalcDate }
 */
const saveCompensation = (compData) => {
    try {
        const compensations = readCompensationsFile();
        compensations.push(compData);

        const output = stringify(compensations, { header: true });
        fs.writeFileSync(filePath, output);
        return true;
    } catch (error) {
        console.error("Error saving compensation:", error);
        return false;
    }
};

/**
 * 2. ดึงยอดเงินจากเลขที่คำขอ (เอาไว้โชว์ในตารางคู่กับสถานะ)
 * @param {string} claimId 
 */
const getCompensationByClaimId = (claimId) => {
    const compensations = readCompensationsFile();
    return compensations.find(c => c.ClaimID === claimId);
};

module.exports = { saveCompensation, getCompensationByClaimId };