import { useState, useRef } from 'react';

import PasscodeScreen from './components/PasscodeScreen';
import WrongPasscode from './components/WrongPasscode';
import GiftSelection from './components/GiftSelection';
import BirthdayCelebration from './components/BirthdayCelebration';
import MakeAWish from './components/MakeAWish';
import PhotoGallery from './components/PhotoGallery';
import LetterScreen from './components/LetterScreen';
import FinalMessage from './components/FinalMessage';

import './styles/global.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('passcode');
  const [transitioning, setTransitioning] = useState(false);
  const [transitionDirection, setTransitionDirection] = useState('fade');

  // Background Music
  const musicRef = useRef(null);
  const musicStarted = useRef(false);

  // Start background music
  const startMusic = () => {
    if (musicStarted.current) return;

    const audio = musicRef.current;
    if (!audio) return;

    audio.volume = 0.5;

    audio.play()
      .then(() => {
        musicStarted.current = true;
      })
      .catch((error) => {
        console.log('Music error:', error);
      });
  };

  // Pause background music when video starts
  const pauseMusic = () => {
    if (musicRef.current) {
      musicRef.current.pause();
    }
  };

  // Resume background music after video ends/closes
  const resumeMusic = () => {
    if (musicRef.current && musicStarted.current) {
      musicRef.current.play().catch((error) => {
        console.log('Music resume error:', error);
      });
    }
  };

  // Navigation
  const navigateTo = (screen, direction = 'fade') => {
    if (transitioning) return;

    setTransitionDirection(direction);
    setTransitioning(true);

    setTimeout(() => {
      setCurrentScreen(screen);
      setTransitioning(false);
    }, 500);
  };

  // Render screens
  const renderScreen = () => {
    switch (currentScreen) {

      /* PASSCODE */
      case 'passcode':
        return (
          <PasscodeScreen
            onCorrect={() => navigateTo('gifts', 'fade')}
            onWrong={() => navigateTo('wrong', 'fade')}
          />
        );

      /* WRONG PASSCODE */
      case 'wrong':
        return (
          <WrongPasscode
            onTryAgain={() => navigateTo('passcode', 'fade')}
          />
        );

      /* GIFT SELECTION */
      case 'gifts':
        return (
          <GiftSelection
            onSelectCake={() => navigateTo('celebration', 'slide')}
            onSelectCamera={() => navigateTo('photos', 'slide')}
            onSelectLetter={() => navigateTo('letter', 'slide')}
          />
        );

      /* BIRTHDAY CELEBRATION */
      case 'celebration':
        return (
          <BirthdayCelebration
            onBack={() => navigateTo('gifts', 'fade')}
            onNext={() => navigateTo('wish', 'slide')}
          />
        );

      /* MAKE A WISH */
      case 'wish':
        return (
          <MakeAWish
            onBlowCandle={() => navigateTo('gifts', 'fade')}
          />
        );

      /* PHOTO GALLERY */
      case 'photos':
        return (
          <PhotoGallery
            onBack={() => navigateTo('gifts', 'fade')}
          />
        );

      /* LETTER */
      case 'letter':
        return (
          <LetterScreen
            onContinue={() => navigateTo('final', 'fade')}
            onVideoStart={pauseMusic}
            onVideoEnd={resumeMusic}
          />
        );

      /* FINAL MESSAGE */
      case 'final':
        return (
          <FinalMessage
            onRestart={() => navigateTo('gifts', 'fade')}
          />
        );

      /* DEFAULT */
      default:
        return (
          <PasscodeScreen
            onCorrect={() => navigateTo('gifts', 'fade')}
            onWrong={() => navigateTo('wrong', 'fade')}
          />
        );
    }
  };

  return (
    <div
      className="app-container"
      onClick={startMusic}
    >

      {/* GLOBAL BACKGROUND MUSIC */}
      <audio
        ref={musicRef}
        src="/music/birthday.mp3"
        loop
        preload="auto"
      />

      {/* SCREEN CONTENT */}
      <div
        className={`screen-wrapper ${
          transitioning
            ? `transition-out-${transitionDirection}`
            : 'transition-in'
        }`}
      >
        {renderScreen()}
      </div>

    </div>
  );
}

export default App;