import express from "express";
import {validateDiscountCode} from "../models.js";

const router = express.Router();

router.post("/validate", async (req, res) => {
    const {code} = req.body;
    const discount = await validateDiscountCode(code);

    if(!discount) {
        return res.status(400).json({ error: "Invalid or expired code"});
    }

    res.json( {code:discount.code, discount_percent: discount.discount_percent});
});

export default router;