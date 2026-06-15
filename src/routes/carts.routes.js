import { Router } from "express";
import CartManager from "../managers/CartManager.js";

const cartRouter = Router();
const manager = new CartManager();


cartRouter.post("/", async (req, res) => {
    const cart = await manager.createCart();
    res.status(201).json({ status: "success", data: cart });
});


cartRouter.get("/:cid", async (req, res) => {
    const cart = await manager.getCartById(req.params.cid);

    if (!cart) {
        return res.status(404).json({ status: "error", message: "Carrito no encontrado" });
    }

    res.status(200).json({ status: "success", data: cart });
});


cartRouter.post("/:cid/product/:pid", async (req, res) => {
    const cart = await manager.addProductToCart(req.params.cid, req.params.pid);

    if (!cart) {
        return res.status(404).json({ status: "error", message: "Carrito no encontrado" });
    }

    res.status(200).json({ status: "success", data: cart });
});

export default cartRouter;
