class BaseClaim {
    constructor(claimantId, income, date) {
        this.claimantId = claimantId;
        this.income = income;
        this.date = date;
        this.claimId = null; 
    }

    calculate() {
        throw new Error("Method 'calculate()' must be implemented.");
    }
}

module.exports = BaseClaim;