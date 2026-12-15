const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    name: { type: String, required: true, minlength: 3 },
    email: { type: String, required: true, unique: true, match: /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/ },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ['admin', 'manager', 'employee'], default: 'employee' },
    position: { type: String, required: true },
    salary: { type: Number, required: true,index:true },
    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Department',
        required: true
    }
});

module.exports = mongoose.model('Employee', employeeSchema);
