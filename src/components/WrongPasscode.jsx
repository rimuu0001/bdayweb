
import { useState, useEffect } from 'react';
import '../styles/wrongpasscode.css';

function WrongPasscode({ onTryAgain }) {
  const [doorOpen, setDoorOpen] = useState(false);
  const [characterVisible, setCharacterVisible] = useState(false);

  useEffect(() => {
    const doorTimer = setTimeout(() => setDoorOpen(true), 700);
    const characterTimer = setTimeout(() => setCharacterVisible(true), 1200);

    return () => {
      clearTimeout(doorTimer);
      clearTimeout(characterTimer);
    };
  }, []);

  return (
    <div className="wrong-passcode-screen">

      {/* Background decorations */}
      <div className="pink-cloud cloud-left" />
      <div className="pink-cloud cloud-right" />

      <div className="heart-decoration heart-left-top">♡</div>
      <div className="heart-decoration heart-left-bottom">♡</div>
      <div className="heart-decoration heart-right">♡</div>

      <div className="attention-lines lines-left">
        <span />
        <span />
      </div>

      <div className="attention-lines lines-right">
        <span />
        <span />
      </div>

      {/* Title */}
      <h1 className="wrong-passcode-title">
        WRONG PASSCODE!
      </h1>

      {/* Door scene */}
      <div className="kawaii-door-scene">

        {/* Dark inside doorway */}
        <div className="door-opening">

          {/* Character */}
          <div
            className={`kawaii-character ${
              characterVisible ? 'character-visible' : ''
            }`}
          >
            <div className="character-ear character-ear-left" />
            <div className="character-ear character-ear-right" />

            <div className="character-head">

              <div className="character-eye character-eye-left" />
              <div className="character-eye character-eye-right" />

              <div className="character-angry-brow brow-left" />
              <div className="character-angry-brow brow-right" />

              <div className="character-blush blush-left" />
              <div className="character-blush blush-right" />

              <div className="character-mouth">
                ×
              </div>

            </div>

            {/* Body */}
            <div className="character-body">
              <div className="character-collar">
                ♡
              </div>

              <div className="character-arm character-arm-left" />
              <div className="character-arm character-arm-right" />
            </div>

          </div>

        </div>

        {/* Door frame */}
        <div className="kawaii-door-frame">

          {/* Door */}
          <div className={`kawaii-door ${doorOpen ? 'open' : ''}`}>

            <div className="door-wood-line wood-line-one" />
            <div className="door-wood-line wood-line-two" />
            <div className="door-wood-line wood-line-three" />

            <div className="door-handle">
              <div className="handle-inner" />
            </div>

          </div>

        </div>

      </div>

      {/* Try again button */}
      <button
        className="kawaii-try-again"
        onClick={onTryAgain}
      >
        <span className="button-attention attention-left">
          ✦
        </span>

        TRY AGAIN!

        <span className="button-attention attention-right">
          ✦
        </span>
      </button>

    </div>
  );
}

export default WrongPasscode;
