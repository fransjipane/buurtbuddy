import * as mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config()

if (process.env.DATABASE_HOST === 'development') {
    dotenv.config({ path: '.env.development' });
} else {
    dotenv.config({ path: '.env' });
}
if (process.env.DATABASE_USER === 'development') {
    dotenv.config({ path: '.env.development' });
} else {
    dotenv.config({ path: '.env' });
}
if (process.env.DATABASE_PASSWORD === 'development') {
    dotenv.config({ path: '.env.development' });
} else {
    dotenv.config({ path: '.env' });
}
if (process.env.NODE_ENV === 'development') {
    dotenv.config({ path: '.env.development' });
} else {
    dotenv.config({ path: '.env' });
}

export const pool = mysql.createPool({
    host: `localhost`,
    user: `remcominner`,
    password: `ikdoeict123`,
    database: `buurtbuddydb`,
})