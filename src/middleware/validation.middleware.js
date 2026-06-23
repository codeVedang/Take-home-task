const env = require('../config/env');
const { CATEGORIES } = require('../config/categories');
const { decodeCursor } = require('../services/cursor.service');

function badRequest(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

function validateProductQuery(req, res, next) {
  try {
    const limit = parseLimit(req.query.limit);
    const category = parseCategory(req.query.category);
    const cursor = parseCursor(req.query.cursor);

    if (cursor && cursor.category !== category) {
      throw badRequest('Cursor does not match the requested category.');
    }

    req.validatedQuery = {
      limit,
      category,
      cursor,
    };

    next();
  } catch (error) {
    next(error);
  }
}

function parseLimit(value) {
  if (value === undefined) {
    return env.defaultLimit;
  }

  const limit = Number(value);

  if (!Number.isInteger(limit) || limit < 1 || limit > env.maxLimit) {
    throw badRequest(`limit must be an integer between 1 and ${env.maxLimit}.`);
  }

  return limit;
}

function parseCategory(value) {
  if (value === undefined || value === '') {
    return undefined;
  }

  if (!CATEGORIES.includes(value)) {
    throw badRequest(`category must be one of: ${CATEGORIES.join(', ')}.`);
  }

  return value;
}

function parseCursor(value) {
  if (value === undefined || value === '') {
    return undefined;
  }

  return decodeCursor(value);
}

module.exports = {
  validateProductQuery,
};
