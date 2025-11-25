// src/controllers/pedidoController.js

import knex from '../db/knex.js'; // Importa a instância Knex

// ------------------------------------------------------------------
// 1. Criar Novo Pedido
// ------------------------------------------------------------------
const create = async (req, res) => {
    // Nota: O req.usuario_id é anexado pelo middleware de autenticação
    const usuario_id = req.usuario_id; 
    const { restaurante_id, itens } = req.body; // 'itens' é um array de { item_id, quantidade }

    if (!restaurante_id || !itens || itens.length === 0) {
        return res.status(400).json({ error: 'Restaurante e itens do pedido são obrigatórios.' });
    }

    try {
        // [LÓGICA DE TRANSAÇÃO VAI AQUI]
        
        // 1. Obter preços dos itens (para calcular valor_total)
        const itemIds = itens.map(item => item.item_id);
        const cardapioItens = await knex('itens_cardapio')
            .whereIn('id', itemIds)
            .select('id', 'preco');

        if (cardapioItens.length !== itemIds.length) {
            return res.status(404).json({ error: 'Um ou mais itens do cardápio não foram encontrados.' });
        }
        
        // 2. Calcular Valor Total e Preparar Dados
        let valor_total = 0;
        const pedidoItensData = [];

        itens.forEach(item => {
            const itemDetalhe = cardapioItens.find(c => c.id === item.item_id);
            const preco = parseFloat(itemDetalhe.preco);
            const subtotal = preco * item.quantidade;
            valor_total += subtotal;

            pedidoItensData.push({
                item_cardapio_id: item.item_id,
                quantidade: item.quantidade,
                preco_unitario: preco, // Salva o preço no momento da compra
            });
        });

        // 3. Iniciar Transação
        await knex.transaction(async (trx) => {
            
            // A. Inserir na Tabela 'pedidos'
            const [pedidoId] = await trx('pedidos').insert({
                usuario_id,
                restaurante_id,
                valor_total: valor_total.toFixed(2),
                status: 'pendente',
            });

            // B. Anexar pedido_id e Inserir na Tabela 'pedido_itens'
            const finalPedidoItens = pedidoItensData.map(data => ({
                ...data,
                pedido_id: pedidoId,
            }));

            await trx('pedido_itens').insert(finalPedidoItens);
            
            return res.status(201).json({ 
                message: 'Pedido criado com sucesso.', 
                id: pedidoId,
                valor_total: valor_total.toFixed(2)
            });
        });

    } catch (error) {
        console.error('Erro ao criar pedido:', error);
        return res.status(500).json({ error: 'Erro interno no servidor.' });
    }
};


// ------------------------------------------------------------------
// Exportação Padrão (ES Module)
// ------------------------------------------------------------------
export default {
    create,
    // adicione outras funções aqui (listByUserId, getById)
};