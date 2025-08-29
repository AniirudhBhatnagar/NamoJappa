import React from 'react';

const StreakCalendar = ({ dailyProgress, dailyTarget }) => {
  // Generate last 30 days
  const generateDays = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = date.toISOString().split('T')[0];
      const count = dailyProgress[dateString] || 0;
      
      days.push({
        date: dateString,
        count: count,
        isToday: i === 0,
        isPast: i > 0
      });
    }
    
    return days;
  };

  const days = generateDays();

  // Get color based on progress
  const getDayColor = (count, isPast) => {
    if (!isPast) return 'bg-gray-700 border-gray-600'; // Future days
    
    if (count >= dailyTarget) return 'bg-green-500 border-green-400'; // Goal met
    if (count > 0) return 'bg-yellow-500 border-yellow-400'; // Partial
    return 'bg-gray-600 border-gray-500'; // No progress
  };

  // Get tooltip text
  const getTooltipText = (day) => {
    if (!day.isPast) return 'Future';
    if (day.count >= dailyTarget) return `${day.count} chants - Goal achieved! 🎉`;
    if (day.count > 0) return `${day.count} chants - Keep going! 💪`;
    return 'No chants - Start your journey';
  };

  return (
    <div className="space-y-4">
      {/* Calendar Header */}
      <div className="flex items-center justify-between">
        <h4 className="text-white/80 text-sm font-medium">Last 30 Days</h4>
        <div className="flex items-center space-x-2 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-gray-600 rounded"></div>
            <span className="text-white/60">None</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
            <span className="text-white/60">Partial</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span className="text-white/60">Goal</span>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Day labels */}
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
          <div key={index} className="text-center">
            <div className="text-white/40 text-xs font-medium p-1">
              {day}
            </div>
          </div>
        ))}

        {/* Calendar days */}
        {days.map((day, index) => (
          <div key={day.date} className="relative group">
            <div
              className={`
                w-8 h-8 rounded border-2 transition-all duration-200
                ${getDayColor(day.count, day.isPast)}
                ${day.isToday ? 'ring-2 ring-amber-400 ring-opacity-50' : ''}
                hover:scale-110 hover:z-10
              `}
              title={getTooltipText(day)}
            >
              {/* Today indicator */}
              {day.isToday && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400 rounded-full"></div>
              )}
            </div>

            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black/90 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
              {getTooltipText(day)}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="pt-4 border-t border-white/10">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-green-400 font-bold text-lg">
              {days.filter(d => d.isPast && d.count >= dailyTarget).length}
            </div>
            <div className="text-white/60 text-xs">Goal Days</div>
          </div>
          <div>
            <div className="text-yellow-400 font-bold text-lg">
              {days.filter(d => d.isPast && d.count > 0 && d.count < dailyTarget).length}
            </div>
            <div className="text-white/60 text-xs">Partial Days</div>
          </div>
          <div>
            <div className="text-gray-400 font-bold text-lg">
              {days.filter(d => d.isPast && d.count === 0).length}
            </div>
            <div className="text-white/60 text-xs">Missed Days</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreakCalendar; 