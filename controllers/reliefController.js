const claimantModel = require('../models/claimantModel');
const claimDBModel = require('../models/claimDBModel');
const compensationModel = require('../models/compensationModel');
const ClaimFactory = require('../models/ClaimFactory'); // ประกาศตรงนี้แค่ครั้งเดียวพอครับ
const ClaimService = require('../services/claimService');

// 1. แสดงหน้า Dashboard (แยกตามบทบาทโดยใช้ Service)
const showDashboard = (req, res) => {
    const user = req.session.user;

    try {
        // ใช้ Service ดึงข้อมูลและตัดสินใจ Business Logic
        const claimsData = ClaimService.getDashboardData(user);
        const viewName = ClaimService.getDashboardView(user);

        res.render(viewName, { claims: claimsData, user });

    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'เกิดข้อผิดพลาดในการดึงข้อมูล Dashboard' });
    }
};

// 2. แสดงหน้ายื่นคำขอ (พร้อมยอดเงินประเมิน)
const showSubmitClaimPage = async (req, res) => {
    const user = req.session.user;
    
    try {
        // ดึงข้อมูลส่วนตัว
        const claimantInfo = await claimantModel.getClaimantById(user.refId);
        
        if (!claimantInfo) {
            return res.render('error', { message: 'ไม่พบข้อมูลผู้ยื่นคำขอในระบบ' });
        }

        // ใช้ Factory คำนวณยอดเงินล่วงหน้า (Preview Logic)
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

// 3. จัดการการยื่นคำขอ (บันทึกลง CSV)
const handleSubmitClaim = async (req, res) => {
    try {
        const user = req.session.user;

        // A. ดึงข้อมูลผู้ยื่น
        const claimantData = await claimantModel.getClaimantById(user.refId);
        
        if (!claimantData) {
            throw new Error('ไม่พบข้อมูลประชากร');
        }

        // B. ใช้ Factory สร้าง Object
        const claimObject = ClaimFactory.createClaim(claimantData);

        // C. สั่งคำนวณเงินเยียวยา
        const amount = claimObject.calculate();

        // D. บันทึกข้อมูล
        // 1. บันทึกใบคำขอ
        const saveClaimResult = claimDBModel.saveClaim({
            ClaimID: claimObject.claimId,
            ClaimantID: claimObject.claimantId,
            Date: claimObject.date,
            Status: 'Approved' 
        });

        // 2. บันทึกยอดเงิน
        const saveCompResult = compensationModel.saveCompensation({
            ClaimID: claimObject.claimId,
            Amount: amount,
            CalcDate: claimObject.date
        });

        if (saveClaimResult && saveCompResult) {
            res.redirect('/dashboard');
        } else {
            throw new Error('บันทึกข้อมูลล้มเหลว');
        }

    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: error.message });
    }
};

module.exports = { showDashboard, showSubmitClaimPage, handleSubmitClaim };