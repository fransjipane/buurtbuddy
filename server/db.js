import * as mysql from "mysql2/promise";

export const pool = mysql.createPool({
    host: import.meta.env.DATABASE_HOST,
    user: import.meta.env.DATABASE_USER,
    password: import.meta.env.DATABASE_PASSWORD,
    database: DATABASE_NAME,
})