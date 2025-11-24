// services/user.service.js
const inventoryRepository = require('../repositories/inventory.repository');

class InventoryService {
    //ENDPOINT #1
    async createProduct(productData) {
        // Example of business logic: validate email format
        if (!productData.productName || !productData.productQuantity) {
            throw new Error('Invalid product format');
        }
        // Example of business logic: check for duplicate email
        // Note: The database already has a UNIQUE constraint, but doing it here
        // allows for a friendlier error message.
        return await inventoryRepository.create(productData);
    }

    //ENDPOINT #2
    async getProductById(id) {
        const product = await inventoryRepository.findById(id);
        if (!product) {
            throw new Error('Product not found');
        }
        return product;
    }

    //ENDPOINT #3
    async decrementProduct(items) {
        for(const item of items) {
            if(!item.product_id || !item.quantity) {
                throw new Error('Each item must include product_id and quantity');
            }
            const product = await inventoryRepository.findById(item.product_id);
            if(!product) {
                throw new Error('Product not found');
            }
            const quantity = product.productQuantity = item.quantity;
            if(quantity < 0) {
                throw new Error('Invalid value to decrement item ${item.product_id}');
            }
            await inventoryRepository.decrementProduct(item.product_id, quantity);
        }
        return { updated: items.length, items };
    }
    //ENDPOINT #4
    async incrementProduct(items) {
        for(const item of items) {
            if(!item.product_id || !item.quantity) {
                throw new Error('Each item must include product_id and quantity');
            }
            const product = await inventoryRepository.findById(item.product_id);
            if(!product) {
                throw new Error('Product not found');
            }
            const quantity = product.productQuantity = item.quantity;
            if(quantity < 0) {
                throw new Error('Invalid value to increment item ${item.product_id}');
            }
            await inventoryRepository.incrementProduct(item.product_id, quantity);
        }
        return { updated: items.length, items };
    }

    async getAllProducts() {
        // Here you could add business logic, e.g., check user permissions
        return await inventoryRepository.findAll();
    }

    async updateProduct(id, productData) {
        const product = await inventoryRepository.findById(id);
        if (!product) {
            throw new Error('Product not found');
        }
        return await inventoryRepository.update(id, productData);
    }

    async deleteProduct(id) {
        const product = await inventoryRepository.findById(id);
        if (!product) {
            throw new Error('Product not found');
        }
        return await inventoryRepository.delete(id);
    }
}

module.exports = new InventoryService();
