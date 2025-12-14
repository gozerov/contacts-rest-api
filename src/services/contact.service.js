const { ObjectId } = require('mongodb');
const { getDb } = require('../db/mongo');

const COLLECTION = 'contacts';

function collection() {
  return getDb().collection(COLLECTION);
}

async function getAll() {
  return collection().find({}).toArray();
}

async function getById(id) {
  return collection().findOne({ _id: new ObjectId(id) });
}

async function create(contact) {
  const result = await collection().insertOne(contact);
  return getById(result.insertedId);
}

async function update(id, contact) {
  await collection().updateOne(
    { _id: new ObjectId(id) },
    { $set: contact }
  );
  return getById(id);
}

async function remove(id) {
  return collection().deleteOne({ _id: new ObjectId(id) });
}

async function removeAll() {
  return collection().deleteMany({});
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  removeAll
};
