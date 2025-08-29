import React, { useState } from 'react';

const CounterButton = ({ todayCount, onIncrement }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = async () => {
    // Prevent multiple rapid clicks
    if (isAnimating) return;
    
    setIsAnimating(true);
    
    try {
      await onIncrement();
    } catch (error) {
      console.error('Error incrementing counter:', error);
    } finally {
      // Reset animation after a shorter delay for better responsiveness
      setTimeout(() => {
        setIsAnimating(false);
      }, 150); // Reduced from 300ms to 150ms
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Main Counter Button */}
      <button
        onClick={handleClick}
        disabled={isAnimating}
        className={`
          relative w-48 h-48 rounded-full 
          bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500
          hover:from-amber-300 hover:via-yellow-400 hover:to-orange-400
          active:from-amber-500 active:via-yellow-600 active:to-orange-600
          shadow-2xl hover:shadow-amber-500/50
          transform transition-all duration-200
          ${isAnimating ? 'scale-95' : 'hover:scale-105'}
          disabled:cursor-not-allowed
          focus:outline-none focus:ring-4 focus:ring-amber-500/50
        `}
      >
        {/* Inner Glow Effect */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-amber-300 to-yellow-400 opacity-80"></div>
        
        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full">
          {/* Today's Count */}
          <div className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
            {todayCount}
          </div>
          
          {/* Tap to Japa Text */}
          <div className="text-white/90 text-sm font-medium text-center">
            Tap to Japa
          </div>
          
          {/* Om Symbol */}
          <div className="text-2xl mt-2 animate-pulse">🕉️</div>
        </div>

        {/* Ripple Effect */}
        {isAnimating && (
          <div className="absolute inset-0 rounded-full bg-white/30 animate-ping"></div>
        )}
      </button>

      {/* Decorative Elements */}
      <div className="mt-6 flex items-center space-x-4">
        <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
        <div className="text-amber-400 text-sm font-medium">Tap to count your chants</div>
        <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
      </div>

      {/* Spiritual Quote */}
      <div className="mt-4 text-center">
        <p className="text-white/60 text-xs italic">
          "Naam Japa is the key to inner peace"
        </p>
      </div>
    </div>
  );
};

export default CounterButton; 