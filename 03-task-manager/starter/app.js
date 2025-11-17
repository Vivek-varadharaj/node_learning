// node imports
const express = require("express");
const app = express();
const fs = require("fs");
const connectDb = require("./db/connect");

// app module imports
const routes = require("./routes/tasks_router");

// Middle wares
app.use(express.json());
app.use(express.static("./public"));

// app midlle wares
app.use("/api/v1/tasks", routes);

app.get("/", (req, res) => {
  const file = fs.readFileSync("./public/index.html");
  res.sendFile(file);
});

const start = async () => {
  try {
    await connectDb();

    // server listen
    app.listen(9000, () => {
      console.log("Server is running");
    });
  } catch (error) {
    console.log(error);
  }
};

start();
