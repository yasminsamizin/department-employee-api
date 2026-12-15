const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const Employee=require('../models/Employee.js');
const {validationResult}=require('express-validator');

const registerEmployee=async(req,res,next)=>{
    try {
        const errors=validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).send({errors:errors.array()});
        }
        const newEmployee=new Employee({
            name:req.body.name,
            salary:req.body.salary,
            department:req.body.department,
            position:req.body.position,
            role:req.body.role,
            email:req.body.email,
            password:req.body.password
        })
        const salt = await bcrypt.genSalt(10);
        newEmployee.password=await bcrypt.hash(newEmployee.password,salt);
        await newEmployee.save();
        res.status(201).send('Employee registered successfully');
        
    } catch (error) {
        next(error);
    }
}
const logInEmployee=async(req,res,next)=>{
    try {
        const errors=validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).send({errors:errors.array()});
        }
        const {email,password}=req.body;
        const employee=await Employee.findOne({email});
        if(!employee){
            return res.status(401).send('Employee not found');
        }
        const isMatch=await bcrypt.compare(password,employee.password);
        if(!isMatch){
            return res.status(401).send('Employee not found');
        }
        const token=jwt.sign({id:employee._id},process.env.JWT_SECRET,{expiresIn:'1h'});
        res.json({token});
    } catch ( error) {
        next(error);
    }
}
module.exports={registerEmployee, logInEmployee};