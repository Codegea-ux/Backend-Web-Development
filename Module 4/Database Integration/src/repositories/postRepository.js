const prisma = require('../db/prisma');

function toId(id) {
  const value = Number(id);
  return Number.isInteger(value) && value > 0 ? value : -1;
}

async function findAll() {
  return prisma.post.findMany({ orderBy: { id: 'asc' } });
}

async function findById(id) {
  return prisma.post.findUnique({ where: { id: toId(id) } });
}

async function create(fields) {
  try {
    return await prisma.post.create({
      data: {
        title: fields.title,
        body: fields.body || '',
        authorId: Number(fields.authorId),
      },
    });
  } catch (error) {
    throw mapDatabaseError(error);
  }
}

async function update(id, patch) {
  const postId = toId(id);
  const existing = await findById(postId);
  if (!existing) return null;

  const data = {};
  if (patch.title !== undefined) data.title = patch.title;
  if (patch.body !== undefined) data.body = patch.body;

  try {
    return await prisma.post.update({ where: { id: postId }, data });
  } catch (error) {
    throw mapDatabaseError(error);
  }
}

async function remove(id) {
  const postId = toId(id);
  const existing = await findById(postId);
  if (!existing) return false;
  await prisma.post.delete({ where: { id: postId } });
  return true;
}

function mapDatabaseError(error) {
  if (error && error.code === 'P2002') {
    const conflict = new Error('A record with these details already exists');
    conflict.statusCode = 409;
    return conflict;
  }
  if (error && error.code === 'P2003') {
    const invalid = new Error('A referenced record does not exist');
    invalid.statusCode = 422;
    return invalid;
  }
  return error;
}

module.exports = { findAll, findById, create, update, remove };
