import __joiner from "../utils/paths.js";
import fs from "fs/promises";
import checkFileExists from "../utils/checkFile.js";

const FILE_PATH = __joiner("carts.json");

class CartManager {
    async _read() {
        const exists = await checkFileExists(FILE_PATH);
        if (!exists) return [];
        const data = await fs.readFile(FILE_PATH, "utf-8");
        return JSON.parse(data);
    }

    async _write(data) {
        await fs.writeFile(FILE_PATH, JSON.stringify(data, null, 2));
    }

    async createCart() {
        const carts = await this._read();
        const newCart = {
            id: `cart_${Date.now()}`,
            products: [],
        };
        carts.push(newCart);
        await this._write(carts);
        return newCart;
    }

    async getCartById(id) {
        const carts = await this._read();
        return carts.find((c) => c.id === id) || null;
    }

    async addProductToCart(cartId, productId) {
        const carts = await this._read();
        const cart = carts.find((c) => c.id === cartId);

        if (!cart) return null;

        const existing = cart.products.find((p) => p.product === productId);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.products.push({ product: productId, quantity: 1 });
        }

        await this._write(carts);
        return cart;
    }
}

export default CartManager;
