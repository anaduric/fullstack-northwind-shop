import mysql2 from "mysql2/promise"

export const dbConn = await mysql2.createConnection({
    host: "localhost",
    user: "root",
    password: "DeinSicheresPasswort",
    database: "northwind",
    dateStrings: true
})