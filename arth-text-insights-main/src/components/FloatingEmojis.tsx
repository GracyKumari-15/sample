import React from 'react';

const FloatingEmojis = () => {
  const emojis = ['📚', '🔍', '🗣️', '👁️', '📝', '🔑', '🌐', '✨', '💡', '🚀'];
  
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {emojis.map((emoji, index) => (
        <div
          key={index}
          className="absolute text-6xl opacity-5"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        >
          {emoji}
        </div>
      ))}
    </div>
  );
};

export default FloatingEmojis;