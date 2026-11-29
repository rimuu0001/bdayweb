import { useState, useEffect, useRef } from 'react';
import CONFIG from '../config';
import '../styles/letter.css';

function LetterScreen({ onContinue, onVideoStart, onVideoEnd }) {
  const [showContent, setShowContent] = useState(false);
  const [videoPopupOpen, setVideoPopupOpen] = useState(false);
  const [curtainPhase, setCurtainPhase] = useState('closed');

  const videoRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Curtain animation
  useEffect(() => {
    if (!videoPopupOpen) return;

    setCurtainPhase('closed');

    const openTimer = setTimeout(() => {
      setCurtainPhase('opening');
    }, 1000);

    const playTimer = setTimeout(() => {
      setCurtainPhase('opened');
    }, 2500);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(playTimer);
    };
  }, [videoPopupOpen]);

  // Play video after curtain opens
  useEffect(() => {
    if (curtainPhase === 'opened' && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [curtainPhase]);

  // Open video
  const openVideo = () => {
    onVideoStart?.();
    setVideoPopupOpen(true);
  };

  // Close video and resume background music
  const closeVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }

    setVideoPopupOpen(false);
    setCurtainPhase('closed');

    // Resume background music
    onVideoEnd?.();
  };

  return (
    <div className="letter-screen">

      {/* Decorative frame */}
      <div className="letter-page-frame"></div>

      {/* Top awning */}
      <div className="letter-awning">
        {[...Array(18)].map((_, i) => (
          <div
            key={i}
            className={`awning-stripe ${
              i % 2 === 0 ? 'awning-red' : 'awning-cream'
            }`}
          />
        ))}
      </div>

      {/* Cherries */}
      <div className="letter-cherry cherry-left">🍒</div>
      <div className="letter-cherry cherry-right">🍒</div>

      {/* Main layout */}
      <div className={`letter-layout ${showContent ? 'letter-visible' : ''}`}>

        {/* LEFT SIDE: LETTER */}
        <section className="letter-paper">

          <div className="letter-paper-decoration">
            <span>♡</span>
            <span>✦</span>
            <span>♡</span>
          </div>

          <div className="letter-paper-content">

            <h1 className="letter-title">
              {CONFIG.letter.title}
            </h1>

            <div className="letter-text">
              {CONFIG.letter.content.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

          </div>

          <div className="letter-paper-footer">
            <span>Written with love</span>
            <span>♡</span>
          </div>

        </section>

        {/* RIGHT SIDE: VIDEO SURPRISE */}
        <section className="letter-surprise-area">

          <div className="surprise-decor surprise-decor-top">
            ✦ &nbsp; A LITTLE SURPRISE &nbsp; ✦
          </div>

          <div className="surprise-card">

            <div className="surprise-card-heading">

              <span className="surprise-small-heart">♡</span>

              <h2>A Special Video</h2>

              <p>Something made especially for you</p>

            </div>

            {/* Video preview */}
            <div className="surprise-preview">

              <div className="preview-glow"></div>

              <div className="preview-content">

                <div className="preview-heart">💗</div>

                <h3>A Small Memory</h3>

                <p>
                  Some unforgettable
                  moments <br /> on this day
                </p>

                {/* OPEN VIDEO */}
                <button
                  className="surprise-play-btn"
                  onClick={openVideo}
                >
                  <span className="play-circle">▶</span>
                  <span>Open your video</span>
                </button>

              </div>

            </div>

            <div className="surprise-card-footer">
              <span>Made with love, just for you</span>
              <span>♡</span>
            </div>

          </div>

          <div className="surprise-decor surprise-decor-bottom">
            ✧ &nbsp; FOREVER YOURS &nbsp; ✧
          </div>

          {/* Flower */}
          <div className="letter-flower">🌸</div>

        </section>

      </div>

      {/* CONTINUE BUTTON */}
      <button
        className="letter-continue-btn"
        onClick={onContinue}
      >
        Continue <span>→</span>
      </button>

      {/* VIDEO MODAL */}
      {videoPopupOpen && (

        <div className="surprise-modal">

          {/* Theater background */}
          <div className="theater-background"></div>

          {/* Theater stage */}
          <div className="theater-stage">

            {/* Video */}
            <div
              className={`theater-video-container ${
                curtainPhase === 'opened' ? 'video-visible' : ''
              }`}
            >

              {curtainPhase === 'opened' && (

                <video
                  ref={videoRef}
                  className="surprise-video"
                  src="/videos/wrong-passcode.mp4"
                  controls
                  autoPlay
                  playsInline
                  onEnded={closeVideo}
                />

              )}

            </div>

            {/* Left curtain */}
            <div
              className={`theater-curtain curtain-left ${
                curtainPhase === 'opening' ||
                curtainPhase === 'opened'
                  ? 'curtain-open'
                  : ''
              }`}
            >
              <div className="curtain-folds"></div>
            </div>

            {/* Right curtain */}
            <div
              className={`theater-curtain curtain-right ${
                curtainPhase === 'opening' ||
                curtainPhase === 'opened'
                  ? 'curtain-open'
                  : ''
              }`}
            >
              <div className="curtain-folds"></div>
            </div>

            {/* Curtain center */}
            <div
              className={`curtain-center ${
                curtainPhase === 'opening' ||
                curtainPhase === 'opened'
                  ? 'center-hidden'
                  : ''
              }`}
            >

              <div className="curtain-center-heart">♡</div>

              <p>Made just for you</p>

            </div>

          </div>

          {/* Close button */}
          <button
            className="theater-close-btn"
            onClick={closeVideo}
            aria-label="Close video"
          >
            ×
          </button>

          {/* Waiting message */}
          {curtainPhase !== 'opened' && (

            <div className="theater-message">
              <span>✨</span>
              Your surprise is waiting...
              <span>✨</span>
            </div>

          )}

        </div>

      )}

    </div>
  );
}

export default LetterScreen;