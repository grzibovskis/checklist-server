const express = require("express");
const cors = require("cors");

const incomeTeamRoutes = require("./routes/incomeTeam.routes");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.use("/api/income-team", incomeTeamRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = app;
