exports.up = async function(knex) {

  await knex.schema.createTable('api_registry', (table) => {
    table.increments('id').primary();
    table.string('table_name', 100).notNullable().unique();
    table.boolean('is_enabled').defaultTo(true);
    table.specificType('allowed_ops', 'TEXT[]').defaultTo('{GET,POST,PUT,DELETE}');
    table.string('primary_key', 50).defaultTo('id');
    table.jsonb('schema_def').notNullable();
    table.string('description', 255);
    table.timestamps(true, true);
  });

  await knex.schema.createTable('audit_logs', (table) => {
    table.increments('id').primary();
    table.string('table_name', 100).notNullable();
    table.string('operation', 20).notNullable();
    table.integer('record_id');
    table.jsonb('payload');
    table.string('performed_by', 255);
    table.timestamp('performed_at').defaultTo(knex.fn.now());
  });

};

exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('audit_logs');
  await knex.schema.dropTableIfExists('api_registry');
};