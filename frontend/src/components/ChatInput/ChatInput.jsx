import { useState, useRef } from "react";
import { Plus, Mic, ArrowUp } from "lucide-react";
import styles from "./ChatInput.module.css";

export default function ChatInput({ handleSendMessage, isLoading }) {
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const fileInputRef = useRef(null);

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      console.log("Selected file:", file);
      setInput(`Attached file: ${file.name}`);
    }
  };

  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition API is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsRecording(true);
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsRecording(false);
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input.trim() || isLoading) return;

    handleSendMessage(input.trim());
    setInput("");
  };

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <button type="button" className={styles.icon} onClick={handleFileClick}>
          <Plus size={20} />
        </button>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: "none" }}
        />

        <input
          type="text"
          className={styles.input}
          placeholder={isRecording ? "Listening..." : "Ask anything"}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
        />

        {input.trim() ? (
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={isLoading}
          >
            <ArrowUp size={18} />
          </button>
        ) : (
          <button
            type="button"
            className={styles.icon}
            onClick={handleVoiceInput}
          >
            <Mic size={20} color={isRecording ? "#10a37f" : "currentColor"} />
          </button>
        )}
      </form>
    </div>
  );
}
