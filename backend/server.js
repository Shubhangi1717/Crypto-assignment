const express = require('express');
const cors = require('cors');
const coinRoutes = require('./src/routes/coins');

const app = express();
require('dotenv').config();

app.use(cors());
app.use('/api/coins', coinRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});