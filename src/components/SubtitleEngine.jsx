import { useEffect, useState } from "react";

export default function SubtitleEngine({ text }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let words = text.split(" ");
    let i = 0;
    setDisplayed("");

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);

    const interval = setInterval(() => {
      setDisplayed((prev) => prev + words[i] + " ");
      i++;
      if (i >= words.length) clearInterval(interval);
    }, 80);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <div
      style={{
        fontSize: "24px",
        textAlign: "center",
        padding: "20px",
        minHeight: "120px"
      }}
    >
      {displayed}
    </div>
  );
}