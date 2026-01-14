import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import Conversation from "./model/messageModel.js";

const app = express();
const PORT = 6000;

mongoose
  .connect("mongodb+srv://sp7763360_db_user:zvZbDoCwvTJLUYr7@cluster0.udgzxly.mongodb.net/xobia?appName=Cluster0")
  .then(() => console.log("MongoDB connected"))
  .catch(console.error);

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


app.post("/webhook/vapi", async (req, res) => {
  const message = req.body?.message;
  if (!message) return res.sendStatus(200);

  const {
    type,
    role,
    transcriptType,
    transcript,
    timestamp,
    call,
  } = message;

  // ONLY store meaningful spoken messages
  if (
    type === "transcript" &&
    transcriptType === "final" &&
    (role === "user" || role === "assistant")
  ) {
    const callId = call?.id;
    if (!callId) return res.sendStatus(200);

    await Conversation.updateOne(
      { callId },
      {
        $push: {
          messages: {
            role,
            text: transcript,
            timestamp,
          },
        },
      },
      { upsert: true }
    );
  }

  res.sendStatus(200);
});




app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
