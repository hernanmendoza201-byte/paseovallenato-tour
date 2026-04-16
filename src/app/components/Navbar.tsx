import { Link } from 'react-router';
import { Compass } from 'lucide-react';
import logoImg from 'figma:asset/0fbd82aa904353a0b81334c5fe6d190705de8377.png';

export const Navbar = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src={logoImg} 
            alt="Colombia Travel Logo" 
            className="h-12 w-auto object-contain transform group-hover:rotate-12 transition-transform drop-shadow-md"
          />
          <div className="flex flex-col">
            <span translate="no" className="text-2xl font-bold text-teal-900 leading-none">
              PaseoVallenato <span style={{ color: '#aac24d' }}>Tour</span>
            </span>
            <span translate="no" className="text-xs text-teal-500 font-medium tracking-widest uppercase mt-0.5">
              Agencia de Turismo
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
};