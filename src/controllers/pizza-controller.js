const pizzas = require('../database/pizzas.json');

const getAllPizzas = (req, res) => {
  res.status(200).json({data: pizzas});
};

const getPizzaById = (req, res) => {
  const id = Number(req.params.id);

  const pizza = pizzas.find(p => p.id === id);

  if (!pizza) {
    return res.status(404).json({
      message: "Pizza não encontrada"
    });
  }

  res.status(200).json({data: pizza});
};

module.exports = {
  getAllPizzas,
  getPizzaById
};