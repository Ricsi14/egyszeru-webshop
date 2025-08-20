"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = exports.OrderStatus = void 0;
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["NEW"] = "\u00DAj";
    OrderStatus["PROCESSING"] = "Feldolgoz\u00E1s alatt";
    OrderStatus["SHIPPED"] = "Kisz\u00E1ll\u00EDtva";
})(OrderStatus || (exports.OrderStatus = OrderStatus = {}));
class Order {
    constructor(id, products) {
        this.id = id;
        this.products = products;
        this.status = OrderStatus.NEW;
    }
    getId() {
        return this.id;
    }
    getProducts() {
        return this.products;
    }
    getStatus() {
        return this.status;
    }
    updateStatus(newStatus) {
        this.status = newStatus;
    }
    getTotalPrice() {
        return this.products.reduce((sum, p) => sum + p.getPrice(), 0);
    }
}
exports.Order = Order;
