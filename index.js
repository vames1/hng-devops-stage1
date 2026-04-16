const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.status(200).json({ message: 'API is running' });
});

app.get('/health', (req, res) => {
  res.status(200).json({ message: 'healthy' });
});

app.get('/me', (req, res) => {
  res.status(200).json({
    name: 'Victor Oluwaseyi Akindiose',
    email: 'victoroluwaseyi2018@gmail.com',
    github: 'https://github.com/vames1',
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
