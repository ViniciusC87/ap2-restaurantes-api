/**
 * @param { import("knex").Knex } knex
 */
exports.up = function(knex) {
  return knex.schema.createTable('usuarios', function(table) {
    table.increments('id').primary();
    table.string('email', 100).notNullable().unique();
    table.string('senha', 255).notNullable(); // Para armazenar o hash da senha
    table.timestamp('data_cadastro').defaultTo(knex.fn.now());
  });
};

/**
 * @param { import("knex").Knex } knex
 */
exports.down = function(knex) {
  return knex.schema.dropTable('usuarios');
};