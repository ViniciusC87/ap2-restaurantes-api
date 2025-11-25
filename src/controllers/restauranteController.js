// src/controllers/restauranteController.js

import knex from '../db/knex.js'; // Importa a instância Knex

// ------------------------------------------------------------------
// 1. Criar Novo Restaurante
// ------------------------------------------------------------------
const create = async (req, res) => {
    const { nome, endereco, telefone } = req.body;

    if (!nome || !endereco) {
        return res.status(400).json({ error: 'Nome e endereço são obrigatórios.' });
    }

    try {
        const [newRestauranteId] = await knex('restaurantes').insert({
            nome,
            endereco,
            telefone,
        });

        return res.status(201).json({ 
            message: 'Restaurante criado com sucesso.', 
            id: newRestauranteId 
        });

    } catch (error) {
        console.error('Erro ao criar restaurante:', error);
        return res.status(500).json({ error: 'Erro interno no servidor.' });
    }
};


// ------------------------------------------------------------------
// 2. Listar Todos os Restaurantes
// ------------------------------------------------------------------
const list = async (req, res) => {
    try {
        const restaurantes = await knex('restaurantes').select('*');
        return res.status(200).json(restaurantes);

    } catch (error) {
        console.error('Erro ao listar restaurantes:', error);
        return res.status(500).json({ error: 'Erro interno no servidor.' });
    }
};


// ------------------------------------------------------------------
// Exportação Padrão (ES Module)
// ------------------------------------------------------------------
export default {
    create,
    list,
    // adicione outras funções aqui (update, delete, getById)
};