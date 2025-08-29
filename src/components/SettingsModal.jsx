import React, { useState } from 'react';
import { userService } from '../services/firebaseService';

const SettingsModal = ({ isOpen, onClose, user, onLogout, userStats }) => {
  const [dailyTarget, setDailyTarget] = useState(userStats?.dailyTarget || 108);
  const [isUpdating, setIsUpdating] = useState(false);

  if (!isOpen) return null;

  const handleUpdateTarget = async () => {
    try {
      setIsUpdating(true);
      await userService.updateDailyTarget(user.uid, dailyTarget);
      // You might want to refresh the parent component's stats here
      onClose();
    } catch (error) {
      console.error('Error updating daily target:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 max-w-md w-full mx-4 border border-amber-500/20 shadow-2xl">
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

        {/* User Profile Section */}
        <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-3">Profile</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-semibold">
                {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
              </div>
              <div>
                <p className="text-white font-medium">{user.displayName || 'User'}</p>
                <p className="text-white/60 text-sm">{user.email}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Target Section */}
        <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-3">Daily Target</h3>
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
            </div>
            <button
              onClick={handleUpdateTarget}
              disabled={isUpdating}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-2 px-4 rounded-lg font-medium hover:from-amber-600 hover:to-orange-600 transition-all duration-200 disabled:opacity-50"
            >
              {isUpdating ? 'Updating...' : 'Update Target'}
            </button>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-3">Your Journey</h3>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-amber-400">
                {userStats?.totalChants || 0}
              </div>
              <div className="text-white/60 text-sm">Total Chants</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">
                {userStats?.longestStreak || 0}
              </div>
              <div className="text-white/60 text-sm">Longest Streak</div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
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

export default SettingsModal; 