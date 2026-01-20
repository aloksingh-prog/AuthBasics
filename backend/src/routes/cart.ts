import { Router, Response } from "express";
import { auth, AuthRequest } from "../middleware/auth";
import { carts } from "../data/carts";

const router = Router();

// Get user cart
router.get("/cart", auth, (req: AuthRequest, res: Response) => {
    const username = req.user?.username;
    if (!username) return res.status(401).json({ error: "Unauthorized" });

    const userCart = carts[username] || [];
    res.json({ cart: userCart });
});

// Add to cart
router.post("/add-to-cart", auth, (req: AuthRequest, res: Response) => {
    const username = req.user?.username;
    if (!username) return res.status(401).json({ error: "Unauthorized" });

    const { productId } = req.body;
    if (!productId) return res.status(400).json({ error: "Product ID required" });

    if (!carts[username]) {
        carts[username] = [];
    }

    const existingItem = carts[username].find(item => item.productId === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        carts[username].push({ productId, quantity: 1 });
    }

    res.json({ message: "Added to cart", cart: carts[username] });
});

export default router;
