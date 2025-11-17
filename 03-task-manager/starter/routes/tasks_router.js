// node modules
const express = require("express");
const router = express.Router();

// app modules
const {
  getAllTasks,
  getSingleTask,
  createTask,
  editTask,
  deleteTask,
} = require("../controllers/tasks_controller.js");

// routes
router.route("/").get(getAllTasks).post(createTask);

router.route("/:id").get(getSingleTask).patch(editTask).delete(deleteTask);

module.exports = router;
