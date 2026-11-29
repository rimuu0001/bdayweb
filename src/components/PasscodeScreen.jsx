import { useState, useEffect } from 'react';
import CONFIG from '../config';
import '../styles/passcode.css';

function PasscodeScreen({ onCorrect, onWrong }) {
  const [code, setCode] = useState('');
  const [showUnlock, setShowUnlock] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const [floatingHearts, setFloatingHearts] = useState([]);
  const [error, setError] = useState(false);
  const [showWrongAnimation, setShowWrongAnimation] = useState(false);
  // Background sparkles and hearts
  useEffect(() => {
    const sparkleData = Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 4 + 3,
    }));

    const heartData = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: Math.random() * 8 + 8,
      size: Math.random() * 15 + 15,
    }));

    setSparkles(sparkleData);
    setFloatingHearts(heartData);
  }, []);

  // Number press
  const handleNumberPress = (num) => {
    if (showWrongAnimation || code.length >= 4) return;

    const newCode = code + num;

    setCode(newCode);
    setError(false);

    if (newCode.length === 4) {
      setShowUnlock(true);
    }
  };

 const handleUnlock = () => {
  if (code === CONFIG.passcode) {
    onCorrect();
  } else {
    setShowWrongAnimation(true);

    if (onWrong) {
      onWrong();
    }
  }
};
const handleVideoEnd = () => {
  setShowWrongAnimation(false);
  setCode('');
  setShowUnlock(false);
};
{/* WRONG PASSCODE VIDEO */}
{showWrongAnimation && (
  <div className="wrong-video-overlay">
    <video
      className="wrong-passcode-video"
      src="/videos/wrong-passcode.mp4"
      autoPlay
      playsInline
      onEnded={handleVideoEnd}
    />
  </div>
)}
  // Clear
  const handleClear = () => {
    if (showWrongAnimation) return;

    setCode('');
    setShowUnlock(false);
    setError(false);
  };

  // Backspace
  const handleBackspace = () => {
    if (showWrongAnimation) return;

    setCode(code.slice(0, -1));
    setShowUnlock(false);
    setError(false);
  };

  return (
    <div className="passcode-screen">

      {/* BACKGROUND SPARKLES */}
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="sparkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            animationDelay: `${s.delay}s`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}

      {/* FLOATING HEARTS */}
      {floatingHearts.map((heart) => (
        <div
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          {['♡', '♥', '💕', '💗', '💖'][heart.id % 5]}
        </div>
      ))}

      {/* MUSIC NOTES */}
      <div className="music-notes">
        {['♪', '♫', '♪', '♬', '♫'].map((note, i) => (
          <span
            key={i}
            className="music-note"
            style={{
              left: `${10 + i * 20}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            {note}
          </span>
        ))}
      </div>

      {/* MAIN LAYOUT */}
      <div className="passcode-layout">

        {/* LEFT - HEART IMAGE */}
        <div className="heart-section">

          <div className="heart-glow"></div>

          <div className="big-heart-container">

            <svg
              className="big-heart-image"
              viewBox="0 0 500 500"
              xmlns="http://www.w3.org/2000/svg"
            >

              <defs>
                <clipPath id="heartClip">
                  <path
                    d="M250 440
                       C220 410 50 290 50 170
                       C50 90 145 40 220 115
                       C235 130 250 150 250 150
                       C250 150 265 130 280 115
                       C355 40 450 90 450 170
                       C450 290 280 410 250 440Z"
                  />
                </clipPath>
              </defs>

        <g clipPath="url(#heartClip)">
  <image
    href="/images/baby.jpg"
    x="0"
    y="0"
    width="500"
    height="500"
    preserveAspectRatio="xMidYMid meet"
  />
</g>
              {/* HEART BORDER */}
              <path
                d="M250 440
                   C220 410 50 290 50 170
                   C50 90 145 40 220 115
                   C235 130 250 150 250 150
                   C250 150 265 130 280 115
                   C355 40 450 90 450 170
                   C450 290 280 410 250 440Z"
                fill="none"
                stroke="rgba(255,255,255,0.95)"
                strokeWidth="9"
              />

            </svg>

            {/* DECORATIONS */}
            <span className="heart-decoration heart-decoration-one">
              ♥
            </span>

            <span className="heart-decoration heart-decoration-two">
              ✨
            </span>

            <span className="heart-decoration heart-decoration-three">
              💕
            </span>

            <span className="heart-decoration heart-decoration-four">
              ✦
            </span>

          </div>

          {/* HEART TEXT */}
          <div className="heart-caption">
            <h2>Made with love ❤️</h2>
            <p>Just for you, my favorite person ♡</p>
          </div>

        </div>

        {/* RIGHT - PASSCODE */}
        <div className="passcode-card">

          <div className="passcode-card-glow"></div>

          <div className="passcode-inner">

            {/* HEADER */}
            <div className="passcode-header">

              <div className="passcode-header-heart">
                💌
              </div>

              <h1>A Little Secret</h1>

              <p>
                Enter the secret code
                <br />
                to unlock your surprise ♡
              </p>

            </div>

            {/* PASSCODE BOXES */}
            <div className={`code-display ${error ? 'code-error' : ''}`}>

              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`code-box ${
                    code.length > i ? 'filled' : ''
                  }`}
                >
                  {code.length > i ? '♥' : ''}
                </div>
              ))}

            </div>

            {/* ERROR */}
            {error && !showWrongAnimation && (
              <p className="wrong-code-message">
                Oops! Try again, sweetheart 💗
              </p>
            )}

            {/* NUMBER PAD */}
            <div className="number-pad">

              {[1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'].map((num) => (
                <button
                  key={num}
                  className={`num-btn ${
                    num === '*' || num === '#'
                      ? 'special-btn'
                      : ''
                  }`}
                  disabled={showWrongAnimation}
                  onClick={() => {
                    if (num === '*') {
                      handleClear();
                    } else if (num === '#') {
                      handleBackspace();
                    } else {
                      handleNumberPress(String(num));
                    }
                  }}
                >
                  <span className="num-text">
                    {num === '*' ? '✕' : num === '#' ? '⌫' : num}
                  </span>
                </button>
              ))}

            </div>

            {/* UNLOCK */}
            {showUnlock && !showWrongAnimation && (
              <button
                className="unlock-btn"
                onClick={handleUnlock}
              >
                <span>💖</span>
                Unlock My Surprise
                <span>💖</span>
              </button>
            )}

            {/* FOOTER */}
            <div className="passcode-footer">
              <span>✨</span>
              Made with endless love
              <span>✨</span>
            </div>

          </div>
        </div>

      </div>

      {/* WRONG PASSCODE ANIMATION */}
      {showWrongAnimation && (
        <div className="wrong-passcode-overlay">

          <div className="wrong-door-scene">

            {/* TITLE */}
            <div className="wrong-message">
              <h1>WRONG PASSCODE!</h1>
              <p>You naughty person! 😤</p>
            </div>

            {/* DOOR */}
            <div className="door-container">

              <div className="door-frame">

                {/* DOLL BEHIND DOOR */}
                <div className="door-character">

                  <div className="angry-doll">

                    {/* EARS */}
                    <div className="doll-ears">
                      <span></span>
                      <span></span>
                    </div>

                    {/* FACE */}
                    <div className="doll-face">

                      <div className="doll-angry-eyebrows">
                        <span></span>
                        <span></span>
                      </div>

                      <div className="doll-eyes">
                        <span>●</span>
                        <span>●</span>
                      </div>

                      <div className="doll-mouth">
                        ∩
                      </div>

                      <div className="doll-cheeks">
                        <span></span>
                        <span></span>
                      </div>

                    </div>

                    {/* BODY */}
                    <div className="doll-body">
                      🧸
                    </div>

                    {/* SCOLDING HAND */}
                    <div className="scolding-hand">
                      ☝️
                    </div>

                  </div>

                </div>

                {/* DOOR */}
                <div className="animated-door">

                  <div className="door-details">
                    <div className="door-knob"></div>
                  </div>

                </div>

              </div>

            </div>

            {/* SCOLDING */}
            <div className="scolding-text">
              <span className="scolding-emoji">😠</span>

              <h2>TRY AGAIN!</h2>

              <p>Think properly this time! 🙄</p>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default PasscodeScreen;