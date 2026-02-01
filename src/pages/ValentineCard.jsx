import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';

const ValentineCard = () => {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [hasAccepted, setHasAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // 1. Floating Hearts Logic
  const [hearts, setHearts] = useState([]);
  useEffect(() => {
    const newHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
      size: Math.random() * 20 + 10
    }));
    setHearts(newHearts);
  }, []);

  const phrases = [
    "No", "Are you sure? 🥺", "Really sure??", "Think again! 💭", 
    "Pookie please!", "Don't do this to me...", "I'm gonna cry... 😭",
    "You're heartless! ❤️‍🩹", "Okay fine, click Yes now!"
  ];

  const handleNoInteraction = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    setNoButtonPos({ x, y });
    setNoCount(noCount + 1);
  };

  const handleYesClick = () => {
    setHasAccepted(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ff1493', '#ff0000']
    });
  };

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-pink-100 overflow-hidden font-sans">
      
      {/* 2. Floating Hearts Background */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-pink-300 opacity-50"
          initial={{ y: '110vh', x: `${heart.left}vw` }}
          animate={{ y: '-10vh' }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear"
          }}
          style={{ fontSize: heart.size }}
        >
          ❤️
        </motion.div>
      ))}

      {/* 3. Music Player Toggle */}
      <div className="absolute top-5 right-5 z-50">
        <button 
          onClick={toggleMusic}
          className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-md text-2xl hover:scale-110 transition"
        >
          {isPlaying ? "🎵" : "🔇"}
        </button>
        <audio 
          ref={audioRef} 
          loop 
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" // REPLACE THIS with your love song URL
        />
      </div>

      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/90 backdrop-blur-md p-10 rounded-[2.5rem] shadow-[0_20px_60px_rgba(255,105,180,0.4)] text-center max-w-sm w-full border-4 border-white z-20"
      >
        {!hasAccepted ? (
          <>
            {/* PLACEHOLDER FOR YOUR CUTE IMAGE */}
            <div className="w-44 h-44 mx-auto mb-6 rounded-2xl overflow-hidden bg-pink-50 flex items-center justify-center">
               <img 
                src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Smilies/Two%20Hearts.png" 
                alt="Cute Love"
                className="w-32 h-32 object-contain"
              />
              {/* Note: You can replace the src above with your own image file */}
            </div>
            
            <h1 className="text-3xl font-black text-pink-600 mb-10 leading-tight">
              Will you be my <br/> Valentine? 💖
            </h1>
            
            <div className="flex items-center justify-center gap-4 w-full h-24 relative">
              <button
                onClick={handleYesClick}
                className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-10 rounded-full shadow-lg transition-all active:scale-90 z-30"
                style={{ fontSize: `${1 + Math.min(noCount * 0.1, 1)}rem` }}
              >
                Yes
              </button>

              <motion.button
                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                transition={{ type: "spring", stiffness: 150, damping: 15 }}
                onMouseLeave={handleNoInteraction}
                onClick={handleNoInteraction}
                className="bg-gray-100 text-gray-400 font-semibold py-3 px-6 rounded-full absolute shadow-sm cursor-pointer z-10"
              >
                {phrases[Math.min(noCount, phrases.length - 1)]}
              </motion.button>
            </div>
          </>
        ) : (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
             {/* PLACEHOLDER FOR CELEBRATION IMAGE */}
            {/* <img 
              src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Smilies/Face%20with%20Hand%20over%20Mouth.png" 
              alt="Happy"
              className="w-40 h-40 mx-auto mb-4"
            /> */}
            <h1 className="text-3xl font-bold text-pink-600">Hehe, I knew it! Chinthalluluuuuu ❤️</h1>
            <p className="mt-2 text-gray-500 italic">Get ready for the best date ever!</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default ValentineCard;