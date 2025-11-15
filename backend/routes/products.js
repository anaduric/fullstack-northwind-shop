import express from "express";
import {getProducts, countProducts, updateProduct, getProductById, addProduct, deleteProduct} from "../models.js";

const router = express.Router();

router.get("/", async (req, res) => {
    const options = {};

    if (req.query.category !== undefined) options.category = decodeURI(req.query.category);
    if (req.query.limit !== undefined) options.limit = parseInt(req.query.limit, 10);
    if (req.query.offset !== undefined) options.offset = parseInt(req.query.offset, 10);
    if (req.query.name !== undefined && req.query.name.length >= 3) options.name = req.query.name;
    if (req.query.sort !== undefined) options.sort = req.query.sort;

    const items = await getProducts(options);
    const total = await countProducts(options);

    res.json({ items, total });
});

router.get("/:id", async (req,res) => {
    const id = Number(req.params.id);
    await getProductById(id);
    res.send();
});

router.delete("/:id", async (req, res) => {
    const id = Number(req.params.id);
    await deleteProduct(id);
    res.send();
});

router.post("/", async (req, res) => {
    const data = req.body;
    await addProduct(data);
    res.send();
});

router.put("/:id", async (req, res) => {
    const id = Number(req.params.id);
    const data = req.body;
    await updateProduct(id, data);
    res.send();
});

export default router;