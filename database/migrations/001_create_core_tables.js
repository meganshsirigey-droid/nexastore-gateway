exports.up = async function(knex) {

  // ROLES TABLE
  await knex.schema.createTable('roles', (table) => {
    table.increments('id').primary();
    table.string('name', 50).notNullable().unique();
    table.string('description', 255);
    table.timestamps(true, true);
  });

  // USERS TABLE
  await knex.schema.createTable('users', (table) => {
    table.increments('id').primary();
    table.string('username', 100).notNullable().unique();
    table.string('email', 255).notNullable().unique();
    table.string('password_hash', 255).notNullable();
    table.boolean('is_active').defaultTo(true);
    table.timestamps(true, true);
  });

  // USER_ROLES
  await knex.schema.createTable('user_roles', (table) => {
    table.increments('id').primary();
    table.integer('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.integer('role_id').references('id').inTable('roles').onDelete('CASCADE');
    table.timestamps(true, true);
  });

  // CATEGORIES TABLE
  await knex.schema.createTable('categories', (table) => {
    table.increments('id').primary();
    table.string('name', 100).notNullable().unique();
    table.text('description');
    table.integer('parent_id').references('id').inTable('categories').nullable();
    table.timestamps(true, true);
  });

  // SUPPLIERS TABLE
  await knex.schema.createTable('suppliers', (table) => {
    table.increments('id').primary();
    table.string('name', 150).notNullable();
    table.string('contact_email', 255);
    table.string('phone', 30);
    table.text('address');
    table.boolean('is_active').defaultTo(true);
    table.timestamps(true, true);
  });

  // WAREHOUSES TABLE
  await knex.schema.createTable('warehouses', (table) => {
    table.increments('id').primary();
    table.string('name', 100).notNullable();
    table.text('address').notNullable();
    table.string('city', 100);
    table.string('country', 100);
    table.boolean('is_active').defaultTo(true);
    table.timestamps(true, true);
  });

};

exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('user_roles');
  await knex.schema.dropTableIfExists('users');
  await knex.schema.dropTableIfExists('roles');
  await knex.schema.dropTableIfExists('categories');
  await knex.schema.dropTableIfExists('suppliers');
  await knex.schema.dropTableIfExists('warehouses');
};