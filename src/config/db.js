import pkg from 'pg';
                                                                                                                                                                                                                                                                                              import dotenv from 'dotenv';
dotenv.config();
const { Pool } = pkg;


const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
 
});

console.log("user>>>>>>", process.env.DB_USER);

pool.on('connect', () => {
  console.log('connected pool established with database');
});

pool.on('error', (err) => {
  console.error('Error in the pool', err);
});

// // Test connection
// (async () => {
//   try {
//     const result = await pool.query('SELECT current_database();');
//     console.log('Current database:', result.rows[0].current_database);
//   } catch (err) {
//     console.error('Connection test error:', err);
//   }
// })();

export default pool;