import { useState, useEffect } from 'react';
import CONFIG from '../config';
import '../styles/finalmessage.css';

function FinalMessage({ onRestart }) {
  const [showText, setShowText] = useState(false);
  const [showBears, setShowBears] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState([]);
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    const textTimer = setTimeout(() => setShowText(true), 400);
    const bearTimer = setTimeout(() => setShowBears(true), 1000);

    setFloatingHearts(
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        size: 12 + Math.random() * 20,
        duration: 5 + Math.random() * 7,
      }))
    );

    setConfetti(
      Array.from({ length: 75 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 4 + Math.random() * 7,
        size: 5 + Math.random() * 10,
        color: [
          '#ff4d79',
          '#ffd166',
          '#b388ff',
          '#7ee8fa',
          '#ff85b3',
          '#a8e6cf',
          '#ffb347',
          '#ffffff',
        ][Math.floor(Math.random() * 8)],
      }))
    );

    return () => {
      clearTimeout(textTimer);
      clearTimeout(bearTimer);
    };
  }, []);

  return (
    <div className="final-screen" onClick={onRestart}>

      {/* Background */}
      <div className="final-gradient" />
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />
      <div className="background-glow glow-three" />

      {/* Confetti */}
      <div className="confetti-container">
        {confetti.map((c) => (
          <span
            key={c.id}
            className="confetti"
            style={{
              left: `${c.left}%`,
              animationDelay: `${c.delay}s`,
              animationDuration: `${c.duration}s`,
              width: `${c.size}px`,
              height: `${c.size * 1.5}px`,
              backgroundColor: c.color,
            }}
          />
        ))}
      </div>

      {/* Balloons */}
      <div className="balloon-container">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`balloon balloon-${i + 1}`}
            style={{ animationDelay: `${i * 0.65}s` }}
          >
            <span className="balloon-body">🎈</span>
            <span className="balloon-pop">✨💥</span>
          </div>
        ))}
      </div>

      {/* Hearts */}
      {floatingHearts.map((h) => (
        <div
          key={h.id}
          className="floating-heart"
          style={{
            left: `${h.left}%`,
            animationDelay: `${h.delay}s`,
            fontSize: `${h.size}px`,
            animationDuration: `${h.duration}s`,
          }}
        >
          {['💕', '💗', '💖', '❤️', '💘'][h.id % 5]}
        </div>
      ))}

      {/* Top heart */}
      <div className={`top-heart ${showText ? 'heart-visible' : ''}`}>
        ❤️
      </div>

      {/* Text */}
      <div className={`final-text ${showText ? 'text-visible' : ''}`}>
        <div className="final-small-heading">
          ✨ A SPECIAL MESSAGE FOR YOU ✨
        </div>

        <h1 className="annoy-text">
          {CONFIG.finalMessage.line1}
        </h1>

        <p className="rest-of-life">
          {CONFIG.finalMessage.line2}
        </p>

        <div className="text-decoration">
          ♡ ✦ ♡ ✦ ♡
        </div>
      </div>

      {/* HUGGING DOLLS */}
      <div className={`final-bears ${showBears ? 'bears-visible' : ''}`}>

        {/* RIGHT DOLL */}
        <div className="bear-right">
          <svg viewBox="0 0 140 180" className="bear-svg-right">

            {/* Body */}
            <ellipse cx="70" cy="130" rx="43" ry="42"
              fill="#fffaf3" stroke="#b8a69b" strokeWidth="3" />

            {/* Feet */}
            <ellipse cx="45" cy="155" rx="24" ry="15"
              fill="#fffaf3" stroke="#b8a69b" strokeWidth="2" />
            <ellipse cx="95" cy="155" rx="24" ry="15"
              fill="#fffaf3" stroke="#b8a69b" strokeWidth="2" />

            {/* Belly */}
            <ellipse cx="70" cy="130" rx="25" ry="30"
              fill="#f5e9e1" />

            {/* Head */}
            <circle cx="70" cy="72" r="48"
              fill="#fffaf3" stroke="#b8a69b" strokeWidth="3" />

            {/* Ears */}
            <circle cx="35" cy="35" r="17"
              fill="#fffaf3" stroke="#b8a69b" strokeWidth="3" />
            <circle cx="35" cy="35" r="8"
              fill="#e8d7dc" />

            <circle cx="105" cy="35" r="17"
              fill="#fffaf3" stroke="#b8a69b" strokeWidth="3" />
            <circle cx="105" cy="35" r="8"
              fill="#e8d7dc" />

            {/* Face */}
            <ellipse cx="70" cy="83" rx="24" ry="19"
              fill="#f5e9e1" />

            <circle cx="55" cy="69" r="4" fill="#3b2922" />
            <circle cx="85" cy="69" r="4" fill="#3b2922" />

            <circle cx="56" cy="67" r="1.5" fill="white" />
            <circle cx="86" cy="67" r="1.5" fill="white" />

            {/* Nose */}
            <ellipse cx="70" cy="81" rx="7" ry="5"
              fill="#674238" />

            {/* Mouth */}
            <path d="M70 86 Q63 95 58 88"
              stroke="#674238" strokeWidth="2" fill="none" />
            <path d="M70 86 Q77 95 82 88"
              stroke="#674238" strokeWidth="2" fill="none" />

            {/* Blush */}
            <ellipse cx="46" cy="85" rx="9" ry="5"
              fill="#f5a9b8" opacity="0.6" />
            <ellipse cx="94" cy="85" rx="9" ry="5"
              fill="#f5a9b8" opacity="0.6" />

            {/* RIGHT ARM */}
            <ellipse
              className="right-arm"
              cx="105"
              cy="112"
              rx="17"
              ry="29"
              fill="#fffaf3"
              stroke="#b8a69b"
              strokeWidth="3"
              transform="rotate(-25 105 112)"
            />

            {/* LEFT ARM - wraps partner */}
            <ellipse
              className="hug-arm-right"
              cx="35"
              cy="110"
              rx="17"
              ry="32"
              fill="#fffaf3"
              stroke="#b8a69b"
              strokeWidth="3"
              transform="rotate(45 35 110)"
            />

            {/* Hearts */}
            <text x="15" y="25" fontSize="20" fill="#ff4778">♥</text>
            <text x="115" y="20" fontSize="16" fill="#ff7ca3">♥</text>

          </svg>
        </div>

      </div>

      {/* Hug hearts */}
      <div className={`hug-hearts ${showBears ? 'hug-hearts-visible' : ''}`}>
        💗
        <span>💕</span>
        <span>💖</span>
        <span>💗</span>
      </div>

      {/* Celebration */}
      <div className="celebration-sparkles">
        ✨ 💖 ✨ 💕 ✨
      </div>

      <div className="tap-hint">
        💗 Tap anywhere to return 💗
      </div>

    </div>
  );
}

export default FinalMessage;