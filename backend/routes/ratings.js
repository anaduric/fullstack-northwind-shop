import express from "express";
import { getRatingsByProductId, addRating, getAverageRating } from "../models.js";

const router = express.Router();

router.get("/:productId", async (req, res) => {
    const productId = Number(req.params.productId);
    const ratings = await getRatingsByProductId(productId);
    const average = await getAverageRating(productId);
    res.json({ ratings, average });
});

router.post("/", async (req, res) => {
    const { product_id, rating } = req.body;
    await addRating(product_id, rating);
    const ratings = await getRatingsByProductId(product_id);
    const average = await getAverageRating(product_id);
    res.json({ ratings, average });
});

export default router;
