import express from "express";
import {getOrders, getOrderById, addOrder, deleteOrder, updateOrder} from "../models.js";

const router = express.Router();

router.get("/", async (req, res) => {
    const results = await getOrders();
    await res.json(results);
});

router.get("/:id", async (req, res) => {
    const id = Number(req.params.id);
    await getOrderById(id);
    res.send();
});

router.delete("/:id", async (req, res) => {
    const id = Number(req.params.id);
    await deleteOrder(id);
    res.send();
});

router.post("/", async (req, res) => {
    const data = req.body;
    const result = await addOrder(data);
    res.json(result);
});

router.put("/:id", async (req, res) => {
    const id = Number(req.params.id);
    const data = req.body;
    await updateOrder(id, data);
    res.send();
});

export default router;