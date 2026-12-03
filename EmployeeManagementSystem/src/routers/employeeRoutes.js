import express from "express";
import { fetchEmployees } from "../controllers/employeeController.js";

const router = express.Router();

router.get("/", fetchEmployees);

export default router;