const claimantModel = require('../models/claimantModel');
const claimDBModel = require('../models/claimDBModel');
const compensationModel = require('../models/compensationModel');
const ClaimFactory = require('../models/ClaimFactory');
const ClaimService = require('../services/claimService');

// 1.เรียกหน้าตามrole
const showDashboard = (req, res) => {
    const user = req.session.user;

    try {
        // เรียกServiceมาแยกหน้าตามrole
        const claimsData = ClaimService.getDashboardData(user);
        const viewName = ClaimService.getDashboardView(user);

        res.render(viewName, { claims: claimsData, user });

    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'เกิดข้อผิดพลาดในการดึงข้อมูล Dashboard' });
    }
};

// 2.เรียกหน้ายื่นคำขอ
const showSubmitClaimPage = async (req, res) => {
    const user = req.session.user;
    
    try {
        // ดึงข้อมูลผู้ใช้
        const claimantInfo = await claimantModel.getClaimantById(user.refId);
        
        if (!claimantInfo) {
            return res.render('error', { message: 'ไม่พบข้อมูลผู้ยื่นคำขอในระบบ' });
        }

        // คำนวณยอดเงิน
        const tempClaim = ClaimFactory.createClaim(claimantInfo);
        const estimatedAmount = tempClaim.calculate();

        res.render('submitClaim', { 
            user, 
            claimant: claimantInfo,
            estimatedAmount: estimatedAmount 
        });
    } catch (error) {
        console.error(error);
        res.render('error', { message: 'เกิดข้อผิดพลาดในการเตรียมหน้าแบบฟอร์ม' });
    }
};

// 3.จัดการการยื่นคำขอ
const handleSubmitClaim = async (req, res) => {
    try {
        const user = req.session.user;

        // ดึงข้อมูลผู้ยื่น
        const claimantData = await claimantModel.getClaimantById(user.refId);
        
        if (!claimantData) {
            throw new Error('ไม่พบข้อมูลประชากร');
        }

        // สร้างรหัสคำขอจากID+ครั้ง
        const existingClaims = claimDBModel.getClaimsByClaimant(user.refId);
        const nextSequence = existingClaims.length + 1;
        const customClaimId = `${user.refId}${String(nextSequence).padStart(4, '0')}`;

        const claimObject = ClaimFactory.createClaim(claimantData);
        claimObject.claimId = customClaimId;
        // คำนวณเงิน
        const amount = claimObject.calculate();

        // บันทึกข้อมูลใบคำขอ
        const saveClaimResult = claimDBModel.saveClaim({
            ClaimID: claimObject.claimId,
            ClaimantID: claimObject.claimantId,
            Date: claimObject.date,
            Status: 'Pending'
        });

        // บันทึกยอดเงิน
        const saveCompResult = compensationModel.saveCompensation({
            ClaimID: claimObject.claimId,
            Amount: amount,
            CalcDate: claimObject.date
        });

        if (saveClaimResult && saveCompResult) {
            res.redirect('/dashboard'); // กลับหน้าหลัก
        } else {
            throw new Error('บันทึกข้อมูลล้มเหลว');
        }

    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: error.message });
    }
};

module.exports = { showDashboard, showSubmitClaimPage, handleSubmitClaim };