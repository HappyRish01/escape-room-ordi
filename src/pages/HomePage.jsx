import React from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/quiz');
  };

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#050505] typewriter-font relative p-4 overflow-hidden">
      <div className="text-center z-10 space-y-12 animate-fade-in">
         <h1 className="text-4xl md:text-6xl text-white tracking-widest uppercase mb-4 opacity-90 drop-shadow-lg">
            PROJECT ULTRON
         </h1>
         <p className="glow-text-red text-xl tracking-[0.2em] mb-12">
            YOU ARE ABOUT TO ENTER THE WORLD OF ULTRON.
         </p>
         <button 
           onClick={handleStart}
           className="vintage-btn-red py-4 px-12 text-lg sm:text-xl font-bold tracking-widest uppercase rounded-sm"
         >
           GET STARTED
         </button>
      </div>
    </div>
  );
}

export default HomePage;
