export async function fetchProducts(limit = 10, offset = 0, category = "", name = "", sort = "") {
    let PRODUCTS_URL = `http://localhost:3000/products?limit=${limit}&offset=${offset}`;

    if (category) PRODUCTS_URL += `&category=${encodeURIComponent(category)}`;
    if (name) PRODUCTS_URL += `&name=${encodeURIComponent(name)}`;
    if (sort) PRODUCTS_URL += `&sort=${encodeURIComponent(sort)}`;

    const res = await fetch(PRODUCTS_URL);
    const data = await res.json();
    return {
        items: data.items,
        total: data.total
    };
}

export async function fetchEmployees(){
    let EMPLOYEES_URL = `http://localhost:3000/employees`;

    const res = await fetch(EMPLOYEES_URL);
    return await res.json();
}

export async function fetchOrders(){
    let ORDERS_URL = `http://localhost:3000/orders`;

    const res = await fetch(ORDERS_URL);
    return await res.json();
}

export async function fetchRatings(productId) {
    const RATINGS_URL = `http://localhost:3000/ratings/${productId}`;

    const res = await fetch(RATINGS_URL);
    return await res.json();
}

export async function addRating(productId, rating) {
    const ADD_RATING_URL = `http://localhost:3000/ratings`;

    const res = await fetch(ADD_RATING_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product_id: productId, rating })
    });
    return await res.json();
}

const API_URL = "http://localhost:3000/auth";

export async function loginUser(username, password) {
    const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Login failed");
    }

    return await res.json();
}

export async function logoutUser(token) {
    const res = await fetch(`${API_URL}/logout`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    return await res.json();
}

export async function registerUser(username, password) {
    const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Registration failed");
    }

    return await res.json();
}

export async function validateDiscountCode(code){
    const res = await fetch("http://localhost:3000/discount/validate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ code })
    });

    return await res.json();
}
