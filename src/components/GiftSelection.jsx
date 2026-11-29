
import { useState } from 'react';
import '../styles/giftselection.css';

function Panda({ type }) {
  const images = {
    cake: '/images/cake.png',
    camera: '/images/camera.png',
    letter: '/images/letter.png',
  };

  return (
    <img
      src={images[type]}
      alt={`${type} panda`}
      className="gift-panda-image"
    />
  );
}

function GiftSelection({
  onSelectCake,
  onSelectCamera,
  onSelectLetter,
}) {
  const [hoveredGift, setHoveredGift] = useState(null);

  const gifts = [
    {
      id: 'cake',
      action: onSelectCake,
      label: 'Birthday Surprise',
    },
    {
      id: 'camera',
      action: onSelectCamera,
      label: 'Beautiful Memories',
    },
    {
      id: 'letter',
      action: onSelectLetter,
      label: 'A Little Love',
    },
  ];

  return (
    <div className="gift-screen">

      {/* Background Decorations */}
      <div className="pink-blob blob-one"></div>
      <div className="pink-blob blob-two"></div>

      <span className="floating-heart heart-one">♥</span>
      <span className="floating-heart heart-two">♥</span>
      <span className="floating-heart heart-three">♥</span>

      <span className="sparkle sparkle-one">✦</span>
      <span className="sparkle sparkle-two">✦</span>
      <span className="sparkle sparkle-three">✦</span>
      <span className="sparkle sparkle-four">✧</span>

      <span className="paw paw-one">🐾</span>
      <span className="paw paw-two">🐾</span>

      {/* Main Content */}
      <div className="gift-content">

        {/* Gift Box */}
        <div className="top-gift">
          <div className="gift-box">
            <span className="gift-box-icon">🎁</span>
          </div>
        </div>

        {/* Heading */}
        <div className="gift-heading">
          <span className="heading-decor left-decor">〰</span>

          <h1>
            CLICK ON <span>GIFTS</span> TO OPEN
          </h1>

          <span className="heading-decor right-decor">〰</span>
        </div>

        <p className="gift-subtitle">
          A little surprise is waiting for you ♡
        </p>

        {/* Gift Cards */}
        <div className="gifts-container">
          {gifts.map((gift) => (
            <button
              type="button"
              key={gift.id}
              className={`gift-item ${
                hoveredGift === gift.id ? 'gift-hover' : ''
              }`}
              onClick={gift.action}
              onMouseEnter={() => setHoveredGift(gift.id)}
              onMouseLeave={() => setHoveredGift(null)}
              onFocus={() => setHoveredGift(gift.id)}
              onBlur={() => setHoveredGift(null)}
              aria-label={`Open ${gift.label}`}
            >
              <div className="gift-card-inner">

                <Panda type={gift.id} />

                <span className="gift-card-heart">♥</span>

              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <p className="bottom-message">
          Made with love, just for you
          <span> ♥</span>
        </p>

      </div>
    </div>
  );
}

export default GiftSelection;
