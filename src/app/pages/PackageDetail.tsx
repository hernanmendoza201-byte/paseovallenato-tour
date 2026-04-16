import { useParams, useNavigate, Link } from 'react-router';
import { ArrowLeft, MapPin, Calendar, Star, Check, DollarSign, Users, ShieldCheck, Map, Clock, PlusCircle, FileText, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { useEffect, useState, useRef, useCallback } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { packages } from '../data/packages';

// Helper function to render text with bold markdown
const renderTextWithBold = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};

const WhatsAppLink = () => (
  <a
    href="https://api.whatsapp.com/send?phone=573205263188&text=Hola%2C%20me%20gustar%C3%ADa%20tener%20mas%20informaci%C3%B3n%0AHi%2C%20i%20would%20like%20to%20get%20more%20information&fbclid=PAT01DUAQJqwVleHRuA2FlbQIxMABzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAacaz_pOJ2CBxr5o6e-OWBZGI984CW0UKq1s7cvCw3rFfK73JnwiiKQK89SYlw_aem_S6LTJo32CAc3Ec4oCqDGJQ"
    target="_blank"
    rel="noopener noreferrer"
    className="block w-full bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-cyan-900/50 transition-all duration-300 transform hover:-translate-y-1 text-lg mt-4 text-center"
  >
    Reservar Ahora
  </a>
);

const PoliciesCard = () => (
  <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
    <h2 className="text-2xl font-bold text-teal-900 mb-6 flex items-center gap-3">
      <div className="p-2 bg-teal-100 rounded-lg text-teal-600">
        <FileText size={24} />
      </div>
      Políticas y Condiciones Generales
    </h2>
    <div className="text-gray-600 leading-relaxed text-sm space-y-4">
      <ul className="list-disc pl-5 space-y-2">
        <li>Tarifas preferenciales Netas, solo para agencias, No aplican para festival vallenato.</li>
        <li>Las tarifas son netas antes de impuestos, somos régimen simplificado.</li>
        <li>Recogidas: hora 5:00 a.m. – 5:00 p.m.</li>
        <li>Traductor inglés tiene valor adicional.</li>
        <li>Forma de pago: Contado.</li>
        <li>Forma de pago servicio: de contado o 70% anticipado y el 30% hasta cinco días hábiles previo a la prestación del servicio.</li>
      </ul>
      
      <h3 className="text-teal-800 font-bold mt-4">Políticas de Pago para Niños</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li>Tarifa Niños: de 0 a 5, en brazo de sus padres sólo se cobra tarjeta asistencia al viajero Valor $10.000.</li>
        <li>Tarifa Niños: De 6 a 10 años, descuento del 12%, sobre la tarifa adulto.</li>
        <li>Tarifa Niños: De 11 años, en adelante tarifa plena de adulto.</li>
      </ul>

      <p className="mt-4"><span className="font-semibold">No incluye:</span> servicios no especificados en los planes.</p>
      <p><span className="font-semibold">Vigencia de las tarifas:</span> agosto del 2026.</p>
      
      <p className="mt-6 text-xs text-gray-400 italic">
        NOTA: Todos los formatos y conceptos turísticos de Paseovallenato Tour son propiedad y de uso exclusivo de Paseovallenato Tour, cualquier imitación de nuestros formatos turísticos por terceros, no reflejan los verdaderos conceptos y formatos de Paseovallenato Tour.
      </p>
    </div>
  </div>
);

const PricingSidebar = ({ children }: { children: React.ReactNode }) => (
  <div className="sticky top-24 bg-teal-900 text-white p-8 rounded-[2.5rem] shadow-2xl overflow-hidden relative">
    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
    <div className="absolute bottom-0 left-0 w-24 h-24 bg-teal-400 rounded-full blur-2xl opacity-20 -ml-5 -mb-5"></div>
    <div className="relative z-10">
      {children}
      <WhatsAppLink />
      <p className="text-center text-teal-200 text-xs mt-4">
        *Precios sujetos a temporada y disponibilidad.
      </p>
    </div>
    <style>{`
      .pricing-carousel .slick-dots li button:before {
        color: #2dd4bf;
        font-size: 8px;
        opacity: 0.5;
      }
      .pricing-carousel .slick-dots li.slick-active button:before {
        color: #fff;
        opacity: 1;
      }
      .pricing-carousel .slick-dots {
        position: relative;
        bottom: auto;
        margin-top: 20px;
        margin-bottom: 10px;
      }
      .pricing-carousel .slick-prev, .pricing-carousel .slick-next {
        z-index: 10;
        width: 30px;
        height: 30px;
      }
      .pricing-carousel .slick-prev:before, .pricing-carousel .slick-next:before {
        font-size: 24px;
        opacity: 0.8;
      }
      .pricing-carousel .slick-prev {
        left: -10px;
      }
      .pricing-carousel .slick-next {
        right: -10px;
      }
    `}</style>
  </div>
);

const ImageCarousel = ({ images, captions }: { images: string[]; captions?: string[] }) => {
  const sliderRef = useRef<Slider>(null);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const didLongPress = useRef(false);

  const startLongPress = useCallback((img: string) => {
    didLongPress.current = false;
    longPressTimer.current = setTimeout(() => {
      didLongPress.current = true;
      setLightboxImg(img);
    }, 500);
  }, []);

  const cancelLongPress = useCallback(() => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: '40px',
    arrows: false,
    responsive: [
      { breakpoint: 640, settings: { centerPadding: '20px' } }
    ]
  };

  return (
    <div className="relative">
      <Slider ref={sliderRef} {...settings}>
        {images.map((img, idx) => (
          <div key={idx} className="px-2 focus:outline-none">
            <div
              className="rounded-2xl overflow-hidden shadow-lg cursor-pointer select-none"
              onMouseDown={() => startLongPress(img)}
              onMouseUp={cancelLongPress}
              onMouseLeave={cancelLongPress}
              onTouchStart={() => startLongPress(img)}
              onTouchEnd={cancelLongPress}
              onTouchCancel={cancelLongPress}
              onClick={(e) => { if (didLongPress.current) e.stopPropagation(); }}
            >
              <img src={img} alt={captions?.[idx] || `Imagen ${idx + 1}`} className="w-full h-auto object-contain max-h-[70vh] pointer-events-none" />
            </div>
            {captions?.[idx] && (
              <p className="text-center text-teal-700 font-medium text-sm mt-2">{captions[idx]}</p>
            )}
          </div>
        ))}
      </Slider>
      <button
        onClick={() => sliderRef.current?.slickPrev()}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow-md p-2 rounded-full text-teal-700"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={() => sliderRef.current?.slickNext()}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow-md p-2 rounded-full text-teal-700"
      >
        <ChevronRight size={24} />
      </button>
      <style>{`
        .slick-dots li button:before {
          color: #0d9488;
          font-size: 8px;
        }
        .slick-dots li.slick-active button:before {
          color: #0891b2;
        }
      `}</style>

      {/* Lightbox on long press */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${lightboxImg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(30px) brightness(0.4)',
            }}
          />
          <button
            className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full p-2 transition-colors"
            onClick={(e) => { e.stopPropagation(); setLightboxImg(null); }}
            aria-label="Cerrar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <img
            src={lightboxImg}
            alt="Vista ampliada"
            className="relative z-[1] max-w-[80%] max-h-[80vh] object-contain rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export const PackageDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const pkg = packages.find((p) => p.id === id);
  const [activePricingTab, setActivePricingTab] = useState(0);
  const [activeFeaturesTab, setActiveFeaturesTab] = useState(0);
  const [activeHotelTab, setActiveHotelTab] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-teal-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-teal-900 mb-4">Destino no encontrado</h2>
          <Link to="/" className="text-cyan-600 hover:underline">Volver al inicio</Link>
        </div>
      </div>
    );
  }

  const isNetaPrice = ['7', '8', '12', '13', '16', '18', '19'].includes(pkg.id);

  // ========== RENDER: Circuitos Layout ==========
  if (pkg.layoutType === 'circuitos') {
    return (
      <div className="min-h-screen bg-white pb-20">
        {/* Hero */}
        <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh]">
          <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-teal-900/90 via-transparent to-transparent"></div>
          <button onClick={() => navigate(-1)} className="absolute top-6 left-6 md:top-10 md:left-10 bg-black/20 backdrop-blur-md hover:bg-black/40 text-white p-3 rounded-full transition-all duration-300 group">
            <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-20 text-white">
            <div className="container mx-auto">
              <div translate="no" className="inline-flex items-center gap-2 bg-cyan-600/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide mb-4 shadow-lg">
                <MapPin size={14} />
                {pkg.city}
              </div>
              <h1 translate="no" className="text-4xl md:text-6xl font-bold mb-4 leading-tight">{pkg.title}</h1>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 py-12 -mt-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
                <h2 className="text-2xl font-bold text-teal-900 mb-6 flex items-center gap-3">
                  <div className="p-2 bg-teal-100 rounded-lg text-teal-600"><ShieldCheck size={24} /></div>
                  {pkg.descriptionTitle || 'Acerca del Destino'}
                </h2>
                <div className="text-gray-600 leading-loose text-lg whitespace-pre-line">
                  {renderTextWithBold(pkg.description)}
                </div>
              </div>

              {/* Gallery Carousel */}
              {pkg.galleryImages && pkg.galleryImages.length > 0 && (
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
                  <h2 className="text-2xl font-bold text-teal-900 mb-6 flex items-center gap-3">
                    <div className="p-2 bg-teal-100 rounded-lg text-teal-600"><Map size={24} /></div>
                    Nuestros Circuitos
                  </h2>
                  <ImageCarousel
                    images={pkg.galleryImages}
                    captions={['Cuna de Acordeones', 'Entre saberes, espiritualidad, ríos y café', 'De Valledupar a Mompox']}
                  />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <PricingSidebar>
                {pkg.price > 0 ? (
                  <>
                    <h3 className="text-teal-200 uppercase tracking-widest text-sm font-bold mb-2 text-center">{pkg.pricingHeader || 'Tarifas por persona'}</h3>
                    <p className="text-center text-teal-300/80 text-xs tracking-wide mb-6">Neta</p>
                    <div className="flex items-baseline justify-center gap-1 mb-8">
                      <span className="text-2xl md:text-3xl font-bold text-white">
                        ${pkg.price.toLocaleString('es-CO')}
                      </span>
                      <span className="text-teal-400 text-sm">COP</span>
                    </div>
                    <div className="space-y-4 mb-8">
                      <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                        <div className="flex items-center gap-3">
                          <Calendar className="text-cyan-400" />
                          <span>Duración</span>
                        </div>
                        <span className="font-bold">{pkg.duration || 'Consultar'}</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                        <div className="flex items-center gap-3">
                          <Users className="text-cyan-400" />
                          <span>Capacidad</span>
                        </div>
                        <span className="font-bold">Consultar</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <h3 className="text-teal-200 uppercase tracking-widest text-sm font-bold mb-4 text-center">Consultar precios</h3>
                )}
              </PricingSidebar>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========== RENDER: Hotel Tabs Layout ==========
  if (pkg.layoutType === 'hotel-tabs' && pkg.hotelTabs) {
    const hotel = pkg.hotelTabs[activeHotelTab];

    return (
      <div className="min-h-screen bg-white pb-20">
        {/* Hero */}
        <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh]">
          <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-teal-900/90 via-transparent to-transparent"></div>
          <button onClick={() => navigate(-1)} className="absolute top-6 left-6 md:top-10 md:left-10 bg-black/20 backdrop-blur-md hover:bg-black/40 text-white p-3 rounded-full transition-all duration-300 group">
            <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-20 text-white">
            <div className="container mx-auto">
              <div translate="no" className="inline-flex items-center gap-2 bg-cyan-600/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide mb-4 shadow-lg">
                <MapPin size={14} />
                {pkg.city}
              </div>
              <h1 translate="no" className="text-4xl md:text-6xl font-bold mb-4 leading-tight">{pkg.title}</h1>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 py-12 -mt-10 relative z-10">
          {/* Hotel Tab Selector */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-white rounded-2xl shadow-lg p-1.5 border border-teal-100">
              {pkg.hotelTabs.map((h, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveHotelTab(idx)}
                  className={`px-8 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                    activeHotelTab === idx
                      ? 'bg-teal-700 text-white shadow-md'
                      : 'text-teal-600 hover:bg-teal-50'
                  }`}
                >
                  {h.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {/* Hotel Logo + Description */}
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
                <h2 className="text-2xl font-bold text-teal-900 mb-6 flex items-center gap-3">
                  <div className="p-2 bg-teal-100 rounded-lg text-teal-600"><ShieldCheck size={24} /></div>
                  Acerca del Hotel
                </h2>
                <div className="flex justify-center mb-8">
                  <div className="bg-teal-900 rounded-2xl p-6 inline-block shadow-lg">
                    <img src={hotel.logo} alt={hotel.name} className="h-24 md:h-28 object-contain" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-teal-800 text-center mb-2">{hotel.name}</h3>
                <p className="text-center text-teal-600 mb-4">1 habitación</p>
              </div>

              {/* Includes */}
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
                <h2 className="text-2xl font-bold text-teal-900 mb-8 flex items-center gap-3">
                  <div className="p-2 bg-teal-100 rounded-lg text-teal-600"><Check size={24} /></div>
                  Incluye
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {hotel.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-teal-50/50 rounded-2xl hover:bg-teal-50 transition-colors border border-teal-100/50">
                      <div className="bg-cyan-100 text-cyan-700 p-2 rounded-full">
                        <Check size={16} strokeWidth={3} />
                      </div>
                      <span className="text-teal-900 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hotel Image Carousel */}
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
                <h2 className="text-2xl font-bold text-teal-900 mb-6 flex items-center gap-3">
                  <div className="p-2 bg-teal-100 rounded-lg text-teal-600"><Map size={24} /></div>
                  Galería
                </h2>
                <ImageCarousel images={hotel.galleryImages} />
              </div>

              {/* Policies */}
              <PoliciesCard />
            </div>

            {/* Pricing Sidebar */}
            <div className="lg:col-span-1">
              <PricingSidebar>
                <h3 className="text-teal-200 uppercase tracking-widest text-sm font-bold mb-2 text-center">Tarifas por habitación</h3>
                <p className="text-center text-teal-300/80 text-xs tracking-wide mb-4">Neta</p>
                <div className="mb-6">
                  <Slider
                    key={activeHotelTab}
                    dots={true}
                    infinite={false}
                    speed={500}
                    slidesToShow={1}
                    slidesToScroll={1}
                    arrows={true}
                    className="pricing-carousel"
                  >
                    {hotel.pricingTiers.map((tier, idx) => (
                      <div key={idx} className="px-2 focus:outline-none">
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center gap-4 border border-white/5 hover:bg-white/15 transition-colors h-full">
                          <div className="flex items-center gap-3 text-cyan-400">
                            <Users size={32} />
                            <span className="text-2xl font-bold text-white">{tier.people}</span>
                            <span className="text-sm font-light text-teal-200 uppercase">Persona{tier.people !== '1' ? 's' : ''}</span>
                          </div>
                          <div className="w-full h-px bg-white/10 my-2"></div>
                          <span className="text-3xl font-bold text-white tracking-tight">
                            ${tier.price.toLocaleString('es-CO')}
                          </span>
                          <span className="text-teal-400 text-xs uppercase tracking-wider">COP</span>
                        </div>
                      </div>
                    ))}
                  </Slider>
                </div>
                {/* Children note */}
                <div className="bg-yellow-500/20 border border-yellow-400/30 rounded-xl p-3 text-center mb-2">
                  <p className="text-yellow-200 text-sm font-medium">{hotel.childrenNote}</p>
                </div>
              </PricingSidebar>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========== RENDER: Transport Layout ==========
  if (pkg.layoutType === 'transport') {
    return (
      <div className="min-h-screen bg-white pb-20">
        {/* Hero */}
        <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh]">
          <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-teal-900/90 via-transparent to-transparent"></div>
          <button onClick={() => navigate(-1)} className="absolute top-6 left-6 md:top-10 md:left-10 bg-black/20 backdrop-blur-md hover:bg-black/40 text-white p-3 rounded-full transition-all duration-300 group">
            <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-20 text-white">
            <div className="container mx-auto">
              <div translate="no" className="inline-flex items-center gap-2 bg-cyan-600/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide mb-4 shadow-lg">
                <MapPin size={14} />
                {pkg.city}
              </div>
              <h1 translate="no" className="text-4xl md:text-6xl font-bold mb-4 leading-tight">{pkg.title}</h1>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 py-12 -mt-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
                <h2 className="text-2xl font-bold text-teal-900 mb-6 flex items-center gap-3">
                  <div className="p-2 bg-teal-100 rounded-lg text-teal-600"><ShieldCheck size={24} /></div>
                  Acerca del Servicio
                </h2>
                <p className="text-gray-600 leading-loose text-lg whitespace-pre-line">{pkg.description}</p>
              </div>

              {/* Policies */}
              <PoliciesCard />
            </div>

            <div className="lg:col-span-1">
              <PricingSidebar>
                <h3 className="text-teal-200 uppercase tracking-widest text-sm font-bold mb-4 text-center">Consultar precios</h3>
              </PricingSidebar>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========== RENDER: Event Gallery Layout ==========
  if (pkg.layoutType === 'event-gallery') {
    return (
      <div className="min-h-screen bg-white pb-20">
        {/* Hero */}
        <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh]">
          <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-teal-900/90 via-transparent to-transparent"></div>
          <button onClick={() => navigate(-1)} className="absolute top-6 left-6 md:top-10 md:left-10 bg-black/20 backdrop-blur-md hover:bg-black/40 text-white p-3 rounded-full transition-all duration-300 group">
            <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-20 text-white">
            <div className="container mx-auto">
              <div translate="no" className="inline-flex items-center gap-2 bg-cyan-600/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide mb-4 shadow-lg">
                <MapPin size={14} />
                {pkg.city}
              </div>
              <h1 translate="no" className="text-4xl md:text-6xl font-bold mb-4 leading-tight">{pkg.title}</h1>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 py-12 -mt-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {/* Gallery of event flyers */}
              {pkg.galleryImages && pkg.galleryImages.length > 0 && (
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
                  <h2 className="text-2xl font-bold text-teal-900 mb-6 flex items-center gap-3">
                    <div className="p-2 bg-teal-100 rounded-lg text-teal-600"><Calendar size={24} /></div>
                    Próximas Salidas
                  </h2>
                  <ImageCarousel
                    images={pkg.galleryImages}
                    captions={['59° Festival de la Leyenda Vallenata', 'Semana Santa - Valledupar Histórico y Religioso', 'Valledupar Ritmo y Raíces', 'Parranda Blanca - Los Ojos del Alma', 'Receptivos - Festival Vallenato']}
                  />
                </div>
              )}

              {pkg.seasonalNote && (
                <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 shadow-sm">
                  <Info size={20} className="text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-amber-800 font-bold text-sm mb-1">Nota de disponibilidad</h4>
                    <p className="text-amber-700 text-sm leading-relaxed">{pkg.seasonalNote}</p>
                  </div>
                </div>
              )}

              {/* Policies */}
              <PoliciesCard />
            </div>

            <div className="lg:col-span-1">
              <PricingSidebar>
                <h3 className="text-teal-200 uppercase tracking-widest text-sm font-bold mb-4 text-center">Consultar precios</h3>
              </PricingSidebar>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========== RENDER: Standard Layout ==========
  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Hero Image */}
      <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh]">
        <img 
          src={pkg.image} 
          alt={pkg.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-900/90 via-transparent to-transparent"></div>
        {pkg.id === '1' && (
          <div className="absolute bottom-6 right-6 text-white/80 text-xs font-light tracking-wide bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm z-20">
            Cortesía Sonesta
          </div>
        )}
        
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 md:top-10 md:left-10 bg-black/20 backdrop-blur-md hover:bg-black/40 text-white p-3 rounded-full transition-all duration-300 group"
        >
          <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
        </button>

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-20 text-white">
          <div className="container mx-auto">
            <div translate="no" className="inline-flex items-center gap-2 bg-cyan-600/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide mb-4 shadow-lg">
              <MapPin size={14} />
              {pkg.city}
            </div>
            <h1 translate="no" className="text-4xl md:text-6xl font-bold mb-4 leading-tight shadow-sm">
              {pkg.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-teal-100 font-medium text-lg">
              <div translate="no" className="flex items-center gap-2">
                <MapPin size={20} className="text-cyan-400" />
                {pkg.location}
              </div>
              
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 -mt-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Description */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
              <h2 className="text-2xl font-bold text-teal-900 mb-6 flex items-center gap-3">
                <div className="p-2 bg-teal-100 rounded-lg text-teal-600">
                  <ShieldCheck size={24} />
                </div>
                {pkg.descriptionTitle || 'Acerca del Destino'}
              </h2>
              <div className="text-gray-600 leading-loose text-lg whitespace-pre-line">
                {renderTextWithBold(pkg.description)}
              </div>
            </div>

            {/* Event Details */}
            {pkg.eventDetails && (
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
                <h2 className="text-2xl font-bold text-teal-900 mb-6 flex items-center gap-3">
                  <div className="p-2 bg-teal-100 rounded-lg text-teal-600">
                    <Info size={24} />
                  </div>
                  Detalles del evento
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-4 p-4 bg-teal-50/50 rounded-2xl border border-teal-100/50">
                    <div className="bg-cyan-100 text-cyan-700 p-2 rounded-full">
                      <MapPin size={16} strokeWidth={3} />
                    </div>
                    <div>
                      <span className="text-teal-500 text-xs uppercase tracking-wider">Lugar</span>
                      <p className="text-teal-900 font-medium">{pkg.eventDetails.lugar}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-teal-50/50 rounded-2xl border border-teal-100/50">
                    <div className="bg-cyan-100 text-cyan-700 p-2 rounded-full">
                      <Users size={16} strokeWidth={3} />
                    </div>
                    <div>
                      <span className="text-teal-500 text-xs uppercase tracking-wider">Vestimenta</span>
                      <p className="text-teal-900 font-medium">{pkg.eventDetails.vestimenta}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-teal-50/50 rounded-2xl border border-teal-100/50">
                    <div className="bg-cyan-100 text-cyan-700 p-2 rounded-full">
                      <Calendar size={16} strokeWidth={3} />
                    </div>
                    <div>
                      <span className="text-teal-500 text-xs uppercase tracking-wider">Horarios</span>
                      <p className="text-teal-900 font-medium">{pkg.eventDetails.horarios}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-teal-50/50 rounded-2xl border border-teal-100/50">
                    <div className="bg-cyan-100 text-cyan-700 p-2 rounded-full">
                      <Clock size={16} strokeWidth={3} />
                    </div>
                    <div>
                      <span className="text-teal-500 text-xs uppercase tracking-wider">Duración</span>
                      <p className="text-teal-900 font-medium">{pkg.eventDetails.duracion}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Itinerary */}
            {pkg.itinerary && (
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
                <h2 className="text-2xl font-bold text-teal-900 mb-6 flex items-center gap-3">
                  <div className="p-2 bg-teal-100 rounded-lg text-teal-600">
                    <Map size={24} />
                  </div>
                  Recorrido
                </h2>
                <p className="text-gray-600 leading-loose text-lg whitespace-pre-line">
                  {pkg.itinerary}
                </p>
              </div>
            )}

            {/* Included Features */}
            {pkg.features && pkg.features.length > 0 && (
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
                <h2 className="text-2xl font-bold text-teal-900 mb-8 flex items-center gap-3">
                  <div className="p-2 bg-teal-100 rounded-lg text-teal-600">
                    <Check size={24} />
                  </div>
                  Incluye
                </h2>
                {pkg.features2 && pkg.features2.length > 0 ? (
                  <>
                    <div className="flex rounded-xl overflow-hidden mb-6 bg-teal-50 border border-teal-100">
                      <button
                        onClick={() => setActiveFeaturesTab(0)}
                        className={`flex-1 py-2.5 text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                          activeFeaturesTab === 0
                            ? 'bg-teal-700 text-white shadow-lg'
                            : 'text-teal-600 hover:text-teal-800 hover:bg-teal-100'
                        }`}
                      >
                        {pkg.featuresLabel}
                      </button>
                      <button
                        onClick={() => setActiveFeaturesTab(1)}
                        className={`flex-1 py-2.5 text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                          activeFeaturesTab === 1
                            ? 'bg-teal-700 text-white shadow-lg'
                            : 'text-teal-600 hover:text-teal-800 hover:bg-teal-100'
                        }`}
                      >
                        {pkg.features2Label}
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {(activeFeaturesTab === 0 ? pkg.features : pkg.features2)!.map((feature, idx) => (
                        <div key={`ft-${activeFeaturesTab}-${idx}`} className="flex items-center gap-4 p-4 bg-teal-50/50 rounded-2xl hover:bg-teal-50 transition-colors border border-teal-100/50">
                          <div className="bg-cyan-100 text-cyan-700 p-2 rounded-full">
                            <Check size={16} strokeWidth={3} />
                          </div>
                          <span className="text-teal-900 font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    {pkg.featuresLabel && (
                      <h3 className="text-lg font-bold text-teal-700 mb-4 border-b border-teal-100 pb-2">{pkg.featuresLabel}</h3>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {pkg.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-4 bg-teal-50/50 rounded-2xl hover:bg-teal-50 transition-colors border border-teal-100/50">
                          <div className="bg-cyan-100 text-cyan-700 p-2 rounded-full">
                            <Check size={16} strokeWidth={3} />
                          </div>
                          <span className="text-teal-900 font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Optional Extras */}
            {pkg.optionalExtras && pkg.optionalExtras.length > 0 && (
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
                <h2 className="text-2xl font-bold text-teal-900 mb-8 flex items-center gap-3">
                  <div className="p-2 bg-teal-100 rounded-lg text-teal-600">
                    <PlusCircle size={24} />
                  </div>
                  Opcionales
                </h2>
                <div className="space-y-4">
                  {pkg.optionalExtras.map((extra, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 bg-yellow-50/50 rounded-2xl border border-yellow-100/50">
                      <div className="bg-yellow-100 text-yellow-700 p-2 rounded-full mt-1">
                        <PlusCircle size={16} strokeWidth={3} />
                      </div>
                      <span className="text-teal-900 font-medium leading-relaxed">{extra}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Schedule */}
            {pkg.departureSchedule && (
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-teal-50">
                <h2 className="text-2xl font-bold text-teal-900 mb-6 flex items-center gap-3">
                  <div className="p-2 bg-teal-100 rounded-lg text-teal-600">
                    <Clock size={24} />
                  </div>
                  Horario de Salida
                </h2>
                <p className="text-gray-600 leading-loose text-lg font-medium">
                  {pkg.departureSchedule}
                </p>
              </div>
            )}
            {/* Policies */}
            <PoliciesCard />
          </div>

          {/* Sticky Sidebar - Pricing */}
          <div className="lg:col-span-1">
            <PricingSidebar>
              {pkg.pricingTiers ? (
                <>
                  <h3 className="text-teal-200 uppercase tracking-widest text-sm font-bold mb-2 text-center">{pkg.pricingHeader || 'Tarifas por persona'}</h3>
                  <p className="text-center text-teal-300/80 text-xs tracking-wide mb-4">
                    {isNetaPrice ? 'Neta' : 'Preferencial'}
                  </p>
                  {/* Tab selector for packages with two pricing versions */}
                  {pkg.pricingTiers2 ? (
                    <>
                      <div className="flex rounded-xl overflow-hidden mb-4 bg-white/5 border border-white/10">
                        <button
                          onClick={() => setActivePricingTab(0)}
                          className={`flex-1 py-2 px-1 text-xs font-bold uppercase tracking-wider transition-all duration-300 leading-tight whitespace-pre-line ${
                            activePricingTab === 0
                              ? 'bg-cyan-500 text-white shadow-lg'
                              : 'text-teal-300 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {pkg.pricingTiersLabel}
                        </button>
                        <button
                          onClick={() => setActivePricingTab(1)}
                          className={`flex-1 py-2 px-1 text-xs font-bold uppercase tracking-wider transition-all duration-300 leading-tight whitespace-pre-line ${
                            activePricingTab === 1
                              ? 'bg-cyan-500 text-white shadow-lg'
                              : 'text-teal-300 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {pkg.pricingTiers2Label}
                        </button>
                      </div>
                      <div className="mb-8">
                        <Slider 
                          key={activePricingTab}
                          dots={true} 
                          infinite={false} 
                          speed={500} 
                          slidesToShow={1} 
                          slidesToScroll={1}
                          arrows={true}
                          className="pricing-carousel"
                        >
                          {(activePricingTab === 0 ? pkg.pricingTiers : pkg.pricingTiers2)!.map((tier, idx) => (
                            <div key={idx} className="px-2 focus:outline-none">
                              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center gap-4 border border-white/5 hover:bg-white/15 transition-colors h-full">
                                <div className="flex items-center gap-3 text-cyan-400">
                                  <Users size={32} />
                                  <span className="text-2xl font-bold text-white text-center">{tier.people}</span>
                                  {pkg.tierUnit !== undefined ? (
                                    pkg.tierUnit && <span className="text-sm font-light text-teal-200 uppercase">{pkg.tierUnit}</span>
                                  ) : (
                                    <span className="text-sm font-light text-teal-200 uppercase">Persona{tier.people !== '1' ? 's' : ''}</span>
                                  )}
                                </div>
                                <div className="w-full h-px bg-white/10 my-2"></div>
                                <div className="flex flex-col items-center w-full">
                                  {tier.pricePernoctada ? (
                                    <div className="flex flex-col gap-3 w-full">
                                      <div className="flex flex-col items-center w-full gap-1 pb-2">
                                        <span className="text-teal-200 text-xs font-medium uppercase tracking-wider">{pkg.priceLabel || 'Pasadía'}</span>
                                        <span className="text-xl font-bold text-white tracking-tight">${tier.price.toLocaleString('es-CO')}</span>
                                      </div>
                                      <div className="flex flex-col items-center w-full border-t border-white/10 pt-2 gap-1">
                                        <span className="text-teal-200 text-xs font-medium uppercase tracking-wider">{pkg.priceSecondaryLabel || 'Pernoctada'}</span>
                                        <span className="text-xl font-bold text-white tracking-tight">${tier.pricePernoctada.toLocaleString('es-CO')}</span>
                                      </div>
                                    </div>
                                  ) : (
                                    <>
                                      {tier.price === 0 ? (
                                        <span className="text-2xl font-bold text-white tracking-tight">Consultar</span>
                                      ) : (
                                        <span className="text-3xl font-bold text-white tracking-tight">
                                          ${tier.price.toLocaleString('es-CO')}
                                        </span>
                                      )}
                                      {tier.price > 0 && <span className="text-teal-400 text-xs uppercase tracking-wider mt-1">COP</span>}
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </Slider>
                      </div>
                    </>
                  ) : (
                    <>
                      {pkg.pricingTiersLabel && (
                        <p className="text-center text-cyan-400 text-sm font-bold uppercase tracking-wider mb-4 bg-white/5 py-2 rounded-xl">{pkg.pricingTiersLabel}</p>
                      )}
                      <div className="mb-8">
                        <Slider 
                          dots={true} 
                          infinite={false} 
                          speed={500} 
                          slidesToShow={1} 
                          slidesToScroll={1}
                          arrows={true}
                          className="pricing-carousel"
                        >
                          {pkg.pricingTiers.map((tier, idx) => (
                            <div key={idx} className="px-2 focus:outline-none">
                              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center gap-4 border border-white/5 hover:bg-white/15 transition-colors h-full">
                                <div className="flex items-center gap-3 text-cyan-400">
                                  <Users size={32} />
                                  <span className="text-2xl font-bold text-white text-center">{tier.people}</span>
                                  {pkg.tierUnit !== undefined ? (
                                    pkg.tierUnit && <span className="text-sm font-light text-teal-200 uppercase">{pkg.tierUnit}</span>
                                  ) : (
                                    <span className="text-sm font-light text-teal-200 uppercase">Persona{tier.people !== '1' ? 's' : ''}</span>
                                  )}
                                </div>
                                <div className="w-full h-px bg-white/10 my-2"></div>
                                <div className="flex flex-col items-center w-full">
                                  {tier.pricePernoctada ? (
                                    <div className="flex flex-col gap-3 w-full">
                                      <div className="flex flex-col items-center w-full gap-1 pb-2">
                                        <span className="text-teal-200 text-xs font-medium uppercase tracking-wider">{pkg.priceLabel || 'Pasadía'}</span>
                                        <span className="text-xl font-bold text-white tracking-tight">${tier.price.toLocaleString('es-CO')}</span>
                                      </div>
                                      <div className="flex flex-col items-center w-full border-t border-white/10 pt-2 gap-1">
                                        <span className="text-teal-200 text-xs font-medium uppercase tracking-wider">{pkg.priceSecondaryLabel || 'Pernoctada'}</span>
                                        <span className="text-xl font-bold text-white tracking-tight">${tier.pricePernoctada.toLocaleString('es-CO')}</span>
                                      </div>
                                    </div>
                                  ) : (
                                    <>
                                      {tier.price === 0 ? (
                                        <span className="text-2xl font-bold text-white tracking-tight">Consultar</span>
                                      ) : (
                                        <span className="text-3xl font-bold text-white tracking-tight">
                                          ${tier.price.toLocaleString('es-CO')}
                                        </span>
                                      )}
                                      {tier.price > 0 && <span className="text-teal-400 text-xs uppercase tracking-wider mt-1">COP</span>}
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </Slider>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <>
                  {pkg.price > 0 ? (
                    <>
                      <h3 className="text-teal-200 uppercase tracking-widest text-sm font-bold mb-2 text-center">{pkg.pricingHeader || 'Tarifas por persona'}</h3>
                      <p className="text-center text-teal-300/80 text-xs tracking-wide mb-6">Neta</p>
                      <div className="flex items-baseline justify-center gap-1 mb-8">
                        <span className="text-2xl md:text-3xl font-bold text-white">
                          ${pkg.price.toLocaleString('es-CO')}
                        </span>
                        <span className="text-teal-400 text-sm">COP</span>
                      </div>
                      <div className="space-y-4 mb-8">
                        <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                          <div className="flex items-center gap-3">
                            <Calendar className="text-cyan-400" />
                            <span>Duración</span>
                          </div>
                          <span className="font-bold">{pkg.duration || 'Consultar'}</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                          <div className="flex items-center gap-3">
                            <Users className="text-cyan-400" />
                            <span>Capacidad</span>
                          </div>
                          <span className="font-bold">Consultar</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <h3 className="text-teal-200 uppercase tracking-widest text-sm font-bold mb-4 text-center">Consultar precios</h3>
                  )}
                </>
              )}
            </PricingSidebar>
          </div>
        </div>
      </div>
    </div>
    );
};