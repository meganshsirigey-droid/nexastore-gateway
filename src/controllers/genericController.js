const db    = require('../config/database');
const { z } = require('zod');

function buildValidator(schemaFields) {
  const shape = {};

  for (const [fieldName, rules] of Object.entries(schemaFields)) {
    let validator;

    if      (rules.type === 'string')  validator = z.string();
    else if (rules.type === 'number')  validator = z.number();
    else if (rules.type === 'integer') validator = z.number().int();
    else if (rules.type === 'boolean') validator = z.boolean();
    else                               validator = z.any();

    if (rules.maxLength)        validator = validator.max(rules.maxLength);
    if (rules.min !== undefined) validator = validator.min(rules.min);

    shape[fieldName] = rules.required ? validator : validator.optional();
  }

  return z.object(shape);
}

async function writeAuditLog(tableName, operation, recordId, payload, performedBy) {
  await db('audit_logs').insert({
    table_name:   tableName,
    operation:    operation,
    record_id:    recordId || null,
    payload:      JSON.stringify(payload || {}),
    performed_by: performedBy || 'anonymous',
  });
}

// GET ALL
async function getAll(req, res) {
  const { table_name } = req.registryEntry;

  try {
    const rows = await db(table_name).select('*');
    await writeAuditLog(table_name, 'GET', null, null, 'anonymous');
    return res.json({ data: rows, count: rows.length });
  } catch (err) {
    return res.status(500).json({ error: 'Query failed', detail: err.message });
  }
}

// GET ONE
async function getOne(req, res) {
  const { table_name, primary_key } = req.registryEntry;
  const id = req.params.id;

  try {
    const row = await db(table_name).where({ [primary_key]: id }).first();
    if (!row) return res.status(404).json({ error: 'Record not found' });

    await writeAuditLog(table_name, 'GET', id, null, 'anonymous');
    return res.json({ data: row });
  } catch (err) {
    return res.status(500).json({ error: 'Query failed', detail: err.message });
  }
}

// CREATE
async function create(req, res) {
  const { table_name, schema_def } = req.registryEntry;

  try {
    const validator = buildValidator(schema_def.fields);
    const parsed    = validator.parse(req.body);

    const [newRecord] = await db(table_name).insert(parsed).returning('*');
    await writeAuditLog(table_name, 'POST', newRecord.id, parsed, 'anonymous');

    return res.status(201).json({ data: newRecord });
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: 'Validation failed', detail: err.errors });
    }
    return res.status(500).json({ error: 'Insert failed', detail: err.message });
  }
}

// UPDATE
async function update(req, res) {
  const { table_name, primary_key, schema_def } = req.registryEntry;
  const id = req.params.id;

  try {
    const validator = buildValidator(schema_def.fields);
    const parsed    = validator.partial().parse(req.body);

    const [updated] = await db(table_name)
      .where({ [primary_key]: id })
      .update(parsed)
      .returning('*');

    if (!updated) return res.status(404).json({ error: 'Record not found' });

    await writeAuditLog(table_name, 'PUT', id, parsed, 'anonymous');
    return res.json({ data: updated });
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: 'Validation failed', detail: err.errors });
    }
    return res.status(500).json({ error: 'Update failed', detail: err.message });
  }
}

// DELETE
async function remove(req, res) {
  const { table_name, primary_key } = req.registryEntry;
  const id = req.params.id;

  try {
    const deleted = await db(table_name)
      .where({ [primary_key]: id })
      .del();

    if (!deleted) return res.status(404).json({ error: 'Record not found' });

    await writeAuditLog(table_name, 'DELETE', id, null, 'anonymous');
    return res.json({ message: 'Record deleted', id });
  } catch (err) {
    return res.status(500).json({ error: 'Delete failed', detail: err.message });
  }
}

module.exports = { getAll, getOne, create, update, remove };