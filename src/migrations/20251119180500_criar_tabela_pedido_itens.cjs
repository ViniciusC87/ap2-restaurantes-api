/**
 * @param { import("knex").Knex } knex
 */
exports.up = function(knex) {
  return knex.schema.createTable('pedido_itens', function(table) {
    table.increments('id').primary();
    
    table.integer('pedido_id')
         .unsigned()
         .notNullable()
         .references('id')
         .inTable('pedidos')
         .onDelete('CASCADE');
         
    table.integer('item_cardapio_id') 
         .unsigned()
         .references('id')
         .inTable('itens_cardapio')
         .onDelete('SET NULL'); 

    table.integer('quantidade').notNullable();
    table.decimal('preco_unitario', 10, 2).notNullable();
    
    table.index('pedido_id');
  });
};

/**
 * @param { import("knex").Knex } knex
 */
exports.down = function(knex) {
  return knex.schema.dropTable('pedido_itens');
};