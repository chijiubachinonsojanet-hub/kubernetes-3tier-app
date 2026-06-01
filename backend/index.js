const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://mongo-service:27017/k8sdb');

app.get('/', (req, res) => {
  res.json({ message: 'Backend is running!', db: 'MongoDB connected' });
});

app.listen(3000, () => {
  console.log('Backend running on port 3000');
});