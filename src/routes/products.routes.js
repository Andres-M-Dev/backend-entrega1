import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const productRouter = Router();
const manager = new ProductManager();


productRouter.get("/", async (req, res) => {
    const products = await manager.getProducts();
    res.status(200).json({ status: "success", data: products });
});


productRouter.get("/:pid", async (req, res) => {
    const product = await manager.getProductById(req.params.pid);

    if (!product) {
        return res.status(404).json({ status: "error", message: "Producto no encontrado" });
    }

    res.status(200).json({ status: "success", data: product });
});


productRouter.post("/", async (req, res) => {
    try {
        const product = await manager.addProduct(req.body);
        res.status(201).json({ status: "success", data: product });
    } catch (error) {
        res.status(400).json({ status: "error", message: error.message });
    }
});


productRouter.put("/:pid", async (req, res) => {
    const product = await manager.updateProduct(req.params.pid, req.body);

    if (!product) {
        return res.status(404).json({ status: "error", message: "Producto no encontrado" });
    }

    res.status(200).json({ status: "success", data: product });
});


productRouter.delete("/:pid", async (req, res) => {
    const deleted = await manager.deleteProduct(req.params.pid);

    if (!deleted) {
        return res.status(404).json({ status: "error", message: "Producto no encontrado" });
    }

    res.status(200).json({
        status: "success",
        message: `Producto con código ${deleted.code} eliminado correctamente`,
    });
});

export default productRouter;
