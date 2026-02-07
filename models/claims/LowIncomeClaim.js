const BaseClaim = require('./BaseClaim');

class LowIncomeClaim extends BaseClaim {
    calculate() {
        return 6500; // รายได้น้อย ได้คงที่ 6500
    }
}
module.exports = LowIncomeClaim;