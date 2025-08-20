import { Product } from "./models/Product";
import { InventoryService } from "./services/InventoryService";
import { User } from "./models/User";
import { OrderStatus } from "./models/Order";

const inventory = new InventoryService();

// termékek
inventory.addProduct(new Product("p1", "Laptop", 1200, "Erős gép"));
inventory.addProduct(new Product("p2", "Telefon", 800));
inventory.addProduct(new Product("p3", "Füles", 150, "Zajszűrős"));

// felhasználó
const user = new User("u1", "Ricsi", "ricsi@example.com");

// rendelés (laptop + telefon)
const order = user.placeOrder(["p1", "p2"], inventory);

if (!order) {
  console.log("Nem jött létre rendelés.");
} else {
  console.log("Rendelés ID:", order.getId());
  console.log(
    "Tételek:",
    order.getProducts().map(p => `${p.getName()} (${p.getPrice()}€)`).join(", ")
  );
  console.log("Összeg:", order.getTotalPrice(), "€");
  console.log("Állapot:", order.getStatus());

  // állapotváltás
  order.updateStatus(OrderStatus.SHIPPED);
  console.log("Frissített állapot:", order.getStatus());
}