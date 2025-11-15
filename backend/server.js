// noinspection JSCheckFunctionSignatures

import express from "express";
import cors from "cors";
import productsRouter from "./routes/products.js";
import employeesRouter from "./routes/employees.js";
import ordersRouter from "./routes/orders.js"
import orderDetailsRouter from "./routes/order_details.js"
import ratingsRouter from "./routes/ratings.js"

const app = express();

app.use(cors());
app.use(express.json());

const ADMIN_USERNAME = "root";
const ADMIN_PASSWORD = "DeinSicheresPasswort";

function basicAuth(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        res.setHeader("WWW-Authenticate", 'Basic realm="Admin Area"');
        return res.status(401).send("Unauthorized");
    }

    const base64Credentials = authHeader.split(" ")[1];
    const credentials = Buffer.from(base64Credentials, "base64").toString("ascii");
    const [username, password] = credentials.split(":");

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        return next();
    }

    res.setHeader("WWW-Authenticate", 'Basic realm="Admin Area"');
    return res.status(401).send("Unauthorized");
}

app.use("/products", productsRouter);
app.use("/employees", employeesRouter);
app.use("/orders", ordersRouter);
app.use("/ratings", ratingsRouter);
app.use("/order-details", basicAuth, orderDetailsRouter);

app.listen(3000);