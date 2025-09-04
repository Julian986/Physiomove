import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, MapPin, Clock, Star, Calendar,
  ArrowRight, CheckCircle, Target,
  Activity, Stethoscope, UserCheck, Shield, Heart
} from 'lucide-react';
import { 
  FaWhatsapp, FaGraduationCap, FaAward
} from 'react-icons/fa';
import { IoIosChatboxes } from "react-icons/io";

const PaulaHaimovichLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Establecer la altura del header como variable CSS
    const header = document.querySelector('header');
    if (header) {
      const headerHeight = header.offsetHeight;
      document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolled]);

  // Prevenir scroll del body cuando el menú móvil está abierto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const testimonials = [
    {
      name: "María González",
      text: "Excelente atención profesional. Logré recuperarme completamente de mi lesión de rodilla gracias al tratamiento personalizado.",
      rating: 5,
      treatment: "Rehabilitación deportiva"
    },
    {
      name: "Carlos Mendoza", 
      text: "El abordaje profesional y humano hizo toda la diferencia en mi recuperación. Altamente recomendable.",
      rating: 5,
      treatment: "Fisioterapia"
    },
    {
      name: "Ana Rodríguez",
      text: "Después de mi cirugía, el tratamiento con Paula fue fundamental para recuperar mi movilidad y calidad de vida.",
      rating: 5,
      treatment: "Rehabilitación post-operatoria"
    }
  ];

  const services = [
    {
      title: "Kinesiología Deportiva",
      description: "Rehabilitación especializada para deportistas con técnicas basadas en evidencia científica",
      icon: <Activity className="text-blue-600" size={24} />
    },
    {
      title: "Fisioterapia",
      description: "Tratamientos personalizados para patologías musculoesqueléticas y neurológicas",
      icon: <Stethoscope className="text-blue-600" size={24} />
    },
    {
      title: "Rehabilitación Post-Quirúrgica",
      description: "Programas de recuperación integral después de intervenciones quirúrgicas",
      icon: <Heart className="text-blue-600" size={24} />
    },
    {
      title: "Terapia Manual",
      description: "Técnicas especializadas de movilización articular y tejidos blandos",
      icon: <UserCheck className="text-blue-600" size={24} />
    },
    {
      title: "Reeducación Postural",
      description: "Corrección de alteraciones posturales y prevención de recidivas",
      icon: <Target className="text-blue-600" size={24} />
    },
    {
      title: "Electroterapia",
      description: "Utilización de agentes físicos para el alivio del dolor y aceleración de la recuperación",
      icon: <Shield className="text-blue-600" size={24} />
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handleContactSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    alert('Gracias por su consulta. Nos pondremos en contacto a la brevedad.');
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

{/* Header */}
<header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm py-3' : 'bg-white/95 py-6'}`}>
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center">
      <motion.div 
        className="flex items-center space-x-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Lic. Paula Haimovich</h1>
          <p className="text-sm text-gray-600">Kinesióloga Matriculada</p>
        </div>
      </motion.div>

      {/* Nav desktop */}
      <nav className="hidden md:flex space-x-8">
        {[
          { id: 'inicio', label: 'Inicio' },
          { id: 'servicios', label: 'Servicios' },
          { id: 'sobre-mi', label: 'Sobre Mí' },
          { id: 'contacto', label: 'Contacto' }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="font-medium text-gray-700 hover:text-blue-600 transition-colors text-lg cursor-pointer"
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Botón mobile - CORREGIDO: agregado mr-2 para margen derecho */}
      <button
        aria-label="Abrir menú"
        onClick={() => setIsMenuOpen((v) => !v)}
        className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-gray-300 text-gray-700 mr-2"
      >
        {isMenuOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        )}
      </button>
    </div>
  </div>

  {/* Menú mobile - CORREGIDO: con AnimatePresence para animación suave */}
  <AnimatePresence>
    {isMenuOpen && (
      <motion.div 
        className="md:hidden fixed inset-0 z-[9999] bg-white h-screen min-h-screen overflow-hidden"
        initial={{ opacity: 0, x: '100%' }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: '100%' }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        {/* Header del menú - mantiene la misma altura que el header principal */}
        <div className={`px-4 flex items-center justify-between border-b border-gray-200 ${isScrolled ? 'py-3 h-16' : 'py-6 h-20'}`}>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Lic. Paula Haimovich</h1>
            <p className="text-sm text-gray-600">Kinesióloga Matriculada</p>
          </div>
          <button
            aria-label="Cerrar menú"
            onClick={() => setIsMenuOpen(false)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-gray-300 text-gray-700 mr-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Navegación */}
        <nav className="px-6 py-4 h-full flex flex-col bg-white">
          <div className="space-y-2">
            {[
              { id: 'inicio', label: 'Inicio' },
              { id: 'servicios', label: 'Servicios' },
              { id: 'sobre-mi', label: 'Sobre Mí' },
              { id: 'contacto', label: 'Contacto' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  scrollToSection(item.id)
                  setIsMenuOpen(false)
                }}
                className="py-3 text-xl text-gray-700 hover:text-blue-600 transition-colors text-left w-full border-b border-gray-100"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </motion.div>
    )}
  </AnimatePresence>
</header>

{/* Hero Section - CORREGIDO: aumentado pt-40 para más espacio superior */}
<section id="inicio" className="pt-40 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center bg-gradient-to-br from-blue-50/30 to-white">
  <div className="max-w-6xl mx-auto w-full">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <motion.div 
        className="space-y-8" // CORREGIDO: removido -translate-y-19 que causaba problemas
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
            <Stethoscope size={14} />
            Kinesiología y Fisiatría
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Cuidado profesional 
            <span className="text-blue-600 block">para tu recuperación</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
            Atención personalizada basada en evidencia científica para el tratamiento 
            y prevención de lesiones musculoesqueléticas.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <motion.button 
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium text-base hover:bg-blue-700 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => scrollToSection('contacto')}
          >
            <Calendar size={18} />
            Solicitar Turno
          </motion.button>
          <motion.button 
            className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium text-base hover:bg-gray-50 transition-colors cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => scrollToSection('servicios')}
          >
            Conocer Servicios
          </motion.button>
        </div>

        <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
          <div className="text-center">
            <div className="text-xl font-bold text-blue-600">10+</div>
            <div className="text-xs text-gray-600">Años de experiencia</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-blue-600">500+</div>
            <div className="text-xs text-gray-600">Pacientes atendidos</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-blue-600">98%</div>
            <div className="text-xs text-gray-600">Satisfacción</div>
          </div>
        </div>
      </motion.div>

      {/* Hero Section - Right Side (Image) */}
      <motion.div 
        className="relative -mt-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden" style={{ boxShadow: '6px 6px 6px #1e1e1' }}>
            <img 
              src="https://res.cloudinary.com/dzoupwn0e/image/upload/v1757019067/imagen_hero_n5ekp0.webp"
              alt="Paula Haimovich - Licenciada en Kinesiología" 
              className="w-full max-h-[600px] object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </div>

          {/* Professional badge */}
          <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <Stethoscope className="text-white" size={14} />
              </div>
              <span className="text-sm font-medium text-gray-900">Lic. Kinesiología</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
</section>


      {/* Services Section */}
      <section id="servicios" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 scroll-mt-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Servicios Profesionales
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ofrecemos tratamientos especializados con los más altos estándares de calidad 
              y basados en la última evidencia científica.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <div className="mb-4 p-3 bg-blue-50 rounded-lg w-fit">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                                 <button 
                   className="text-blue-600 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all cursor-pointer"
                   onClick={() => scrollToSection('contacto')}
                 >
                   Consultar
                   <ArrowRight size={14} />
                 </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre-mi" className="py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Sobre Mí
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Soy Licenciada en Kinesiología y Fisiatría con más de 10 años de experiencia 
                  en el tratamiento de patologías musculoesqueléticas. Mi enfoque se basa en 
                  la combinación de técnicas manuales, ejercicio terapéutico y educación para 
                  lograr resultados duraderos.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { title: "Formación Académica", desc: "Licenciatura en Kinesiología y Fisiatría - UBA", icon: <FaGraduationCap className="text-blue-600" size={18} /> },
                  { title: "Especializaciones", desc: "Posgrado en Terapia Manual y Rehabilitación", icon: <FaAward className="text-blue-600" size={18} /> },
                  { title: "Enfoque", desc: "Tratamiento basado en evidencia científica", icon: <Target className="text-blue-600" size={18} /> }
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >


<div className="bg-white rounded-3xl p-10 shadow-xl border border-gray-100 max-w-xl mx-auto">
     {/* Header */}
   <div className="flex items-center gap-3 mb-8 relative -top-2">

     <IoIosChatboxes className="text-blue-600" size={24} />
     <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
       Testimonios
     </h3>
   </div>

  {/* Testimonio */}
  <div className="min-h-[220px]">
    <AnimatePresence mode="wait">
      <motion.div
        key={activeTestimonial}
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -25 }}
        transition={{ duration: 0.5 }}
        className="space-y-6 text-center"
      >
        {/* Estrellas */}
        <div className="flex justify-center gap-1">
          {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 drop-shadow-sm" />
          ))}
        </div>

        {/* Texto del testimonio */}
        <blockquote className="text-gray-800 text-base md:text-lg leading-relaxed italic tracking-wide" style={{ fontFamily: 'Georgia, serif' }}>
          {testimonials[activeTestimonial].text}
        </blockquote>

        {/* Autor */}
        <div className="mt-6">
          <p className="font-semibold text-gray-900 text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
            {testimonials[activeTestimonial].name}
          </p>
          <p className="text-blue-600 text-sm tracking-wide" style={{ fontFamily: 'Inter, sans-serif' }}>
            {testimonials[activeTestimonial].treatment}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  </div>

    {/* Botones de navegación */}
    <div className="flex justify-center mt-8 gap-3">
    {testimonials.map((_, index) => (
        <button
        key={index}
        onClick={() => setActiveTestimonial(index)}
        className={`w-3 h-3 rounded-full transition-colors duration-300 cursor-pointer ${
            activeTestimonial === index
            ? 'bg-blue-600 shadow-md'
            : 'bg-gray-300 hover:bg-gray-400'
        }`}
        />
    ))}
    </div>

</div>


            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 scroll-mt-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Contacto
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Agenda tu consulta para comenzar tu proceso de recuperación
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div 
              className="bg-white rounded-xl p-8 shadow-sm border border-gray-200"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Solicitar Consulta</h3>
              
              <form className="space-y-4" onSubmit={handleContactSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre completo *</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                    placeholder="Tu nombre completo"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono *</label>
                                         <input 
                       type="tel" 
                       className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                       placeholder="+54 9 11 4161-9906"
                       required
                     />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mensaje *</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm resize-none"
                    placeholder="Describa su consulta o síntomas"
                    required
                  />
                </div>
                
                                 <motion.button 
                   type="submit"
                   className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm cursor-pointer"
                   whileHover={{ scale: 1.02 }}
                   whileTap={{ scale: 0.98 }}
                 >
                   Enviar Consulta
                 </motion.button>
              </form>
            </motion.div>

            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">Información de Contacto</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="text-blue-600 flex-shrink-0" size={18} />
                    <span className="text-gray-600 text-sm">Palermo, Ciudad de Buenos Aires</span>
                  </div>
                                     <div className="flex items-center gap-3">
                     <Phone className="text-blue-600 flex-shrink-0" size={18} />
                     <span className="text-gray-600 text-sm">+54 9 11 4161-9906</span>
                   </div>
                  <div className="flex items-center gap-3">
                    <Clock className="text-blue-600 flex-shrink-0" size={18} />
                    <div className="text-gray-600 text-sm">
                      <div>Lun - Vie: 8:00 - 20:00</div>
                      <div>Sáb: 9:00 - 14:00</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                <h4 className="font-semibold text-gray-900 mb-4">¿Por qué elegirme?</h4>
                <div className="space-y-2">
                  {[
                    "Atención personalizada e individualizada",
                    "Enfoque basado en evidencia científica",
                    "Tecnología y técnicas actualizadas",
                    "Seguimiento continuo del tratamiento"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="text-green-600 flex-shrink-0" size={14} />
                      <span className="text-gray-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                         <div>
               <div className="mb-6">
                 <h3 className="font-semibold">Paula Haimovich</h3>
                 <p className="text-gray-400 text-sm">Lic. en Kinesiología y Fisiatría</p>
               </div>
               <p className="text-gray-400 text-sm mb-6">
                 Atención profesional y personalizada para tu recuperación y bienestar.
               </p>
             </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-sm">Servicios</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                {services.slice(0, 4).map((service, index) => (
                  <li key={index}>{service.title}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-sm">Contacto</h4>
                             <div className="space-y-2 text-gray-400 text-sm">
                 <div>Palermo, CABA</div>
                 <div>+54 9 11 4161-9906</div>
                 <div>Lun - Vie: 8:00 - 20:00</div>
                 <div>Sáb: 9:00 - 14:00</div>
               </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Paula Haimovich - Lic. en Kinesiología y Fisiatría
            </p>
          </div>
        </div>
      </footer>

             {/* Floating Action Buttons */}
       <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
         <motion.a
           href="https://wa.me/5491141619906"
           className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors cursor-pointer"
           whileHover={{ scale: 1.1 }}
           whileTap={{ scale: 0.9 }}
         >
           <FaWhatsapp size={28} />
         </motion.a>
       </div>
    </div>
  );
};

export default PaulaHaimovichLanding;