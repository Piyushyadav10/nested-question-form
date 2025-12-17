const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// health check
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// receive submitted form
app.post("/submit", (req, res) => {
  const questions = req.body;
  res.json({
    message: "Form received successfully",
    data: questions
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
