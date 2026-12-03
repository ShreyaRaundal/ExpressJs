const express = require("express");
const { default: router } = require("../../EmployeeManagementSystem/src/routers/employeeRoutes");
const app = express();
const PORT = 6969;

app.get("/user", (res, req) => {
    res.send({ data: "Here is your data" });
});

app.post("/user", (res, req) => {
    res.send({ data: "User created" });
});

app.put("/user", (req, res) => {
    res.send({ data: "User Upadte" });
})

app.delete("/user", (req, res) => {
    res.send({ data: "User delete:(" });
});


app.listen(PORT, () => {
    console.log("Server running");
});

module.exports = router;