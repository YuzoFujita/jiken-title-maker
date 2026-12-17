/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("entry_words", function (table) {
    table.integer("entry_id").references("id").inTable("entries").notNullable();
    table.integer("word_id").references("id").inTable("words").notNullable();
    table.integer("position").notNullable();
    table.primary(["entry_id", "position"]);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable("entry_words");
};
