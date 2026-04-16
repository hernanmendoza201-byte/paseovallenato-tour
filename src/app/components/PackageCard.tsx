import { Link } from 'react-router';
import { MapPin, ArrowRight } from 'lucide-react';
import { Package } from '../data/packages';
import { useState } from 'react';

interface PackageCardProps {
  pkg: Package;
}

export const PackageCard = ({ pkg }: PackageCardProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
      <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-teal-100">
        <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => setLightboxOpen(true)}>
          <img 
            src={pkg.image} 
            alt={pkg.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
            <MapPin size={14} className="text-teal-600" />
            <span translate="no" className="text-xs font-semibold text-teal-800 uppercase tracking-wide">
              {pkg.city}
            </span>
          </div>
        </div>
        
        <div className="p-6 flex flex-col flex-grow">
          <h3 translate="no" className="text-xl font-bold text-teal-900 mb-2 group-hover:text-cyan-600 transition-colors">
            {pkg.title}
          </h3>
          
          <p className="text-teal-600/80 text-sm line-clamp-3 mb-6 flex-grow">
            {pkg.description}
          </p>

          {pkg.seasonalNote && (
            <p className="text-teal-600/70 text-xs italic mb-4">
              *Disponibilidad estacional. Consulte antes de programar su visita.
            </p>
          )}
          
          <Link 
            to={`/package/${pkg.id}`}
            className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2 group/btn"
          >
            Ver Destino
            <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={() => setLightboxOpen(false)}
        >
          {/* Blurred background image */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${pkg.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(30px) brightness(0.4)',
            }}
          />
          {/* Close button */}
          <button
            className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full p-2 transition-colors"
            onClick={(e) => { e.stopPropagation(); setLightboxOpen(false); }}
            aria-label="Cerrar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          {/* Image */}
          <img
            src={pkg.image}
            alt={pkg.title}
            className="relative z-[1] max-w-[80%] max-h-[80vh] object-contain rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};