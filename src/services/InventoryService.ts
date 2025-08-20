import { Product } from "../models/Product";
import { IInventory } from "../interfaces/IInventory";

export class InventoryService implements IInventory {
  private products: Product[] = [];

  addProduct(product: Product): void {
    this.products.push(product);
  }

  removeProductById(id: string): void {
    this.products = this.products.filter(p => p.getId() !== id);
  }

  findProductById(id: string): Product | undefined {
    return this.products.find(p => p.getId() === id);
  }

  findProductByName(name: string): Product[] {
    return this.products.filter(p =>
      p.getName().toLowerCase().includes(name.toLowerCase())
    );
  }

  listAllProducts(): Product[] {
    return this.products;
  }
}