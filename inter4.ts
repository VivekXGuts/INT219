interface Product {
    name: string;
    category: string;
    price: number;
    color: string;
}

let product1: Product = {
    name: "Laptop",
    category: "Electronics",
    price: 60000,
    color: "Silver"
};

let product2: Product = {
    name: "Shoes",
    category: "Fashion",
    price: 2500,
    color: "Black"
};

function displayProducts() {
    const output = document.getElementById("output");

    if (output) {
        output.innerHTML =
            "<h3>Product 1</h3>" +
            "Name: " + product1.name + "<br>" +
            "Category: " + product1.category + "<br>" +
            "Price: " + product1.price + "<br>" +
            "Color: " + product1.color + "<br><br>" +

            "<h3>Product 2</h3>" +
            "Name: " + product2.name + "<br>" +
            "Category: " + product2.category + "<br>" +
            "Price: " + product2.price + "<br>" +
            "Color: " + product2.color;
    }
}

displayProducts();