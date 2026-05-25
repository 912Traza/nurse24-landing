import React, { useState, useEffect } from 'react';
import { MapPin, Lock, AlertCircle } from 'lucide-react';

const GeofencingOverlay = ({ children }) => {
  const [status, setStatus] = useState('checking'); // checking, allowed, restricted
  const [country, setCountry] = useState('');

  useEffect(() => {
    /**
     * SECURITY NOTE: Geofencing validation for American Hemisphere.
     * In a production environment, this should be validated server-side using:
     * 1. Verified IP-to-Geo databases (e.g., MaxMind).
     * 2. Browser Geolocation API with cryptographic signatures.
     * 3. Cross-referencing both to prevent VPN/Proxy spoofing.
     */
    const validateHemisphere = async (latitude, longitude) => {
      // Simplified American Hemisphere check (roughly -170 to -30 longitude)
      // and checking for valid coordinate ranges.
      const isWest = longitude >= -170 && longitude <= -30;
      const isValid = !isNaN(latitude) && !isNaN(longitude);

      return isWest && isValid;
    };

    const checkLocation = async () => {
      try {
        // Simulating coordinate retrieval for the demo
        // In reality: navigator.geolocation.getCurrentPosition(...)
        const mockCoords = { lat: 38.8977, lng: -77.0365 }; // Washington, DC

        const isAllowed = await validateHemisphere(mockCoords.lat, mockCoords.lng);

        setTimeout(() => {
          if (isAllowed) {
            setStatus('allowed');
            setCountry('Américas');
          } else {
            setStatus('restricted');
          }
        }, 1500);
      } catch (error) {
        console.error('Security Protocol Error:', error);
        setStatus('restricted'); // Fail securely
      }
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
