const claimDBModel = require('../models/claimDBModel');
const compensationModel = require('../models/compensationModel');

class ClaimService {
    // ฟังก์ชันตัดสินใจเลือกข้อมูลตามrole
    static getDashboardData(user) {
        let claims = [];

        // 1. เลือก Data Source
        if (user.role === 'Admin') {
            claims = claimDBModel.getAllClaims();
        } else {
            claims = claimDBModel.getClaimsByClaimant(user.refId);
        }

        // 2. รวมข้อมูลยอดเงิน
        return claims.map(claim => {
            const comp = compensationModel.getCompensationByClaimId(claim.ClaimID);
            return {
                ...claim,
                Amount: comp ? comp.Amount : 'รอการคำนวณ'
            };
        });
    }

    static getDashboardView(user) {
        return user.role === 'Admin' ? 'dashboard_staff' : 'dashboard_user';
    }
}

module.exports = ClaimService;