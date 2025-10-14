/*const express = require('express');
const app = express();
const {produtosRoutes} = require("./src/routes/produtoRoutes");

const PORT = 8081;

app.use(express.json());

app.use('/', produtosRoutes);

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em https://localhost:${PORT}`);
});*/

const express = require('express');
const app = express();
const {clienteRoutes} = require("./src/routes/clienteRoutes");

const PORT = 8081;

app.use(express.json());

app.use('/', clienteRoutes);

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em https://localhost:${PORT}`);
});