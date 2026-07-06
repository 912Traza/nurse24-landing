import { motion } from 'framer-motion';

const Button3D = ({ children, onClick, className = "", color = "bg-jules-purple" }) => {
  const MotionButton = motion.button;
  return (
    <MotionButton
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95, y: 4 }}
      onClick={onClick}
      className={`
        ${className}
        ${color}
        relative px-8 py-4 rounded-2xl font-bold text-white
        shadow-[0_8px_0_0_rgba(0,0,0,0.2)]
        active:shadow-[0_2px_0_0_rgba(0,0,0,0.2)]
        active:translate-y-1
        transition-all duration-75
        border-b-4 border-black/20
        flex items-center justify-center gap-2
      `}
    >
      {children}
    </MotionButton>
  );
};

export default Button3D;
