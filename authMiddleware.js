const jwt = require('jsonwebtoken');
const Employee = require('./models/Employee.js');
const Protect=async (req, res, next) => {
    try{
    const header=req.headers.authorization;
    if(!header){
        return res.status(401).json({message:"No token provided"});
    }
    const token=header.split(" ")[1];
    const decoded=jwt.verify(token, process.env.JWT_SECRET);
    req.user=decoded;
    const currentEmployee=await Employee.findById(req.user.id);
    if(!currentEmployee){
        return res.status(401).json({message:"The user belonging to this token does not exist"});
    }
    req.user=currentEmployee;
    next();
}
catch(error){
    if(error instanceof jwt.JsonWebTokenError){
        return res.status(401).json({message:"Invalid token"});
    }
    next(error);
}
}

const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: `Role (${req.user?.role}) is not allowed to access this resource`
            });
        }
        next();
    };
};

module.exports = { Protect, authorizeRoles };