const express = require("express");
const cors = require("cors");

const authorsRouter = require("./routes/authors");
const coursesRouter = require("./routes/courses");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/authors", authorsRouter);
app.use("/courses", coursesRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API listening on :${PORT}`));
