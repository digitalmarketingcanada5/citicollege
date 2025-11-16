'use client';

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // Redirect after 2 seconds
    const timer = setTimeout(() => {
      window.location.href = 'https://citicollege.ca';
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="inline-block relative w-20 h-20">
        <div 
          className="absolute rounded-full w-20 h-20" 
          style={{ border: '4px solid #E3F2FD' }}
        ></div>
        <div 
          className="absolute rounded-full w-20 h-20 animate-spin" 
          style={{ border: '4px solid #005CAC', borderTopColor: 'transparent' }}
        ></div>
      </div>
    </div>
  );
}
