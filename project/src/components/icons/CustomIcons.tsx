import React from 'react';

export const TukulIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className}>
    <path
      d="M50 10 L80 40 L80 80 L20 80 L20 40 Z"
      fill="#8B4513"
      stroke="#654321"
      strokeWidth="2"
    />
    <path
      d="M15 40 L50 5 L85 40"
      fill="#D2691E"
      stroke="#654321"
      strokeWidth="2"
    />
    <rect x="40" y="50" width="20" height="30" fill="#654321" />
    <circle cx="45" cy="65" r="2" fill="#FFD700" />
    <circle cx="35" cy="55" r="3" fill="#654321" />
    <circle cx="65" cy="55" r="3" fill="#654321" />
  </svg>
);

export const SpeakerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path
      d="M11 5L6 9H2v6h4l5 4V5z"
      fill="currentColor"
    />
    <path
      d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

export const CoffeeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path
      d="M18 8h1a4 4 0 0 1 0 8h-1"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <line x1="6" y1="1" x2="6" y2="4" stroke="currentColor" strokeWidth="2" />
    <line x1="10" y1="1" x2="10" y2="4" stroke="currentColor" strokeWidth="2" />
    <line x1="14" y1="1" x2="14" y2="4" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const SettingsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="none" />
    <path
      d="M12 1v6m0 6v6m11-7h-6m-6 0H1m21-7h-6m-6 0H1m21 7h-6m-6 0H1"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

export const TenatIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className}>
    {/* Wise owl representing Tenat */}
    <ellipse cx="50" cy="60" rx="35" ry="30" fill="#8B4513" stroke="#654321" strokeWidth="2" />
    <circle cx="40" cy="50" r="8" fill="white" />
    <circle cx="60" cy="50" r="8" fill="white" />
    <circle cx="40" cy="50" r="4" fill="black" />
    <circle cx="60" cy="50" r="4" fill="black" />
    <path d="M45 65 L50 70 L55 65" stroke="#654321" strokeWidth="2" fill="none" />
    <path d="M30 35 L35 45 L25 45 Z" fill="#8B4513" />
    <path d="M70 35 L75 45 L65 45 Z" fill="#8B4513" />
    <circle cx="50" cy="25" r="3" fill="#FFD700" />
  </svg>
);

export const GoalIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="12" cy="12" r="2" fill="currentColor" />
  </svg>
);

export const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path
      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      fill="currentColor"
    />
  </svg>
);