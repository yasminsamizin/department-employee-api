const express = require('express');
const router = express.Router();
const{registerEmployee,
logInEmployee
}=require('../controllers/authController.js');
const {EmployeeRules}=require('../validators/authValidator.js');
const {logInRules}=require('../validators/loginValidator.js');

router.post('/register',EmployeeRules,registerEmployee);
router.post('/login',logInRules,logInEmployee);
module.exports=router;