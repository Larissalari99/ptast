// src/database.js
import mongoose from 'mongoose';

mongoose.connect('mongodb://127.0.0.1:27017/controle_estoque', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB conectado com sucesso!'))
.catch((err) => console.log('Erro ao conectar MongoDB:', err));
