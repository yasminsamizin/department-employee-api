const express = require('express');
const router = express.Router();
const { Protect,authorizeRoles } = require('../authMiddleware.js');
const {
    addDept,
    showDepts,
    updateDept,
    deleteDept
} = require('../controllers/departmentController.js');
const departmentRules=require('../validators/departmentValidator.js');

router.post('/addDept', Protect, authorizeRoles('admin'), departmentRules, addDept);
router.get('/showDepts',Protect, showDepts);
router.put('/updateDept/:id', Protect, authorizeRoles('admin'), departmentRules, updateDept);
router.delete('/deleteDept/:id', Protect, authorizeRoles('admin'), deleteDept);

module.exports = router;
