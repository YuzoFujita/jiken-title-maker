const { now } = require("tarn/dist/utils");

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("entries", function (table) {
    table.increments("id");
    table.string("pen_name", 20).notNullable();
    table.timestamp("posted_at").notNullable().defaultTo(knex.fn.now());
    table.integer("likes").notNullable().defaultTo(0);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable("entries");
};
