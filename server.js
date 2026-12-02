const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = 3000;

// Update user and password to match your local MySQL credentials
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'your_mysql_password',
  database: 'clinic_db',
  dateStrings: true
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/patients', async (req, res) => {
  const name = (req.query.name || '').trim();

  if (!name) {
    return res.status(400).json({ error: 'Please enter a patient name.' });
  }

  try {
    // Parameterized query prevents SQL injection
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
  console.log(`Server running at http://localhost:${PORT}`);
});