
import { useState, useEffect } from 'react';
import CONFIG from '../config';
import '../styles/photogallery.css';

function PhotoGallery({ onBack }) {
  const [photosVisible, setPhotosVisible] = useState(false);

  const memories = [
    {
      caption: "Little Doll👻",
       subtitle: "Those innocent eyes and the sweetest little smile ✨",
      icon: "🌷",
    },
    {
      caption: "Little Princess 👑",
      subtitle: "Innocence that makes every heart melt ♡",
      icon: "💕",
    },
    {
      caption: "Sweet Little Soul🩷",
      subtitle: "Proof that I was raising a little monkey 😭🐒",
      icon: "🎀",
    },
      {
    caption: "My Favourite Person 💗",
subtitle: "The cutest little drama queen in the making 🌸",
    icon: "🌸",
  },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setPhotosVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  // Get only the first 3 photos from CONFIG
const photos = CONFIG.photos;

  return (
    <div className="gallery-screen">

      {/* Background decoration */}
      <div className="gallery-background">
        <div className="gallery-orb orb-one"></div>
        <div className="gallery-orb orb-two"></div>
        <div className="gallery-orb orb-three"></div>
      </div>

      {/* Floating decorations */}
      <div className="gallery-floating-decor">
        <span className="floating-heart heart-one">♡</span>
        <span className="floating-heart heart-two">♥</span>
        <span className="floating-star star-one">✦</span>
        <span className="floating-star star-two">✧</span>
        <span className="floating-flower flower-one">🌸</span>
        <span className="floating-flower flower-two">🌷</span>
        <span className="floating-sparkle sparkle-one">✧</span>
        <span className="floating-sparkle sparkle-two">✦</span>
      </div>

      {/* Back button */}
      <button className="gallery-back-btn" onClick={onBack}>
        <span>←</span> Back to Gifts
      </button>

      {/* Main content */}
      <div className="gallery-content">

        {/* Header */}
        <header className="gallery-header">
          <div className="gallery-eyebrow">
            <span>♡</span>
            A LITTLE COLLECTION
            <span>♡</span>
          </div>

          <h1>
            Beautiful
            <span className="gallery-title-accent"> Memories</span>
          </h1>

          <p className="gallery-description">
            Every picture holds a memory,
            <br />
            and every memory holds a piece of my heart.
          </p>

          <div className="gallery-divider">
            <span></span>
            <span className="divider-heart">♡</span>
            <span></span>
          </div>
        </header>

        {/* Three photo frames */}
        <div className={`gallery-frames ${photosVisible ? 'frames-visible' : ''}`}>

          {memories.map((memory, index) => {
            const photo = photos[index];

            return (
              <div
                className={`memory-card memory-card-${index + 1}`}
                key={index}
                style={{ animationDelay: `${index * 0.25}s` }}
              >
                <div className="memory-card-inner">

                  {/* Top decoration */}
                  <div className="memory-top-decoration">
                    <span>✦</span>
                    <span>{memory.icon}</span>
                    <span>✦</span>
                  </div>

                  {/* Photo frame */}
                  <div className="memory-photo-frame">

                    <div className="memory-photo">

                      {/* Actual photo */}
                      {photo?.src && (
                        <img
                          src={photo.src}
                          alt={memory.caption}
                          className="sister-memory-image"
                        />
                      )}

                      {/* Decorative overlay */}
                      <div className="photo-overlay">
                        <span>♡</span>
                      </div>

                    </div>

                    {/* Decorative tape */}
                    <div className={`memory-tape tape-${index + 1}`}></div>
                  </div>

                  {/* Caption */}
                  <div className="memory-caption">
                    <h3>{memory.caption}</h3>
                    <p>{memory.subtitle}</p>
                  </div>

                  {/* Bottom decoration */}
                  <div className="memory-bottom-decoration">
                    <span>♡</span>
                    <span>Made with love</span>
                    <span>♡</span>
                  </div>

                </div>
              </div>
            );
          })}

        </div>

        {/* Bottom message */}
        <footer className="gallery-footer">
          <div className="footer-heart">♡</div>

          <p className="footer-message">
            Different souls,
            <span> one beautiful bond.</span>
          </p>

          <p className="footer-small">
            You will always be my favourite little princess 💗
          </p>
        </footer>

      </div>
    </div>
  );
}

export default PhotoGallery;
