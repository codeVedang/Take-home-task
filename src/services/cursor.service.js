const mongoose = require('mongoose');

function createError(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

function encodeCursor({ lastUpdatedAt, lastId, snapshotTime, category }) {
  const payload = {
    lastUpdatedAt: new Date(lastUpdatedAt).toISOString(),
    lastId: lastId.toString(),
    snapshotTime: new Date(snapshotTime).toISOString(),
  };

  if (category) {
    payload.category = category;
  }

  return Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
}

function decodeCursor(cursor) {
  try {
    const payload = JSON.parse(Buffer.from(cursor, 'base64url').toString('utf8'));
    const lastUpdatedAt = new Date(payload.lastUpdatedAt);
    const snapshotTime = new Date(payload.snapshotTime);

    if (Number.isNaN(lastUpdatedAt.getTime())) {
      throw createError('Cursor has an invalid lastUpdatedAt value.');
    }

    if (Number.isNaN(snapshotTime.getTime())) {
      throw createError('Cursor has an invalid snapshotTime value.');
    }

    if (!mongoose.Types.ObjectId.isValid(payload.lastId)) {
      throw createError('Cursor has an invalid lastId value.');
    }

    if (lastUpdatedAt > snapshotTime) {
      throw createError('Cursor lastUpdatedAt cannot be newer than snapshotTime.');
    }

    return {
      lastUpdatedAt,
      lastId: new mongoose.Types.ObjectId(payload.lastId),
      snapshotTime,
      category: payload.category,
    };
  } catch (error) {
    if (error.statusCode) {
      throw error;
    }

    throw createError('Invalid cursor.');
  }
}

module.exports = {
  encodeCursor,
  decodeCursor,
};
