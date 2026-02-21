const express = require("express");
const router = express.Router();
const cboController = require("../controllers/cboController");

router.get("/", cboController.getAll);
router.get("/:codigo", cboController.get);

module.exports = router;
