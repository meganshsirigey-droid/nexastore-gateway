exports.up = async function(knex) {

  // CUSTOMERS TABLE
  await knex.schema.createTable('customers', (table) => {
    table.increments('id').primary();
    table.string('first_name', 100).notNullable();
    table.string('last_name', 100).notNullable();
    table.string('email', 255).notNullable().unique();
    table.string('phone', 30);
    table.text('address');
    table.timestamps(true, true);
  });

  // ORDERS TABLE
  await knex.schema.createTable('orders', (table) => {
    table.increments('id').primary();
    table.integer('customer_id').references('id').inTable('customers').notNullable();
    table.string('status', 50).defaultTo('pending');
    table.decimal('total_amount', 10, 2).defaultTo(0);
    table.timestamp('ordered_at').defaultTo(knex.fn.now());
    table.timestamps(true, true);
  });

  // ORDER_ITEMS TABLE
  await knex.schema.createTable('order_items', (table) => {
    table.increments('id').primary();
    table.integer('order_id').references('id').inTable('orders').onDelete('CASCADE');
    table.integer('product_id').references('id').inTable('products');
    table.integer('quantity').notNullable();
    table.decimal('unit_price', 10, 2).notNullable();
    table.timestamps(true, true);
  });

  // INVOICES TABLE
  await knex.schema.createTable('invoices', (table) => {
    table.increments('id').primary();
    table.integer('order_id').references('id').inTable('orders').notNullable();
    table.string('invoice_number', 100).unique().notNullable();
    table.decimal('amount', 10, 2).notNullable();
    table.string('status', 50).defaultTo('unpaid');
    table.timestamp('due_date');
    table.timestamps(true, true);
  });

};

exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('invoices');
  await knex.schema.dropTableIfExists('order_items');
  await knex.schema.dropTableIfExists('orders');
  await knex.schema.dropTableIfExists('customers');
};
