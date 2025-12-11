import React, { useEffect } from 'react';
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

interface NeonToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
}

const NeonToast: React.FC<NeonToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const styles = {
    success: {
      border: 'border-neon-cyan',
      bg: 'shadow-[0_0_20px_rgba(0,243,255,0.2)]',
      icon: <CheckCircle className="text-neon-cyan" size={24} />,
      title: 'text-neon-cyan'
    },
    error: {
      border: 'border-red-500',
      bg: 'shadow-[0_0_20px_rgba(239,68,68,0.2)]',
      icon: <AlertCircle className="text-red-500" size={24} />,
      title: 'text-red-500'
    },
    info: {
      border: 'border-neon-purple',
      bg: 'shadow-[0_0_20px_rgba(188,19,254,0.2)]',
      icon: <Info className="text-neon-purple" size={24} />,
      title: 'text-neon-purple'
    }
  };

  const style = styles[type];

  return (
    <div className={`
      flex items-start gap-3 p-4 rounded-lg bg-[#050510]/90 backdrop-blur-md border-l-4 
      ${style.border} ${style.bg} border-t border-r border-b border-white/10
      animate-[slideIn_0.5s_ease-out] transition-all duration-300 min-w-[300px]
    `}>
      <div className="flex-shrink-0 mt-0.5">
        {style.icon}
      </div>
      <div className="flex-1 mr-2">
        <h4 className={`font-orbitron text-sm font-bold tracking-wider mb-1 ${style.title}`}>
          {type.toUpperCase()}
        </h4>
        <p className="font-rajdhani text-gray-300 text-sm leading-tight">
          {message}
        </p>
      </div>
      <button 
        onClick={onClose}
        className="text-gray-500 hover:text-white transition-colors"
      >
        <X size={18} />
      </button>
      
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default NeonToast;
