import { useState } from "react";

export default function PacingDrill() {
  const [pacingFeedback, setPacingFeedback] = useState("");
  const [recording, setRecording] = useState(false);

  const analyzePacing = async () => {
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
      let speechFrames = 0;
      const silenceThreshold = 8;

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
        if (rms > silenceThreshold) {
          speechFrames += 1;
        }

        if (audioContext.currentTime - startTime < duration) {
          requestAnimationFrame(sample);
        } else {
          stream.getTracks().forEach((t) => t.stop());
          audioContext.close();
          setRecording(false);
          interpret(volumes, speechFrames);
        }
      };

      sample();
    } catch (err) {
      console.error("Mic error:", err);
      setPacingFeedback(
        "Could not access microphone. Please allow mic permission in your browser."
      );
      setRecording(false);
    }
  };

  const interpret = (volumes, speechFrames) => {
    if (!volumes.length) {
      setPacingFeedback(
        "I didn't hear anything. Try again and read the sentence out loud."
      );
      return;
    }

    const speechRatio = speechFrames / volumes.length;

    if (speechRatio < 0.3) {
      setPacingFeedback(
        "You spoke quite slowly or with long pauses. Try to be a bit more continuous."
      );
    } else if (speechRatio > 0.8) {
      setPacingFeedback(
        "You spoke very quickly with very few pauses. Try slowing down and adding short pauses."
      );
    } else {
      setPacingFeedback(
        "Nice! Your pacing sounds fairly balanced and easy to follow."
      );
    }
  };

  return (
    <div className="container">
      <h2>Pacing Drill</h2>
      <p>Read this sentence at a natural pace:</p>
      <p style={{ fontStyle: "italic", marginBottom: 16 }}>
        "Good communication builds confidence and clarity."
      </p>

      <button onClick={analyzePacing} disabled={recording}>
        {recording ? "Listening..." : "Check My Pacing"}
      </button>

      {pacingFeedback && (
        <p style={{ marginTop: 12 }}>{pacingFeedback}</p>
      )}
    </div>
  );
}
