const express = require('express');
const router = express.Router();
const {clienteController} = require("../controllers/clienteController");

// GET /cliente -> Listar todos os clientes
router.get("/cliente", clienteController.listarTodos);

// POST /cliente -> Criar um novo cliente
router.post("/cliente", clienteController.criarCliente);

module.exports = {clienteRoutes: router};