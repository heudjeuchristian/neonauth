import React from 'react';

interface PasswordStrengthProps {
  password: string;
}

const PasswordStrength: React.FC<PasswordStrengthProps> = ({ password }) => {
  const getStrength = (pass: string) => {
    let score = 0;
    if (!pass) return 0;
    if (pass.length > 7) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const score = getStrength(password);
  
  const getColor = (index: number) => {
    if (index >= score) return 'bg-gray-800 border-gray-700';
    switch (score) {
      case 1: return 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)] border-red-400';
      case 2: return 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)] border-orange-400';
      case 3: return 'bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)] border-yellow-300';
      case 4: return 'bg-neon-cyan shadow-[0_0_10px_rgba(0,243,255,0.5)] border-cyan-200';
      default: return 'bg-gray-800';
    }
  };

  const getLabel = () => {
    switch (score) {
      case 0: return 'Enter Password';
      case 1: return 'Weak';
      case 2: return 'Moderate';
      case 3: return 'Strong';
      case 4: return 'Secure';
      default: return '';
    }
  };

  return (
    <div className="mt-2 mb-4 transition-all duration-300 ease-in-out">
      <div className="flex gap-2 h-1.5 mb-2">
        {[0, 1, 2, 3].map((i) => (
          <div 
            key={i} 
            className={`flex-1 rounded-full border transition-all duration-500 ${getColor(i)}`} 
          />
        ))}
      </div>
      <div className="flex justify-end">
         <span className={`text-xs font-rajdhani uppercase tracking-widest transition-colors duration-300 ${score === 4 ? 'text-neon-cyan' : 'text-gray-500'}`}>
           {getLabel()}
         </span>
      </div>
    </div>
  );
};

export default PasswordStrength;
