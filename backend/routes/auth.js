import express from "express";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import {getUserByUsername, createUser} from "../models.js";
import {createSession, deleteSession} from "../models.js";

const router = express.Router();

router.post("/register", async (req,res) => {
    const {username, password} = req.body;

    if(!username || !password) {
        res.status(400).json({error:"username and password required"});
        return;
    }

    const user = await getUserByUsername(username);
})