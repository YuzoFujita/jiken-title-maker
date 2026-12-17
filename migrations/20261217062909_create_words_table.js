/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("words", function (table) {
    table.increments("id");
    table.text("word").notNullable();
    table.integer("year");
    table.integer("episode");
    table.integer("title_position");
    table.boolean("common").notNullable();
    table.boolean("particle").notNullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable("words");
};
