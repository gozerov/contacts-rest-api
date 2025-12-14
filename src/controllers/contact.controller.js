const service = require('../services/contact.service');
const { normalizeContact } = require('../models/contact.model');
const { ObjectId } = require('mongodb');

function badId(id) {
  return !ObjectId.isValid(id);
}

exports.getAll = async (req, res) => {
  const data = await service.getAll();
  res.json(data);
};

exports.getById = async (req, res) => {
  if (badId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }

  const item = await service.getById(req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Not found' });
  }

  res.json(item);
};

exports.create = async (req, res) => {
  const contact = normalizeContact(req.body);

  if (!contact.username) {
    return res.status(400).json({ error: 'username is required' });
  }

  const created = await service.create(contact);
  res.status(201).json(created);
};

exports.update = async (req, res) => {
  if (badId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }

  const contact = normalizeContact(req.body);
  const updated = await service.update(req.params.id, contact);
  res.json(updated);
};

exports.remove = async (req, res) => {
  if (badId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }

  await service.remove(req.params.id);
  res.json({ deleted: true });
};

exports.removeAll = async (req, res) => {
  const result = await service.removeAll();
  res.json({ deletedCount: result.deletedCount });
};
