import React from 'react';

interface GlitchTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'p';
  className?: string;
  color?: 'cyan' | 'purple' | 'white';
}

const GlitchText: React.FC<GlitchTextProps> = ({ text, as: Component = 'h1', className = '', color = 'cyan' }) => {
  const colorClass = color === 'cyan' ? 'text-neon-cyan' : color === 'purple' ? 'text-neon-purple' : 'text-white';
  const shadowColor = color === 'cyan' ? '#00f3ff' : color === 'purple' ? '#bc13fe' : '#ffffff';

  return (
    <div className={`relative inline-block group ${className}`}>
      <Component className={`relative z-10 ${colorClass}`}>
        {text}
      </Component>
      
      {/* Glitch Layer 1 - Red/Blue shift */}
      <Component 
        className={`
          absolute top-0 left-0 -z-10 w-full h-full opacity-0 group-hover:opacity-100
          animate-pulse ${colorClass} translate-x-[2px]
        `}
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)', textShadow: '-2px 0 red' }}
        aria-hidden="true"
      >
        {text}
      </Component>

      {/* Glitch Layer 2 - Offset */}
      <Component 
        className={`
          absolute top-0 left-0 -z-10 w-full h-full opacity-0 group-hover:opacity-100
          animate-bounce ${colorClass} -translate-x-[2px]
        `}
        style={{ clipPath: 'polygon(0 80%, 100% 20%, 100% 100%, 0 100%)', textShadow: '2px 0 blue' }}
        aria-hidden="true"
      >
        {text}
      </Component>
      
      <style>{`
        .group:hover {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-2px, 0, 0); }
          40%, 60% { transform: translate3d(1px, 0, 0); }
        }
      `}</style>
    </div>
  );
};

export default GlitchText;
