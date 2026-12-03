import express from "express";

const app = express();

app.get("/employee", (req, res) => {
    res.send("Get all prod");
});

app.post("/employee", (req, res) => {
    res.send("create a employee");
});

app.put("/employee/:id", (req, res) => {
    res.send("Update employee");
});

app.delete("/employee/:id", (req, res) => {
    res.send("Delete employee");
});
app.listen(3000);