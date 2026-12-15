const {body} = require('express-validator');
 const MyDepartment = require('../models/Department.js');
const departmentIdRules = body('department').isMongoId().withMessage('Department must be a valid Id')
.custom(async (id) => {
   console.log('Validating department id:', id);
    const department = await MyDepartment.findById(id);
    if (!department) {
        console.log('Department not found for id:', id);
        throw new Error('Department not found');
    }
});
module.exports = {departmentIdRules};
