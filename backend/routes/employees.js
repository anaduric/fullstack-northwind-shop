import express from "express";
import {getEmployees} from "../models.js";

const router = express.Router();

router.get("/", async (req, res) => {
    const results = await getEmployees();
    res.json(results);
})

export default router;