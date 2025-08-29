// Spiritual Background Images Configuration
// Easy to swap between different spiritual themes

export const spiritualBackgrounds = {
  // Current default - Lord Shiva spiritual theme
  default: {
    url: '/Shiva.avif',
    description: 'Lord Shiva spiritual theme',
    blur: '2px'
  },
  
  // Alternative spiritual backgrounds (uncomment to use)
  
  // Lord Krishna theme
  krishna: {
    url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    description: 'Lord Krishna spiritual theme',
    blur: '2px'
  },
  
  // Radha-Krishna theme
  radhaKrishna: {
    url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    description: 'Radha-Krishna divine love theme',
    blur: '2px'
  },
  
  // Lord Rama theme
  rama: {
    url: 'https://images.unsplash.com/photo-1606107557195-0e9a7a9f0b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    description: 'Lord Rama divine theme',
    blur: '2px'
  },
  
  // Sunrise temple theme
  sunriseTemple: {
    url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    description: 'Sunrise temple silhouette',
    blur: '2px'
  },
  
  // Lotus pond theme
  lotusPond: {
    url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    description: 'Peaceful lotus pond',
    blur: '2px'
  }
};

// Function to get background config
export const getBackgroundConfig = (theme = 'default') => {
  return spiritualBackgrounds[theme] || spiritualBackgrounds.default;
};

// Function to change background dynamically
export const changeBackground = (theme) => {
  const config = getBackgroundConfig(theme);
  return {
    backgroundImage: `url('${config.url}')`,
    filter: `blur(${config.blur})`
  };
}; 