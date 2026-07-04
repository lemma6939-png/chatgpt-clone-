import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "gpt-admin",
  password: "123456",
  database: "gpt-clone",
  waitForConnections: true,
  connectionLimit: 10,
});
export const safeExecute = async (sql, params = []) => {
  const [rows] = await db.execute(sql, params);
  return rows;
};

export default db;
