import express from "express";

const app = express();

app.get("/employees", (req, res) => {
    res.json([{
            id: 1,
            name: "Shreya",
            role: "Backend Developer"
        },
        {
            id: 2,
            name: "Rahul",
            role: "Frontend Developer"
        }
    ]);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});