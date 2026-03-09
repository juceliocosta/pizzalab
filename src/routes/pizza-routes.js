const express = require('express');
const router = express.Router();
const pizzaController = require('../controllers/pizza-controller');

router.post('/pizzas/', pizzaController.createPizza);

router.get('/pizzas/', pizzaController.getAllPizzas);
router.get('/pizzas/:id', pizzaController.getPizzaById);

router.put('/pizzas/:id', pizzaController.updatePizzaById);

router.delete('/pizzas/:id', pizzaController.deletePizzaById);


module.exports = router;
