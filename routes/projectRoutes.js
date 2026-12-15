const express = require("express");
const router = express.Router();
const { Protect,authorizeRoles } = require('../authMiddleware.js');
const { 
    addProject,
    showProjects,
    updateProject,
    deleteProject
} = require('../controllers/projectController.js');
const projectRules=require('../validators/projectValidator.js');    

router.post('/addProject', Protect, authorizeRoles('admin'), projectRules, addProject);
router.get('/showProjects', Protect, showProjects);
router.put('/updateProject/:id', Protect, authorizeRoles('admin','manager'), projectRules, updateProject);
router.delete('/deleteProject/:id', Protect, authorizeRoles('admin','manager'), deleteProject);
module.exports = router;