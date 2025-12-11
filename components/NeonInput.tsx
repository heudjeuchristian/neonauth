import React, { useState } from 'react';
import { Eye, EyeOff, AlertTriangle } from 'lucide-react';
import { InputFieldProps } from '../types';

interface NeonInputProps extends InputFieldProps {
  error?: string;
}

const NeonInput: React.FC<NeonInputProps> = ({ id, type, label, placeholder, icon, value, onChange, error }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
  
  // Determine styles based on error state
  const borderColor = error 
    ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)] animate-error-shake' 
    : isFocused 
      ? 'border-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.3)] animate-neon-focus' 
      : 'border-gray-700 hover:border-gray-500';

  const labelColor = error
    ? 'text-red-500'
    : isFocused || value 
      ? 'text-neon-cyan' 
      : 'text-gray-500';

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e);
  };

  return (
    <div className="relative mb-6 group">
      {/* Left Icon */}
      <div className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-300 z-10 ${error ? 'text-red-500' : isFocused ? 'text-neon-cyan' : 'text-gray-500'}`}>
        {icon}
      </div>

      <input
        id={id}
        type={inputType}
        value={value}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={() => setIsFocused(false)}
        className={`
          w-full bg-black/40 border-2 rounded-lg py-3 pl-12 pr-12 text-white placeholder-transparent
          outline-none transition-all duration-300 font-rajdhani tracking-wider
          ${borderColor}
        `}
        placeholder={placeholder}
      />

      {/* Floating Label */}
      <label
        htmlFor={id}
        className={`
          absolute left-12 transition-all duration-300 pointer-events-none font-orbitron z-10 px-1 bg-black/80
          ${isFocused || value 
            ? '-top-2.5 text-xs' 
            : 'top-3.5 text-base'
          }
          ${labelColor}
        `}
      >
        {label}
      </label>

      {/* Password Toggle */}
      {isPassword && (
        <button
          type="button"
          onClick={() => {
            setShowPassword(!showPassword);
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors cursor-pointer z-10 focus:outline-none"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}

      {/* Error Message */}
      {error && (
        <div className="absolute -bottom-5 right-0 flex items-center gap-1 text-red-500 text-xs font-rajdhani font-bold animate-pulse">
          <AlertTriangle size={12} />
          <span>{error}</span>
        </div>
      )}
      
      {/* Decorative corner accents */}
      <div className={`absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 transition-all duration-300 pointer-events-none ${error ? 'border-red-500' : isFocused ? 'border-neon-cyan' : 'border-transparent'}`} />
      <div className={`absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 transition-all duration-300 pointer-events-none ${error ? 'border-red-500' : isFocused ? 'border-neon-cyan' : 'border-transparent'}`} />

      {/* CSS Animations */}
      <style>{`
        @keyframes neon-focus {
          0% { box-shadow: 0 0 15px rgba(0,243,255,0.3); border-color: rgba(0,243,255,0.8); }
          50% { box-shadow: 0 0 25px rgba(0,243,255,0.6); border-color: #00f3ff; }
          100% { box-shadow: 0 0 15px rgba(0,243,255,0.3); border-color: rgba(0,243,255,0.8); }
        }
        .animate-neon-focus {
          animation: neon-focus 2s ease-in-out infinite;
        }

        @keyframes error-shake {
          0%, 100% { transform: translateX(0); box-shadow: 0 0 15px rgba(239,68,68,0.3); }
          20% { transform: translateX(-4px); box-shadow: 0 0 20px rgba(239,68,68,0.5); }
          40% { transform: translateX(4px); box-shadow: 0 0 20px rgba(239,68,68,0.5); }
          60% { transform: translateX(-2px); box-shadow: 0 0 20px rgba(239,68,68,0.5); }
          80% { transform: translateX(2px); box-shadow: 0 0 20px rgba(239,68,68,0.5); }
        }
        .animate-error-shake {
          animation: error-shake 0.4s ease-in-out;
          border-color: #ef4444;
        }
      `}</style>
    </div>
  );
};

export default NeonInput;