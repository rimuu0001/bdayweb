import { useState, useEffect } from 'react';
import CONFIG from '../config';
import '../styles/makeawish.css';

function MakeAWish({ onBlowCandle }) {
  const [candleLit, setCandleLit] = useState(true);
  const [showMessages, setShowMessages] = useState(false);
  const [cakeClicked, setCakeClicked] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowMessages(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleCakeClick = () => {
    if (candleLit) {
      setCandleLit(false);
      setCakeClicked(true);
      // Navigate after animation
      setTimeout(() => {
        onBlowCandle();
      }, 2000);
    }
  };

  return (
    <div className="wish-screen">
      <div className="wish-content">
        {/* Left side text */}
        <div className="wish-left">
          <h1 className="wish-title">MAKE<br />A WISH</h1>
          <p className="wish-instruction">
            {candleLit ? 'blow your candle' : 'click on cake'}
            <span className="instruction-heart"> 💕</span>
          </p>
          <div className={`wish-message-left ${showMessages ? 'visible' : ''}`}>
            <p className="handwritten-text-white">{CONFIG.makeAWishMessages.left}</p>
          </div>
        </div>

        {/* Center: Birthday cake */}
        <div className="cake-container" onClick={handleCakeClick}>
          <div className={`birthday-cake ${cakeClicked ? 'cake-blown' : ''}`}>
            {/* Cake base */}
            <div className="cake-layer cake-bottom">
              <div className="cake-frosting bottom-frost"></div>
            </div>
            <div className="cake-layer cake-middle">
              <div className="cake-frosting middle-frost"></div>
            </div>
            <div className="cake-layer cake-top-layer">
              <div className="cake-frosting top-frost"></div>
              {/* Strawberry decorations */}
              <div className="strawberry s1"></div>
              <div className="strawberry s2"></div>
              <div className="strawberry s3"></div>
              <div className="strawberry s4"></div>
              <div className="strawberry s5"></div>
            </div>
            {/* Candle */}
            <div className="candle-wrapper">
              <div className="candle">
                <div className={`flame ${candleLit ? 'flame-lit' : 'flame-out'}`}>
                  <div className="flame-inner"></div>
                </div>
                <div className="candle-stick"></div>
              </div>
            </div>
            {/* Ribbon */}
            <div className="cake-ribbon">
              <div className="ribbon-bow-cake"></div>
            </div>
          </div>
          {/* Sparkle effects when blown */}
          {cakeClicked && (
            <div className="blow-sparkles">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="blow-sparkle" style={{
                  '--angle': `${i * 30}deg`,
                  '--delay': `${i * 0.05}s`,
                }} />
              ))}
            </div>
          )}
        </div>

        {/* Right side */}
        <div className="wish-right">
          <div className={`wish-message-right ${showMessages ? 'visible' : ''}`}>
            <p className="handwritten-text-white">{CONFIG.makeAWishMessages.right}</p>
          </div>
          {/* Silver star balloons */}
          <div className="balloons">
            <div className="balloon-group">
              <div className="star-balloon b1">⭐</div>
              <div className="star-balloon b2">⭐</div>
              <div className="star-balloon b3">⭐</div>
              <div className="balloon-strings">
                <div className="balloon-string"></div>
                <div className="balloon-string"></div>
                <div className="balloon-string"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MakeAWish;
