import express from "express";
import {addOrderDetail, getOrderDetails} from "../models.js";

const router = express.Router();

router.get("/", async (req, res) => {
    const results = await getOrderDetails();
    await res.json(results);
});

router.post("/", async (req, res) => {
    const data = req.body;
    const result = await addOrderDetail(data);
    res.send(result);
});

export default router;