import express from "express";
import morgan from "morgan";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));


const employees = [
    { id: 1, name: "Shreya", role: "Backend Developer" },
    { id: 2, name: "Rahul", role: "Frontend Developer" }
];

app.get("/employees", (req, res) => {
    res.status(200).json(employees);
});

app.get("/employees/:id", (req, res) => {

    const id = Number(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    res.json(employee);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});