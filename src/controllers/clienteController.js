const {clienteModel} = require("../models/clienteModel");

//Listar os clientes ja existentes
const clienteController = {
    listarTodos: async (req, res)=>{
        try {
            const clientes = await clienteModel.buscarTodos();

            res.status(200).json(clientes);


        } catch (error) {
            console.error('Erro ao lista os clientes:', error);
            res.status(500).json({message: 'Erro ao buscar clientes'});
        }
    },

    //Criar um cliente pelo body do "insomia"
    criarCliente: async (req, res)=>{
        try {
            const {nomeCliente, cpfCliente} = req.body;
            
            if (nomeCliente == undefined || cpfCliente == undefined ){
                return res.status(400).json({erro: 'Campos obrigatótios não preenchidos'});
            }

            await clienteModel.inserirCliente(nomeCliente, cpfCliente);

            res.status(201).json({message: 'Cliente cadastrado com sucesso!'});

        } catch (error) {
            console.error('Erro ao cadastrar cliente:', error);
            res.status(500).json({erro: 'Erro no servidor ao cadastrar cliente!'});
        }
    }    
}

module.exports = {clienteController};