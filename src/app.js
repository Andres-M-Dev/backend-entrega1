import express from "express";
import productRouter from "./routes/products.routes.js";
import cartRouter from "./routes/carts.routes.js";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "OK" });
});

app.use("/api/products", productRouter);
app.use("/api/carts", cartRouter);

export default app;
