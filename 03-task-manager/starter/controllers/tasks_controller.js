getAllTasks = (req, res) => {
  res.json("Tasks got");
};

getSingleTask = (req, res) => {
  res.json("Tasks got single");
};

createTask = (req, res) => {
  console.log(req.body);

  res.json("Create task done");
};

editTask = (req, res) => {
  console.log(req.body);

  res.json("This is editing the task");
};

deleteTask = (req, res) => {
  console.log(req.body);

  res.json("This is deleting the task");
};

module.exports = {
  getAllTasks,
  getSingleTask,
  createTask,
  editTask,
  deleteTask,
};
