import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 3306,

  ssl: {
    rejectUnauthorized: false,
  },

  waitForConnections: true,
  waitForConnections: true,
  connectionLimit: 10,
});

export const safeExecute = async (sql, params = []) => {
  const [rows] = await db.execute(sql, params);
  return rows;
};

export default db;


