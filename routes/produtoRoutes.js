//Importar o Express para criar as rotas da API 
const express = require('express');

//Criar um roteador separado para os endpoints de produto
const router = express.Router()

//Importar o controller que executara cada operacao

//Associa cada metodo HTTP a sua funcao no controller 
const produtoController = require ('../controllers/produtoController');

//Associa cada metodo HTTP a sua fucao no controller
//GET, GET, POST, PUT, DELETE
router.get('/', produtoController.listar);
router.get('/:id',produtoController.buscarPorId);
router.post('/', produtoController.criar);
router.put('/:id', produtoController.atualizar);
router.delete('/:id', produtoController.excluir);

//Exportar as rotas para serem utilizadas pelo servidor principal
module.exports = router;