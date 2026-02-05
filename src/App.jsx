import { useState, useRef, useEffect } from 'react'
import usImg from './assets/us.jpg'
import backgroundMusic from './assets/music.mp3'
import './App.css'

const phrases = [
  "Nie",
  "Kochanie Nie?",
  "Jesteś pewna?",
  "Na pewno?",
  "Proszę...",
  "Pomyśl o tym!",
  "Jeśli powiesz nie, będę smutny...",
  "Będę bardzo smutny...",
  "Będę bardzo bardzo smutny...",
  "Dobra, już nie pytam...",
  "Żartowałem, powiedz TAK! ❤️",
  "Nie masz wyboru! 😈",
  "Klikaj TAK! ❤️"
];

function App() {
  const [noCount, setNoCount] = useState(0)
  const [yesPressed, setYesPressed] = useState(false)
  const [audioStarted, setAudioStarted] = useState(false)
  const audioRef = useRef(null)

  const yesButtonSize = noCount * 20 + 16
  
  // Logic: After 7 clicks, the Yes button fills the screen
  const isFullScreenYes = noCount >= 7;

  function handleNoClick() {
    setNoCount(noCount + 1)
  }

  function getNoButtonText() {
    return phrases[Math.min(noCount, phrases.length - 1)]
  }

  function startAudio() {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      setAudioStarted(true);
    }
  }

  if (!audioStarted) {
    return (
      <div className="overlay" onClick={startAudio}>
        <div className="overlay-content">
          <h1 className="overlay-text">Hej Dominika! ❤️</h1>
          <p className="overlay-subtext">Kliknij gdziekolwiek, aby wejść...</p>
          <div className="heart-icon">❤️</div>
        </div>
        <audio ref={audioRef} loop>
          <source src={backgroundMusic} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      </div>
    )
  }

  if (yesPressed) {
    return (
      <div className="container success">
        <audio ref={audioRef} loop autoPlay>
             <source src={backgroundMusic} type="audio/mpeg" />
        </audio>
        <div className="image-container">
            <img src={usImg} alt="Us" className="main-image shadow-pulse beat-animation" />
        </div>
        <div className="text-content">
          <h1 className="title">Dziękuję! Marzyłem o tym od chwili poznania się z Tobą pierwszy raz DOMINIKO! 💖</h1>
        </div>
        <div className="hearts-container">
           {[...Array(50)].map((_, i) => (
             <div key={i} className="heart" style={{
               left: `${Math.random() * 100}%`,
               animationDelay: `${Math.random() * 5}s`,
               animationDuration: `${2 + Math.random() * 3}s`
             }}>❤️</div>
           ))}
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <audio ref={audioRef} loop autoPlay>
           <source src={backgroundMusic} type="audio/mpeg" />
      </audio>
      <div className="gif-container">
        <img 
          className="main-image" 
          src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" 
          alt="Cute Bear" 
        />
      </div>
      <h1 className="title">Zostaniesz moją walentynką?</h1>
      <div className="buttons">
        <button 
          className={`yes-button ${isFullScreenYes ? 'full-screen-yes' : ''}`} 
          style={isFullScreenYes ? {} : { fontSize: `${yesButtonSize}px` }}
          onClick={() => setYesPressed(true)}
        >
          {isFullScreenYes ? "OCZYWIŚCIE ŻE TAK! ❤️" : "TAK"}
        </button>
        <button 
          className="no-button"
          onClick={handleNoClick}
          disabled={isFullScreenYes} // Disable No button when Yes takes over
        >
          {getNoButtonText()}
        </button>
      </div>
    </div>
  )
}

export default App
