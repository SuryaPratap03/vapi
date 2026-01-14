import express from "express";
import cors from "cors";

const app = express();
const PORT = 6000;

// middleware
app.use(cors());
app.use(express.json());

// health check
app.get("/", (req, res) => {
  res.send("Vapi webhook server running 🚀");
});

// 🔔 VAPI WEBHOOK
// app.post("/webhook/vapi", (req, res) => {
//   const event = req.body;

//   console.log("──────── VAPI EVENT ────────");
//   console.log("Type:", event.type);
//   console.log(JSON.stringify(event, null, 2));
//   console.log("───────────────────────────");

//   // IMPORTANT: always respond fast
//   res.sendStatus(200);
// });
app.post("/webhook/vapi", (req, res) => {
  const message = req.body?.message;
  console.log(
  "DEBUG:",
  message.type,
  message.transcriptType,
  message.role
);

  if (!message) {
    return res.sendStatus(200);
  }

  const { type, role, transcriptType, transcript } = message;

  // 🧍 USER → AI (final spoken text)
  if (
    type === "transcript" &&
    transcriptType === "final" &&
    role === "user"
  ) {
    console.log("USER:", transcript);
  }

  // 🤖 AI → USER (assistant spoken response)
  if (
    type === "transcript" &&
    transcriptType === "final" &&
    role === "assistant"
  ) {
    console.log("AI:", transcript);
  }

  res.sendStatus(200);
});



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
