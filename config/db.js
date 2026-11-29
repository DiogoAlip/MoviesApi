import "dotenv/config";
import { createConnection } from "mysql2/promise";

export const DbConection = async (obj = {}) => {
  return await createConnection({
    host: process.env.MYSQL_HOST,
    // user: "root",
    // password: process.env.MYSQL_ROOT_PASSWORD,
    port: process.env.MYSQL_PORT,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    namedPlaceholders: false,
    ...obj,
  });
};
