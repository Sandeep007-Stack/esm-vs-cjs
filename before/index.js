// CJS Express app — before ESM migration
const path    = require("path");
const express = require("express");
const { router: userRouter } = require("./routes/users");
const { formatDate, buildFilePath } = require("./utils/helpers");

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/users", userRouter);

app.get("/", (req, res) => {
  const now = formatDate(new Date());
  const logPath = buildFilePath("logs", "access.log");
  res.json({ message: "CJS app running", time: now, logPath });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = { app };
