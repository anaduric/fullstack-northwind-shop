import express from "express";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import {getUserByUsername, createUser} from "../models.js";
import {createSession, deleteSession} from "../models.js";

const router = express.Router();

router.post("/register", async (req, res) => {
    const {username, password} = req.body;

    if (!username || !password) {
        res.status(400).json({error: "username and password required"});
        return;
    }

    const user = await getUserByUsername(username);

    if (user) {
        res.status(409).json({error: "username already exists"});
        return;
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await createUser(username, passwordHash);

    res.json({message: "registered"});
});

router.post("/login", async (req, res) => {
    const {username, password} = req.body;

    const user = await getUserByUsername(username);

    if (!user) {
        return res.status(401).json({ error: "Invalid username or password" });
    }

    const ok = await bcrypt.compare(password, user.password_hash);

    if (!ok) {
        return res.status(401).json({ error: "Invalid username or password" });
    }

    const token = crypto.randomBytes(48).toString("hex");
    await createSession(user.id, token);

    res.json({
        message: "logged in",
        token,
        username: user.username
    });
});

router.post("/logout", async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        res.json({message: "logged out"});
        return;
    }

    const [type, token] = authHeader.split(" ");

    if (type !== "Bearer") {
        return;
    }

    await deleteSession(token);
    res.json({message: "logged out"});
});

export default router;