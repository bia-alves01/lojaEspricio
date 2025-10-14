## API Reference 

### Produtos

#### GET /produtos
- **Descrição**: Obtém uma lista de produtos
- **Response**: Array de produto

#### POST /produtos
- **Descrição**: Cria um novo produto
- **Body**: 
```
{
    "nomeProduto": "produtoExemplo",
    "precoProduto": 0.00
}
```
- **Response**: 
```
{
    "message": "Produto cadastrado com sucesso!"
}
```

### Clientes 

#### GET /cliente
- **Descrição**: Obtém uma lista de clientes ja cadastrados
- **Reponse**: Array do cliente

#### POST /cliente
- **Descrição**: Criar um novo cliente
- **Body**:
```
{
    "nomeCliente": "clienteExemplo",
    "cpfCliente": "000.000.000.-00"

}
```

- **Reponse**: 
```
{
    "message": "Cliente cadastrado com sucesso!"
}
```