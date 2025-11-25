/**
 * @param { import("knex").Knex } knex
 */
exports.up = function(knex) {
  return knex.schema.createTable('restaurantes', function(table) {
    table.increments('id').primary();
    table.string('nome', 100).notNullable();
    table.string('endereco', 255).notNullable();
    table.string('telefone', 20);
  });
};

/**
 * @param { import("knex").Knex } knex
 */
exports.down = function(knex) {
  return knex.schema.dropTable('restaurantes');
};