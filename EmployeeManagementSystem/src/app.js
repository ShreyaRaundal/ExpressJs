import express from "express";
import employeeRoutes from "./routers/employeeRoutes.js";

const app = express();

app.use(express.json());

app.use("/employees", employeeRoutes);

export default app;