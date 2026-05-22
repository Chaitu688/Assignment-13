import mysql from "mysql2/promise";

let pool;

const connectMySql = async () => {
  try {
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
      port: Number(process.env.MYSQL_PORT || 3306),
      waitForConnections: true,
      connectionLimit: 10
    });

    const connection = await pool.getConnection();
    console.log("MySQL connected successfully");
    connection.release();
  } catch (error) {
    console.log("Error while connecting MySQL");
    console.log(error.message);
  }
};

const getMySqlPool = () => pool;

export { connectMySql as default, getMySqlPool };
