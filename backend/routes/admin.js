const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/auth');
const { authorizeRoles } = require('../middlewares/roles');
const admin = require('../controllers/adminController');

router.use(protect, authorizeRoles('admin','md','superadmin'));
router.post('/:id/change-fee', admin.changeFee);
router.post('/:id/issue-certificate', admin.issueCertificate);

module.exports = router;
