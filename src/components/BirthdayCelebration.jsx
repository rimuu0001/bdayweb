import React, { useState, useEffect } from "react";
import CONFIG from "../config";
import "../styles/celebration.css";

/* =========================================
   PHOTO GALLERY
========================================= */

function PhotoGallery({ onBack }) {
  const [photosVisible, setPhotosVisible] = useState(false);

  const memories = [
    {
      caption: "Little Doll👻",
      subtitle: "tiny bundle of chaos and cuteness ♡",
      icon: "🌷",
    },
    {
      caption: "Little Princess 👑",
      subtitle: "Always deserves the whole world and more ✨",
      icon: "💕",
      
    },
    {
      caption: "Sweet Little Soul🩷",
      subtitle: "A little soul who makes my world brighter 🫶",
      icon: "🎀",
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setPhotosVisible(true), 200);

    return () => clearTimeout(timer);
  }, []);

  const photos = CONFIG.photos.slice(0, 3);

  return (
    <div className="gallery-screen">

      {/* Background */}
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

      {/* BACK BUTTON */}
      <button
        type="button"
        className="gallery-back-btn"
        onClick={onBack}
      >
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

        {/* Photo frames */}
        <div
          className={`gallery-frames ${
            photosVisible ? "frames-visible" : ""
          }`}
        >

          {memories.map((memory, index) => {
            const photo = photos[index];

            return (
              <div
                className={`memory-card memory-card-${index + 1}`}
                key={index}
                style={{
                  animationDelay: `${index * 0.25}s`,
                }}
              >

                <div className="memory-card-inner">

                  {/* Top decoration */}
                  <div className="memory-top-decoration">
                    <span>✦</span>
                    <span>{memory.icon}</span>
                    <span>✦</span>
                  </div>

                  {/* Photo */}
                  <div className="memory-photo-frame">

                    <div className="memory-photo">

                      {photo?.src && (
                        <img
                          src={photo.src}
                          alt={memory.caption}
                          className="sister-memory-image"
                        />
                      )}

                      <div className="photo-overlay">
                        <span>♡</span>
                      </div>

                    </div>

                    <div
                      className={`memory-tape tape-${index + 1}`}
                    ></div>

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

        {/* Footer */}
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

/* =========================================
   BIRTHDAY CELEBRATION
========================================= */

export default function BirthdayCelebration({ onBack }) {
  const [candleBlown, setCandleBlown] = useState(false);

  return (
    <div className="bd-page">

      {/* BACKGROUND */}
      <div className="bd-background">

        <div className="bd-glow bd-glow-one"></div>
        <div className="bd-glow bd-glow-two"></div>
        <div className="bd-glow bd-glow-three"></div>

        {Array.from({ length: 24 }).map((_, i) => (
          <span
            className={`bd-particle particle-${i + 1}`}
            key={i}
          >
            {["♡", "✦", "✧", "💗", "🌸", "✨"][i % 6]}
          </span>
        ))}

      </div>

      {/* BACK BUTTON */}
      <button
        type="button"
        className="gallery-back-btn bd-back-btn"
        onClick={onBack}
      >
        <span>←</span> Back to Gifts
      </button>

      {/* HEADER */}
      <header className="bd-header">

        <div className="bd-top-badge">
          <span>✧</span>
          A LITTLE CELEBRATION OF YOU
          <span>✧</span>
        </div>

        <h1 className="bd-heading">
          Happy Birthday <span>Diya</span>
          <span className="bd-heading-heart">🖤</span>
        </h1>

        <p className="bd-subheading">
          A special day for a special person ✨
        </p>

      </header>

      {/* MAIN LAYOUT */}
      <main className="bd-layout">

        {/* LEFT: CAKE */}
        <section className="bd-cake-section">

          <div className="bd-cake-glow"></div>

          <div className="bd-cake-stage">

            {/* Decorations */}
            <span className="bd-cake-deco deco-one">✦</span>
            <span className="bd-cake-deco deco-two">♡</span>
            <span className="bd-cake-deco deco-three">✨</span>
            <span className="bd-cake-deco deco-four">✧</span>
            <span className="bd-cake-deco deco-five">🌸</span>

            {/* Cake */}
            <div className="bd-cake">

              {/* Candle */}
              <div className="bd-candles">

                {[1].map((candle) => (
                  <div
                    className={`bd-candle candle-${candle + 1}`}
                    key={candle}
                  >

                    <button
                      type="button"
                      className="bd-flame-button"
                      onClick={() => setCandleBlown(true)}
                      disabled={candleBlown}
                      aria-label="Blow out birthday candle"
                    >
                      {!candleBlown ? (
                        <span className="bd-flame">
                          <span className="flame-inner"></span>
                        </span>
                      ) : (
                        <span className="bd-smoke">〰</span>
                      )}
                    </button>

                    <div className="bd-candle-stick"></div>

                  </div>
                ))}

              </div>

              {/* Cake Top */}
              <div className="bd-cake-top">

                <div className="bd-top-icing">
                  <span className="icing-drip drip-1"></span>
                  <span className="icing-drip drip-2"></span>
                  <span className="icing-drip drip-3"></span>
                  <span className="icing-drip drip-4"></span>
                  <span className="icing-drip drip-5"></span>
                  <span className="icing-drip drip-6"></span>
                </div>

                <div className="bd-top-decoration">
                  <span>♡</span>
                  <span>✿</span>
                  <span>♡</span>
                  <span>✿</span>
                  <span>♡</span>
                </div>

              </div>

              {/* Second layer */}
              <div className="bd-cake-layer bd-layer-two">

                <div className="bd-layer-decoration">
                  <span>✦</span>
                  <span>♡</span>
                  <span>✦</span>
                  <span>♡</span>
                  <span>✦</span>
                </div>

              </div>

              {/* Third layer */}
              <div className="bd-cake-layer bd-layer-three">

                <div className="bd-layer-decoration">
                  <span>🌸</span>
                  <span>♡</span>
                  <span>🌸</span>
                  <span>♡</span>
                  <span>🌸</span>
                </div>

              </div>

              {/* Cake board */}
              <div className="bd-cake-board">
                <div className="bd-board-inner"></div>
              </div>

            </div>

          </div>

          {/* Cake caption */}
          <div className="bd-cake-caption">

            {!candleBlown ? (
              <>
                <div className="bd-caption-icon">🕯️</div>

                <h3>Make a wish, birthday girl!</h3>

                <p>Click a candle and let your wish fly ✨</p>
              </>
            ) : (
              <>
                <div className="bd-caption-icon">💫🖤</div>

                <h3>Your wish is on its way!</h3>

                <p>May all your beautiful dreams come true 💗</p>
              </>
            )}

          </div>

        </section>

        {/* RIGHT: MESSAGE CARD */}
        <section className="bd-message-section">

          <div
            className={`bd-letter ${
              candleBlown ? "bd-letter-open" : ""
            }`}
          >

            {/* WAITING SCREEN */}
            {!candleBlown ? (

              <div className="bd-waiting">

                <div className="bd-envelope">
                  <div className="envelope-back"></div>
                  <div className="envelope-front"></div>
                  <div className="envelope-flap"></div>
                  <div className="envelope-heart">♥</div>
                </div>

                <span className="bd-small-label">
                  A SMALL MESSAGE
                </span>

                <h2>
                  A little something
                  <br />
                  <span>from your brother...</span>
                </h2>

                <p>
                  Something waiting for you inside the envelope!
                  <br />
                  <br />
                  Blow out the candle to open it! 💌
                </p>

                <div className="bd-waiting-decoration">
                  <span className="anim-heart">♡</span>
                  <span className="anim-sparkle">✦</span>
                  <span className="anim-heart">♥</span>
                  <span className="anim-sparkle">✧</span>
                  <span className="anim-heart">♡</span>
                </div>

              </div>

            ) : (

              /* MESSAGE REVEAL */
              <div className="bd-letter-scroll">

                <article className="bd-letter-content">

                  <div className="bd-letter-icon">
                    💌
                  </div>

                  <span className="bd-letter-label">
                    A LETTER FROM YOUR BROTHER
                  </span>

                  <h2>
                    Happy Birthday,
                    <br />
                    <span>Thangachi Maa! 💗</span>
                  </h2>

                  <div className="bd-divider">
                    <span>✧</span>
                    <span>♡</span>
                    <span>✧</span>
                  </div>

                  <p className="bd-letter-intro">
                    Happy Birthday, my dear lovely sister! 🥹❤️
                  </p>

                  <p>
                    Nee enakku oru nalla thangachi mattum illa...
                    yen life-la enakku kedacha precious gift-um
                    kooda. Inaiku un special day. Un life-la
                    ovvoru naalum intha bday mari happy-aa irukkanum nu
                    pray pannikura...
                  </p>

                  <p>
                    Eppayum laughter, love, craziness oda iru.
                    Evlo happy-aa iruka mudiyumo avlo
                    happy-aa iru. Un smile eppayum ippadiye
                    irukkanum. Un happiness enakku romba
                    important. 💗
                  </p>

                  <p>
                    Namma evlo sanda potalum, kova patalum,
                    annoy pannalum namma bond konjam kooda
                    break aagama irukkuradhukku main reason
                    nee dhaan.
                  </p>

                  <p>
                    Nee enna thappu pannalum, unna kandikka,
                    unna correct panna, un kooda oru "kuda porantha"
                    annava na eppayum irupa.
                  </p>

                  <p>
                    Eppayum yen heart la unakunnu oru special place irukum
                    even namma pesama pona kuda. Na un kuda porakala,
                    un kuda porantha anna illa apdi la nee feel pannatha,
                    naan iruka kuda porantha anna vaa. 💗
                    Anna Thangachi ngarthu blood decide pandrathu illa da.
                    Love, Trust, Care and being there for each other in
                    needed time decide pandrathu. Enakennamo namama kuda
                    poranthuruntha kuda ipdi irunthurupomanu doubt tha 🤣.
                  </p>

                  <p>
                    And I'm genuinely lucky to have you in my
                    life. 🫂 Yen life la nee oru Main role.
                  </p>

                  <p>
                    Un dream aa ne evlo mudiyumo avlo efforts potu
                    chase pannu. Efforts tha ella kedaiakathatha pathi
                    feel pandratha vitutu ini enna kedaiakanumo atha
                    pathi yosichu athuketha mari efforts and steps edu.
                    Mudinchatha pathi yosichu unnoda golden time aa
                    waste panniratha. Nanum pray pannnikura un life
                    fullahh happiness aala fulfill aaganum, aprm ne
                    nenaicha mari success aaganum, beautiful memories
                    create pannanum, endless smiles, and everything.
                    "May all your dreams come true!"
                  </p>

                  <p>
                    Keep smiling, keep shining, and never stop
                    being the wonderful, crazy, lovely person
                    you are. 🌷
                  </p>

                  <div className="bd-letter-ending">

                    <div className="bd-ending-divider">
                      ♡ ─────🖤───── ♡
                    </div>

                    <p>Forever your brother,</p>

                    <h3>
                      Love you always,
                      <br />
                      Thangachi maa 🖤
                    </h3>

                    <div className="bd-final-hearts">
                      💗　♡　💕　♡　💗
                    </div>

                  </div>

                </article>

              </div>

            )}

          </div>

          <div className="bd-card-footer">
            <span>♡</span>
            Made with endless love, just for you
            <span>♡</span>
          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="bd-footer">
        <span>✧</span>
        A day as beautiful as you
        <span>✧</span>
      </footer>

    </div>
  );
}