const express = require('express');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/patients', async (req, res) => {
  const name = (req.query.name || '').trim();

  if (!name) {
    return res.status(400).json({ error: 'Please enter a patient name.' });
  }

  try {
    const { rows } = await pool.query(
      'SELECT patientid, name, TO_CHAR(dob, \'YYYY-MM-DD\') AS "DoB" FROM patients WHERE name = $1',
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