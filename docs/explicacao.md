# Documentação do projeto

## Configurações do Ambiente

Iniciar o projeto pelo gerenciador de pacotes NPM:

```shell
npm init -y
```


Instalar as dependências

```shell
npm install express
```


Configuração do package.json para apontar o main para o arquivo server.js

```shell
"main": "server.js"
```

## Configuração dos dados estáticos

Foi criado um arquivo pizzas.json com os dados estáticos para os testes realizados.

Para isso, precisamos explicitar ao express no arquivo servers.js

```shell
app.use(express.json());
```

## Arquitetura utilizada para uma api estática

![Arquitetura](./images/arquitetura.png)


Foi utilizado o Node.js na versão v24.13.0. Por esse motivo, foi usado a flag --watch (Nativo do Node e etável a partir da v22.0.0) ao invés do pacote nodemon para automatizar a reinicialização ao desenvolver o projeto.

Para isso, temos que criar um script no package.json para rodar o projeto com essa opção:

```shell
"start": "node --watch server.js"
```


Para rodar o projeto:

```shell
npm run start
```

## Rotas criadas

No arquivo **pizza-routes**, foi criado um CRUD simples para os testes, utilizando os métodos POST, GET, PUT, DELETE. Cada rota está chamando sua função correspondente no arquivo **pizzaController**.

As funções de criar, atualizar e deletar, não editará o arquivo pizzas.json, pois quando é criado uma instância, ele fica salvo em memória.

### Rota para criar pizza

A função createPizza:
- receberá o corpo com os dados da requisição
- verificará se a instância pizzas possui alguma pizza com o id correspondente
- se sim, responderá que já existe
- caso contrário, criará e responderá que foi criada

![criar pizza](./images/criar-pizza.png)


Criar - pizza existente

![criar pizza existente](./images/criar-pizza-existente.png)

---

### Rota para listar as pizzas

A função getAllPizzas:
- responderá com um objeto json com os dados das pizzas

![Listar pizzas](./images/listar-pizzas.png)

---

### Rota para listar pizza pelo ID

A função getPizzaById:
- receberá o parâmetro pela url com o id
- verificará se a instância pizzas possui alguma pizza com o id correspondente
- se sim, responderá com um objeto json com os dados da pizza
- caso contrário, responderá que a pizza não foi encontrada

![listar pizza](./images/listar-pizza-pelo-id.png)


Listar - pizza não encontrada

![listar pizza](./images/listar-pizza-não-encontrada.png)

---

### Rota para atualizar pizza pelo ID

A função updatePizzaById:
- receberá o parâmetro pela url com o id
- verificará se a instância pizzas possui alguma pizza com o id correspondente
- se sim, receberá o corpo com os dados da requisição, atualiza a instância pizzas criando um novo objeto com a pizza atualizada utilizando o operador spread e responderá com esse novo objeto json com os dados da pizza
- caso contrário, responderá que a pizza não foi encontrada

![atualizar pizza](./images/atualizar-pizza-pelo-id.png)


Atualizar - pizza não encontrada

![atualizar pizza não encontrada](./images/atualizar-pizza-não-encontrada.png)

---

### Rota para deletar pizza pelo ID

A função deletePizzaById:
- receberá o parâmetro pela url com o id
- verificará se a instância pizzas possui alguma pizza com o id correspondente
- se sim, removerá a pizza da instância pizzas pelo id usando a função splice() e responderá que a pizza foi deletada
- caso contrário, responderá que a pizza não foi encontrada

![deletar pizza](./images/deletar-pizza-pelo-id.png)


Deletar - pizza não encontrada

![deletar pizza não encontrada](./images/deletar-pizza-não-encontrada.png)