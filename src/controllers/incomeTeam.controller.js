let incomeTeamData = []; // temporary in-memory storage

exports.getIncomeTeam = (req, res) => {
  res.json(incomeTeamData);
};

exports.saveIncomeTeam = (req, res) => {
  const tasks = req.body;

  if (!Array.isArray(tasks)) {
    return res.status(400).json({
      error: "Payload must be an array of tasks"
    });
  }

  // basic sanity check
  for (const task of tasks) {
    if (!task.id || !Array.isArray(task.allocations)) {
      return res.status(400).json({
        error: "Invalid task structure"
      });
    }
  }

  incomeTeamData = tasks;

  console.log("📥 Income Team data received:");
  console.dir(tasks, { depth: null });

  res.status(200).json({
    message: "Income team tasks saved successfully",
    count: tasks.length
  });
};
