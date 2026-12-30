import "dotenv/config";
import { createPool } from "mysql2/promise";

export const DbConection = (obj = {}) => {
  return createPool({
    host: process.env.MYSQL_HOST,
    user: "root",
    password: process.env.MYSQL_ROOT_PASSWORD,
    port: process.env.MYSQL_PORT,
    // user: process.env.MYSQL_USER,
    // password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    namedPlaceholders: false,
    waitForConnections: true, // When busy connection it waits till unoccupied
    connectionLimit: 10, // Max idle connections in simultaneus connections
    maxIdle: 10, // max idle inactives open connections, default is equal to connectionLimit
    idleTimeout: 60000, // idle connections timeout, in milliseconds, the default value 60000
    queueLimit: 0, // 0 means no limit, change to other pool or waits when limit is exceeded
    enableKeepAlive: true, // keep alive the socket to avoid silent disconnects
    keepAliveInitialDelay: 0, // initial time before send the first package, 0 signs the default socket behaviour
    ssl: {
      rejectUnauthorized: false,
    },
    ...obj,
  });
};
