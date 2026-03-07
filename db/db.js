import mysql from 'mysql2/promise';
import dotenv from 'dotenv'

dotenv.config()

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4',
  collation: 'utf8mb4_unicode_ci',
  timezone: 'Z',
  ssl: {
    rejectUnauthorized: false
  }
});

// Executar SET NAMES na conexão
pool.on('connection', function(connection) {
  connection.query('SET NAMES utf8mb4');
  connection.query('SET CHARACTER SET utf8mb4');
  connection.query('SET COLLATION_CONNECTION = utf8mb4_unicode_ci');
});

export const db = pool