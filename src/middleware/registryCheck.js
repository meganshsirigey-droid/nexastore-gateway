const { isOperationAllowed } = require('../services/registryService');

async function registryCheck(req, res, next) {
  const tableName = req.params.tableName;
  const method    = req.method;

  const { allowed, reason, entry } = await isOperationAllowed(tableName, method);

  if (!allowed) {
    return res.status(403).json({
      error:  'Access denied',
      reason: reason,
      table:  tableName
    });
  }

  req.registryEntry = entry;
  next();
}

module.exports = registryCheck;