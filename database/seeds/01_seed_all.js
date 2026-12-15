exports.seed = async function(knex) {

  // Clear tables in reverse order
  await knex('audit_logs').del();
  await knex('api_registry').del();
  await knex('invoices').del();
  await knex('order_items').del();
  await knex('orders').del();
  await knex('customers').del();
  await knex('inventory').del();
  await knex('products').del();
  await knex('suppliers').del();
  await knex('warehouses').del();
  await knex('categories').del();
  await knex('user_roles').del();
  await knex('users').del();
  await knex('roles').del();

  // ROLES
  await knex('roles').insert([
    { name: 'admin',   description: 'Full system access' },
    { name: 'manager', description: 'Can manage products and orders' },
    { name: 'staff',   description: 'Read-only access' },
  ]);

  // USERS
  await knex('users').insert([
    { username: 'alice',   email: 'alice@nexastore.com',   password_hash: 'hashed_pw_1' },
    { username: 'bob',     email: 'bob@nexastore.com',     password_hash: 'hashed_pw_2' },
    { username: 'charlie', email: 'charlie@nexastore.com', password_hash: 'hashed_pw_3' },
  ]);

  // CATEGORIES
  await knex('categories').insert([
    { name: 'Electronics', description: 'Gadgets and devices' },
    { name: 'Furniture',   description: 'Office and home furniture' },
    { name: 'Stationery',  description: 'Paper, pens, supplies' },
  ]);

  // SUPPLIERS
  await knex('suppliers').insert([
    { name: 'TechSource Ltd', contact_email: 'supply@techsource.com', phone: '555-0101' },
    { name: 'FurniCo',        contact_email: 'orders@furnico.com',    phone: '555-0102' },
    { name: 'PaperPlus',      contact_email: 'info@paperplus.com',    phone: '555-0103' },
  ]);

  // WAREHOUSES
  await knex('warehouses').insert([
    { name: 'Main Warehouse', address: '100 Industrial Ave', city: 'Chicago',     country: 'USA' },
    { name: 'West Coast Hub', address: '88 Harbor Blvd',     city: 'Los Angeles', country: 'USA' },
  ]);

  // PRODUCTS
  await knex('products').insert([
    { name: 'Laptop Pro 15',    price: 1299.99, sku: 'LAP-001', category_id: 1, supplier_id: 1 },
    { name: 'Wireless Mouse',   price: 29.99,   sku: 'MOU-001', category_id: 1, supplier_id: 1 },
    { name: 'Standing Desk',    price: 499.99,  sku: 'DSK-001', category_id: 2, supplier_id: 2 },
    { name: 'Office Chair',     price: 349.99,  sku: 'CHR-001', category_id: 2, supplier_id: 2 },
    { name: 'Notebook A4 Pack', price: 12.99,   sku: 'NTB-001', category_id: 3, supplier_id: 3 },
  ]);

  // CUSTOMERS
  await knex('customers').insert([
    { first_name: 'John',  last_name: 'Smith',   email: 'john@email.com',  phone: '555-1001' },
    { first_name: 'Sarah', last_name: 'Johnson', email: 'sarah@email.com', phone: '555-1002' },
    { first_name: 'Mike',  last_name: 'Davis',   email: 'mike@email.com',  phone: '555-1003' },
  ]);

  // ORDERS
  await knex('orders').insert([
    { customer_id: 1, status: 'delivered', total_amount: 1329.98 },
    { customer_id: 2, status: 'pending',   total_amount: 499.99  },
    { customer_id: 3, status: 'shipped',   total_amount: 349.99  },
  ]);

  // ORDER ITEMS
  await knex('order_items').insert([
    { order_id: 1, product_id: 1, quantity: 1, unit_price: 1299.99 },
    { order_id: 1, product_id: 2, quantity: 1, unit_price: 29.99   },
    { order_id: 2, product_id: 3, quantity: 1, unit_price: 499.99  },
    { order_id: 3, product_id: 4, quantity: 1, unit_price: 349.99  },
  ]);

  // INVENTORY
  await knex('inventory').insert([
    { product_id: 1, warehouse_id: 1, quantity: 50,  reorder_level: 10 },
    { product_id: 2, warehouse_id: 1, quantity: 200, reorder_level: 20 },
    { product_id: 3, warehouse_id: 2, quantity: 30,  reorder_level: 5  },
    { product_id: 4, warehouse_id: 2, quantity: 25,  reorder_level: 5  },
    { product_id: 5, warehouse_id: 1, quantity: 500, reorder_level: 50 },
  ]);

  // API REGISTRY
  await knex('api_registry').insert([
    {
      table_name:  'products',
      is_enabled:  true,
      allowed_ops: '{GET,POST,PUT,DELETE}',
      primary_key: 'id',
      description: 'Product catalog',
      schema_def: JSON.stringify({
        fields: {
          name:        { type: 'string',  required: true,  maxLength: 200 },
          description: { type: 'string',  required: false },
          price:       { type: 'number',  required: true,  min: 0 },
          sku:         { type: 'string',  required: false },
          category_id: { type: 'integer', required: false },
          supplier_id: { type: 'integer', required: false },
          is_active:   { type: 'boolean', required: false },
        }
      })
    },
    {
      table_name:  'customers',
      is_enabled:  true,
      allowed_ops: '{GET,POST,PUT}',
      primary_key: 'id',
      description: 'Customer records',
      schema_def: JSON.stringify({
        fields: {
          first_name: { type: 'string', required: true,  maxLength: 100 },
          last_name:  { type: 'string', required: true,  maxLength: 100 },
          email:      { type: 'string', required: true  },
          phone:      { type: 'string', required: false },
          address:    { type: 'string', required: false },
        }
      })
    },
    {
      table_name:  'orders',
      is_enabled:  true,
      allowed_ops: '{GET,POST}',
      primary_key: 'id',
      description: 'Customer orders',
      schema_def: JSON.stringify({
        fields: {
          customer_id:  { type: 'integer', required: true },
          status:       { type: 'string',  required: false },
          total_amount: { type: 'number',  required: false },
        }
      })
    },
    {
      table_name:  'categories',
      is_enabled:  true,
      allowed_ops: '{GET,POST,PUT,DELETE}',
      primary_key: 'id',
      description: 'Product categories',
      schema_def: JSON.stringify({
        fields: {
          name:        { type: 'string', required: true, maxLength: 100 },
          description: { type: 'string', required: false },
          parent_id:   { type: 'integer', required: false },
        }
      })
    },
    {
      table_name:  'users',
      is_enabled:  true,
      allowed_ops: '{GET}',
      primary_key: 'id',
      description: 'System users - read only',
      schema_def: JSON.stringify({
        fields: {
          username: { type: 'string', required: true },
          email:    { type: 'string', required: true },
        }
      })
    },
    {
      table_name:  'suppliers',
      is_enabled:  true,
      allowed_ops: '{GET,POST,PUT}',
      primary_key: 'id',
      description: 'Product suppliers',
      schema_def: JSON.stringify({
        fields: {
          name:          { type: 'string', required: true  },
          contact_email: { type: 'string', required: false },
          phone:         { type: 'string', required: false },
          address:       { type: 'string', required: false },
          is_active:     { type: 'boolean', required: false },
        }
      })
    },
    {
      table_name:  'invoices',
      is_enabled:  false,
      allowed_ops: '{GET}',
      primary_key: 'id',
      description: 'Invoices - disabled for now',
      schema_def: JSON.stringify({ fields: {} })
    },
  ]);

};
