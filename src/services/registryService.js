const db = require('../config/database');

const cache = new Map();
const CACHE_TTL = 60000;

async function getRegistryEntry(tableName) {
  const cached = cache.get(tableName);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  const entry = await db('api_registry')
    .where({ table_name: tableName })
    .first();

  if (entry) {
    cache.set(tableName, { data: entry, timestamp: Date.now() });
  }

  return entry || null;
}

async function isOperationAllowed(tableName, method) {
  const entry = await getRegistryEntry(tableName);

  if (!entry)            return { allowed: false, reason: 'Table not registered' };
  if (!entry.is_enabled) return { allowed: false, reason: 'Table is disabled' };

  const ops = entry.allowed_ops;
  if (!ops.includes(method)) {
    return { allowed: false, reason: `${method} not allowed on this table` };
  }

  return { allowed: true, entry };
}

module.exports = { getRegistryEntry, isOperationAllowed };