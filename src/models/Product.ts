export class Product {
    private id: string;
    private name: string;
    private price: number;
    // opcionális mező – exactOptionalPropertyTypes miatt legyen explicit union
    private description: string | undefined;
  
    constructor(id: string, name: string, price: number, description?: string) {
      this.id = id;
      this.name = name;
      this.price = price;
      this.description = description;
    }
  
    getId(): string {
      return this.id;
    }
    getName(): string {
      return this.name;
    }
    getPrice(): number {
      return this.price;
    }
    getDescription(): string | undefined {
      return this.description;
    }
  }