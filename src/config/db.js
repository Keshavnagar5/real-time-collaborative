import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "mysql",              // docker service name
  user: "root",
  password: "root",
  database: "workspace_db",
  waitForConnections: true,
  connectionLimit: 10
});

console.log("✅ MySQL connected");

export default pool;
