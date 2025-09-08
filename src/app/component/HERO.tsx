'use client'
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden" 
    id="accueil"
             style={{backgroundImage: "url('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1800&q=80')"}}>
      
      {/* Overlay avec dégradé amélioré */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A142F]/95 via-[#0A142F]/80 to-[#1A1A2E]/90"></div>
      
      {/* Éléments décoratifs */}
      <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-[#D4AF37]/10 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-[#0A142F] to-transparent"></div>
      
      {/* Motifs décoratifs subtils */}
      <div className="absolute top-10 right-10 w-24 h-24 border border-[#D4AF37]/20 rounded-full"></div>
      <div className="absolute bottom-20 left-12 w-16 h-16 border border-[#D4AF37]/15 rounded-full"></div>
      <div className="absolute top-1/3 left-1/4 w-12 h-12 border border-[#D4AF37]/10 rounded-full"></div>
      
      <div className="container mx-auto relative z-10 max-w-4xl text-center">
        
        {/* Titre principal avec animation */}
        <h1 className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          <span className="text-[#F8F4E9] drop-shadow-md">La Culture Africaine</span>
          <span className="block mt-2 bg-gradient-to-r from-[#D4AF37] via-[#F1E5AC] to-[#D4AF37] bg-clip-text text-transparent animate-gradient">
            Réinventée
          </span>
        </h1>
        
        {/* Description */}
        <p className="text-xl md:text-2xl text-[#F8F4E9]/90 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Découvrez la richesse des proverbes africains et l&rsquo;art contemporain 
          à travers l&rsquo;univers unique de KingTang
        </p>
        
        {/* CTA amélioré */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#culture" className="btn-primary group relative overflow-hidden">
            <span className="relative z-10">Explorer la Sagesse</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] transform group-hover:scale-110 transition-transform duration-500"></div>
          </a>
          
          <a href="#artisanat" className="btn-secondary group">
            <span className="relative z-10">Découvrir l&rsquo;Art</span>
            <div className="absolute inset-0 border border-[#D4AF37] transform group-hover:scale-105 transition-transform duration-300"></div>
          </a>
        </div>
        
        {/* Indicateur de défilement */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#D4AF37] rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#D4AF37] rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
      
      {/* Styles inline pour les animations */}
      <style jsx>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
}