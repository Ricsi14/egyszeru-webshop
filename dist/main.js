"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Product_1 = require("./models/Product");
const InventoryService_1 = require("./services/InventoryService");
const User_1 = require("./models/User");
const Order_1 = require("./models/Order");
const inventory = new InventoryService_1.InventoryService();
// termékek
inventory.addProduct(new Product_1.Product("p1", "Laptop", 1200, "Erős gép"));
inventory.addProduct(new Product_1.Product("p2", "Telefon", 800));
inventory.addProduct(new Product_1.Product("p3", "Füles", 150, "Zajszűrős"));
// felhasználó
const user = new User_1.User("u1", "Ricsi", "ricsi@example.com");
// rendelés (laptop + telefon)
const order = user.placeOrder(["p1", "p2"], inventory);
if (!order) {
    console.log("Nem jött létre rendelés.");
}
else {
    console.log("Rendelés ID:", order.getId());
    console.log("Tételek:", order.getProducts().map(p => `${p.getName()} (${p.getPrice()}€)`).join(", "));
    console.log("Összeg:", order.getTotalPrice(), "€");
    console.log("Állapot:", order.getStatus());
    // állapotváltás
    order.updateStatus(Order_1.OrderStatus.SHIPPED);
    console.log("Frissített állapot:", order.getStatus());
}
