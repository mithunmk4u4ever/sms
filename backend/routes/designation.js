const express = require("express");
const {
  createDesignation,
  getDesignations
} = require("../controllers/designationController.js");
const router = express.Router();

router.post("/", createDesignation);
router.get("/", getDesignations);

module.exports = router;
