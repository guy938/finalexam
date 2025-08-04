const db = require("../../config/db.config");

const Funeral = {
  getAll: result => {
    db.query("SELECT * FROM funerals", (err, res) => {
      err ? result(err, null) : result(null, res);
    });
  },

  getById: (id, result) => {
    db.query("SELECT * FROM funerals WHERE id = ?", [id], (err, res) => {
      err ? result(err, null) : result(null, res[0]);
    });
  },

  create: (data, result) => {
    db.query("INSERT INTO funerals SET ?", data, (err, res) => {
      err ? result(err, null) : result(null, { id: res.insertId, ...data });
    });
  },

  update: (id, data, result) => {
    db.query("UPDATE funerals SET ? WHERE id = ?", [data, id], (err, res) => {
      err ? result(err, null) : result(null, { id, ...data });
    });
  },

  delete: (id, result) => {
    db.query("DELETE FROM funerals WHERE id = ?", [id], (err, res) => {
      err ? result(err, null) : result(null, res);
    });
  }
};

module.exports = Funeral;
