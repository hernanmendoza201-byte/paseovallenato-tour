import { useState } from 'react';
import { PackageCard } from '../components/PackageCard';
import { FilterCategory } from '../components/FilterCategory';
import { packages } from '../data/packages';
import { MapPin } from 'lucide-react';
import heroImg from 'figma:asset/41a4ef6d9530b4f1189d322dbc2fd7d188950185.png';

export const Home = () => {
  const [activeGroup, setActiveGroup] = useState<'clasico' | 'extras'>('clasico');
  const [activeCategory, setActiveCategory] = useState('Todos');

  const groupPackages = packages.filter(pkg => pkg.group === activeGroup);

  // Extract unique cities for the active group
  const cities = Array.from(new Set(groupPackages.map(pkg => pkg.city))).sort();

  const filteredPackages = activeCategory === 'Todos' 
    ? groupPackages 
    : groupPackages.filter(pkg => pkg.city === activeCategory);

  const handleGroupChange = (group: 'clasico' | 'extras') => {
    setActiveGroup(group);
    setActiveCategory('Todos');
  };

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 min-h-screen pb-20">
      
      {/* Hero Section */}
      <div className="relative bg-teal-900 text-white overflow-hidden rounded-b-[3rem] shadow-xl mb-12">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-overlay" style={{ backgroundImage: `url(${heroImg})` }}></div>
        <div className="container mx-auto px-6 py-24 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Portafolio <span style={{ color: '#aac24d' }}>Turístico</span>
          </h1>
          <p className="text-xl md:text-2xl font-light text-teal-100 max-w-2xl mx-auto leading-relaxed">
            Nuestros destinos exclusivos.
            <br />
            Naturaleza, etnia, cultura y folclor.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Group Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white rounded-2xl shadow-md p-1.5 border border-teal-100">
            <button
              onClick={() => handleGroupChange('clasico')}
              className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeGroup === 'clasico'
                  ? 'bg-cyan-600 text-white shadow-md'
                  : 'text-teal-700 hover:bg-teal-50'
              }`}
            >
              Principales
            </button>
            <button
              onClick={() => handleGroupChange('extras')}
              className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeGroup === 'extras'
                  ? 'bg-cyan-600 text-white shadow-md'
                  : 'text-teal-700 hover:bg-teal-50'
              }`}
            >
              Servicios Extra
            </button>
          </div>
        </div>

        <div className="mb-12">
          <div className="flex items-center justify-center gap-2 mb-6 text-teal-800">
            <MapPin className="text-cyan-600" />
            <span className="font-semibold uppercase tracking-wider text-sm">Explorar por destino</span>
          </div>
          <FilterCategory 
            categories={cities} 
            activeCategory={activeCategory} 
            onSelectCategory={setActiveCategory} 
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        {filteredPackages.length === 0 && (
          <div className="text-center py-20 text-teal-800">
            <p className="text-xl">No se encontraron destinos en esta categoría.</p>
            <button 
              onClick={() => setActiveCategory('Todos')}
              className="mt-4 text-cyan-600 hover:text-cyan-800 underline font-medium"
            >
              Ver todos los destinos
            </button>
          </div>
        )}
      </div>
    </div>
  );
};