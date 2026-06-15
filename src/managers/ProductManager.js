import __joiner from "../utils/paths.js";
import fs from "fs/promises";
import checkFileExists from "../utils/checkFile.js";

const FILE_PATH = __joiner("products.json");

class ProductManager {
    async _read() {
        const exists = await checkFileExists(FILE_PATH);
        if (!exists) return [];
        const data = await fs.readFile(FILE_PATH, "utf-8");
        return JSON.parse(data);
    }

    async _write(data) {
        await fs.writeFile(FILE_PATH, JSON.stringify(data, null, 2));
    }

    async getProducts() {
        return await this._read();
    }

    async getProductById(id) {
        const products = await this._read();
        return products.find((p) => p.id === id) || null;
    }

    async addProduct({ title, description, code, price, status, stock, category, thumbnails }) {
        if (!title || !description || !code || price === undefined || stock === undefined || !category) {
            throw new Error("Faltan campos obligatorios: title, description, code, price, stock, category");
        }

        const products = await this._read();

        const codeExists = products.some((p) => p.code === code);
        if (codeExists) throw new Error(`Ya existe un producto con el código: ${code}`);

        const newProduct = {
            id: `prod_${Date.now()}`,
            title,
            description,
            code,
            price,
            status: status !== undefined ? status : true,
            stock,
            category,
            thumbnails: thumbnails || [],
        };

        products.push(newProduct);
        await this._write(products);
        return newProduct;
    }

    async updateProduct(id, fields) {
        const products = await this._read();
        const index = products.findIndex((p) => p.id === id);

        if (index === -1) return null;


        const { id: _ignoredId, ...safeFields } = fields;

        products[index] = { ...products[index], ...safeFields, id };

        await this._write(products);
        return products[index];
    }

    async deleteProduct(id) {
        const products = await this._read();
        const index = products.findIndex((p) => p.id === id);

        if (index === -1) return null;

        const [deleted] = products.splice(index, 1);
        await this._write(products);
        return deleted;
    }
}

export default ProductManager;
