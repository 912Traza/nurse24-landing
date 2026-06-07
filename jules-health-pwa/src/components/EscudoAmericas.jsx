import React from 'react';
import { Shield, Globe } from 'lucide-react';

const EscudoAmericas = () => {
  return (
    <div
      className="relative w-32 h-32 mx-auto flex items-center justify-center bg-jules-purple/10 rounded-full border-2 border-jules-purple/30"
    >
      <Shield size={64} className="text-jules-purple absolute opacity-20" />
      <Globe size={48} className="text-jules-purple" />
      <div
        className="absolute w-full h-full border-t-2 border-jules-purple rounded-full animate-spin [animation-duration:20s]"
      />
      <div className="absolute -bottom-2 bg-jules-purple text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">
        Escudo de las Américas
      </div>
    </div>
  );
};

export default EscudoAmericas;
