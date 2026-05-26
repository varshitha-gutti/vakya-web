import { useState, useRef } from "react";

import {
  motion
} from "framer-motion";

import SpeechRecognition, {
  useSpeechRecognition
} from "react-speech-recognition";

function App() {

  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [cameraOn, setCameraOn] = useState(false);

  const videoRef = useRef(null);

  const {
    transcript,
    listening,
    resetTranscript
  } = useSpeechRecognition();

  // =========================
  // AI MESSAGE
  // =========================

  async function sendMessage(customMessage = null) {

    const finalMessage =
      customMessage || message || transcript;

    if (!finalMessage) return;

    try {

      const response = await fetch(
        "http://127.0.0.1:5000/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: finalMessage
          })
        }
      );

      const data = await response.json();

      setReply(data.reply);

      // AI SPEAK
      const speech = new SpeechSynthesisUtterance(
        data.reply
      );

      speech.lang = "en-US";

      window.speechSynthesis.speak(speech);

    } catch (error) {

      console.log(error);

      alert("Backend connection failed");

    }
  }

  // =========================
  // START CAMERA
  // =========================

  async function startCamera() {

    try {

      const stream =
        await navigator.mediaDevices.getUserMedia({
          video: true
        });

      videoRef.current.srcObject = stream;

      setCameraOn(true);

    } catch (error) {

      console.log(error);

      alert("Camera access denied");

    }
  }

  // =========================
  // STOP CAMERA
  // =========================

  function stopCamera() {

    const stream = videoRef.current.srcObject;

    const tracks = stream.getTracks();

    tracks.forEach(track => track.stop());

    setCameraOn(false);
  }

  return (

    <div style={{
      background:
        "linear-gradient(to bottom, #020617, #0f172a)",
      minHeight: "100vh",
      color: "white",
      padding: "30px",
      fontFamily: "Arial",
      textAlign: "center"
    }}>

      {/* TITLE */}

      <motion.h1
        animate={{
          scale: [1, 1.05, 1]
        }}
        transition={{
          duration: 2,
          repeat: Infinity
        }}
        style={{
          fontSize: "60px",
          color: "#38bdf8",
          textShadow:
            "0px 0px 20px #38bdf8"
        }}
      >
        Vakya AI
      </motion.h1>

      {/* AI ORB */}

      <motion.div
        animate={{
          scale: listening
            ? [1, 1.2, 1]
            : [1, 1.05, 1]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity
        }}
        style={{
          width: "170px",
          height: "170px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, #38bdf8, #0f172a)",
          margin: "20px auto",
          boxShadow:
            "0px 0px 60px #38bdf8"
        }}
      />

      {/* INPUT */}

      <input
        type="text"
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        placeholder="Ask Vakya..."
        style={{
          width: "60%",
          padding: "15px",
          fontSize: "18px",
          borderRadius: "12px",
          border: "none",
          outline: "none",
          background: "#1e293b",
          color: "white"
        }}
      />

      {/* BUTTONS */}

      <div style={{
        marginTop: "20px"
      }}>

        <button
          style={buttonStyle}
          onClick={() => sendMessage()}
        >
          Send
        </button>

        <button
          style={buttonStyle}
          onClick={() =>
            SpeechRecognition.startListening({
              continuous: false
            })
          }
        >
          🎤 Start
        </button>

        <button
          style={buttonStyle}
          onClick={
            SpeechRecognition.stopListening
          }
        >
          Stop
        </button>

        <button
          style={buttonStyle}
          onClick={() =>
            sendMessage(transcript)
          }
        >
          Send Voice
        </button>

        <button
          style={buttonStyle}
          onClick={resetTranscript}
        >
          Clear
        </button>

      </div>

      {/* CAMERA */}

      <div style={{
        marginTop: "40px"
      }}>

        <h2>Camera Vision</h2>

        {!cameraOn ? (

          <button
            style={buttonStyle}
            onClick={startCamera}
          >
            📷 Start Camera
          </button>

        ) : (

          <button
            style={buttonStyle}
            onClick={stopCamera}
          >
            ❌ Stop Camera
          </button>

        )}

        <br /><br />

        <video
          ref={videoRef}
          autoPlay
          playsInline
          width="500"
          style={{
            borderRadius: "20px",
            boxShadow:
              "0px 0px 20px #38bdf8"
          }}
        />

      </div>

      {/* USER TEXT */}

      <div style={{
        marginTop: "40px",
        fontSize: "22px"
      }}>

        <strong>You:</strong>

        <br /><br />

        {transcript || message}

      </div>

      {/* AI RESPONSE */}

      <div style={{
        marginTop: "40px",
        fontSize: "24px",
        color: "#38bdf8",
        maxWidth: "900px",
        marginLeft: "auto",
        marginRight: "auto"
      }}>

        <strong>Vakya:</strong>

        <br /><br />

        {reply}

      </div>

    </div>
  );
}

const buttonStyle = {

  padding: "15px",
  margin: "10px",
  fontSize: "18px",
  borderRadius: "12px",
  border: "none",
  cursor: "pointer",
  background: "#38bdf8",
  color: "#020617",
  fontWeight: "bold",
  boxShadow:
    "0px 0px 15px #38bdf8"

};

export default App