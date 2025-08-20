import { Order } from "./Order";
import { Product } from "./Product";
import { IInventory } from "../interfaces/IInventory";

export class User {
  private id: string;
  private name: string;
  private email: string;

  constructor(id: string, name: string, email: string) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  getId(): string {
    return this.id;
  }
  getName(): string {
    return this.name;
  }
  getEmail(): string {
    return this.email;
  }

  // Rendelés leadása: készletből az ID-k alapján összegyűjtjük a termékeket
  placeOrder(productIds: string[], inventory: IInventory): Order | null {
    const items: Product[] = [];

    for (const pid of productIds) {
      const p = inventory.findProductById(pid);
      if (p) items.push(p);
    }

    if (items.length === 0) return null;

    const orderId = `ord_${Date.now()}`;
    return new Order(orderId, items);
  }
}