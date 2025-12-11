import React, { useState } from 'react';
import { X, Shield, CheckCircle } from 'lucide-react';

interface TermsModalProps {
  onClose: () => void;
  initialTab?: 'terms' | 'privacy';
}

const TermsModal: React.FC<TermsModalProps> = ({ onClose, initialTab = 'terms' }) => {
  const [activeTab, setActiveTab] = useState<'terms' | 'privacy'>(initialTab);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-[fade-in_0.2s_ease-out]">
      <div className="relative w-full max-w-2xl max-h-[80vh] bg-[#0a0a1a]/95 border border-neon-cyan/30 rounded-lg shadow-[0_0_50px_rgba(0,243,255,0.15)] flex flex-col overflow-hidden animate-[float_6s_ease-in-out_infinite]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-3">
            <Shield className="text-neon-cyan" size={24} />
            <h2 className="text-2xl font-orbitron font-bold text-white tracking-widest">LEGAL PROTOCOLS</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10">
          <button 
            onClick={() => setActiveTab('terms')}
            className={`flex-1 py-4 font-orbitron text-sm tracking-wider transition-colors border-b-2 ${activeTab === 'terms' ? 'bg-neon-cyan/5 text-neon-cyan border-neon-cyan' : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            PROTOCOL TERMS
          </button>
          <button 
            onClick={() => setActiveTab('privacy')}
            className={`flex-1 py-4 font-orbitron text-sm tracking-wider transition-colors border-b-2 ${activeTab === 'privacy' ? 'bg-neon-pink/5 text-neon-pink border-neon-pink' : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            DATA POLICY
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 text-gray-300 font-rajdhani leading-relaxed scrollbar-thin scrollbar-thumb-neon-cyan scrollbar-track-black">
          {activeTab === 'terms' ? (
            <div className="space-y-6 animate-[fade-in_0.3s_ease-out]">
              <div>
                <h3 className="text-lg text-white font-orbitron mb-2 text-neon-cyan">1. Neural Link Access</h3>
                <p>By accessing the NeonAuth network ("The Grid"), you agree to maintain a stable neural connection. Fluctuations in bandwidth or cognitive dissonance during data transfer are not the responsibility of the administration. Users must ensure their cerebral implants are updated to firmware v9.0 or higher.</p>
              </div>
              
              <div>
                <h3 className="text-lg text-white font-orbitron mb-2 text-neon-cyan">2. Identity Verification</h3>
                <p>Users must provide valid biometric hash signatures. Synthetic identities, cloned consciousness uploads, or deep-fake avatars are strictly prohibited under Intergalactic Law 404. Any attempt to spoof DNA sequences will result in immediate permanent banishment to the Void.</p>
              </div>
              
              <div>
                <h3 className="text-lg text-white font-orbitron mb-2 text-neon-cyan">3. Code of Conduct</h3>
                <p>Malicious hacking, packet sniffing, or injection of unauthorized daemons into the shared cyberspace will result in immediate termination of your digital avatar. Be respectful to other sentient entities, including AI assistants.</p>
              </div>

              <div>
                <h3 className="text-lg text-white font-orbitron mb-2 text-neon-cyan">4. Liability Limitation</h3>
                <p>NeonAuth is not liable for any loss of memory, personality fragmentation, or accidental uploading of consciousness into a toaster during server maintenance windows.</p>
              </div>
            </div>
          ) : (
             <div className="space-y-6 animate-[fade-in_0.3s_ease-out]">
              <div>
                <h3 className="text-lg text-white font-orbitron mb-2 text-neon-pink">1. Data Harvesting</h3>
                <p>We collect telemetry data including but not limited to: keystroke dynamics, retinal scan patterns, and ambient background radiation levels. This data is used solely to optimize the user experience and calibrate the reality simulation engine.</p>
              </div>
              
              <div>
                <h3 className="text-lg text-white font-orbitron mb-2 text-neon-pink">2. Encryption Standards</h3>
                <p>Your password is hashed using quantum-resistant algorithms (AES-4096-GCM). We employ a localized black-hole firewall to prevent external intrusions. However, we cannot guarantee safety against Level 5 AI incursions or cosmic ray bit-flips.</p>
              </div>
              
              <div>
                <h3 className="text-lg text-white font-orbitron mb-2 text-neon-pink">3. Third-Party Sharing</h3>
                <p>We do not sell your data to mega-corporations, unless they ask nicely or possess a higher clearance level than our security protocols can withstand. Your biometric data remains your property, mostly.</p>
              </div>

              <div>
                <h3 className="text-lg text-white font-orbitron mb-2 text-neon-pink">4. Cookie Policy</h3>
                <p>We use digital cookies to track session state. We also use physical cookies to feed our server hamsters. By using this site, you acknowledge the existence of both.</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10 bg-black/40 flex justify-end">
          <button 
            onClick={onClose}
            className="flex items-center gap-2 bg-white/5 hover:bg-neon-cyan/20 text-white px-8 py-3 rounded font-orbitron text-sm tracking-wider transition-all border border-white/20 hover:border-neon-cyan hover:shadow-[0_0_15px_rgba(0,243,255,0.3)]"
          >
            <CheckCircle size={16} />
            ACKNOWLEDGE
          </button>
        </div>

        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-neon-cyan/50 rounded-tl-lg pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-neon-pink/50 rounded-br-lg pointer-events-none" />
      </div>
    </div>
  );
};

export default TermsModal;
