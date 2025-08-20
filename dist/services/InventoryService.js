"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryService = void 0;
class InventoryService {
    constructor() {
        this.products = [];
    }
    addProduct(product) {
        this.products.push(product);
    }
    removeProductById(id) {
        this.products = this.products.filter(p => p.getId() !== id);
    }
    findProductById(id) {
        return this.products.find(p => p.getId() === id);
    }
    findProductByName(name) {
        return this.products.filter(p => p.getName().toLowerCase().includes(name.toLowerCase()));
    }
    listAllProducts() {
        return this.products;
    }
}
exports.InventoryService = InventoryService;
