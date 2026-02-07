const BaseClaim = require('./BaseClaim');

class GeneralClaim extends BaseClaim {
    calculate() {
        // รายได้ตามจริง แต่ไม่เกิน 20,000
        return Math.min(this.income, 20000);
    }
}
module.exports = GeneralClaim;