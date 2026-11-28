import "./poem.css";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function PoemContent({ onClose }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState("");

  const formatTime = (time) => {
    if (!Number.isFinite(time) || time < 0) return "0:00";
    return `${Math.floor(time / 60)}:${Math.floor(time % 60).toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    togglePlay(); // Start playing the audio when the component mounts
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError("");
    if (audio.paused) {
      try {
        // Ensure the audio element has started loading before attempting playback.
        if (audio.readyState === 0) audio.load();
        await audio.play();
      } catch (error) {
        setAudioError("The song couldn't be played. Check that the MP3 is in your public folder.");
        console.error("Unable to play audio:", error);
      }
    } else {
      audio.pause();
    }
  };

  const handleSeek = (event) => {
    const audio = audioRef.current;
    const value = Number(event.target.value);
    if (!audio || !duration) return;
    const newTime = (value / 100) * duration;
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleClose = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
    onClose?.();
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime || 0);
    const updateDuration = () => {
      if (Number.isFinite(audio.duration)) setDuration(audio.duration);
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };
    const handleError = () => {
      setIsPlaying(false);
      setAudioError("Unable to load the song. Verify the MP3 file and its path.");
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("durationchange", updateDuration);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);
    if (audio.readyState >= 1) updateDuration();

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("durationchange", updateDuration);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
    };
  }, []);

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const modal = (
    <section
      aria-labelledby="poetry-title"
      aria-modal="true"
      className={`poem-modal is-open ${isPlaying ? "poem-playing" : ""}`}
      id="poemModal"
      role="dialog"
    >
      <div aria-hidden="true" className="poem-night-sky">
        <span className="night-moon" />
        <span className="night-star night-star-1">✦</span>
        <span className="night-star night-star-2">✧</span>
        <span className="night-star night-star-3">·</span>
        <span className="night-star night-star-4">✦</span>
        <span className="night-star night-star-5">·</span>
        <span className="night-star night-star-6">✧</span>
        <span className="night-star night-star-7">✦</span>
      </div>
      <button aria-label="Close poem" className="poem-modal-close" id="closePoemButton" type="button" onClick={handleClose}>×</button>
      <div className="poem-modal-inner">
        <div className="poem-modal-topline">A quiet moment beneath the stars</div>
        <div className="poem-modal-scroll">
          <section aria-labelledby="poetry-title" className="poetry-section">
            <h2 className="poetry-heading" id="poetry-title">A little poem for you</h2>
            <div className="poetry-text">
              <p>Hmm… how do I describe you?<br />Let's see.<br /><br />Eyes that hold the depth of a starless midnight, yet carry the calmness of a still, endless ocean. Brows drawn with deliberate care, as though even the smallest details of you were meant to be perfect. A smile shaped like a delicate crescent moon, with the power to turn the darkest night into daylight. A little star must have lost its way and found a home on the bridge of your nose. And your silky hair… flowing like gentle waves beneath a cosmic night sky.</p>
              <p>Honestly, you're becoming increasingly difficult to describe. Because, without sounding completely and hopelessly in love, I have to admit that <em>pretty</em> doesn't quite cover it. <em>Beautiful</em> feels too ordinary. Even <em>special</em> sounds like I'm trying to keep things casual when there's nothing casual about the way I see you.</p>
              <p>Somehow, you've become more than a collection of adjectives. You're a feeling I can't quite put into words, a thought I can't seem to get out of my head, and a smile I find myself wearing without even realizing why.</p>
              <p>So if my words start sounding a little ridiculous, blame yourself. You're the reason I've run out of sensible ways to describe beauty.</p>
              <p>And honestly, what a cruel sense of humour God must have.<br /><br />He scattered countless stars across the heavens, filled the cosmos with colours beyond imagination, and gave flowers fragrances that make the world feel softer…<br /><br />Only to bring all that magic together in a single soul.<br /><br />And then, with all that beauty standing before me, He somehow expected me to behave normal.</p>
              <p>Forgive me, but even poetry falls short of describing you. And I'm afraid I'm nowhere near running out of reasons to fall in love with you.</p>
            </div>
            <div className="poetry-signature">— Dinesh</div>
          </section>
        </div>
        <section aria-label="Play A fool for you" className={`moon-gramophone ${isPlaying ? "gramophone-playing" : ""}`}>
          <audio ref={audioRef} preload="auto" id="poemAudio" onLoadedMetadata={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}>
            {/* Place this file in Vite's public folder: public/A fool for you.mp3 */}
            <source src="/A%20fool%20for%20you.mp3" type="audio/mpeg" />
          </audio>
          <div className="gramophone-record-wrap">
            <div aria-hidden="true" className={`gramophone-record ${isPlaying ? "record-playing" : ""}`} id="gramophoneRecord">
              <span className="record-crater record-crater-a" />
              <span className="record-crater record-crater-b" />
              <span className="record-crater record-crater-c" />
              <span className="record-moon-mark">✦</span>
            </div>
            <span aria-hidden="true" className={`gramophone-tonearm ${isPlaying ? "tonearm-playing" : ""}`} />
          </div>
          <div className="gramophone-controls">
            <div className="gramophone-caption">A song for this little moment</div>
            <div className="gramophone-track-title">A fool for you</div>
            <div className="gramophone-control-row">
              <button aria-label={isPlaying ? "Pause song" : "Play song"} className={`gramophone-play ${isPlaying ? "is-playing" : ""}`} id="poemPlayButton" type="button" onClick={togglePlay}>
                <span aria-hidden="true" id="poemPlayIcon">{isPlaying ? "Ⅱ" : "▶"}</span>
              </button>
              <div className="gramophone-progress-wrap">
                <input aria-label="Seek through song" className="gramophone-progress" id="poemSeek" max="100" min="0" step="0.1" type="range" value={progress} onChange={handleSeek} disabled={!duration} />
                <div className="gramophone-time"><span id="poemCurrentTime">{formatTime(currentTime)}</span><span id="poemDuration">{duration ? formatTime(duration) : "--:--"}</span></div>
              </div>
            </div>
            <p aria-live="polite" className={`gramophone-status ${isPlaying ? "status-playing" : ""}`} id="poemAudioStatus">
              {audioError || (isPlaying ? "Now playing… let the moment linger." : "Press play, and let the moment linger.")}
            </p>
          </div>
        </section>
      </div>
    </section>
  );

  return createPortal(modal, document.body);
}
