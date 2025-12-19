import express from "express";
import {getProducts, getSessionByToken, countProducts, updateProduct, getProductById, addProduct, deleteProduct} from "../models.js";

const router = express.Router();

async function requireAuth(req) {
    const authHeader = req.headers.authorization;
    if (!authHeader) return null;

    const [type, token] = authHeader.split(" ");
    if (type !== "Bearer" || !token) return null;

    const session = await getSessionByToken(token);
    if (!session) return null;

    return session;
}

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
    const session = await requireAuth(req);
    if (!session) return res.status(401).json({ error: "Unauthorized" });

    const id = Number(req.params.id);
    await deleteProduct(id);
    res.status(200).json({ message: "Product deleted" });
});

router.post("/", async (req, res) => {
    const session = await requireAuth(req);
    if (!session) return res.status(401).json({ error: "Unauthorized" });

    await addProduct({ ...req.body, created_by: session.user_id });
    res.status(201).json({ message: "Product added" });
});


router.put("/:id", async (req, res) => {
    const session = await requireAuth(req);
    if (!session) return res.status(401).json({ error: "Unauthorized" });

    const id = Number(req.params.id);
    await updateProduct(id, req.body);
    res.status(200).json({ message: "Product updated" });
});

export default router;