import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { auth, db } from '../firebase';

const SimpleTest = () => {
  const { currentUser } = useAuth();
  const [testResult, setTestResult] = useState('');

  const testFirebase = async () => {
    try {
      setTestResult('Testing...');
      
      // Test 1: Check if user is authenticated
      if (!currentUser) {
        setTestResult('❌ No user logged in');
        return;
      }
      
      setTestResult(`✅ User authenticated: ${currentUser.email}`);
      
      // Test 2: Check if we can access Firestore
      const testDoc = await db.collection('test').doc('test').get();
      setTestResult('✅ Firestore connection working');
      
    } catch (error) {
      console.error('Firebase test error:', error);
      setTestResult(`❌ Error: ${error.message}`);
    }
  };

  return (
    <div className="p-4 bg-yellow-100 border border-yellow-300 rounded-lg">
      <h3 className="font-bold text-yellow-800 mb-2">Simple Firebase Test</h3>
      <button 
        onClick={testFirebase}
        className="bg-yellow-600 text-white px-3 py-1 rounded text-sm mb-2"
      >
        Test Firebase Connection
      </button>
      <div className="text-sm">
        <div>User: {currentUser ? currentUser.email : 'Not logged in'}</div>
        <div>Result: {testResult}</div>
      </div>
    </div>
  );
};

export default SimpleTest; 