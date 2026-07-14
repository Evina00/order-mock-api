const express = require('express');
const cors = require('cors');
const orders = require('./data/orders');

const app = express();
const PORT = process.env.PORT || 3001;
const VALID_API_KEY = process.env.ORDER_API_KEY; 


app.use(cors());

function checkApiKey(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader?.replace('Bearer ', '');

  if (!token || token !== VALID_API_KEY) {
    return res.status(401).json({ error: 'Unauthorized: invalid API key' });
  }
  next();
}


app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Order Mock API is running' });
});


app.get('/orders', checkApiKey, (req, res) => {
  const email = req.query.email;

  if (!email) {
    return res.status(400).json({ error: 'Missing email query parameter' });
  }

  const result = orders[email] || [];
  res.json({ orders: result });
});

app.listen(PORT, () => {
  console.log(` Order Mock API running at http://localhost:${PORT}`);
});