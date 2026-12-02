const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  dateStrings: true,
  ssl: {
    rejectUnauthorized: false
  }
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/patients', async (req, res) => {
  const name = (req.query.name || '').trim();

  if (!name) {
    return res.status(400).json({ error: 'Please enter a patient name.' });
  }

  try {
    const [rows] = await pool.execute(
      'SELECT patientid, name, DATE_FORMAT(DoB, "%Y-%m-%d") AS DoB FROM patients WHERE name = ?',
      [name]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'No patient found with that name.' });
    }

    res.json(rows);
  } catch (err) {
    console.error('Database query error:', err);
    res.status(500).json({ error: 'Failed to retrieve patient data.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});