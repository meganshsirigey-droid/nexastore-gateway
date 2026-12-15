exports.up = async function(knex) {

  // PRODUCTS TABLE
  await knex.schema.createTable('products', (table) => {
    table.increments('id').primary();
    table.string('name', 200).notNullable();
    table.text('description');
    table.decimal('price', 10, 2).notNullable();
    table.string('sku', 100).unique();
    table.integer('category_id').references('id').inTable('categories');
    table.integer('supplier_id').references('id').inTable('suppliers');
    table.boolean('is_active').defaultTo(true);
    table.timestamps(true, true);
  });

  // INVENTORY TABLE
  await knex.schema.createTable('inventory', (table) => {
    table.increments('id').primary();
    table.integer('product_id').references('id').inTable('products').notNullable();
    table.integer('warehouse_id').references('id').inTable('warehouses').notNullable();
    table.integer('quantity').defaultTo(0);
    table.integer('reorder_level').defaultTo(10);
    table.timestamps(true, true);
  });

};

exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('inventory');
  await knex.schema.dropTableIfExists('products');
};