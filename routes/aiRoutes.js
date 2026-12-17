const express = require('express');
const router = express.Router();
const multer = require('multer');
const { Protect, authorizeRoles } = require('../authMiddleware'); 
const { askCompanyAssistant ,askPolicyAssistant,uploadPolicyPdf} = require('../controllers/aiController');
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }
});

router.post('/ask', Protect, authorizeRoles('admin', 'manager'), askCompanyAssistant);
router.post('/upload-policy', Protect, authorizeRoles('admin'), upload.single('policyFile'), uploadPolicyPdf);
router.post('/ask-policy', Protect, askPolicyAssistant);
module.exports = router;
