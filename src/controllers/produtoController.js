const {produtoModel} = require("../models/produtoModel");

const produtoController = {
    //--------------------
    //Listar todos os produtos
    // GET /produtos
    //--------------------

    listarProdutos: async (req, res)=>{
        try {
            
            const produtos = await produtoModel.buscarTodos();

            res.status(200).json(produtos);

        } catch (error) {
           console.error('Error ao listar produtos:', error);
           res.status(500).json({message: 'Erro ao buscar produtos'});
        }
    },

    //--------------------
    //Criar um novo produto
    // POST /produtos
    /*
        {
          "nomeProduto":"Valor",
          "precoProduto": 0.00
        }
    */
    //----

    criarProduto: async (req,res)=>{
        try {
            
            const {nomeProduto, precoProduto} = req.body;

            if (nomeProduto == undefined || precoProduto == undefined || isNaN(precoProduto)) {
                return res.status(400).json({erro:'Campos obrigatórios não preenchidos'});
            }

            await produtoModel.inserirProduto(nomeProduto, precoProduto);

            res.status(201).json({message: 'Produto cadastrado com sucesso!'});

        } catch (error) {
            console.error('Error ao casdastrar produto:', error);
            res.status(500).json({erro:'Erro no servidor ao cadastar produto!'});
        }
    }
}

module.exports = {produtoController};