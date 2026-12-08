import pg from "pg";
import dotenv from "dotenv";

dotenv.config(); // loads the variable from .env file 

const {Pool} = pg; // create a new pool of connections to the database

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

export default pool;