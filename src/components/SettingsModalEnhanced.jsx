import React, { useState, useEffect } from 'react';
import { userService } from '../services/firebaseService';

const SettingsModalEnhanced = ({ isOpen, onClose, user, onLogout, userStats, onStatsUpdate }) => {
  const [dailyTarget, setDailyTarget] = useState(108);
  const [weeklyTarget, setWeeklyTarget] = useState(756);
  const [monthlyTarget, setMonthlyTarget] = useState(3240);
  const [totalTarget, setTotalTarget] = useState(100000);
  const [isUpdating, setIsUpdating] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    if (userStats) {
      setDailyTarget(userStats.dailyTarget || 108);
      setWeeklyTarget(userStats.weeklyTarget || 756);
      setMonthlyTarget(userStats.monthlyTarget || 3240);
      setTotalTarget(userStats.totalTarget || 100000);
    }
  }, [userStats]);

  if (!isOpen) return null;

  const handleUpdateGoals = async () => {
    try {
      setIsUpdating(true);
      await userService.updateUserProfile(user.uid, {
        dailyTarget: dailyTarget,
        weeklyTarget: weeklyTarget,
        monthlyTarget: monthlyTarget,
        totalTarget: totalTarget
      });
      
      // Refresh stats in parent component
      if (onStatsUpdate) {
        onStatsUpdate();
      }
      
      onClose();
    } catch (error) {
      console.error('Error updating goals:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const tabs = [
    { id: 'profile', name: 'Profile', icon: '👤' },
    { id: 'goals', name: 'Goals', icon: '🎯' },
    { id: 'stats', name: 'Stats', icon: '📊' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 max-w-2xl w-full mx-4 border border-amber-500/20 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">⚙️</div>
          <h2 className="text-2xl font-bold text-white">Settings</h2>
          <p className="text-white/60 text-sm">Manage your spiritual journey</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-6 bg-white/5 rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-amber-500 text-white shadow-lg'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            {/* User Profile Section */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-3">Profile</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className="text-white font-medium">{user.displayName || 'User'}</p>
                    <p className="text-white/60 text-sm">{user.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'goals' && (
          <div className="space-y-6">
            {/* Daily Target */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-3">Daily Goal</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-white/80 text-sm mb-2">
                    Chants per day
                  </label>
                  <input
                    type="number"
                    value={dailyTarget}
                    onChange={(e) => setDailyTarget(parseInt(e.target.value) || 108)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-amber-500/50 transition-colors"
                    placeholder="108"
                    min="1"
                    max="10000"
                  />
                  <p className="text-white/60 text-xs mt-1">Traditional daily target is 108 chants</p>
                </div>
              </div>
            </div>

            {/* Weekly Target */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-3">Weekly Goal</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-white/80 text-sm mb-2">
                    Chants per week
                  </label>
                  <input
                    type="number"
                    value={weeklyTarget}
                    onChange={(e) => setWeeklyTarget(parseInt(e.target.value) || 756)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-amber-500/50 transition-colors"
                    placeholder="756"
                    min="1"
                    max="100000"
                  />
                  <p className="text-white/60 text-xs mt-1">Weekly target (7 × daily goal)</p>
                </div>
              </div>
            </div>

            {/* Monthly Target */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-3">Monthly Goal</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-white/80 text-sm mb-2">
                    Chants per month
                  </label>
                  <input
                    type="number"
                    value={monthlyTarget}
                    onChange={(e) => setMonthlyTarget(parseInt(e.target.value) || 3240)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-amber-500/50 transition-colors"
                    placeholder="3240"
                    min="1"
                    max="1000000"
                  />
                  <p className="text-white/60 text-xs mt-1">Monthly target (30 × daily goal)</p>
                </div>
              </div>
            </div>

            {/* Total Target */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-3">Lifetime Goal</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-white/80 text-sm mb-2">
                    Total chants goal
                  </label>
                  <input
                    type="number"
                    value={totalTarget}
                    onChange={(e) => setTotalTarget(parseInt(e.target.value) || 100000)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-amber-500/50 transition-colors"
                    placeholder="100000"
                    min="1"
                    max="10000000"
                  />
                  <p className="text-white/60 text-xs mt-1">Your lifetime chanting goal</p>
                </div>
              </div>
            </div>

            {/* Update Button */}
            <button
              onClick={handleUpdateGoals}
              disabled={isUpdating}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 px-4 rounded-lg font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-200 disabled:opacity-50 shadow-lg hover:shadow-xl"
            >
              {isUpdating ? 'Updating...' : 'Update Goals'}
            </button>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="space-y-6">
            {/* Stats Summary */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-3">Your Journey</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-amber-400">
                    {userStats?.totalChants || 0}
                  </div>
                  <div className="text-white/60 text-sm">Total Chants</div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-green-400">
                    {userStats?.longestStreak || 0}
                  </div>
                  <div className="text-white/60 text-sm">Longest Streak</div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-blue-400">
                    {userStats?.currentStreak || 0}
                  </div>
                  <div className="text-white/60 text-sm">Current Streak</div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-purple-400">
                    {userStats?.dailyTarget || 108}
                  </div>
                  <div className="text-white/60 text-sm">Daily Target</div>
                </div>
              </div>
            </div>

            {/* Progress Summary */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-3">Progress</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white/80">Daily Progress</span>
                    <span className="text-white">{userStats?.dailyProgress || 0}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${userStats?.dailyProgress || 0}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white/80">Weekly Progress</span>
                    <span className="text-white">{userStats?.weeklyProgress || 0}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${userStats?.weeklyProgress || 0}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white/80">Monthly Progress</span>
                    <span className="text-white">{userStats?.monthlyProgress || 0}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${userStats?.monthlyProgress || 0}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <button
            onClick={onLogout}
            className="w-full bg-red-600/20 border border-red-500/30 text-red-400 py-2 px-4 rounded-lg font-medium hover:bg-red-600/30 transition-all duration-200"
          >
            Sign Out
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-white/40 text-xs">
            NamoJappa - Your spiritual companion
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsModalEnhanced; 