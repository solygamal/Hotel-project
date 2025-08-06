const express = require('express');
const dotenv = require('dotenv');

const jwt = require('jsonwebtoken');
const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');

dotenv.config();
const app = express();
app.use(express.json());

app.use('/', authRoutes);
app.use('/posts', postRoutes);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});