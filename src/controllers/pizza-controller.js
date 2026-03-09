const pizzas = require('../database/pizzas.json');


// --------------------------------------------------------------------------
const createPizza = (req, res) => {
  const newPizza = req.body;
  console.log(req.body);
  const id = pizzas.findIndex(p => p.id === newPizza.id);

  if (id !== -1) {
    return res.status(400).json({
      message: "Pizza já existe"
    });
  }

  pizzas.push(newPizza);

  res.status(201).json({message: "Pizza criada com sucesso"});
};

// --------------------------------------------------------------------------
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

// --------------------------------------------------------------------------
const updatePizzaById = (req, res) => {
  const id = Number(req.params.id);
  const pizzaIndex = pizzas.findIndex(p => p.id === id);

  if (pizzaIndex === -1) {
    return res.status(404).json({
      message: "Pizza não encontrada"
    });
  }

  // uso do operador spread para atualizar somente os campos enviados
  pizzas[pizzaIndex] = {...pizzas[pizzaIndex], ...req.body};

  res.status(200).json({message: "Pizza atualizada com sucesso"});
};

// --------------------------------------------------------------------------
const deletePizzaById = (req, res) => {
  const id = Number(req.params.id);
  const pizzaIndex = pizzas.findIndex(p => p.id === id);

  if (pizzaIndex === -1) {
    return res.status(404).json({
      message: "Pizza não encontrada"
    });
  }

  pizzas.splice(pizzaIndex, 1);

  res.status(200).json({message: "Pizza deletada com sucesso"});
};
// --------------------------------------------------------------------------

module.exports = {
  getAllPizzas,
  getPizzaById,
  createPizza,
  updatePizzaById,
  deletePizzaById
};