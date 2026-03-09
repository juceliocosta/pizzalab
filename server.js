const express = require('express');
const pizzaRouter = require('./src/routes/pizza-routes');
const app = express();
const PORT = 3000;

app.use(express.json());


app.use('/api', pizzaRouter);


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}/api/pizzas`);
});