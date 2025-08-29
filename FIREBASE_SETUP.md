# 🔥 Firebase Integration Setup Guide for NamoJappa

This guide will help you set up Firebase Authentication and Firestore Database for the NamoJappa app.

## 📋 Prerequisites

- Google account
- Node.js and npm installed
- Basic understanding of Firebase services

## 🚀 Step 1: Create Firebase Project

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Sign in with your Google account

2. **Create New Project**
   - Click "Create a project"
   - Enter project name: `namojappa` (or your preferred name)
   - Enable Google Analytics (optional but recommended)
   - Click "Create project"

## 🔐 Step 2: Enable Authentication

1. **Navigate to Authentication**
   - In Firebase Console, go to "Authentication" in the left sidebar
   - Click "Get started"

2. **Enable Sign-in Methods**
   - **Google Sign-in**:
     - Click "Google" in the sign-in providers list
     - Enable it and add your support email
     - Click "Save"
   
   - **Email/Password**:
     - Click "Email/Password" in the sign-in providers list
     - Enable it
     - Click "Save"

## 🗄️ Step 3: Set Up Firestore Database

1. **Create Firestore Database**
   - Go to "Firestore Database" in the left sidebar
   - Click "Create database"
   - Choose "Start in test mode" (we'll add security rules later)
   - Select a location close to your users
   - Click "Done"

2. **Database Structure**
   The app will automatically create these collections:
   - `users` - User profiles and settings
   - `chants` - Individual chant entries

## ⚙️ Step 4: Get Firebase Configuration

1. **Project Settings**
   - Click the gear icon (⚙️) next to "Project Overview"
   - Select "Project settings"

2. **Add Web App**
   - Scroll down to "Your apps" section
   - Click "Add app" (</>) icon
   - Choose "Web"
   - Enter app nickname: `namojappa-web`
   - Click "Register app"

3. **Copy Configuration**
   - Copy the `firebaseConfig` object
   - It looks like this:
   ```javascript
   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abcdef123456"
   };
   ```

## 🔧 Step 5: Update Firebase Configuration

1. **Open the Firebase Config File**
   - Navigate to `src/firebase.js` in your project

2. **Replace Configuration**
   - Replace the placeholder values with your actual Firebase config
   - Update all the fields: `apiKey`, `authDomain`, `projectId`, etc.

## 🛡️ Step 6: Set Up Security Rules (Optional but Recommended)

1. **Firestore Security Rules**
   - Go to Firestore Database → Rules
   - Replace the default rules with:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // Users can only access their own data
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
       
       // Users can only access their own chants
       match /chants/{chantId} {
         allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
       }
     }
   }
   ```

2. **Authentication Rules**
   - Go to Authentication → Settings → Authorized domains
   - Add your domain (for production) or `localhost` (for development)

## 🧪 Step 7: Test the Integration

1. **Start the Development Server**
   ```bash
   npm run dev
   ```

2. **Test Authentication**
   - Try signing up with email/password
   - Try signing in with Google
   - Check if user data is created in Firestore

3. **Verify Data in Firebase Console**
   - Go to Firestore Database → Data
   - You should see `users` collection with user documents
   - Test adding chants to see `chants` collection

## 📊 Step 8: Monitor Usage

1. **Authentication Dashboard**
   - Go to Authentication → Users
   - View registered users and their sign-in methods

2. **Firestore Usage**
   - Go to Firestore Database → Usage
   - Monitor read/write operations

3. **Analytics (if enabled)**
   - Go to Analytics → Dashboard
   - View user engagement metrics

## 🔧 Troubleshooting

### Common Issues:

1. **"Firebase App not initialized"**
   - Check if `firebase.js` has correct configuration
   - Ensure Firebase SDK is properly imported

2. **"Permission denied"**
   - Check Firestore security rules
   - Ensure user is authenticated

3. **"Google sign-in not working"**
   - Verify Google sign-in is enabled in Authentication
   - Check if domain is authorized

4. **"Network error"**
   - Check internet connection
   - Verify Firebase project is in correct region

### Debug Tips:

1. **Enable Firebase Debug Mode**
   ```javascript
   // Add this to your firebase.js
   if (process.env.NODE_ENV === 'development') {
     console.log('Firebase initialized:', app);
   }
   ```

2. **Check Browser Console**
   - Look for Firebase-related errors
   - Verify authentication state

3. **Test with Firebase Emulator** (Advanced)
   - Install Firebase CLI
   - Run `firebase emulators:start`
   - Update config to use emulator

## 🚀 Next Steps

1. **Add More Features**
   - User profile management
   - Advanced analytics
   - Push notifications

2. **Production Deployment**
   - Set up proper security rules
   - Configure custom domains
   - Enable monitoring and alerts

3. **Performance Optimization**
   - Implement data caching
   - Add offline support
   - Optimize queries

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Firestore Data Modeling](https://firebase.google.com/docs/firestore/data-modeling)

## 🆘 Support

If you encounter issues:
1. Check Firebase Console for error messages
2. Review browser console for JavaScript errors
3. Verify all configuration steps are completed
4. Test with a simple Firebase example first

---

**Happy coding! 🕉️✨** 