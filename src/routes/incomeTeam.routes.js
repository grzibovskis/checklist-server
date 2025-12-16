const express = require("express");
const router = express.Router();

const {
  getIncomeTeam,
  saveIncomeTeam
} = require("../controllers/incomeTeam.controller");

router.get("/", getIncomeTeam);
router.post("/", saveIncomeTeam);

module.exports = router;
