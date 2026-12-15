const express = require('express');
const router = express.Router();
const { Protect,authorizeRoles } = require('../authMiddleware.js');
const {
    addEmployee,
    showEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee,
    showEmployeeNames,
    showHighsalaryEmployees,
    getFirstHighEarner,
    getFirstThreeHighestSalary
} = require('../controllers/employeeController.js');
 const employeeRules=require('../validators/employeeValidator.js');

router.post('/addEmployee', Protect, authorizeRoles('admin','manager'), employeeRules, addEmployee);
router.get('/showEmployees',Protect, showEmployees);
router.get('/employee/:id',Protect, getEmployeeById);
router.get('/employeeNames',Protect, showEmployeeNames);
router.get('/highSalaryEmployees',Protect,authorizeRoles('admin','manager'), showHighsalaryEmployees);
router.get('/firstHighEarner', Protect,authorizeRoles('admin','manager'), getFirstHighEarner);
router.put('/updateEmployee/:id', Protect, authorizeRoles('admin','manager'), employeeRules, updateEmployee);
router.delete('/deleteEmployee/:id', Protect, authorizeRoles('admin'), deleteEmployee);
router.get('/firstThreeHighestSalary', Protect,authorizeRoles('admin','manager'), getFirstThreeHighestSalary);

module.exports = router;
