import React, { useState, useEffect } from 'react';

const questions = [
  {
    mystery: "Riddle 1",
    question: "Shattered eyes of Ultron chart the spheres,Silent sigils speak in scattered frontiers.Take the prime voices, let the powers combine,What comes in fear when seven eats nine?",
    hint: "The map is in the file, but the answers??......worldwide.",
    answer: "TESSERACT"
  },
  {
    mystery: "Riddle 2",
    question: "When the first Avenger falls, who answers the call? In Ultron's code, a hidden hue guides all. Seek what Stark would notice, but others might miss,Choose the right trace, and form what persists.",
    hint: "Maybe the documents are still important.....aren't they?",
    answer: "SOKOVIA"
  },
  {
    mystery: "Riddle 3",
    question: "The heart is where the home is, the mind where the game is.",
    hint: "Sometimes the heart is really where the home is.",
    answer: "ENDGAME"
  }
];

function QuizPage() {
  const [timeLeft, setTimeLeft] = useState(172); // 2:52 for demo purposes
  const [currentIndex, setCurrentIndex] = useState(1); // Starting at Mystery 2 to match image
  const [inputValue, setInputValue] = useState('');
  const [hintsUsed, setHintsUsed] = useState(1); // Currently showing 2/3 but let's make it dynamic
  const [showHint, setShowHint] = useState(false);
  const [isWinner, setIsWinner] = useState(false);
  const [isTimedOut, setIsTimedOut] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (isWinner || isTimedOut) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsTimedOut(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isWinner, isTimedOut]);

  const handleHintClick = () => {
    if (!showHint) {
      setShowHint(true);
      setHintsUsed(prev => prev + 1);
      // Deduct 1 min = 60s
      setTimeLeft(prev => (prev > 60 ? prev - 60 : 0));
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault?.();
    if (isTimedOut || isWinner || !inputValue.trim()) return;

    const currentQ = questions[currentIndex];
    const isCorrect = inputValue.trim().toLowerCase() === currentQ.answer.toLowerCase();

    if (isCorrect) {
      if (currentIndex === questions.length - 1) {
        setIsWinner(true);
      } else {
        setCurrentIndex(prev => prev + 1);
        setInputValue('');
        setShowHint(false);
      }
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      setInputValue('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (isTimedOut) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 typewriter-font bg-[#050505]">
        <h1 className="text-[#FF0A24] text-5xl opacity-90 tracking-[0.3em] font-bold text-center">
          MISSION FAILED
        </h1>
      </div>
    );
  }

  if (isWinner) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 typewriter-font bg-[#050505]">
        <h1 className="text-white text-4xl opacity-90 tracking-[0.2em] font-bold text-center drop-shadow-[0_0_10px_white]">
          YOU SURVIVED THE UPSIDE DOWN
        </h1>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-[#050505] typewriter-font py-16 px-4">
      {/* Top Header stats */}
      <div className="w-full max-w-4xl flex justify-between items-center text-center px-4 md:px-12 mb-[2vh]">
        <div className="flex flex-col items-center">
          <span className="text-[10px] sm:text-xs text-white/70 tracking-widest uppercase mb-1">QUESTION</span>
          <span className="text-[#FF0A24] text-2xl sm:text-3xl font-bold tracking-wider drop-shadow-[0_0_8px_rgba(255,10,36,0.6)]">
            {currentIndex + 1}/{questions.length}
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[10px] sm:text-xs text-white/70 tracking-widest uppercase mb-1">HINTS USED</span>
          <span className="text-[#FF0A24] text-2xl sm:text-3xl font-bold tracking-wider drop-shadow-[0_0_8px_rgba(255,10,36,0.6)]">
            {hintsUsed}/3
          </span>
        </div>
      </div>

      {/* Timer */}
      <div className="mb-4">
        <h2 className="text-[#FF0A24] text-5xl sm:text-[3.5rem] font-bold tracking-widest glow-text-red">
          {formatTime(timeLeft)}
        </h2>
      </div>

      {/* Central Red Box Panel */}
      <div className={`mystery-panel w-full max-w-[800px] flex flex-col items-center pt-8 pb-10 px-6 sm:px-12 mb-8 ${shake ? 'translate-x-2' : ''} transition-transform`}>

        <div className="mb-8">
          <h3 className="glow-text-gold font-bold text-lg sm:text-xl tracking-widest uppercase text-center">
            {currentQ.mystery}
          </h3>
        </div>

        <div className="w-full text-center mb-10 max-w-[90%]">
          <p className="text-white text-base sm:text-lg leading-relaxed tracking-wide opacity-90 drop-shadow-[0_0_2px_rgba(255,255,255,0.4)]">
            {currentQ.question}
          </p>
        </div>

        <div className="w-full max-w-[85%] flex flex-col sm:flex-row justify-center items-stretch gap-4 sm:gap-2 mb-8">
          <input
            type="text"
            placeholder="ENTER YOUR ANSWER"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            spellCheck="false"
            className="vintage-input flex-1 px-6 py-4 text-center sm:text-left tracking-widest text-[13px] sm:text-sm uppercase placeholder:text-white/40"
          />
          <button
            onClick={handleSubmit}
            className="vintage-btn-red px-10 py-4 font-bold tracking-widest uppercase text-[13px] sm:text-sm border-0"
            style={{ letterSpacing: '0.15em' }}
          >
            SUBMIT
          </button>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/20 mb-6 opacity-50 shadow-[0_0_5px_rgba(255,255,255,0.5)]"></div>

        <div className="w-full text-center">
          <p className="text-white/70 text-xs sm:text-sm tracking-widest opacity-80">
            {currentQ.context}
          </p>
        </div>

      </div>

      {/* Hint Section */}
      <div className="w-full max-w-[800px] flex flex-col items-center px-4">
        {!showHint ? (
          <button
            onClick={handleHintClick}
            className="hint-btn px-6 py-3 text-[11px] sm:text-xs tracking-widest rounded-sm uppercase mb-4"
          >
            HINT (-1 MIN)
          </button>
        ) : null}

        {showHint && (
          <div className="hint-box w-full max-w-[650px] p-4 text-center mt-2 border border-[#EAB308]/60">
            <p className="glow-text-gold text-xs sm:text-sm tracking-wide opacity-90">
              {currentQ.hint}
            </p>
          </div>
        )}
      </div>

    </div>
  );
}

export default QuizPage;
