import { Product } from "./Product";

export enum OrderStatus {
  NEW = "Új",
  PROCESSING = "Feldolgozás alatt",
  SHIPPED = "Kiszállítva"
}

export class Order {
  private id: string;
  private products: Product[];
  private status: OrderStatus;

  constructor(id: string, products: Product[]) {
    this.id = id;
    this.products = products;
    this.status = OrderStatus.NEW;
  }

  getId(): string {
    return this.id;
  }

  getProducts(): Product[] {
    return this.products;
  }

  getStatus(): OrderStatus {
    return this.status;
  }

  updateStatus(newStatus: OrderStatus): void {
    this.status = newStatus;
  }

  getTotalPrice(): number {
    return this.products.reduce((sum, p) => sum + p.getPrice(), 0);
  }
}