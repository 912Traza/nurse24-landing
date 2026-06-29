import React from 'react';
import { Shield, Globe } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const EscudoAmericas = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative w-32 h-32 mx-auto flex items-center justify-center bg-jules-purple/10 rounded-full border-2 border-jules-purple/30"
    >
      <Shield size={64} className="text-jules-purple absolute opacity-20" />
      <Globe size={48} className="text-jules-purple" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute w-full h-full border-t-2 border-jules-purple rounded-full"
      />
      <div className="absolute -bottom-2 bg-jules-purple text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">
        Escudo de las Américas
      </div>
    </motion.div>
  );
};

export default EscudoAmericas;
