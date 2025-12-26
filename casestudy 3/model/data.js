const mongoose = require('mongoose');

const empSchema = mongoose.Schema({
    EmployeeName: String,
    EmployeeDesignation: String,
    EmployeeLocation: String,
    Salary: Number
});
const Employee = mongoose.model('sampledetails', empSchema);

module.exports = Employee;