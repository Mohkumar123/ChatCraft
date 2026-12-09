import { useState, useEffect, useRef } from "react";

export function useVoicePrompt(onTranscript) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef(null);
  const callbackRef = useRef(onTranscript);
  const manualStopRef = useRef(false);
  const finalizedTextRef = useRef("");

  useEffect(() => {
    callbackRef.current = onTranscript;
  }, [onTranscript]);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;       // Keeps listening through natural pauses
    recognition.interimResults = true;   // Streams live text while speaking

    recognition.onresult = (event) => {
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const piece = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalizedTextRef.current += piece + " ";
        } else {
          interimTranscript += piece;
        }
      }

      const fullText = (finalizedTextRef.current + interimTranscript).trim();
      callbackRef.current?.(fullText);
    };

    recognition.onerror = (event) => {
      // Ignore brief silence pauses; stop only on real mic/permission errors
      if (event.error === "no-speech") return;
      manualStopRef.current = true;
      setIsListening(false);
    };

    recognition.onend = () => {
      // Auto-restart if browser timed out before user clicked Stop
      if (!manualStopRef.current) {
        try {
          recognition.start();
        } catch {
          setIsListening(false);
        }
      } else {
        setIsListening(false);
      }
    };

    recognitionRef.current = recognition;
    return () => {
      manualStopRef.current = true;
      recognition.stop();
    };
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      manualStopRef.current = true;
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      manualStopRef.current = false;
      finalizedTextRef.current = "";
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error("Speech recognition start error:", err);
      }
    }
  };

  return { isListening, isSupported, toggleListening };
}