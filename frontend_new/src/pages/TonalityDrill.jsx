import { useState } from "react";

export default function TonalityDrill() {
  const [toneFeedback, setToneFeedback] = useState("");
  const [recording, setRecording] = useState(false);

  const analyzeTone = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();

      analyser.fftSize = 2048;
      const dataArray = new Uint8Array(analyser.fftSize);
      source.connect(analyser);

      const volumes = [];
      setRecording(true);

      const startTime = audioContext.currentTime;
      const duration = 5;

      const sample = () => {
        analyser.getByteTimeDomainData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const val = dataArray[i] - 128;
          sum += val * val;
        }
        const rms = Math.sqrt(sum / dataArray.length);
        volumes.push(rms);

        if (audioContext.currentTime - startTime < duration) {
          requestAnimationFrame(sample);
        } else {
          stream.getTracks().forEach((t) => t.stop());
          audioContext.close();
          setRecording(false);
          interpret(volumes);
        }
      };

      sample();
    } catch (err) {
      console.error("Mic error:", err);
      setToneFeedback(
        "Could not access microphone. Please allow mic permission in your browser."
      );
      setRecording(false);
    }
  };

  const interpret = (volumes) => {
    if (!volumes.length) {
      setToneFeedback(
        "I didn't hear anything. Try again and say the sentence out loud."
      );
      return;
    }

    const avg =
      volumes.reduce((sum, v) => sum + v, 0) / volumes.length;
    const variance =
      volumes.reduce((sum, v) => sum + Math.pow(v - avg, 2), 0) /
      volumes.length;
    const std = Math.sqrt(variance);

    if (std < 6) {
      setToneFeedback(
        "Your tone sounded quite flat. Try putting more emphasis on the bold words."
      );
    } else if (std < 12) {
      setToneFeedback(
        "There was some variation. You can still make the key words a bit more expressive."
      );
    } else {
      setToneFeedback(
        "Nice! Your tone has good variation. You are likely emphasizing the right words."
      );
    }
  };

  return (
    <div className="container">
      <h2>Tonality Drill</h2>
      <p>
        Say this sentence, emphasizing the <b>bold</b> words:
      </p>
      <p style={{ marginBottom: 16 }}>
        <b>I really</b> enjoyed the <b>presentation today</b>.
      </p>

      <button onClick={analyzeTone} disabled={recording}>
        {recording ? "Listening..." : "Check My Tonality"}
      </button>

      {toneFeedback && (
        <p style={{ marginTop: 12 }}>{toneFeedback}</p>
      )}
    </div>
  );
}
