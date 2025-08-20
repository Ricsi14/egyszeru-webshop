"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const Order_1 = require("./Order");
class User {
    constructor(id, name, email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    getEmail() {
        return this.email;
    }
    // Rendelés leadása: készletből az ID-k alapján összegyűjtjük a termékeket
    placeOrder(productIds, inventory) {
        const items = [];
        for (const pid of productIds) {
            const p = inventory.findProductById(pid);
            if (p)
                items.push(p);
        }
        if (items.length === 0)
            return null;
        const orderId = `ord_${Date.now()}`;
        return new Order_1.Order(orderId, items);
    }
}
exports.User = User;
