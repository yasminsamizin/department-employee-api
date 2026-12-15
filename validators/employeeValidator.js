const {body}=require('express-validator');
const { departmentIdRules } = require('./common.js');
const employeeRules=[
    body('name').notEmpty().withMessage('Name is required').isLength({min:3}).withMessage('Name Must be at least 3 characters long'),
    body('email').notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email format'),
    body('password').notEmpty().withMessage('Password is required').isLength({min:6}).withMessage('Password must be at least 6 characters long'),
    body('role').optional().isIn(['admin', 'manager', 'employee']).withMessage('Role must be either admin, manager or employee'),
    body('position').notEmpty().withMessage('Position is required'),    
    body('salary').notEmpty().isNumeric().withMessage('salary must be a number'),
   // body('department').notEmpty().withMessage('Department is required').isMongoId().withMessage('Department must be a valid Id')  
   departmentIdRules
];


module.exports=employeeRules;