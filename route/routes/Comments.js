import express form "express";

const app = express();

app.get("/student", (res, req) => {
    res.send("they will give all the students in this");
})