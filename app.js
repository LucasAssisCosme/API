import express from 'express'
import cors from 'cors'
import { Produto } from './models/produtos.js'
import { where } from 'sequelize'

const app = express()
const port = 3000

app.use(express.json())
app.use(cors())



//Rotra criação
app.post('/cadastro', function (req, res) {
    const { nome, preco, descricao } = req.body

    // Validar 
    if (!nome || !preco || !descricao) {
        return res.status(400).json({ erro: "Preencha os campos corretamente" })

    }


    Produto.create({ nome, preco, descricao })
        .then(produto => {
            res.status(201).json({
                mensagem: "Produto cadastrado com sucesso",
                produto,
            })

        })
        .catch(() => {
            res.status(500).json({ erro: "Erro ao cadastrar produto" })
        })

})

//Rota deletar
app.delete('/delete/:id', function(req,res){
    Produto.destroy({where: {id: req.params.id}})
    .then(linhasAfetadas => {
        if(linhasAfetadas === 0){
            return res.status(400).json({erro: "Produto não encontrado"})
        }
        res.status(200).send()
    })
     .catch(() => {
    res.status(500).json({erro: "Erro ao deletar o produto"})
  })  
})

//Rota Atualizar
app.patch('/atualizar/:id', function(req,res){
  Produto.update(
    {
        nome: req.body.nome,

        preco: req.body.preco,

        descricao: req.body.descricao
    }, 
    
   { where: {id: req.params.id} },
  )
  .then(([linhasAfetadas]) => {
    if(linhasAfetadas === 0){
        return res.status(400).json({erro: "Produto não encotrado"})
    }
        return res.status(200).json({mensagem: "Produto atualizado com sucesso"})
  })
  .catch(() => {
    res.status(500).json({erro: "Erro ao atualizar o produto"})
  })    
})

//Rota leitura
app.get('/', function (req, res) {
    Produto.findAll()
        .then(produtos => {
            res.status(200).json(produtos)
        })

        .catch(() => {
            res.status(500).json({ erro: "Erro ao buscar produto" })
        })
})

//escutar
app.listen(port, function () {
    console.log("Servidor rodando");

})