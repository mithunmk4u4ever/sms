const express = require('express');
const cors = require('cors');
const connectDB=require("./config/db")
const morgan = require('morgan');
const helmet = require('helmet');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const bdoRoutes = require('./routes/bdo');
const facultyRoutes = require('./routes/faculty');
const adminRoutes = require('./routes/admin');
const courseRoutes = require("./routes/course");
const departmentRoutes = require("./routes/department");
const designationRoutes = require("./routes/designation");

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

connectDB()

app.use('/api/auth', authRoutes);
app.use('/api/bdo', bdoRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/admin', adminRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/designations", designationRoutes);

// static certificates
app.use('/public', express.static('public'));


app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});
