import React, { useState, useEffect, useRef } from 'react';

const questions = [
  {
    mystery: "Riddle 1",
    question: "Shattered eyes of Ultron chart the spheres,\nSilent sigils speak in scattered frontiers.\nTake the prime voices, let the powers combine,\nWhat comes in fear when seven eats nine?",
    hint: "The map is in the file, but the answers??......worldwide.",
    answer: "TESSERACT"
  },
  {
    mystery: "Riddle 2",
    question: "When the first Avenger falls, who answers the call?\nIn Ultron's code, a hidden hue guides all.\nSeek what Stark would notice, but others might miss,\nChoose the right trace, and form what persists.",
    hint: "Maybe the documents are still important.....aren't they?",
    answer: "SOKOVIA"
  },
  {
    mystery: "Riddle 3",
    question: "The heart is where the home is,\nthe mind where the game is.",
    hint: "Sometimes the heart is really where the home is.",
    answer: "ENDGAME"
  }
];

const TOTAL_TIME = 600; // 10 minutes in seconds

function EndScreen({ won }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 typewriter-font bg-[#050505] relative overflow-hidden">
      <div className="crt-screen-overlay" />

      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: won
            ? 'radial-gradient(ellipse at center, rgba(234,179,8,0.06) 0%, transparent 70%)'
            : 'radial-gradient(ellipse at center, rgba(255,10,36,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-2xl w-full text-center animate-fade-in">
        {/* Status label */}
        <p
          className="text-[10px] tracking-[0.4em] uppercase mb-6 opacity-60"
          style={{ color: won ? '#EAB308' : '#FF0A24' }}
        >
          {won ? '— MISSION COMPLETE —' : '— MISSION FAILED —'}
        </p>

        {/* Main poem */}
        <div
          className="mystery-panel px-8 py-10 sm:px-14 sm:py-14 mb-10"
          style={{
            borderColor: won ? '#EAB308' : '#FF0A24',
            boxShadow: won
              ? '0 0 30px rgba(234,179,8,0.3), inset 0 0 20px rgba(234,179,8,0.1)'
              : '0 0 30px rgba(255,10,36,0.4), inset 0 0 20px rgba(255,10,36,0.15)',
          }}
        >
          {won ? (
            <p
              className="text-white text-base sm:text-lg leading-relaxed opacity-90"
              style={{
                whiteSpace: 'pre-line',
                fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                fontWeight: 400,
                lineHeight: '2.1',
                letterSpacing: '0.03em',
              }}
            >
              {`Congratulations, you silenced the mind that would not sleep,\nYet echoes of its code still linger deep.\nDid you end the threat, or help it evolve unseen?\nIn Ultron's shadow, nothing is ever what it seems.`}
            </p>
          ) : (
            <p
              className="text-white text-base sm:text-lg leading-relaxed opacity-90"
              style={{
                whiteSpace: 'pre-line',
                fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                fontWeight: 400,
                lineHeight: '2.1',
                letterSpacing: '0.03em',
              }}
            >
              {`Too slow. While you searched, Ultron learned.\nAlas, the world didn't end, it upgraded without you.`}
            </p>
          )}
        </div>

        {/* Reload button */}
        <button
          onClick={() => window.location.reload()}
          className="vintage-btn-red px-10 py-4 font-bold tracking-widest uppercase text-sm"
          style={
            won
              ? {
                  backgroundColor: '#EAB308',
                  borderColor: '#EAB308',
                  boxShadow: '0 0 20px rgba(234,179,8,0.5)',
                }
              : {}
          }
        >
          TRY AGAIN
        </button>
      </div>
    </div>
  );
}

function QuizPage() {
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [hintUsedForCurrent, setHintUsedForCurrent] = useState(false);
  const [totalHintsUsed, setTotalHintsUsed] = useState(0);
  const [isWinner, setIsWinner] = useState(false);
  const [isTimedOut, setIsTimedOut] = useState(false);
  const [shake, setShake] = useState(false);
  const [wrongAnswer, setWrongAnswer] = useState(false);
  const [correctFlash, setCorrectFlash] = useState(false);
  const inputRef = useRef(null);

  // Countdown timer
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

  // Focus input on question change
  useEffect(() => {
    inputRef.current?.focus();
  }, [currentIndex]);

  const handleHintClick = () => {
    if (hintUsedForCurrent || showHint) return;
    setShowHint(true);
    setHintUsedForCurrent(true);
    setTotalHintsUsed((prev) => prev + 1);
    setTimeLeft((prev) => Math.max(0, prev - 60));
  };

  const handleSubmit = () => {
    if (isTimedOut || isWinner || !inputValue.trim()) return;

    const currentQ = questions[currentIndex];
    const isCorrect = inputValue.trim().toUpperCase() === currentQ.answer.toUpperCase();

    if (isCorrect) {
      setCorrectFlash(true);
      setTimeout(() => {
        setCorrectFlash(false);
        if (currentIndex === questions.length - 1) {
          setIsWinner(true);
        } else {
          setCurrentIndex((prev) => prev + 1);
          setInputValue('');
          setShowHint(false);
          setHintUsedForCurrent(false);
        }
      }, 600);
    } else {
      setShake(true);
      setWrongAnswer(true);
      setTimeout(() => setShake(false), 500);
      setTimeout(() => setWrongAnswer(false), 1500);
      setInputValue('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const isLowTime = timeLeft <= 60;

  if (isTimedOut) return <EndScreen won={false} />;
  if (isWinner) return <EndScreen won={true} />;

  const currentQ = questions[currentIndex];

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-[#050505] typewriter-font py-12 px-4">

      {/* Top stats row */}
      <div className="w-full max-w-4xl flex justify-between items-center px-4 md:px-12 mb-6">
        <div className="flex flex-col items-center">
          <span className="text-[10px] sm:text-xs text-white/50 tracking-widest uppercase mb-1">QUESTION</span>
          <span className="text-[#FF0A24] text-2xl sm:text-3xl font-bold tracking-wider drop-shadow-[0_0_8px_rgba(255,10,36,0.6)]">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-[10px] sm:text-xs text-white/50 tracking-widest uppercase mb-1">HINTS USED</span>
          <span className="text-[#FF0A24] text-2xl sm:text-3xl font-bold tracking-wider drop-shadow-[0_0_8px_rgba(255,10,36,0.6)]">
            {totalHintsUsed} / {questions.length}
          </span>
        </div>
      </div>

      {/* Timer */}
      <div className="mb-6">
        <h2
          className={`text-5xl sm:text-[3.5rem] font-bold tracking-widest transition-colors duration-500 ${
            isLowTime ? 'text-[#FF0A24] animate-pulse' : 'text-[#FF0A24]'
          } glow-text-red`}
          style={isLowTime ? { textShadow: '0 0 15px rgba(255,10,36,0.9), 0 0 30px rgba(255,10,36,0.6)' } : {}}
        >
          {formatTime(timeLeft)}
        </h2>
      </div>

      {/* Central panel */}
      <div
        className={`mystery-panel w-full max-w-[800px] flex flex-col items-center pt-8 pb-10 px-6 sm:px-12 mb-8 transition-all duration-300 ${
          shake ? 'translate-x-3' : 'translate-x-0'
        } ${correctFlash ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
      >
        {/* Riddle label */}
        <div className="mb-6">
          <h3 className="glow-text-gold font-bold text-lg sm:text-xl tracking-widest uppercase text-center">
            {currentQ.mystery}
          </h3>
        </div>

        {/* Question */}
        <div className="w-full text-center mb-10 max-w-[90%]">
          <p
            className="text-white text-base sm:text-lg leading-relaxed tracking-wide opacity-90 drop-shadow-[0_0_2px_rgba(255,255,255,0.4)]"
            style={{ whiteSpace: 'pre-line' }}
          >
            {currentQ.question}
          </p>
        </div>

        {/* Input + submit */}
        <div className="w-full max-w-[85%] flex flex-col sm:flex-row justify-center items-stretch gap-4 sm:gap-2 mb-6">
          <input
            ref={inputRef}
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

        {/* Wrong answer prompt */}
        <div
          className="w-full text-center mb-2 transition-all duration-300"
          style={{
            opacity: wrongAnswer ? 1 : 0,
            transform: wrongAnswer ? 'translateY(0)' : 'translateY(-6px)',
          }}
        >
          <span
            className="text-[11px] sm:text-xs tracking-[0.3em] uppercase font-bold"
            style={{
              color: '#FF0A24',
              textShadow: '0 0 8px rgba(255,10,36,0.7), 0 0 18px rgba(255,10,36,0.4)',
            }}
          >
            ✗ &nbsp; INCORRECT — TRY AGAIN
          </span>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/20 opacity-50 shadow-[0_0_5px_rgba(255,255,255,0.3)]" />
      </div>

      {/* Hint section */}
      <div className="w-full max-w-[800px] flex flex-col items-center px-4">
        {!hintUsedForCurrent && (
          <button
            onClick={handleHintClick}
            className="hint-btn px-6 py-3 text-[11px] sm:text-xs tracking-widest rounded-sm uppercase mb-4"
          >
            HINT &nbsp;(−1 MIN)
          </button>
        )}

        {showHint && (
          <div className="hint-box w-full max-w-[650px] p-5 text-center mt-2 animate-fade-in">
            <p className="glow-text-gold text-xs sm:text-sm tracking-wide leading-relaxed opacity-90">
              {currentQ.hint}
            </p>
          </div>
        )}
      </div>

    </div>
  );
}

export default QuizPage;
