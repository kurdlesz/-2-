const StoreItemPrototype = {
    getSummary() {
        return `${this.constructor.name}: ${JSON.stringify(this)}`;
    },
    printSummary() {
        console.log(this.getSummary());
    }
};

class Product {
    constructor(name, price, category) {
        this.name = name;
        this.price = price;
        this.category = category;
    }
}
Object.setPrototypeOf(Product.prototype, StoreItemPrototype);

class Order {
    constructor(id) {
        this.id = id;
        this.items = [];
        this.totalAmount = 0;
    }

    addProduct(product) {
        this.items.push(product);
        this.totalAmount += product.price;
        console.log(`До замовлення #${this.id} додано "${product.name}" (${product.price} грн). Поточна сума: ${this.totalAmount} грн.`);
    }
}
Object.setPrototypeOf(Order.prototype, StoreItemPrototype);

class Customer {
    constructor(name) {
        this.name = name;
        this.orders = [];
    }

    addOrder(order) {
        this.orders.push(order);
        console.log(`Замовлення #${order.id} додано до профілю клієнта ${this.name}.`);
    }

    viewOrders() {
        console.log(`\n=== Замовлення клієнта: ${this.name} ===`);
        if (this.orders.length === 0) {
            console.log("Замовлень немає.");
            return;
        }

        this.orders.forEach((order) => {
            const productsNames = order.items.map((item) => item.name).join(", ");
            console.log(`Замовлення #${order.id} | Товари: [${productsNames}] | Сума: ${order.totalAmount} грн`);
        });
    }
}
Object.setPrototypeOf(Customer.prototype, StoreItemPrototype);

const product1 = new Product("Механічна клавіатура", 3400, "Периферія");
const product2 = new Product("Ігрова миша", 2100, "Периферія");
const product3 = new Product("SSD NVMe 1TB", 2950, "Комплектуючі");

product1.printSummary();
product2.printSummary();

const order1 = new Order(1);
order1.addProduct(product1);
order1.addProduct(product2);
order1.printSummary();

const order2 = new Order(2);
order2.addProduct(product3);

const customer = new Customer("Максим");
customer.addOrder(order1);
customer.addOrder(order2);
customer.printSummary();
customer.viewOrders();