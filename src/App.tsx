// @ts-ignore
import RecordRTC from "recordrtc";
import { useState } from "react";
import "./App.css";

let recorder: any;

function App() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<
    "idle" | "recording" | "paused" | "processing"
  >("idle");

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      recorder = new RecordRTC(stream, {
        type: "audio",
        mimeType: "audio/wav",
        recorderType: RecordRTC.StereoAudioRecorder,
        numberOfAudioChannels: 1,
      });

      recorder.startRecording();
      setStatus("recording");
      setText("");
    } catch {
      alert("Microphone permission denied");
    }
  };

  const pauseRecording = () => {
    recorder?.pauseRecording();
    setStatus("paused");
  };

  const resumeRecording = () => {
    recorder?.resumeRecording();
    setStatus("recording");
  };

  const stopRecording = () => {
    if (!recorder) return;

    setStatus("processing");

    recorder.stopRecording(async () => {
      const blob = recorder.getBlob();

      try {
        const response = await fetch(
          "https://api.deepgram.com/v1/listen?model=nova-2&language=en",
          {
            method: "POST",
            headers: {
              Authorization: "Token c29c6db15e74f1ab22f88ad33fbd6b8ac6e99963",
              "Content-Type": "audio/wav",
            },
            body: blob,
          }
        );

        const data = await response.json();
        const transcript =
          data.results.channels[0].alternatives[0].transcript;

        setText(transcript || "No transcript returned");
      } catch {
        alert("Transcription failed");
        setText("");
      } finally {
        setStatus("idle");
      }
    });
  };

  const copyText = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    alert("Copied to clipboard");
  };

  return (
    <div className="app">
      <div className="card">
        <h1>🎙 Voice to Text</h1>

        <div className={`status ${status}`}>
          {status === "idle" && "Ready"}
          {status === "recording" && "● Recording"}
          {status === "paused" && "Paused"}
          {status === "processing" && "Processing"}
        </div>

        <div className="controls">
          {status === "idle" && (
            <button className="primary" onClick={startRecording}>
              Start Recording
            </button>
          )}

          {status === "recording" && (
            <>
              <button onClick={pauseRecording}>Pause</button>
              <button className="danger" onClick={stopRecording}>
                Stop
              </button>
            </>
          )}

          {status === "paused" && (
            <>
              <button className="primary" onClick={resumeRecording}>
                Resume
              </button>
              <button className="danger" onClick={stopRecording}>
                Stop
              </button>
            </>
          )}
        </div>

        <textarea
          value={text}
          readOnly
          placeholder="Transcript will appear here..."
        />

        {text && (
          <button className="copy" onClick={copyText}>
            Copy Text
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
