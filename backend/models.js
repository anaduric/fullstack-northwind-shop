// noinspection SqlNoDataSourceInspection

import {dbConn} from "./db.js";

export async function getProducts(options = {}) {
    let sqlStatement = "SELECT * FROM products";

    const conditions = [];
    const params = [];

    if (options.category !== undefined) {
        conditions.push("category = ?");
        params.push(options.category);
    }

    if (options.name !== undefined) {
        conditions.push("product_name LIKE ?");
        params.push(`%${options.name}%`);
    }

    if (conditions.length > 0) {
        sqlStatement += " WHERE " + conditions.join(" AND ");
    }

    if (options.sort !== undefined) {
        if (options.sort === "price_asc") {
            sqlStatement += " ORDER BY list_price ASC";
        } else if (options.sort === "price_desc") {
            sqlStatement += " ORDER BY list_price DESC";
        }
    }

    if (options.limit !== undefined) {
        sqlStatement += " LIMIT ?";
        params.push(options.limit);
    }

    if (options.offset !== undefined) {
        sqlStatement += " OFFSET ?";
        params.push(options.offset);
    }

    const [results] = await dbConn.query(sqlStatement, params);
    return results;
}

export async function countProducts(options = {}) {
    let sqlStatement = "SELECT COUNT(*) as total FROM products";
    const conditions = [];
    const params = [];

    if (options.category !== undefined) {
        conditions.push("category = ?");
        params.push(options.category);
    }

    if (conditions.length > 0) {
        sqlStatement += " WHERE " + conditions.join(" AND ");
    }

    const [rows] = await dbConn.query(sqlStatement, params);
    return rows[0].total;
}

export async function getProductById(id){
    let sqlStatement = "SELECT * FROM products WHERE id = ?";
    const params = [id];
    await dbConn.query(sqlStatement, params)
}

export async function deleteProduct(id) {
    let sqlStatement = "DELETE FROM products WHERE id = ?";
    const params = [id];
    await dbConn.query(sqlStatement, params)
}

export async function addProduct(data) {
    const sqlStatement = "INSERT INTO products (product_name, list_price, category)VALUES (?, ?, ?)";
    const params = [data.product_name, data.list_price, data.category];
    const [result] = await dbConn.query(sqlStatement, params);
    return result;
}

export async function updateProduct(id, data) {
    const sqlStatement = "UPDATE products SET product_name = ?, list_price = ?, category = ? WHERE id = ?";
    const params = [data.product_name, data.list_price, data.category, id];
    await dbConn.query(sqlStatement, params);
}


export async function getEmployees() {
    let sqlStatement = "SELECT * FROM employees";
    const [results] = await dbConn.query(sqlStatement);
    return results;
}

export async function getOrders() {
    let sqlStatement = "SELECT * FROM orders";
    const [results] = await dbConn.query(sqlStatement);
    return results;
}

export async function getOrderById(id) {
    let sqlStatement = "SELECT * FROM orders WHERE id = ?";
    const params = [id];
    await dbConn.query(sqlStatement, params);
}

export async function deleteOrder(id) {
    let sqlStatement = "DELETE FROM orders WHERE id = ?";
    const params = [id];
    await dbConn.query(sqlStatement, params)
}

export async function addOrder(data) {
    let sqlStatement = "INSERT INTO orders (order_date, ship_name, ship_city, ship_zip_postal_code, ship_address, payment_type, discount_code, discount_percent) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    const params = [data.order_date, data.ship_name, data.ship_city, data.ship_zip_postal_code, data.ship_address, data.payment_type, data.discount_code || null, data.discount_percent || 0];
    const [result] = await dbConn.query(sqlStatement, params);
    return result;
}

export async function updateOrder(id, data) {
    let sqlStatement = "UPDATE orders SET order_date = ?, ship_name = ?, ship_city = ?, ship_zip_postal_code = ?, ship_address = ?, payment_type = ? WHERE id = ?";
    const params = [data.order_date, data.ship_name, data.ship_city, data.ship_zip_postal_code, data.ship_address, data.payment_type, id];
    await dbConn.query(sqlStatement, params);
}

export async function getOrderDetails(){
    let sqlStatement = "SELECT * FROM order_details";
    const [results] = await dbConn.query(sqlStatement);
    return results;
}

export async function addOrderDetail(data) {
    const sql = "INSERT INTO order_details (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)";
    const params = [data.order_id, data.product_id, data.quantity, data.unit_price];
    const [result] = await dbConn.query(sql, params);
    return result;
}

export async function getRatingsByProductId(productId) {
    const sql = "SELECT * FROM ratings WHERE product_id = ?";
    const params = [productId];
    await dbConn.query(sql, params);
}

export async function addRating(productId, rating) {
    const sql = "INSERT INTO ratings (product_id, rating) VALUES (?, ?)";
    const params = [productId, rating];
    await dbConn.query(sql, params);
}

export async function getAverageRating(productId){
    const sql = "SELECT AVG(rating) as avgRating, COUNT(*) as count FROM ratings WHERE product_id = ?";
    const params = [productId];
    const [rows] = await dbConn.query(sql, params);
    return rows[0] || { avgRating: 0, count: 0 };
}

export async function getUserByUsername(username) {
    const sql = "SELECT * FROM users WHERE username = ?";
    const params = [username];
    const [rows] = await dbConn.query(sql, params);
    return rows[0];
}

export async function createUser(username, passwordHash) {
    const sql = "INSERT INTO users (username, password_hash) VALUES (?, ?)";
    const params = [username, passwordHash];
    const [result] = await dbConn.query(sql, params);
    return result;
}

export async function createSession(userId, token) {
    const sql = "INSERT INTO sessions (user_id, session_token) VALUES (?, ?)";
    const params = [userId, token];
    const [result] = await dbConn.query(sql, params);
    return result;
}

export async function deleteSession(token) {
    const sql = "DELETE FROM sessions WHERE session_token = ?";
    const params = [token];
    await dbConn.query(sql, params);
}

export async function getSessionByToken(token) {
    const sql = "SELECT * FROM sessions WHERE session_token = ?";
    const params = [token];
    const [rows] = await dbConn.query(sql, params);
    return rows[0];
}

export async function validateDiscountCode(code){
    const sql = "SELECT * FROM discount_codes WHERE code = ? AND (expires_at IS NULL OR expires_at > NOW()) AND used < max_uses";
    const params = [code];
    const [rows] = await dbConn.query(sql, params);
    return rows[0] || null;
}