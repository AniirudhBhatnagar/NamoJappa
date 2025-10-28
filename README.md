# NamoJappa 🕉️

Track your daily Naam Japa progress with NamoJappa - a spiritual habit-tracking web application inspired by Premanand Ji Maharaj's teachings.

## Features

- **Authentication**: Google Sign-In and Email/Password authentication
- **User Management**: Individual user accounts with Firestore database
- **Progress Tracking**: Daily, weekly, monthly, and all-time chanting counts
- **Goal Setting**: Customizable daily targets with visual progress indicators
- **Streak System**: Color-coded progress tracking (green, yellow, gray)
- **Offline Support**: Local storage with automatic sync when online
- **Responsive Design**: Beautiful UI that works on all devices

## Tech Stack

- **Frontend**: React.js with Javascript
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Authentication, Firestore, Hosting)
- **Build Tool**: Vite
- **Routing**: React Router

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd NamoJappa
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Setup**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication (Google + Email/Password)
   - Enable Firestore Database
   - Get your Firebase config

4. **Configure Firebase**
   - Copy your Firebase config from the console
   - Replace the placeholder values in `src/firebase.js`:
   ```javascript
   const firebaseConfig = {
     apiKey: "your-actual-api-key",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-actual-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "your-actual-sender-id",
     appId: "your-actual-app-id"
   };
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   - Navigate to `http://localhost:3000`
   - You should see the NamoJappa login page

## Project Structure

```
NamoJappa/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── GoogleLoginButton.jsx
│   │   └── LoginForm.jsx
│   ├── contexts/            # React contexts
│   │   └── AuthContext.jsx
│   ├── pages/               # Page components
│   │   ├── Login.jsx
│   │   └── Dashboard.jsx
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # App entry point
│   ├── firebase.js          # Firebase configuration
│   └── index.css            # Global styles
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── README.md                # This file
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Firebase Configuration

The app uses the following Firebase services:

1. **Authentication**: Google Sign-In and Email/Password
2. **Firestore**: User data and chanting records
3. **Hosting**: Web application hosting (optional)

## User Data Model

Users are stored in Firestore with the following structure:

```javascript
{
  uid: "user-unique-id",
  email: "user@example.com",
  displayName: "User Name",
  createdAt: "timestamp",
  dailyTarget: 108,        // Default daily target
  totalChants: 0           // Total chants across all time
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you have any questions or need help, please open an issue in the repository.

---

**NamoJappa** - Making spiritual practice trackable and motivating! 🕉️✨ 
