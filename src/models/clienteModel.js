const {sql, getConnection } = require('../config/db');

//cria um nome cleinte
const clienteModel = {
    buscarTodos: async ()=>{
        try {
            const pool = await getConnection();

            let sql = 'SELECT * FROM Clientes;';
            const result = await pool.request().query(sql);
            return result.recordset;

        } catch (error) {
            console.log('Erro ao buscar clientes: ', error);
            throw error;
        }
    },

    //Adicionar o cliente  
    inserirCliente: async (nomeCliente, cpfCliente)=>{
        try {
            const pool = await getConnection();

            let querySQL = 'INSERT INTO Clientes(nomeCliente, cpfCliente) VALUES(@nomeCliente, @cpfCliente)';

            await pool.request()
            .input('nomeCliente', sql.VARCHAR(100), nomeCliente)
            .input('cpfCliente', sql.VARCHAR(14), cpfCliente)
            .query(querySQL);

        } catch (error) {
            console.log('Erro ao inserir cliente:', error);
            throw error;//Passa o erro para o controller tratar
        }
    }
}

module.exports = {clienteModel}