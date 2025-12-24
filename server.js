const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { analyzeComplaint } = require("./services/llmService");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // serve HTML files

// TEMPORARY DATABASE
let complaints = [];

// ------------------- API: Submit Complaint -------------------
app.post("/api/complaint", async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message required" });
  }

  const analysis = await analyzeComplaint(message);

  const complaint = {
    id: complaints.length + 1,
    message,
    summary: analysis.summary,
    department: analysis.department,
    reply: analysis.citizen_reply,
    status: "Open",
    createdAt: new Date(),
  };

  complaints.push(complaint);

  res.json({
    ticketId: complaint.id,
    reply: complaint.reply,
    department: complaint.department,
  });
});

// ------------------- API: Get All Complaints (Admin) -------------------
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/login.html");
});

// ------------------- API: Update Status -------------------
app.put("/api/complaint/:id/status", (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;

  const complaint = complaints.find((c) => c.id === id);

  if (!complaint) {
    return res.status(404).json({ error: "Complaint not found" });
  }

  complaint.status = status;

  res.json({ message: "Status updated", complaint });
});

// ------------------- SERVER START -------------------
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});