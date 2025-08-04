const express = require("express");
const router = express.Router();
const funeral = require("../controllers/funeral.controller");

router.get("/", funeral.findAll);
router.get("/:id", funeral.findOne);
router.post("/", funeral.create);
router.put("/:id", funeral.update);
router.delete("/:id", funeral.delete);

module.exports = router;
