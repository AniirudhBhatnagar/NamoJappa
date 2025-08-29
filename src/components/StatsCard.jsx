import React from 'react';

const StatsCard = ({ title, value, icon, color }) => {
  const getColorClasses = (color) => {
    switch (color) {
      case 'amber':
        return {
          bg: 'bg-amber-500/20',
          border: 'border-amber-500/30',
          text: 'text-amber-400',
          iconBg: 'bg-amber-500/30'
        };
      case 'blue':
        return {
          bg: 'bg-blue-500/20',
          border: 'border-blue-500/30',
          text: 'text-blue-400',
          iconBg: 'bg-blue-500/30'
        };
      case 'purple':
        return {
          bg: 'bg-purple-500/20',
          border: 'border-purple-500/30',
          text: 'text-purple-400',
          iconBg: 'bg-purple-500/30'
        };
      case 'green':
        return {
          bg: 'bg-green-500/20',
          border: 'border-green-500/30',
          text: 'text-green-400',
          iconBg: 'bg-green-500/30'
        };
      default:
        return {
          bg: 'bg-gray-500/20',
          border: 'border-gray-500/30',
          text: 'text-gray-400',
          iconBg: 'bg-gray-500/30'
        };
    }
  };

  const colors = getColorClasses(color);

  return (
    <div className={`
      bg-white/5 backdrop-blur-xl rounded-xl p-4 
      border border-white/10 hover:border-white/20
      transition-all duration-300 hover:scale-105
      ${colors.bg}
    `}>
      <div className="flex items-center justify-between">
        {/* Icon */}
        <div className={`
          w-12 h-12 rounded-lg flex items-center justify-center
          ${colors.iconBg} ${colors.border}
        `}>
          <span className="text-xl">{icon}</span>
        </div>

        {/* Content */}
        <div className="text-right">
          <div className={`text-2xl font-bold ${colors.text}`}>
            {value.toLocaleString()}
          </div>
          <div className="text-white/60 text-sm font-medium">
            {title}
          </div>
        </div>
      </div>

      {/* Subtle Glow Effect */}
      <div className={`
        absolute inset-0 rounded-xl opacity-20
        bg-gradient-to-br from-transparent via-white/5 to-transparent
        pointer-events-none
      `}></div>
    </div>
  );
};

export default StatsCard; 