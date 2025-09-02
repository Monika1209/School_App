import mysql from "mysql2/promise";

export async function connectDB() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",      
    password: "mysql333701", 
    database: "schoolDB"
  });
  return connection;
}
