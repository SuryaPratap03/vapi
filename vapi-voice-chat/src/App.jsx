import { useEffect, useRef, useState } from "react";
import Vapi from "@vapi-ai/web";
import "./animations.css";
const PUBLIC_KEY = "552ac90a-0bbd-4e7e-88d4-ef618519a5ea";
const ASSISTANT_ID = "83d0b3c6-5708-4bd8-ad77-5dfae5b70cc5";

function App() {
  const vapiRef = useRef(null);
  const [callActive, setCallActive] = useState(false);
  const [status, setStatus] = useState("Idle");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Initialize Vapi with public key
    vapiRef.current = new Vapi(PUBLIC_KEY);

    vapiRef.current.on("*", (event) => {
      console.log("ANY EVENT:", event);
    });

    // Lifecycle/Status events
    vapiRef.current.on("call-start", () => {
      setStatus("Listening...");
      setCallActive(true);
    });

    vapiRef.current.on("call-end", () => {
      setStatus("Idle");
      setCallActive(false);
    });

    vapiRef.current.on("speech-start", () => {
      setStatus("AI Speaking...");
    });

    vapiRef.current.on("speech-end", () => {
      setStatus("Listening...");
    });

    // Capture any responses/messages
    // vapiRef.current.on("message", (msg) => {
    //   setMessages((prev) => [...prev, msg]);
    // });
    vapiRef.current.on("transcript", (event) => {
      console.log("Transcript:", event);

      if (event.transcript) {
        setMessages((prev) => [
          ...prev,
          { role: "user", text: event.transcript },
        ]);
      }
    });

    // ✅ Listen for model output (AI response text)
    vapiRef.current.on("assistant-message", (event) => {
      console.log("Assistant message:", event);

      if (event.message) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: event.message },
        ]);
      }
    });

    vapiRef.current.on("volume-level", (vol) => {
      // console.log("Volume level:", vol);
    });

    // Error handler
    vapiRef.current.on("error", (e) => {
      console.error("Vapi error:", e);
      setStatus("Error");
    });

    return () => {
      // Cleanup on unmount
      vapiRef.current?.stop();
    };
  }, []);

  const startCall = () => {
    // Start a voice call by assistant ID (correct SDK usage)
    vapiRef.current.start(ASSISTANT_ID);
  };

  const stopCall = () => {
    vapiRef.current.stop();
  };

return (
  <div style={styles.container}>
    {/* Top title */}
    <div style={styles.header}>
      <h2 style={styles.appName}>XOBIA</h2>
      <p style={styles.subText}>Your AI Assistant</p>
    </div>

    {/* Animated AI blob */}
    <div
      style={{
        ...styles.blob,
        ...(status === "AI Speaking..." ? styles.blobActive : {}),
      }}
    />

    {/* Optional helper text */}
    <p style={styles.prompt}>
      {callActive
        ? "I'm listening…"
        : "Tap the mic to start talking"}
    </p>

    {/* Bottom mic button */}
    <button
      onClick={callActive ? stopCall : startCall}
      style={callActive ? styles.micStop : styles.micStart}
    >
      {callActive ? "✕" : "🎙️"}
    </button>
  </div>
);


}

// Simple inline styles
const styles = {
  container: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #12000d, #050507)",
    color: "#fff",
    fontFamily: "'Poppins', 'Segoe UI', sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "40px 20px",
  },

  header: {
    textAlign: "center",
  },

  appName: {
    fontSize: 22,
    letterSpacing: 1,
    marginBottom: 4,
  },

  subText: {
    fontSize: 12,
    opacity: 0.6,
  },

blob: {
  width: 230,
  height: 230,
  borderRadius: "50%",
  background: `
    radial-gradient(circle at 30% 30%, rgba(255,255,255,0.35), transparent 40%),
    radial-gradient(circle at 70% 65%, rgba(255,105,180,0.6), transparent 45%),
    radial-gradient(circle at center, #ff5fa2, #9b174f)
  `,
  filter: "blur(0.2px)",
  animation: "blobMorph 10s ease-in-out infinite",
  boxShadow: `
    inset 0 0 40px rgba(255,255,255,0.25),
    0 0 60px rgba(236,72,153,0.6)
  `,
},

blobActive: {
  animation: "blobMorph 4s ease-in-out infinite, glowPulse 2s infinite",
  boxShadow: `
    inset 0 0 60px rgba(255,255,255,0.4),
    0 0 120px rgba(236,72,153,0.95)
  `,
},


  prompt: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 20,
  },

  micStart: {
    width: 70,
    height: 70,
    borderRadius: "50%",
    border: "none",
    background:
      "linear-gradient(135deg, #ff5fa2, #d9468f)",
    color: "#fff",
    fontSize: 26,
    cursor: "pointer",
    boxShadow: "0 0 40px rgba(236,72,153,0.8)",
  },

  micStop: {
    width: 70,
    height: 70,
    borderRadius: "50%",
    border: "none",
    background:
      "linear-gradient(135deg, #ff4d4f, #c81e1e)",
    color: "#fff",
    fontSize: 28,
    cursor: "pointer",
    boxShadow: "0 0 45px rgba(255,77,79,0.9)",
  },
};





export default App;













//second code
// import Vapi from "@vapi-ai/web";
// import { useCallback, useState, useEffect } from "react";

// const vapi = new Vapi("552ac90a-0bbd-4e7e-88d4-ef618519a5ea");

// function App() {
//   const [notification, setNotification] = useState(null);

//   const handleUIUpdate = useCallback((message) => {
//     setNotification(message || "UI Update Triggered!");
//     setTimeout(() => setNotification(null), 3000);
//   }, []);

//   // ✅ Register listeners ONCE
//   useEffect(() => {
//     //   vapi.on("message", (message) => {
//     //     console.log("Message:", message);

//     //     if (message.type === "tool-calls") {
//     //       const toolCalls = message.toolCallList || [];

//     //       toolCalls.forEach((toolCall) => {
//     //         const functionName = toolCall.function?.name;
//     //         let parameters = {};

//     //         try {
//     //           const args = toolCall.function?.arguments;
//     //           if (typeof args === "string") {
//     //             parameters = JSON.parse(args || "{}");
//     //           } else if (typeof args === "object" && args !== null) {
//     //             parameters = args;
//     //           }
//     //         } catch (err) {
//     //           console.error("Failed to parse toolCall arguments:", err);
//     //           return;
//     //         }

//     //         if (functionName === "updateUI") {
//     //           // handleUIUpdate(parameters.message);
//     //           const msg =
//     //   parameters?.message ||
//     //   parameters?.arguments?.message ||
//     //   "UI Update Triggered!";

//     // handleUIUpdate(msg);
//     //         }
//     //       });
//     //     }
//     //   });

//     vapi.on("message", (message) => {
//       console.log("Message:", message);

//       if (message.type === "tool-calls") {
//         const toolCalls = message.toolCallList || [];

//         toolCalls.forEach((toolCall) => {
//           if (toolCall.function?.name !== "updateUI") return;

//           let parameters = {};

//           try {
//             const args = toolCall.function.arguments;
//             if (typeof args === "string") {
//               parameters = JSON.parse(args);
//             } else if (typeof args === "object" && args !== null) {
//               parameters = args;
//             }
//           } catch (e) {
//             console.error("Argument parse error", e);
//           }

//           const msg =
//             parameters?.message ||
//             parameters?.arguments?.message ||
//             "UI Update Triggered!";

//           handleUIUpdate(msg);
//         });
//       }
//     });

//     return () => {
//       vapi.stop();
//     };
//   }, [handleUIUpdate]);

//   // ✅ Start call (INLINE assistant)
//   const startCall = useCallback(() => {
//     vapi.start({
//       model: {
//         provider: "openai",
//         model: "gpt-4.1",
//         messages: [
//           {
//             role: "system",
//             content: `
// You are an assistant connected to a UI.
// You MUST call the "updateUI" tool EVERY TIME you speak.
// Even if the user says hello, call updateUI with a message.
// Do not respond without calling the tool.
// `,
//           },
//         ],
//         tools: [
//           {
//             type: "function",
//             async: true,
//             function: {
//               name: "updateUI",
//               description: "Trigger a UI update",
//               parameters: {
//                 type: "object",
//                 properties: {
//                   message: {
//                     type: "string",
//                     description: "Message to show on UI",
//                   },
//                 },
//                 required: ["message"],
//               },
//             },
//           },
//         ],
//       },
//       voice: { provider: "vapi", voiceId: "Elliot" },
//       transcriber: { provider: "deepgram", model: "nova-2", language: "en" },
//       firstMessage: "Hello!",
//       endCallMessage: "Goodbye.",
//       clientMessages: ["tool-calls"], // 🔥 THIS IS WHY MESSAGES WORK
//     });
//   }, []);

//   const stopCall = useCallback(() => {
//     vapi.stop();
//   }, []);

//   return (
//     <div style={styles.wrapper}>
//       {notification && <div style={styles.notification}>{notification}</div>}

//       <div style={styles.card}>
//         <h1>Vapi Client Tool Calls</h1>
//         <p>Start a call and ask the assistant to update the UI</p>

//         <button onClick={startCall} style={styles.start}>
//           Start Call
//         </button>

//         <button onClick={stopCall} style={styles.stop}>
//           Stop Call
//         </button>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   wrapper: {
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     background: "linear-gradient(135deg, #667eea, #764ba2)",
//     fontFamily: "sans-serif",
//   },
//   card: {
//     background: "white",
//     padding: 40,
//     borderRadius: 16,
//     textAlign: "center",
//     width: 360,
//   },
//   start: {
//     background: "#6366f1",
//     color: "white",
//     padding: "12px 20px",
//     border: "none",
//     borderRadius: 8,
//     cursor: "pointer",
//     marginBottom: 10,
//   },
//   stop: {
//     background: "white",
//     color: "#ef4444",
//     border: "2px solid #ef4444",
//     padding: "12px 20px",
//     borderRadius: 8,
//     cursor: "pointer",
//   },
//   notification: {
//     position: "fixed",
//     top: 20,
//     background: "#10b981",
//     color: "white",
//     padding: "12px 20px",
//     borderRadius: 8,
//   },
// };

// export default App;
