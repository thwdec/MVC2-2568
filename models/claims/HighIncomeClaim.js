const BaseClaim = require('./BaseClaim');

class HighIncomeClaim extends BaseClaim {
    calculate() {
        // รายได้หาร 5 แต่ไม่เกิน 20,000
        return Math.min(this.income / 5, 20000);
    }
}
module.exports = HighIncomeClaim;