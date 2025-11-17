const mongoose = require("mongoose");

const connectionString =
  "mongodb+srv://vivek:2263@nodeprojects.ps0anck.mongodb.net/?appName=TASK-MANAGER";

const connectDb = (url) => {
  return mongoose.connect(url);
};

module.exports = connectDb;
