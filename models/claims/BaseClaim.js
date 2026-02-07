class BaseClaim {
    constructor(claimantData) {
        this.claimantId = claimantData.ClaimantID;
        this.income = parseFloat(claimantData.MonthlyIncome);
        this.claimId = this.generateClaimId();
        this.date = new Date().toISOString().split('T')[0];
    }

    generateClaimId() {
        return Math.floor(10000000 + Math.random() * 90000000).toString();
    }

    // ทุกคลาสลูกต้องมีฟังก์ชันนี้ แต่เขียน Logic ต่างกัน
    calculate() {
        throw new Error("Method 'calculate()' must be implemented.");
    }
}
module.exports = BaseClaim;