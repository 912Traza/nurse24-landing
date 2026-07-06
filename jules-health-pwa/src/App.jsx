import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Award, GraduationCap, ShieldCheck } from 'lucide-react';
import Button3D from './components/Button3D';
import EscudoAmericas from './components/EscudoAmericas';
import GeofencingOverlay from './components/GeofencingOverlay';

const RoleCard = ({ title, description, icon: Icon, color }) => {
  const MotionDiv = motion.div;
  return (
    <MotionDiv
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-jules-dark/50 p-6 rounded-3xl shadow-xl border border-jules-purple/10 flex flex-col items-center text-center gap-4"
    >
      <div className={`p-4 rounded-2xl ${color} bg-opacity-20`}>
        {React.createElement(Icon, { size: 32, className: color.replace('bg-', 'text-') })}
      </div>
      <div>
        <h3 className="text-lg font-bold text-jules-dark dark:text-white">{title}</h3>
        <p className="text-sm opacity-60 mt-1">{description}</p>
      </div>
      <Button3D color={color} className="w-full text-xs">Ingresar Portal</Button3D>
    </MotionDiv>
  );
};

function App() {
  return (
    <GeofencingOverlay>
      <div className="min-h-screen bg-jules-light dark:bg-jules-dark p-4 md:p-8">
        <header className="max-w-4xl mx-auto text-center mb-12">
          <EscudoAmericas />
          <h1 className="text-4xl md:text-6xl font-black mt-6 bg-gradient-to-r from-jules-purple to-jules-accent bg-clip-text text-transparent">
            JULES HEALTH
          </h1>
          <p className="text-jules-dark/60 dark:text-white/60 max-w-lg mx-auto mt-4">
            Plataforma de gestión de enfermería geofuncional bajo normativas del <b>Escudo de las Américas</b>.
          </p>
        </header>

        <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <RoleCard
            title="Auxiliar de Enfermería"
            description="Personal de apoyo certificado bajo normativa laboral vigente."
            icon={UserCheck}
            color="bg-blue-500"
          />
          <RoleCard
            title="Enfermeros Profesionales"
            description="Técnicos y profesionales con matrícula habilitante nacional."
            icon={Award}
            color="bg-jules-purple"
          />
          <RoleCard
            title="Licenciados en Enfermería"
            description="Grado académico superior para gestión y liderazgo clínico."
            icon={GraduationCap}
            color="bg-indigo-600"
          />
        </main>

        <footer className="max-w-2xl mx-auto mt-16 p-6 rounded-3xl bg-jules-purple/5 border border-jules-purple/20">
          <div className="flex items-center gap-3 text-jules-purple mb-3">
            <ShieldCheck size={24} />
            <span className="font-bold uppercase tracking-widest text-sm">Garantía Legal</span>
          </div>
          <p className="text-xs text-jules-dark/70 dark:text-white/70 leading-relaxed">
            Esta plataforma cumple al <b>100% con la Ley de Ejercicio de Enfermería</b> y las normativas laborales de economía de plataformas de cada país asociado al <b>Escudo de las Américas</b>. Se garantiza la protección de datos y el respeto a las incumbencias profesionales específicas de cada nivel.
          </p>
        </footer>
      </div>
    </GeofencingOverlay>
  );
}

export default App;
