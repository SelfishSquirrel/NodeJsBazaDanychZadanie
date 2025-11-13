const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const PORT = 3000;

const config = {
  host: 'localhost',
  user: 'root',
  password: '',          
  database: 'students'
};

async function query(sql, params = []) {
  let connection;
  try {
    connection = await mysql.createConnection(config);
    const [rows] = await connection.execute(sql, params);
    return rows;
  } catch (err) {
    console.error('Ошибка SQL:', err.message);
    throw err;
  } finally {
    if (connection) connection.end();
  }
}

app.get('/grades', async (req, res) => {
  try {
    const data = await query('SELECT * FROM grades');
    res.json(data); 
  } catch (err) {
    res.status(500).json({ error: 'Ошибка базы данных' });
  }
});


app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});