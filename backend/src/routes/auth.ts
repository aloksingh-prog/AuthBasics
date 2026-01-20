import { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../data/auth";
import { findUser, verifyPassword } from "../utils/loginUtils";

const router = Router();

router.post("/login", async (req: Request, res: Response) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
    }

    const user = findUser(username);
    if (!user) {
        return res.status(401).json({ error: "Invalid username or password" });
    }

    const isValid = await verifyPassword(password, user.password);
    if (!isValid) {
        return res.status(401).json({ error: "Invalid username or password" });
    }

    // Create JWT token
    const token = jwt.sign(
        { username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: "1h" }
    );

    // Set cookie
    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 3600000, // 1 hour
    });

    // Return user info (excluding password)
    const { password: _, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
});

router.post("/logout", (_req: Request, res: Response) => {
    res.clearCookie("token");
    res.json({ message: "Logged out successfully" });
});

export default router;
