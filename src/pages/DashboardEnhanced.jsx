import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import CounterButton from '../components/CounterButton';
import StatsCard from '../components/StatsCard';
import StreakCalendar from '../components/StreakCalendar';
import SettingsModalEnhanced from '../components/SettingsModalEnhanced';
import { chantingService, analyticsService } from '../services/firebaseService';

const DashboardEnhanced = () => {
  const { currentUser, logout } = useAuth();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [userStats, setUserStats] = useState(null);
  const [dailyProgress, setDailyProgress] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // If user is not logged in, redirect to login
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Load user stats and progress
  const loadUserData = async () => {
    try {
      setIsLoading(true);
      
      // Get user stats
      const stats = await analyticsService.getUserStats(currentUser.uid);
      setUserStats(stats);
      
      // Get daily progress for calendar
      const progress = await analyticsService.getDailyProgress(currentUser.uid);
      setDailyProgress(progress);
      
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadUserData();
  }, [currentUser.uid]);

  // Handle chant counter increment
  const handleChantIncrement = async () => {
    try {
      console.log('🎯 Counter button clicked!');
      console.log('User UID:', currentUser.uid);
      
      // Add chant first
      await chantingService.addChant(currentUser.uid);
      console.log('✅ Chant added successfully');
      
      // Update local state immediately for better responsiveness
      const today = new Date().toISOString().split('T')[0];
      setDailyProgress(prev => ({
        ...prev,
        [today]: (prev[today] || 0) + 1
      }));
      
      // Refresh stats in background (don't wait for it)
      analyticsService.getUserStats(currentUser.uid)
        .then(stats => {
          console.log('📊 Updated stats:', stats);
          setUserStats(stats);
        })
        .catch(error => {
          console.error('❌ Error updating stats:', error);
        });
      
    } catch (error) {
      console.error('❌ Error adding chant:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Get today's count
  const today = new Date().toISOString().split('T')[0];
  const todayCount = dailyProgress[today] || 0;
  const dailyTarget = userStats?.dailyTarget || 108;
  const progressPercentage = Math.min((todayCount / dailyTarget) * 100, 100);

  // Determine progress color
  const getProgressColor = () => {
    if (todayCount >= dailyTarget) return 'bg-green-500';
    if (todayCount > 0) return 'bg-yellow-500';
    return 'bg-gray-400';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-pulse">🕉️</div>
          <p className="text-white/80 text-lg">Loading your spiritual journey...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Orbs */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-amber-400/10 to-orange-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-r from-purple-400/10 to-pink-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-r from-blue-400/5 to-cyan-500/5 rounded-full blur-xl animate-pulse delay-2000"></div>
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '20px 20px'
          }}></div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-black/20 backdrop-blur-xl border-b border-amber-500/20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* App Name */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="text-4xl animate-pulse">🕉️</div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 bg-clip-text text-transparent drop-shadow-2xl animate-pulse">
                  NamoJappa
                </h1>
              </div>
              <div className="text-amber-400 text-sm font-medium bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                Your Spiritual Journey
              </div>
            </div>

            {/* User Avatar and Settings */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-lg hover:shadow-amber-500/25 transition-all duration-300 hover:scale-110">
                    {currentUser.displayName?.charAt(0) || currentUser.email?.charAt(0) || 'U'}
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                <div className="text-white">
                  <p className="font-semibold text-lg">{currentUser.displayName || 'User'}</p>
                  <p className="text-xs text-white/60 bg-white/5 px-2 py-1 rounded-full">{currentUser.email}</p>
                </div>
              </div>
              
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="p-2 text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Counter and Stats */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Main Counter Section */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-amber-500/20 shadow-2xl hover:shadow-amber-500/10 transition-all duration-500 relative overflow-hidden">
              {/* Subtle Inner Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-orange-500/5 rounded-2xl"></div>
              <div className="relative z-10">
                <CounterButton 
                  todayCount={todayCount}
                  onIncrement={handleChantIncrement}
                />
                
                {/* Progress Bar */}
                <div className="mt-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white/80 text-sm">Today's Goal</span>
                    <span className="text-white font-medium">
                      {todayCount} / {dailyTarget}
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div 
                      className={`h-3 rounded-full transition-all duration-500 ${getProgressColor()} shadow-lg`}
                      style={{ width: `${progressPercentage}%` }}
                    ></div>
                  </div>
                  <div className="mt-2 text-center">
                    <span className={`text-sm font-medium ${
                      todayCount >= dailyTarget ? 'text-green-400' : 
                      todayCount > 0 ? 'text-yellow-400' : 'text-gray-400'
                    }`}>
                      {todayCount >= dailyTarget ? 'Goal Achieved! 🎉' : 
                       todayCount > 0 ? 'Keep going! 💪' : 'Start your journey today'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatsCard 
                title="Today"
                value={todayCount}
                icon="🕉️"
                color="amber"
              />
              <StatsCard 
                title="This Week"
                value={userStats?.weeklyTotal || 0}
                icon="📅"
                color="blue"
              />
              <StatsCard 
                title="This Month"
                value={userStats?.monthlyTotal || 0}
                icon="📊"
                color="purple"
              />
              <StatsCard 
                title="All Time"
                value={userStats?.totalChants || 0}
                icon="🌟"
                color="green"
              />
            </div>

            {/* Streak Info */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-amber-500/20 shadow-xl hover:shadow-amber-500/10 transition-all duration-500">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-400 mb-2">
                    {userStats?.currentStreak || 0}
                  </div>
                  <div className="text-white/60 text-sm">Current Streak</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">
                    {userStats?.longestStreak || 0}
                  </div>
                  <div className="text-white/60 text-sm">Longest Streak</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">
                    {userStats?.dailyTarget || 108}
                  </div>
                  <div className="text-white/60 text-sm">Daily Target</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Calendar */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-amber-500/20 shadow-xl hover:shadow-amber-500/10 transition-all duration-500">
              <h3 className="text-xl font-semibold text-white mb-4">Your Progress</h3>
              <StreakCalendar dailyProgress={dailyProgress} dailyTarget={dailyTarget} />
            </div>
          </div>
        </div>
      </main>

      {/* Settings Modal */}
      <SettingsModalEnhanced 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        user={currentUser}
        onLogout={handleLogout}
        userStats={userStats}
        onStatsUpdate={loadUserData}
      />
    </div>
  );
};

export default DashboardEnhanced; 