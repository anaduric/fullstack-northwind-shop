import mysql2 from "mysql2/promise"

export const dbConn = await mysql2.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: "root",
    password: "DeinSicheresPasswort",
    database: "northwind",
    dateStrings: true
})