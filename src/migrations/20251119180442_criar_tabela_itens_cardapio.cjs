/**
 * @param { import("knex").Knex } knex
 */
exports.up = function(knex) {
  return knex.schema.createTable('itens_cardapio', function(table) {
    table.increments('id').primary();
    table.integer('restaurante_id')
         .unsigned()
         .notNullable()
         .references('id')
         .inTable('restaurantes')
         .onDelete('CASCADE');

    table.string('nome', 100).notNullable();
    table.string('descricao', 255);
    table.decimal('preco', 10, 2).notNullable(); 
  });
};

/**
 * @param { import("knex").Knex } knex
 */
exports.down = function(knex) {
  return knex.schema.dropTable('itens_cardapio');
};