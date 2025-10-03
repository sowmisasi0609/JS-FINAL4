export class Product {
    constructor(id, name, price, stock) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.stock = stock;
    }
}

// Fetch products from JSON
export const fetchProducts = async () => {
    try {
        const response = await fetch('products.json');
        if (!response.ok) throw new Error("Failed to fetch products");
        const data = await response.json();
        return data.map(p => new Product(p.id, p.name, p.price, p.stock));
    } catch (error) {
        console.error(error);
        return [];
    }
};
