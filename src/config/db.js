const sql = require("mssql");

//O banco de dados que fará a conexão
const config = {
    user: 'sa',
    password: '123456789',
    server: 'localhost',
    database: 'lojaDB',
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
}

//Conectar o vsCode com o SQL 
async function getConnection(){
    try {
        
        const pool = await sql.connect(config);
        return pool;

    } catch (error) {
        console.error('Erro na conexão do SQL Server:', error );
    }
}


module.exports = {sql, getConnection};






//(async () => {
//    const teste = await getConnection();
//    if (teste) {
//        console.log("Conexão bem sucedida");
//    }
//})()