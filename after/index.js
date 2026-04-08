// ESM Express app — after migration
// Changes from CJS version:
//   require()        → import
//   module.exports   → export
//   (no __dirname issue here — see utils/helpers.js for that fix)

import express from "express";
import { router as userRouter } from "./routes/users.js"; // .js extension required
import { formatDate, buildFilePath } from "./utils/helpers.js";

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/users", userRouter);

app.get("/", (req, res) => {
  const now     = formatDate(new Date());
  const logPath = buildFilePath("logs", "access.log");
  res.json({ message: "ESM app running", time: now, logPath });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export { app };
