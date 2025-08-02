// https://medium.com/@eslmzadpc13/how-to-connect-a-postgres-database-to-express-a-step-by-step-guide-b2fffeb8aeac
const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  password: '1979',
  host: 'localhost',
  port: 5432, // default Postgres port
  database: 'crud'
});

module.exports = {
  query: (text, params) => pool.query(text, params)
};