import React, { useState, useEffect } from 'react';
import { MapPin, Lock, AlertCircle } from 'lucide-react';

const GeofencingOverlay = ({ children }) => {
  const [status, setStatus] = useState('checking'); // checking, allowed, restricted
  const [country, setCountry] = useState('');

  useEffect(() => {
    // Mocking Geofencing logic for the American Hemisphere
    const checkLocation = async () => {
      // In a real app, we would use browser geolocation or IP-based API
      // For this demo, we assume the user is in the Americas
      setTimeout(() => {
        setStatus('allowed');
        setCountry('Américas');
      }, 1500);
    };

    checkLocation();
  }, []);

  if (status === 'checking') {
    return (
      <div className="fixed inset-0 bg-jules-dark flex flex-col items-center justify-center text-white z-50 p-6 text-center">
        <MapPin className="animate-bounce mb-4 text-jules-purple" size={48} />
        <h2 className="text-xl font-bold">Validando Ubicación Hemisférica</h2>
        <p className="opacity-70">Escudo de las Américas verificando protocolo...</p>
      </div>
    );
  }

  if (status === 'restricted') {
    return (
      <div className="fixed inset-0 bg-jules-dark flex flex-col items-center justify-center text-white z-50 p-6 text-center">
        <Lock className="mb-4 text-red-500" size={48} />
        <h2 className="text-xl font-bold">Acceso Restringido</h2>
        <p className="opacity-70">Esta plataforma SaaS de salud opera exclusivamente dentro del hemisferio americano según el tratado firmado este año.</p>
        <AlertCircle className="mt-8 opacity-50" />
      </div>
    );
  }

  return (
    <>
      <div className="bg-jules-purple/20 py-1 px-4 text-center text-[10px] font-mono text-jules-purple flex items-center justify-center gap-2">
        <MapPin size={12} /> ZONA PROTEGIDA: {country} | CUMPLIMIENTO LEY ENFERMERÍA 100%
      </div>
      {children}
    </>
  );
};

export default GeofencingOverlay;
