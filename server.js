import express from "express";

const app = express();

app.use(express.json());

let employees = [
    { id: 1, name: "Rahul", salary: 4000 },
    { id: 2, name: "Priya", salary: 5000 }

];

app.get("/employees", (req, res) => {
    res.status(200).json({
        success: true,
        data: employees
    });
});


app.post("/employees", (req, res) => {
    const newemployees = {
        id: Date.now(),
        name: "Shreya",
        salary: 3000
    };

    employees.push(newemployees);

    res.status(201).json({
        success: true,
        message: "Employee created",
        data: newemployees
    });
});


app.put("/employee/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = employees.findIndex(
        emp => emp.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }
    employees[index] = {
        id,
        name: req.body.name,
        salary: req.body.salary
    };
    res.status(200).json({
        message: "Employee replaced successfully",
        data: employees[index]
    })
});


app.patch("/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    const employee = employees.find(
        emp => emp.id === id
    );
    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    Object.assign(employee, req.body);
    res.status(200).json({
        message: "Employee upadates successfully",
        data: employee
    });
});

app.delete("/employee/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = employees.findIndex(
        emp => emp.id === id
    );


    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }
    employees.splice(index, 1);
    res.status(200).json({
        message: "Employee deleted successfully"
    });
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});