// src/models/produto.js
import mongoose from 'mongoose';

const produtoSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    descricao: { type: String, required: true },
    quantidade: { type: Number, required: true },
    fornecedor: { type: String, required: true }
});

export default mongoose.model('Produto', produtoSchema);
