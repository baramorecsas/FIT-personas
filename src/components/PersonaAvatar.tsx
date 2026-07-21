import React from 'react';

const avatarMap: Record<string, string> = {
  petr: '👨‍💼',
  default: '👤'
};

interface PersonaAvatarProps {
  id: string;
  size?: number;
  className?: string;
}

export default function PersonaAvatar({ id, size = 40, className = '' }: PersonaAvatarProps) {
  const emoji = avatarMap[id] || avatarMap['default'];
  
  return (
    <div
      className={`flex items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-600 ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        fontSize: `${size * 0.5}px`
      }}
    >
      {emoji}
    </div>
  );
}
