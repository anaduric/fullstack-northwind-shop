// getProducts() test
async function testGetProducts(){
    console.log("test: get products");
    const res = await fetch("http://localhost:3000/products");
    if(res.ok) console.log("success");
}

await testGetProducts();

// getProductById() test
async function testGetProductById(){
    console.log("test: get product by id");
    const res = await fetch("http://localhost:3000/products/1")
    if(res.ok) console.log("success");
}

await testGetProductById();

// updateProducts() test
async function testUpdateProducts(){
    const testData = {product_name: 'Northwind Traders Syrup', list_price: 15.0000, category: 'Condiments'};
    console.log("test: update products");

    const res = await fetch("http://localhost:3000/products/3", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(testData)
    });
    if(res.ok) console.log("success");
}

await testUpdateProducts();

// getOrders() test
async function testGetOrders(){
    console.log("test: get orders");
    const res = await fetch("http://localhost:3000/orders");
    if(res.ok) console.log("success")
}

await testGetOrders();

// deleteOrder() test
async function testDeleteOrder(){
    console.log("test: delete order");
    const res = await fetch('http://localhost:3000/orders/82', {
        method: "DELETE"
    });
    if(res.ok) console.log("success");
}

await testDeleteOrder();

// test addProduct();
async function testAddProduct(){
    const testData = {product_name: 'Northwind Traders Coconut Oil', list_price: 20.0000, category: 'Oil'};
    console.log("test: add product");

    const res = await fetch("http://localhost:3000/products", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(testData)
    });
    if(res.ok) console.log("success");
}

await testAddProduct();