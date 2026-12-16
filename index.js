const dns= require( 'dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const employeeRoutes = require('./routes/employeeRoutes.js');
const departmentRoutes = require('./routes/departmentRoutes.js');
const attendanceRoutes = require('./routes/attendanceRoutes.js');
const projectRoutes = require('./routes/projectRoutes.js');
const authRoutes = require('./routes/authRoutes.js');
const aiRoutes = require('./routes/aiRoutes');


const app = express();
app.disable('x-powered-by');
app.use(express.json());



mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('connect successfully'))
    .catch((err) => console.log('Error happened', err));

app.use(employeeRoutes);
app.use(departmentRoutes);
app.use(attendanceRoutes);
app.use(projectRoutes);
app.use(authRoutes);
app.use('/api/ai', aiRoutes);

const errorMiddleware = require('./errorMiddleware.js');
app.use(errorMiddleware);

app.listen(process.env.PORT || 3000, () => {
    console.log('server is running successfully on port ' + (process.env.PORT || 3000));
});
