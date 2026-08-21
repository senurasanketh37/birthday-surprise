// Centralized Configuration for Isuri Ayodya's Birthday Site
// Easily edit text, photos, video backgrounds, and music links here!

import img1 from './assets/WhatsApp Image 2026-08-20 at 21.29.29.jpeg';
import img2 from './assets/WhatsApp Image 2026-08-20 at 21.33.45.jpeg';
import img3 from './assets/WhatsApp Image 2026-08-20 at 21.33.48.jpeg';
import img4 from './assets/WhatsApp Image 2026-08-20 at 21.33.50.jpeg';

export const SITE_CONFIG = {
  girlFriendName: "Isuri Ayodya",
  subtitle: "To the most beautiful girl in my universe ❤️",
  
  // Romantic background music
  bgMusicUrl: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-piano-112199.mp3",

  // Background video loop for letter card & special note section
  letterVideoBgUrl: "https://pixabay.com/videos/heart-love-valentines-day-unions-21067", 
  
  // Main Love Letter / Wishes
  letterTitle: "A Special Letter For You 💌",
  letterText: `Happy Birthday, my love Isuri! 🌸
Every single day with you feels like a beautiful dream come true. Your smile lights up my entire world, and your voice is my favorite sound. 

On your special day, I wish you endless happiness, boundless laughter, and all the love in the universe. May all your dreams come true!

Thank you for being my happiness, my safe place, and my forever love. Here's to making countless more memories together! 🥂💖`,

  // Memory Gallery Cards with your real photos from src/assets!
  gallery: [
    {
      id: 1,
      title: "Sweet Moments 💖",
      date: "Our First Memory",
      caption: "Your beautiful smile always brightens my day.",
      url: img1
    },
    {
      id: 2,
      title: "Forever & Always 🌹",
      date: "Hand in Hand",
      caption: "Holding your hand is my favorite feeling in the world.",
      url: img2
    },
    {
      id: 3,
      title: "Pure Joy 💫",
      date: "Unforgettable Smiles",
      caption: "Creating magical memories together every single day.",
      url: img3
    },
    {
      id: 4,
      title: "My Whole Universe 🌟",
      date: "Endless Love",
      caption: "You are the sweetest and most precious part of my life.",
      url: img4
    }
  ],

  // Interactive Wish Cards ("Reasons Why You Are Special")
  loveReasons: [
    { emoji: "✨", title: "Your Kind Heart", text: "You always care so deeply for everyone around you." },
    { emoji: "😊", title: "Your Radiant Smile", text: "One look at your smile can instantly cure any bad day." },
    { emoji: "🌺", title: "Your Cute Laugh", text: "Your giggle is literally the sweetest sound ever." },
    { emoji: "💖", title: "My Love", text: "You make every moment of my life feel extraordinary and precious." }
  ]
};
