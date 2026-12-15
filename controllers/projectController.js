const {validationResult}=require('express-validator');
const Project=require('../models/Project.js');

//add project
const addProject=async(req,res,next)=>{
    try{
        const errors=validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).send({errors:errors.array()});
        }       
        const project=new Project({
            title:req.body.title,
            employees:req.body.employees
        });
        await project.save();
        res.status(201).send('Project added successfully');
    } catch (error) {
        next(error);
    }   
}

//Show all projects
const showProjects=async(req,res,next)=>{
    try{
        
        const projects=await Project.find().populate('employees','email name position');
        res.status(200).send(projects);
    } catch (error) {
        next(error);
    }  
}

//update project
const updateProject=async(req,res,next)=>{
    try{   
        const errors=validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).send({errors:errors.array()});
        }       
        const project=await Project.findByIdAndUpdate(req.params.id,{
            title:req.body.title,
            employees:req.body.employees    
        },{new:true,runValidators:true});
        if(!project) return res.status(404).send({message:'Project not found'});
        res.send('Project updated successfully');
    } catch (error) {
        next(error);
    }   
}

//delete project    
const deleteProject=async(req,res,next)=>{
    try{
        const project=await Project.findByIdAndDelete(req.params.id);   
        if(!project) return res.status(404).send({message:'Project not found'});
        res.send('Project deleted successfully');
    } catch (error) {
        next(error);
    }   
}

module.exports={addProject,showProjects,updateProject,deleteProject}