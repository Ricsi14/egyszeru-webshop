import { Product } from "../models/Product";

export interface IInventory {
  addProduct(product: Product): void;
  removeProductById(id: string): void;
  findProductById(id: string): Product | undefined;
  findProductByName(name: string): Product[];
  listAllProducts(): Product[];
}