// src/controllers/authController.js

import bcrypt from 'bcryptjs'; // << CORRIGIDO: Usando o nome do pacote correto
import jwt from 'jsonwebtoken';
import knex from '../db/knex.js'; // Importa a instância Knex

// Acessa variáveis de ambiente
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1d';

// ------------------------------------------------------------------
// Função Auxiliar para Geração de Token
// ------------------------------------------------------------------
const generateToken = (id) => {
    return jwt.sign({ id }, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN,
    });
};


// ------------------------------------------------------------------
// 1. Registro de Novo Usuário
// ------------------------------------------------------------------
const register = async (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({ error: 'Email e senha são obrigatórios.' });
    }

    try {
        // 1. Verificar se o usuário já existe
        const existingUser = await knex('usuarios').where({ email }).first();
        if (existingUser) {
            return res.status(409).json({ error: 'Usuário já cadastrado.' });
        }

        // 2. Hash da Senha
        const hashedPassword = await bcrypt.hash(senha, 10);

        // 3. Inserir no Banco de Dados
        const [newUserId] = await knex('usuarios').insert({
            email,
            senha: hashedPassword,
        });

        // 4. Gerar Token e Responder
        const token = generateToken(newUserId);

        return res.status(201).json({ 
            message: 'Usuário registrado com sucesso.', 
            user: { id: newUserId, email },
            token 
        });

    } catch (error) {
        console.error('Erro no registro de usuário:', error);
        return res.status(500).json({ error: 'Erro interno no servidor.' });
    }
};


// ------------------------------------------------------------------
// 2. Login de Usuário
// ------------------------------------------------------------------
const login = async (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({ error: 'Email e senha são obrigatórios.' });
    }

    try {
        // 1. Buscar o usuário
        const user = await knex('usuarios').where({ email }).first();
        if (!user) {
            return res.status(401).json({ error: 'Credenciais inválidas.' });
        }

        // 2. Comparar Senhas
        const isPasswordValid = await bcrypt.compare(senha, user.senha);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Credenciais inválidas.' });
        }

        // 3. Gerar Token e Responder
        const token = generateToken(user.id);

        return res.status(200).json({ 
            message: 'Login bem-sucedido.', 
            user: { id: user.id, email: user.email },
            token 
        });

    } catch (error) {
        console.error('Erro no login de usuário:', error);
        return res.status(500).json({ error: 'Erro interno no servidor.' });
    }
};


// ------------------------------------------------------------------
// Exportação Padrão (ES Module)
// ------------------------------------------------------------------
export default {
    register,
    login,
};