import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs,
  orderBy,
  limit,
  serverTimestamp 
} from 'firebase/firestore';
import { auth, db } from '../firebase';

// Authentication Services
export const authService = {
  // Sign up with email and password
  async signUp(email, password, displayName) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update display name
      await updateProfile(user, { displayName });
      
      // Create user document in Firestore
      await this.createUserProfile(user.uid, {
        email: user.email,
        displayName: displayName,
        createdAt: new Date(),
        dailyTarget: 108, // Default daily target
        totalChants: 0,
        currentStreak: 0,
        longestStreak: 0
      });
      
      return user;
    } catch (error) {
      throw error;
    }
  },

  // Sign in with email and password
  async signIn(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error) {
      throw error;
    }
  },

  // Sign in with Google
  async signInWithGoogle() {
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      const user = userCredential.user;
      
      // Check if user exists in Firestore, if not create them
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists()) {
        await this.createUserProfile(user.uid, {
          email: user.email,
          displayName: user.displayName,
          createdAt: new Date(),
          dailyTarget: 108, // Default daily target
          totalChants: 0,
          currentStreak: 0,
          longestStreak: 0
        });
      }
      
      return user;
    } catch (error) {
      throw error;
    }
  },

  // Sign out
  async signOut() {
    try {
      await signOut(auth);
    } catch (error) {
      throw error;
    }
  }
};

// User Profile Services
export const userService = {
  // Create user profile in Firestore
  async createUserProfile(uid, userData) {
    try {
      await setDoc(doc(db, 'users', uid), {
        ...userData,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      throw error;
    }
  },

  // Get user profile
  async getUserProfile(uid) {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        return userDoc.data();
      }
      return null;
    } catch (error) {
      throw error;
    }
  },

  // Update user profile
  async updateUserProfile(uid, updates) {
    try {
      await updateDoc(doc(db, 'users', uid), {
        ...updates,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      throw error;
    }
  },

  // Update daily target
  async updateDailyTarget(uid, dailyTarget) {
    try {
      await updateDoc(doc(db, 'users', uid), {
        dailyTarget: dailyTarget,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      throw error;
    }
  }
};

// Chanting Services
export const chantingService = {
  // Add a new chant entry
  async addChant(uid, chantData = {}) {
    try {
      const chantEntry = {
        userId: uid,
        timestamp: serverTimestamp(),
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
        ...chantData
      };
      
      const docRef = await addDoc(collection(db, 'chants'), chantEntry);
      
      // Update user's total chants
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        const newTotalChants = (userData.totalChants || 0) + 1;
        
        await updateDoc(doc(db, 'users', uid), {
          totalChants: newTotalChants,
          updatedAt: serverTimestamp()
        });
      }
      
      return docRef.id;
    } catch (error) {
      throw error;
    }
  },

  // Get user's chants for a specific date
  async getChantsByDate(uid, date) {
    try {
      const q = query(
        collection(db, 'chants'),
        where('userId', '==', uid),
        where('date', '==', date),
        orderBy('timestamp', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      throw error;
    }
  },

  // Get user's chants for a date range
  async getChantsByDateRange(uid, startDate, endDate) {
    try {
      // Simplified query without complex ordering to avoid index issues
      const q = query(
        collection(db, 'chants'),
        where('userId', '==', uid),
        where('date', '>=', startDate),
        where('date', '<=', endDate)
      );
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      throw error;
    }
  },

  // Get user's recent chants
  async getRecentChants(uid, limitCount = 10) {
    try {
      const q = query(
        collection(db, 'chants'),
        where('userId', '==', uid),
        orderBy('timestamp', 'desc'),
        limit(limitCount)
      );
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      throw error;
    }
  },

  // Calculate user's streak
  async calculateStreak(uid) {
    try {
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      
      // Get today's and yesterday's chants
      const todayChants = await this.getChantsByDate(uid, today);
      const yesterdayChants = await this.getChantsByDate(uid, yesterday);
      
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (!userDoc.exists()) return { currentStreak: 0, longestStreak: 0 };
      
      const userData = userDoc.data();
      let currentStreak = userData.currentStreak || 0;
      let longestStreak = userData.longestStreak || 0;
      
      // Update streak based on today's activity
      if (todayChants.length > 0) {
        // User chanted today, maintain or increase streak
        if (yesterdayChants.length > 0) {
          // User also chanted yesterday, increase streak
          currentStreak += 1;
        } else {
          // User didn't chant yesterday, reset streak to 1
          currentStreak = 1;
        }
      } else {
        // User didn't chant today, reset streak
        currentStreak = 0;
      }
      
      // Update longest streak if current streak is longer
      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
      }
      
      // Update user profile with new streak data
      await updateDoc(doc(db, 'users', uid), {
        currentStreak: currentStreak,
        longestStreak: longestStreak,
        updatedAt: serverTimestamp()
      });
      
      return { currentStreak, longestStreak };
    } catch (error) {
      throw error;
    }
  }
};

// Analytics Services
export const analyticsService = {
  // Get user's chanting statistics
  async getUserStats(uid) {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (!userDoc.exists()) return null;
      
      const userData = userDoc.data();
      
      // Get recent chants for additional stats
      const recentChants = await chantingService.getRecentChants(uid, 30);
      
      // Calculate weekly and monthly totals
      const today = new Date();
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - today.getDay()); // Start of week (Sunday)
      const weekStartStr = weekStart.toISOString().split('T')[0];
      
      const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
      const monthStartStr = monthStart.toISOString().split('T')[0];
      
      const weeklyChants = await chantingService.getChantsByDateRange(uid, weekStartStr, today.toISOString().split('T')[0]);
      const monthlyChants = await chantingService.getChantsByDateRange(uid, monthStartStr, today.toISOString().split('T')[0]);
      
      const weeklyTotal = weeklyChants.length;
      const monthlyTotal = monthlyChants.length;
      
      return {
        totalChants: userData.totalChants || 0,
        currentStreak: userData.currentStreak || 0,
        longestStreak: userData.longestStreak || 0,
        dailyTarget: userData.dailyTarget || 108,
        weeklyTotal: weeklyTotal,
        monthlyTotal: monthlyTotal,
        recentActivity: recentChants.length,
        averageDaily: recentChants.length > 0 ? Math.round(recentChants.length / 30) : 0
      };
    } catch (error) {
      throw error;
    }
  },

  // Get user's daily progress for the last 30 days
  async getDailyProgress(uid) {
    try {
      const endDate = new Date().toISOString().split('T')[0];
      const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      
      const chants = await chantingService.getChantsByDateRange(uid, startDate, endDate);
      
      // Group chants by date
      const dailyChants = {};
      chants.forEach(chant => {
        const date = chant.date;
        if (!dailyChants[date]) {
          dailyChants[date] = 0;
        }
        dailyChants[date]++;
      });
      
      return dailyChants;
    } catch (error) {
      throw error;
    }
  }
}; 