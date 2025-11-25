// server.js (Usando sintaxe ES Modules: import)

// Importa as variáveis de ambiente
import 'dotenv/config'; 

// Importações de dependências
import express from 'express';
import cors from 'cors';

// MUDANÇA AQUI: Caminho corrigido para incluir a pasta 'src'
import routes from './src/routes/routes.js'; 

// Importação da conexão Knex
import knex from './src/db/knex.js'; 

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rotas
app.use(routes);

// Inicialização do Servidor
app.listen(PORT, async () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    
    // Testa a conexão com o banco de dados
    try {
        await knex.raw('SELECT 1'); 
        console.log('✅ Conexão com o Banco de Dados estabelecida com sucesso!');
    } catch (error) {
        console.error('❌ Falha ao conectar ao banco de dados:', error);
    }
});