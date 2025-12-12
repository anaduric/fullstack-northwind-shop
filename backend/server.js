// noinspection JSCheckFunctionSignatures

import express from "express";
import cors from "cors";
import productsRouter from "./routes/products.js";
import employeesRouter from "./routes/employees.js";
import ordersRouter from "./routes/orders.js"
import orderDetailsRouter from "./routes/order_details.js"
import ratingsRouter from "./routes/ratings.js"
import authRouter from "./routes/auth.js"
import discountRouter from "./routes/discount.js"

const app = express();

app.use(cors());
app.use(express.json());

app.use("/products", productsRouter);
app.use("/employees", employeesRouter);
app.use("/orders", ordersRouter);
app.use("/ratings", ratingsRouter);
app.use("/order-details", orderDetailsRouter);
app.use("/auth", authRouter);
app.use("/discount", discountRouter)

app.listen(3000);