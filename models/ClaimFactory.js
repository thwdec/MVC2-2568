const LowIncomeClaim = require('./claims/LowIncomeClaim');
const GeneralClaim = require('./claims/GeneralClaim');
const HighIncomeClaim = require('./claims/HighIncomeClaim');

class ClaimFactory {
    static createClaim(claimantData) {
        const income = parseFloat(claimantData.MonthlyIncome);
        
        if (income < 6500) {
            return new LowIncomeClaim(claimantData);
        } else if (income >= 50000) {
            return new HighIncomeClaim(claimantData);
        } else {
            return new GeneralClaim(claimantData);
        }
    }
}
module.exports = ClaimFactory;