const {validationResult} = require('express-validator');
const Department = require('../models/Department.js');

// Create
const addDept = async (req, res,next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const existingDept = await Department.findOne({ name: req.body.name });
        if (existingDept) {
            return res.status(400).json({ message: 'Department already exists' });
        }
        const dept = new Department({
            name: req.body.name,
            location: req.body.location
        });
        await dept.save();
        res.status(201).json({ message: 'Department added successfully' });
    } catch (error) {
        next(error);
    }
};

// Read
const showDepts = async (req, res,next) => {
    try {
        const depts = await Department.find().populate('employees', 'email name position');
        res.status(200).json(depts);
    } catch (error) {
        next(error);
    }
};

// Update
const updateDept = async (req, res,next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }   
        const dept = await Department.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            location: req.body.location
        }, { new: true, runValidators: true });
        if (!dept) return res.status(404).json({ message: 'Department not found' });
        res.json({ message: 'Department updated successfully' });
    } catch (error) {
        next(error);
    }
};

// Delete
const deleteDept = async (req, res,next) => {
    try {
        const dept = await Department.findByIdAndDelete(req.params.id);
        if (!dept) return res.status(404).json({ message: 'Department not found' });
        res.json({ message: 'Department deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = { addDept, showDepts, updateDept, deleteDept };
