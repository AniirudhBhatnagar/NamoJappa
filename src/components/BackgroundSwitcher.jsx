import React, { useState } from 'react';
import { spiritualBackgrounds } from '../config/backgrounds';

const BackgroundSwitcher = ({ onBackgroundChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('default');

  const handleThemeChange = (theme) => {
    setCurrentTheme(theme);
    onBackgroundChange(theme);
    setIsOpen(false);
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white/90 backdrop-blur-sm border border-amber-200/60 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200 hover:bg-white/95"
        title="Change Background Theme"
      >
        <svg className="w-5 h-5 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      {/* Theme Options Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-12 bg-white/95 backdrop-blur-md border border-amber-200/60 rounded-2xl shadow-2xl p-4 min-w-48">
          <h3 className="text-sm font-semibold text-amber-800 mb-3 text-center">
            Choose Background Theme
          </h3>
          
          <div className="space-y-2">
            {Object.entries(spiritualBackgrounds).map(([theme, config]) => (
              <button
                key={theme}
                onClick={() => handleThemeChange(theme)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  currentTheme === theme
                    ? 'bg-amber-100 text-amber-800 border border-amber-300'
                    : 'text-amber-700 hover:bg-amber-50 hover:text-amber-800'
                }`}
              >
                <div className="font-medium capitalize">{theme.replace(/([A-Z])/g, ' $1')}</div>
                <div className="text-xs text-amber-600 opacity-75">{config.description}</div>
              </button>
            ))}
          </div>
          
          <div className="mt-3 pt-3 border-t border-amber-200/50">
            <p className="text-xs text-amber-600 text-center">
              Customize in config/backgrounds.js
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BackgroundSwitcher; 