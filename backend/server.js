const express = require('express');
const cors = require('cors');

const { processOrder } = require('./modules/paymentService');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send("Backend is running!");
});
app.get('/order', (req, res) => {
  res.send("Use POST method to place order");
});

app.post('/order', (req, res) => {
  console.log("Incoming request:", req.body);  

  const { balance, price } = req.body;

  const user = { id: 1, name: "Varsha", balance };
  const product = { id: 101, name: "Laptop", price };

  const result = processOrder(user, product);

  console.log("Processed result:", result);   

  res.json({ message: result });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
