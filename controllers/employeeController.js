const { validationResult } = require('express-validator');
const Employee = require('../models/Employee.js');

// Create
const addEmployee = async (req, res,next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const emp = new Employee({
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            role: req.body.role,
            position: req.body.position,    
            salary: req.body.salary,
            department: req.body.department
        });
        await emp.save();
        res.status(201).send('Employee added successfully');
    } catch (error) {
        next(error);
    }
};

// Read
const showEmployees = async (req, res,next) => {
    try {
        const emps = await Employee.find()
        .select('-_id name email  position  department')
        .populate('department','name -_id');
        res.status(200).json(emps);
    } catch (error) {
        next(error);
    }
};

// Read one by id
const getEmployeeById = async (req, res,next) => {
    try {
        const emp = await Employee.findById(req.params.id).populate('department','name');
        if (!emp) return res.status(404).send({ message: 'Employee not found' });
        res.status(200).json(emp);
    } catch (error) {
        next(error);
    }
};

// Update
const updateEmployee = async (req, res,next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const emp = await Employee.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            role: req.body.role,
            position: req.body.position,
            salary: req.body.salary,
            department: req.body.department
        }, { new: true, runValidators: true });
        if (!emp) return res.status(404).send({ message: 'Employee not found' });
        res.send('Employee updated successfully');
    } catch (error) {
       next(error);
    }
};

// Delete
const deleteEmployee = async (req, res,next) => {
    try {
        const emp = await Employee.findByIdAndDelete(req.params.id);
        if (!emp) return res.status(404).send({ message: 'Employee not found' });
        res.send('Employee deleted successfully');
    } catch (error) {
        next(error);
    }
};

//show Employee names

const showEmployeeNames = async (req, res,next) => {
    try {
        const emps = (await Employee.find()).map(emp=>emp.name);
        const empset=new Set(emps);
        res.status(200).json([...empset]);
    } catch (error) {
        next(error);
    }
}
const showHighsalaryEmployees = async (req, res,next) => {
    try {
        const salaryFilter =Number(req.query.salary)||5000;
        const emps=(await Employee.find()).filter(emp=>emp.salary>salaryFilter).map(emp=>emp.name);
        res.status(200).json(emps);
    } catch (error) {
       next(error);
    }
}

const getFirstHighEarner = async (req, res,next) => {
    try {
        const salaryFilter = Number(req.query.salary) || 5000;
        const emp = (await Employee.findOne({salary:{$gt:salaryFilter}}));
        if (!emp) return res.status(404).send({ message: 'No employee found with salary greater than ' + salaryFilter });
        res.status(200).json(emp);
        
    } catch (error) {
        next(error);
    }
}

const getFirstThreeHighestSalary=async(req,res,next)=>{
try {
    const emps=(await Employee.find().sort({salary:-1}).limit(3)).map(emp=>({name:emp.name,salary:emp.salary}));
    if(!emps) return res.status(404).send({ message: 'No employees found' });
    res.status(200).json(emps);
} catch (error) {
    next(error);
}
}

module.exports = { addEmployee, showEmployees, getEmployeeById, updateEmployee, deleteEmployee, showEmployeeNames, showHighsalaryEmployees, getFirstHighEarner, getFirstThreeHighestSalary };
