import * as mysql from "mysql2/promise";

export const pool = mysql.createPool({
    host: `localhost`,
    user: `remcominner`,
    password: `ikdoeict123`,
    database: `buurtbuddydb`,
})