const Funeral = require("../models/funeral.model");

exports.findAll = (req, res) => {
  Funeral.getAll((err, data) => {
    err ? res.status(500).send(err) : res.json(data);
  });
};

exports.findOne = (req, res) => {
  Funeral.getById(req.params.id, (err, data) => {
    if (err) return res.status(500).send(err);
    if (!data) return res.status(404).send({ message: "Not found" });
    res.json(data);
  });
};

exports.create = (req, res) => {
  Funeral.create(req.body, (err, data) => {
    err ? res.status(500).send(err) : res.status(201).json(data);
  });
};

exports.update = (req, res) => {
  Funeral.update(req.params.id, req.body, (err, data) => {
    err ? res.status(500).send(err) : res.json(data);
  });
};

exports.delete = (req, res) => {
  Funeral.delete(req.params.id, (err, data) => {
    err ? res.status(500).send(err) : res.json({ message: "Deleted" });
  });
};
