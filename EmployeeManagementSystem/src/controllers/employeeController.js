import { getAllEmployees } from "../services/employeeService.js";

export const fetchEmployees = (req, res) => {
    const employees = getAllEmployees();

    res.status(200).json({
        success: true,
        data: employees
    });
};