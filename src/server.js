// src/server.js

// Conecta ao MongoDB
import './database.js';

// Importa os models
import Produto from './models/produto.js';
import Fornecedor from './models/fornecedor.js';

import express from 'express';
const app = express();
app.use(express.json());

// ===================== ROTAS PRODUTOS ===================== //

// GET todos os produtos
app.get('/produtos', async (req, res) => {
    const produtos = await Produto.find();
    res.json(produtos);
});

// POST criar produto
app.post('/produtos', async (req, res) => {
    try {
        const produto = await Produto.create(req.body);
        res.json(produto);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// PUT atualizar produto
app.put('/produtos/:id', async (req, res) => {
    try {
        const produto = await Produto.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(produto);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE produto
app.delete('/produtos/:id', async (req, res) => {
    try {
        await Produto.findByIdAndDelete(req.params.id);
        res.json({ message: "Produto deletado com sucesso!" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ===================== ROTAS FORNECEDORES ===================== //

// GET todos os fornecedores
app.get('/fornecedores', async (req, res) => {
    const fornecedores = await Fornecedor.find();
    res.json(fornecedores);
});

// POST criar fornecedor
app.post('/fornecedores', async (req, res) => {
    try {
        const fornecedor = await Fornecedor.create(req.body);
        res.json(fornecedor);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// PUT atualizar fornecedor
app.put('/fornecedores/:id', async (req, res) => {
    try {
        const fornecedor = await Fornecedor.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(fornecedor);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE fornecedor
app.delete('/fornecedores/:id', async (req, res) => {
    try {
        await Fornecedor.findByIdAndDelete(req.params.id);
        res.json({ message: "Fornecedor deletado com sucesso!" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ===================== INICIAR SERVIDOR ===================== //

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
