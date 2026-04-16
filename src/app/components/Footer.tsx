import { Facebook, Instagram, Mail, Globe, Phone, Smartphone, MessageCircle } from 'lucide-react';
import logoNegociosVerdes from '../../imports/LOGO_NEGOCIOS_VERDES.png';
import logoProcolombia from '../../imports/LOGO_PROCOLOMBIA.png';
import logoAcotur from '../../imports/LOGO_ACOTUR.png';
import logoMagiaVallenata from '../../imports/LOGO_MAGIA_VALLENATA.png';
import logoAsoguias from '../../imports/asoguias-cesar-letras-blancas.png';
import logoPartner from '../../imports/472940688_908735768072711_933630347763246111_n.jpg';

export const Footer = () => {
  return (
    <footer className="bg-teal-900 text-teal-50 py-12 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <h3 translate="no" className="text-xl font-bold text-cyan-400">PaseoVallenato Tour</h3>
            <p className="text-teal-100 text-sm leading-relaxed">
              PaseoVallenato Tour es una empresa turística que ofrece experiencias extraordinarias y significativas en destinos únicos del Caribe colombiano, especialmente en los departamentos de Cesar, La Guajira, El Magdalena y Mompox.
            </p>
            <div className="inline-block bg-teal-800 px-3 py-1 rounded-full text-xs font-semibold text-cyan-300 border border-teal-700">
              RNT 55704
            </div>
          </div>

          {/* Contact Info - Column 1 */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4">Contáctanos</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-teal-100 hover:text-cyan-300 transition-colors">
                <MessageCircle size={18} className="text-green-400" />
                <span>(57) 320 5263188</span>
              </div>
              <div className="flex items-center gap-3 text-teal-100 hover:text-cyan-300 transition-colors">
                <Smartphone size={18} className="text-cyan-400" />
                <span>(57) 313 5719025</span>
              </div>
              <div className="flex items-center gap-3 text-teal-100 hover:text-cyan-300 transition-colors">
                <Mail size={18} className="text-cyan-400" />
                <a href="mailto:reservas@paseovallenato.com">reservas@paseovallenato.com</a>
              </div>
              <div className="flex items-center gap-3 text-teal-100 hover:text-cyan-300 transition-colors">
                <Mail size={18} className="text-cyan-400" />
                <a href="mailto:gerencia@paseovallenato.com">gerencia@paseovallenato.com</a>
              </div>
            </div>
          </div>

          {/* Social & Web - Column 2 */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4">Síguenos</h3>
            <div className="space-y-3">
              <a href="https://www.facebook.com/PaseoVallenatoTour/" className="flex items-center gap-3 text-teal-100 hover:text-cyan-300 transition-colors group">
                <Facebook size={18} className="text-blue-400 group-hover:text-blue-300" />
                <span>paseovallenatotour</span>
              </a>
              <a href="https://www.instagram.com/PaseoVallenatoTour/" className="flex items-center gap-3 text-teal-100 hover:text-cyan-300 transition-colors group">
                <Instagram size={18} className="text-pink-400 group-hover:text-pink-300" />
                <span>paseovallenatotour</span>
              </a>
              <a href="https://paseovallenato.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-teal-100 hover:text-cyan-300 transition-colors group">
                <Globe size={18} className="text-cyan-400 group-hover:text-cyan-300" />
                <span>paseovallenato.com</span>
              </a>
            </div>
          </div>

        </div>

        {/* Partners Carousel */}
        <div className="border-t border-teal-800 mt-10 pt-8 mb-8 overflow-hidden">
          <div className="relative">
            <div className="flex animate-scroll-logos gap-12 items-center w-max">
              {[logoNegociosVerdes, logoProcolombia, logoAcotur, logoMagiaVallenata, logoAsoguias, logoPartner,
                logoNegociosVerdes, logoProcolombia, logoAcotur, logoMagiaVallenata, logoAsoguias, logoPartner].map((logo, idx) => (
                <img key={idx} src={logo} alt="Partner" className="h-14 md:h-16 object-contain opacity-70 hover:opacity-100 transition-opacity shrink-0" />
              ))}
            </div>
          </div>
          <style>{`
            @keyframes scroll-logos {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-scroll-logos {
              animation: scroll-logos 20s linear infinite;
            }
            .animate-scroll-logos:hover {
              animation-play-state: paused;
            }
          `}</style>
        </div>

        <div className="border-t border-teal-800 pt-6 text-center text-teal-400 text-sm space-y-2">
          <p translate="no">&copy; {new Date().getFullYear()} PaseoVallenato Tour. Todos los derechos reservados.</p>
          <p className="text-teal-500/70 text-xs">
            Algunas imágenes por{' '}
            <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-cyan-400 transition-colors">
              Unsplash
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};