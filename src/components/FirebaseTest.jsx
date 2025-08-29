import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { chantingService, analyticsService } from '../services/firebaseService';

const FirebaseTest = () => {
  const { currentUser } = useAuth();
  const [testResults, setTestResults] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [userProfile, setUserProfile] = useState(null);

  // Load user profile on component mount
  useEffect(() => {
    const loadUserProfile = async () => {
      if (currentUser) {
        try {
          const profile = await analyticsService.getUserStats(currentUser.uid);
          setUserProfile(profile);
          console.log('👤 User profile loaded:', profile);
        } catch (error) {
          console.error('❌ Error loading user profile:', error);
        }
      }
    };

    loadUserProfile();
  }, [currentUser]);

  const runTests = async () => {
    if (!currentUser) {
      setTestResults({ error: 'User not authenticated' });
      return;
    }

    setIsLoading(true);
    const results = {};

    try {
      // Test 1: Add a chant
      console.log('🧪 Test 1: Adding a chant...');
      const chantId = await chantingService.addChant(currentUser.uid, {
        note: 'Test chant from Firebase integration'
      });
      results.addChant = { success: true, chantId };

      // Test 2: Get user stats
      console.log('🧪 Test 2: Getting user stats...');
      const stats = await analyticsService.getUserStats(currentUser.uid);
      results.getStats = { success: true, stats };

      // Test 3: Get recent chants
      console.log('🧪 Test 3: Getting recent chants...');
      const recentChants = await chantingService.getRecentChants(currentUser.uid, 5);
      results.getRecentChants = { success: true, count: recentChants.length };

      // Test 4: Calculate streak
      console.log('🧪 Test 4: Calculating streak...');
      const streak = await chantingService.calculateStreak(currentUser.uid);
      results.calculateStreak = { success: true, streak };

      setTestResults(results);
      console.log('✅ All Firebase tests completed successfully!');
    } catch (error) {
      console.error('❌ Firebase test failed:', error);
      setTestResults({ error: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  if (!currentUser) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
        <h3 className="text-lg font-semibold text-red-800 mb-2">Firebase Test</h3>
        <p className="text-red-600">Please sign in to test Firebase integration.</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
      <h3 className="text-lg font-semibold text-blue-800 mb-4">Firebase Integration Test</h3>
      
      {/* User Profile Info */}
      <div className="mb-4 p-3 bg-gray-100 rounded text-sm">
        <p className="font-semibold mb-2">Current User:</p>
        <p>Email: {currentUser.email}</p>
        <p>UID: {currentUser.uid}</p>
        <p>Display Name: {currentUser.displayName || 'Not set'}</p>
        {userProfile && (
          <div className="mt-2 pt-2 border-t border-gray-300">
            <p>Total Chants: {userProfile.totalChants || 0}</p>
            <p>Daily Target: {userProfile.dailyTarget || 108}</p>
            <p>Current Streak: {userProfile.currentStreak || 0}</p>
          </div>
        )}
      </div>
      
      <button
        onClick={runTests}
        disabled={isLoading}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 mb-4"
      >
        {isLoading ? 'Running Tests...' : 'Run Firebase Tests'}
      </button>

      {Object.keys(testResults).length > 0 && (
        <div className="space-y-3">
          <h4 className="font-semibold text-blue-800">Test Results:</h4>
          
          {testResults.error ? (
            <div className="p-3 bg-red-100 border border-red-300 rounded">
              <p className="text-red-800">❌ Error: {testResults.error}</p>
            </div>
          ) : (
            <div className="space-y-2">
              {Object.entries(testResults).map(([test, result]) => (
                <div key={test} className="p-3 bg-green-100 border border-green-300 rounded">
                  <p className="text-green-800">
                    ✅ {test}: {result.success ? 'PASSED' : 'FAILED'}
                  </p>
                  {result.stats && (
                    <p className="text-sm text-green-700 mt-1">
                      Total Chants: {result.stats.totalChants} | 
                      Current Streak: {result.stats.currentStreak} | 
                      Daily Target: {result.stats.dailyTarget}
                    </p>
                  )}
                  {result.count && (
                    <p className="text-sm text-green-700 mt-1">
                      Recent Chants: {result.count}
                    </p>
                  )}
                  {result.streak && (
                    <p className="text-sm text-green-700 mt-1">
                      Current Streak: {result.streak.currentStreak} | 
                      Longest Streak: {result.streak.longestStreak}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FirebaseTest; 