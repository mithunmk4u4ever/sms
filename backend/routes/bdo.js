const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/auth');
const { authorizeRoles } = require('../middlewares/roles');
const bdoController = require('../controllers/bdoController');

router.use(protect, authorizeRoles('bdo','admin','superadmin'));
router.post('/enquiry', bdoController.createEnquiry);
router.post('/:id/admit', bdoController.admitStudent);
router.post('/:id/payment', bdoController.addPayment);

module.exports = router;
