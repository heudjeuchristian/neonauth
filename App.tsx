import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Github, Chrome, Key, Loader2 } from 'lucide-react';
import ParticleBackground from './components/ParticleBackground';
import NeonInput from './components/NeonInput';
import TermsModal from './components/TermsModal';
import PasswordStrength from './components/PasswordStrength';
import NeonToast, { ToastType } from './components/NeonToast';
import TiltContainer from './components/TiltContainer';
import GlitchText from './components/GlitchText';

interface ToastData {
  id: number;
  message: string;
  type: ToastType;
}

const App: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [termsTab, setTermsTab] = useState<'terms' | 'privacy'>('terms');
  const [isLoading, setIsLoading] = useState(false);
  
  // Toast State
  const [toasts, setToasts] = useState<ToastData[]>([]);

  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const addToast = (message: string, type: ToastType) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const toggleMode = () => {
    if (isLoading) return;
    setIsSignUp(!isSignUp);
    // Reset fields and errors on toggle
    setName('');
    setEmail('');
    setPassword('');
    setErrors({});
  };

  const openTerms = (tab: 'terms' | 'privacy') => {
    setTermsTab(tab);
    setShowTerms(true);
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (isSignUp && !name.trim()) {
      newErrors.name = 'Identity required';
    }
    
    if (!email.trim()) {
      newErrors.email = 'Neural address required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Invalid neural format';
    }
    
    if (!password) {
      newErrors.password = 'Access key required';
    } else if (isSignUp && password.length < 6) {
      newErrors.password = 'Key strength critical';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    
    if (!validateForm()) {
      addToast('Validation failed. Check your inputs.', 'error');
      return;
    }

    setIsLoading(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      
      // Random chance of failure for demonstration
      if (Math.random() > 0.8) {
        addToast('Connection blocked by firewall. Try again.', 'error');
      } else {
        const action = isSignUp ? 'Identity Created' : 'Access Granted';
        addToast(`${action}. Welcome to the Grid.`, 'success');
        console.log('Submitted:', { isSignUp, name, email, password });
      }
    }, 2000);
  };

  return (
    <div className="relative min-h-screen flex flex-col md:flex-row items-start md:items-center justify-center p-4 overflow-y-auto overflow-x-hidden">
      <ParticleBackground />

      <TiltContainer className="w-full max-w-[1000px] my-8 md:my-0">
        <div className="relative w-full min-h-[600px] bg-black/30 backdrop-blur-md rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden border border-white/10 flex flex-col md:flex-row z-10">
          
          {/* Animated Overlay / Side Panel */}
          <div 
            className={`
              absolute top-0 left-0 h-full w-full md:w-1/2 transition-transform duration-700 ease-in-out z-20
              hidden md:flex flex-col items-center justify-center p-12 text-center
              bg-gradient-to-br from-neon-purple/90 to-blue-900/90 backdrop-blur-xl
              ${isSignUp ? 'translate-x-0 rounded-l-2xl rounded-r-none' : 'translate-x-full rounded-r-2xl rounded-l-none'}
            `}
          >
            <div className="relative z-10">
              <GlitchText 
                text={isSignUp ? 'Welcome Back' : 'Join the Grid'} 
                as="h2" 
                className="text-4xl font-bold font-orbitron tracking-widest uppercase mb-6"
                color="white"
              />
              <p className="text-blue-100 mb-8 font-rajdhani text-lg leading-relaxed">
                {isSignUp 
                  ? 'Access your neural link. Reconnect with the network and resume your journey.' 
                  : 'Initialize your digital identity. Enter the futuristic realm of limitless possibilities.'}
              </p>
              <button
                onClick={toggleMode}
                disabled={isLoading}
                type="button"
                className="px-8 py-3 rounded-full border-2 border-white text-white font-orbitron font-bold uppercase tracking-widest hover:bg-white hover:text-neon-purple transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.6)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </div>

            {/* Decorative futuristic circles behind overlay content */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border border-white/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          </div>

          {/* Mobile Toggle (Visible only on small screens) */}
          <div className="md:hidden w-full p-6 flex justify-center bg-black/60 border-b border-white/10 order-first relative z-30 backdrop-blur-md">
             <button 
               onClick={toggleMode}
               disabled={isLoading}
               type="button"
               className="text-neon-cyan font-orbitron text-sm uppercase tracking-widest hover:text-white transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer p-2"
             >
               {isSignUp ? 'Already have an account? Sign In' : 'Need an account? Sign Up'}
             </button>
          </div>

          {/* Sign In Form Container (Left Side) */}
          <div className={`
            w-full md:w-1/2 h-full flex flex-col justify-center p-8 md:p-12 md:transition-all md:duration-700
            ${isSignUp ? 'hidden md:flex md:opacity-0 md:pointer-events-none' : 'flex opacity-100 pointer-events-auto'}
          `}>
            <div className="max-w-md mx-auto w-full">
              <GlitchText 
                text="Sign In" 
                as="h1" 
                className="text-4xl font-bold mb-2 font-orbitron"
                color="cyan"
              />
              <p className="text-gray-400 mb-8 font-rajdhani">Authenticate using your digital credentials.</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <NeonInput 
                  id="signin-email" 
                  type="text" 
                  label="Email Address" 
                  placeholder="cyberpunk@net.com"
                  icon={<Mail size={18} />}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({...errors, email: ''});
                  }}
                  error={errors.email}
                />
                <NeonInput 
                  id="signin-password" 
                  type="password" 
                  label="Password" 
                  placeholder="••••••••"
                  icon={<Lock size={18} />}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({...errors, password: ''});
                  }}
                  error={errors.password}
                />
                
                <div className="flex items-center justify-between text-sm text-gray-400 font-rajdhani">
                  <label className="flex items-center cursor-pointer hover:text-neon-cyan transition-colors">
                    <input type="checkbox" className="mr-2 accent-neon-cyan" />
                    Remember device
                  </label>
                  <a href="#" className="hover:text-neon-cyan transition-colors">Lost key?</a>
                </div>

                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-neon-cyan to-blue-600 text-black font-orbitron font-bold py-3 px-4 rounded-lg mt-6 hover:from-white hover:to-cyan-200 transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0.4)] hover:shadow-[0_0_30px_rgba(0,243,255,0.6)] flex items-center justify-center group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={20} />
                      DECRYPTING...
                    </>
                  ) : (
                    <>
                      INITIATE SESSION
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8">
                <div className="relative flex py-5 items-center">
                  <div className="flex-grow border-t border-gray-700"></div>
                  <span className="flex-shrink-0 mx-4 text-gray-500 text-xs uppercase font-orbitron">Or connect with</span>
                  <div className="flex-grow border-t border-gray-700"></div>
                </div>
                <div className="flex justify-center gap-4">
                  <SocialButton icon={<Github size={20} />} />
                  <SocialButton icon={<Chrome size={20} />} />
                  <SocialButton icon={<Key size={20} />} />
                </div>
              </div>
            </div>
          </div>

          {/* Sign Up Form Container (Right Side) */}
          <div className={`
            w-full md:w-1/2 h-full flex flex-col justify-center p-8 md:p-12 md:transition-all md:duration-700
            ${isSignUp ? 'flex opacity-100 pointer-events-auto' : 'hidden md:flex md:opacity-0 md:pointer-events-none'}
          `}>
            <div className="max-w-md mx-auto w-full">
              <GlitchText 
                text="Sign Up" 
                as="h1" 
                className="text-4xl font-bold mb-2 font-orbitron"
                color="purple"
              />
              <p className="text-gray-400 mb-8 font-rajdhani">Create your new neural identity.</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <NeonInput 
                  id="signup-name" 
                  type="text" 
                  label="Full Name" 
                  placeholder="John Doe"
                  icon={<User size={18} />}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({...errors, name: ''});
                  }}
                  error={errors.name}
                />
                <NeonInput 
                  id="signup-email" 
                  type="text" 
                  label="Email Address" 
                  placeholder="cyberpunk@net.com"
                  icon={<Mail size={18} />}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({...errors, email: ''});
                  }}
                  error={errors.email}
                />
                <div>
                  <NeonInput 
                    id="signup-password" 
                    type="password" 
                    label="Password" 
                    placeholder="••••••••"
                    icon={<Lock size={18} />}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({...errors, password: ''});
                    }}
                    error={errors.password}
                  />
                  <PasswordStrength password={password} />
                </div>
                
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-neon-purple to-pink-600 text-white font-orbitron font-bold py-3 px-4 rounded-lg mt-6 hover:from-white hover:to-pink-200 hover:text-neon-purple transition-all duration-300 shadow-[0_0_20px_rgba(188,19,254,0.4)] hover:shadow-[0_0_30px_rgba(188,19,254,0.6)] flex items-center justify-center group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                   {isLoading ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={20} />
                      INITIALIZING...
                    </>
                  ) : (
                    <>
                      CREATE IDENTITY
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                    </>
                  )}
                </button>
              </form>
              
              <div className="mt-8 text-center text-gray-500 text-xs font-rajdhani">
                By registering, you agree to the{' '}
                <button 
                  type="button"
                  onClick={() => openTerms('terms')}
                  className="text-neon-purple hover:underline bg-transparent border-none cursor-pointer p-0 inline focus:outline-none"
                >
                  Protocol Terms
                </button>
                {' '}and{' '}
                <button 
                  type="button"
                  onClick={() => openTerms('privacy')}
                  className="text-neon-purple hover:underline bg-transparent border-none cursor-pointer p-0 inline focus:outline-none"
                >
                  Data Policy
                </button>
                .
              </div>
            </div>
          </div>

        </div>
      </TiltContainer>
      
      {/* Toast Container */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map(toast => (
          <div key={toast.id} className="pointer-events-auto">
            <NeonToast 
              message={toast.message} 
              type={toast.type} 
              onClose={() => removeToast(toast.id)} 
            />
          </div>
        ))}
      </div>
      
      {/* Decorative floating elements */}
      <div className="absolute bottom-10 right-10 w-24 h-24 border-b-4 border-r-4 border-neon-cyan/30 rounded-br-3xl animate-pulse-slow hidden md:block" />
      <div className="absolute top-10 left-10 w-24 h-24 border-t-4 border-l-4 border-neon-purple/30 rounded-tl-3xl animate-pulse-slow hidden md:block" />

      {/* Modals */}
      {showTerms && <TermsModal onClose={() => setShowTerms(false)} initialTab={termsTab} />}

    </div>
  );
};

const SocialButton: React.FC<{ icon: React.ReactNode }> = ({ icon }) => (
  <button 
    className="p-3 rounded-full bg-black/40 border border-gray-700 text-gray-400 hover:text-white hover:border-white hover:bg-white/10 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
  >
    {icon}
  </button>
);

export default App;