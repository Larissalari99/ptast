// src/models/fornecedor.js
import mongoose from 'mongoose';

const fornecedorSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    contato: { type: String, required: true }
});

export default mongoose.model('Fornecedor', fornecedorSchema);
