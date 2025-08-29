import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import GoogleLoginButton from '../components/GoogleLoginButton';
import LoginForm from '../components/LoginForm';
import BackgroundSwitcher from '../components/BackgroundSwitcher';
import { getBackgroundConfig } from '../config/backgrounds';

const Login = () => {
  const { currentUser } = useAuth();
  const [currentBackground, setCurrentBackground] = useState('default');
  
  // 🎨 Premium Spiritual-Tech Aesthetic:
  // High-quality digital art of Lord Shiva with cosmic elements
  // Semi-transparent dark glassmorphism with soft white borders
  // Teal-blue gradient buttons with subtle glow effects
  // Clean sans-serif typography for modern, premium feel

  // If user is already logged in, redirect to dashboard
  if (currentUser) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* High-Quality Digital Art Background - Lord Shiva with Cosmic Elements */}
      <div 
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url('/Shiva.avif')`,
          backgroundPosition: '65% center' // Shiva face shifted to the right
        }}
      ></div>
      
      {/* Cosmic and Glowing Elements Overlay */}
      <div className="absolute inset-0">
        {/* Cosmic Particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-[#00B4D8] rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-[#00B4D8] rounded-full animate-pulse opacity-40"></div>
        <div className="absolute bottom-32 left-40 w-1.5 h-1.5 bg-[#00B4D8] rounded-full animate-pulse opacity-50"></div>
        <div className="absolute top-1/3 right-20 w-1 h-1 bg-[#00B4D8] rounded-full animate-pulse opacity-30"></div>
        <div className="absolute bottom-1/4 right-1/3 w-1 h-1 bg-[#00B4D8] rounded-full animate-pulse opacity-45"></div>
        
        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-gradient-to-r from-[#00B4D8]/20 to-[#0077B6]/20 rounded-full blur-sm animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-6 h-6 bg-gradient-to-r from-[#00B4D8]/15 to-[#0077B6]/15 rounded-full blur-sm animate-pulse delay-1000"></div>
      </div>
      
      {/* Darker Left Side Overlay for Form Placement */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent"></div>
      
      {/* Background Theme Switcher */}
      <BackgroundSwitcher onBackgroundChange={setCurrentBackground} />
      
      {/* Login Section - Positioned on Left Side */}
      <div className="relative z-10 flex items-center min-h-screen p-8 lg:p-12">
        <div className="max-w-md w-full space-y-8">
          {/* Header with Clean Sans-Serif Typography */}
          <div className="text-center mb-8">
            {/* App Title in Clean White */}
            <h1 className="text-5xl font-bold text-white mb-4 tracking-wide drop-shadow-2xl font-sans">
              NamoJappa
            </h1>
            
            {/* Tagline */}
            <p className="text-white/90 text-lg font-medium leading-relaxed font-sans">
              Track your daily Naam Japa progress.
            </p>
          </div>

          {/* Login Card with Premium Glassmorphism */}
          <div className="bg-gradient-to-br from-[#0A1128]/70 to-[#1B263B]/70 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/40 relative overflow-hidden">
            {/* Subtle Inner Shadow and Light Gradient Background */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0A1128]/50 to-[#1B263B]/50 opacity-70"></div>
            <div className="absolute inset-0 rounded-2xl shadow-inner"></div>
            
            {/* Card Content */}
            <div className="relative z-10">
              {/* Google Sign In */}
              <div className="mb-8">
                <GoogleLoginButton />
              </div>

              {/* Elegant Divider */}
              <div className="relative mb-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 py-2 bg-white/10 text-white font-medium rounded-full border border-white/20 shadow-sm backdrop-blur-sm">
                    or continue with email
                  </span>
                </div>
              </div>

              {/* Email/Password Form */}
              <LoginForm />
            </div>
          </div>

          {/* Footer with Clean Text */}
          <div className="text-center">
            <p className="text-white/70 text-sm leading-relaxed font-medium font-sans">
              By continuing, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>



      {/* Right Column - Shiva Background Image (60% width) */}
      <div className="hidden lg:block lg:w-3/5 relative overflow-hidden">
        {/* Shiva Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/Shiva.avif')`,
            filter: 'blur(0px)' // No blur to keep Shiva clearly visible
          }}
        ></div>
        
        {/* Minimal Dark Overlay for Contrast */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Subtle Om Symbol Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <div className="text-yellow-300 text-9xl font-light select-none drop-shadow-2xl">ॐ</div>
        </div>
        
        {/* Lotus Petals Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-yellow-200 to-amber-300 rounded-full opacity-15 transform rotate-12 drop-shadow-lg"></div>
          <div className="absolute top-32 right-20 w-24 h-24 bg-gradient-to-br from-yellow-100 to-orange-200 rounded-full opacity-20 transform -rotate-12 drop-shadow-lg"></div>
          <div className="absolute bottom-20 left-20 w-28 h-28 bg-gradient-to-br from-amber-200 to-yellow-300 rounded-full opacity-15 transform rotate-45 drop-shadow-lg"></div>
          <div className="absolute bottom-32 right-32 w-20 h-20 bg-gradient-to-br from-yellow-100 to-orange-200 rounded-full opacity-20 transform -rotate-45 drop-shadow-lg"></div>
        </div>
      </div>
    </div>
  );
};

export default Login; 