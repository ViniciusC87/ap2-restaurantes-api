/**
 * @param { import("knex").Knex } knex
 */
exports.up = function(knex) {
  return knex.schema.createTable('pedidos', function(table) {
    table.increments('id').primary();
    
    table.integer('usuario_id')
         .unsigned()
         .notNullable()
         .references('id')
         .inTable('usuarios')
         .onDelete('CASCADE');
         
    table.integer('restaurante_id')
         .unsigned()
         .notNullable()
         .references('id')
         .inTable('restaurantes')
         .onDelete('RESTRICT'); 

    table.decimal('valor_total', 10, 2).notNullable();
    table.enum('status', ['pendente', 'em preparo', 'enviado', 'entregue', 'cancelado']).defaultTo('pendente');
    table.timestamp('data_pedido').defaultTo(knex.fn.now());
  });
};

/**
 * @param { import("knex").Knex } knex
 */
exports.down = function(knex) {
  return knex.schema.dropTable('pedidos');
};