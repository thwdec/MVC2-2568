const claimDBModel = require('../models/claimDBModel');
const compensationModel = require('../models/compensationModel');

class ClaimService {
    /**
     * ฟังก์ชันตัดสินใจเลือกข้อมูลตามบทบาท (Encapsulate Business Logic)
     */
    static getDashboardData(user) {
        let claims = [];

        // 1. ตัดสินใจเลือก Data Source (Policy Decision)
        if (user.role === 'Admin') {
            claims = claimDBModel.getAllClaims();
        } else {
            claims = claimDBModel.getClaimsByClaimant(user.refId);
        }

        // 2. รวมข้อมูลยอดเงิน (Data Aggregation)
        // ย้าย logic การ map ข้อมูลมาไว้ที่นี่ด้วย เพื่อให้ Controller สะอาดที่สุด
        return claims.map(claim => {
            const comp = compensationModel.getCompensationByClaimId(claim.ClaimID);
            return {
                ...claim,
                Amount: comp ? comp.Amount : 'รอการคำนวณ'
            };
        });
    }

    /**
     * ฟังก์ชันบอกชื่อ View ที่เหมาะสม (Presentation Logic)
     * หรือจะให้ Controller ตัดสินใจก็ได้ แต่ Service บอกเป็น Hint มาจะดีกว่า
     */
    static getDashboardView(user) {
        return user.role === 'Admin' ? 'dashboard_staff' : 'dashboard_user';
    }
}

module.exports = ClaimService;