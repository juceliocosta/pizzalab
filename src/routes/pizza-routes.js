const express = require('express');
const router = express.Router();
const pizzaController = require('../controllers/pizza-controller');

router.get('/pizzas/', pizzaController.getAllPizzas);
router.get('/pizzas/:id', pizzaController.getPizzaById);

module.exports = router;
