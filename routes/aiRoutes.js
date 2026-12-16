const express = require('express');
const router = express.Router();
const { Protect, authorizeRoles } = require('../authMiddleware'); // اتأكدي من مسار الملف
const { askCompanyAssistant } = require('../controllers/aiController');

router.post('/ask', Protect, authorizeRoles('admin', 'manager'), askCompanyAssistant);

module.exports = router;
