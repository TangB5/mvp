// components/Collaborate.js
"use client";
import { useState, useEffect } from "react";
import { FaPaperPlane, FaHandshake, FaLightbulb, FaHeart } from "react-icons/fa";
import { GiAfrica } from "react-icons/gi";

export default function Collaborate() {
  const [isHovered, setIsHovered] = useState(false);
  const [dots, setDots] = useState<
    { top: string; left: string; animation: string }[]
  >([]);

  // Générer les points uniquement côté client
  useEffect(() => {
    const newDots = Array.from({ length: 20 }, () => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      animation: `pulse ${2 + Math.random() * 2}s infinite`,
    }));
    setDots(newDots);
  }, []);

  return (
    <section id="contact" className="relative py-24 px-4 overflow-hidden">
      {/* Arrière-plan avec dégradé élégant */}
      <div className="absolute inset-0 bg-gradient-to-br  from-[#F8F4E9] to-[#E8E2D6] "></div>

      {/* Éléments décoratifs */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 ">
          <GiAfrica size={80} className="text-[#0A142F]" />
        </div>
        <div className="absolute bottom-10 right-10 ">
          <GiAfrica size={60} className="text-[#0A142F]" />
        </div>
        <div className="absolute top-1/2 left-1/4 ">
          <FaHeart size={40} className="text-[#0A142F]" />
        </div>
      </div>

      {/* Motif de points décoratifs (safe côté client) */}
      <div className="absolute inset-0 opacity-5">
        {dots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-[#D4AF37] rounded-full"
            style={{
              top: dot.top,
              left: dot.left,
              animation: dot.animation,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* En-tête */}
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] font-light tracking-widest text-sm mb-4 block flex items-center justify-center gap-2">
            <FaHandshake className="text-[#0A142F]" />
            PARTENARIAT & COLLABORATION
          </span>
          <h2 className="font-cinzel text-4xl md:text-5xl mb-6 text-[#D4AF37]">
            Prêt à <span className="text-[#0A142F]">Collaborer</span> ?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] mx-auto mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Texte de présentation */}
          <div className="text-left">
            <p className="text-xl text-[#0A142F] mb-6 leading-relaxed">
              Discutons de la manière dont nous pouvons mettre la technologie au
              service de la{" "}
              <span className="text-[#0A142F]">culture africaine</span> et créer
              des projets qui inspirent les générations futures.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: FaLightbulb,
                  text: "Projets innovants valorisant l'héritage africain",
                },
                {
                  icon: FaHandshake,
                  text: "Collaborations basées sur la confiance et le respect",
                },
                {
                  icon: FaHeart,
                  text: "Engagement pour l'excellence et l'authenticité",
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mt-1">
                    <item.icon className="text-[#D4AF37]" size={16} />
                  </div>
                  <p className="text-[#0A142F]/90">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Carte de contact */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-[#D4AF37]/30 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPaperPlane className="text-[#0A142F]" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-[#0A142F] mb-2">
                Commençons une conversation
              </h3>
              <p className="text-[#0A142F]/80">
                Échangeons autour de vos idées et ambitions
              </p>
            </div>

            <div className="space-y-6">
              <a
                href="mailto:kingtang337@gmail.com"
                className="block group relative overflow-hidden"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div className="bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#0A142F] p-4 rounded-xl text-center font-semibold text-lg transition-all duration-500 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3">
                  <FaPaperPlane className="transition-transform duration-500 group-hover:translate-x-1" />
                  <span>kingtang337@gmail.com</span>
                </div>
              </a>

              <div className="grid grid-cols-2 gap-4">
                <a
                  href="https://www.linkedin.com/in/ndoh-yannick-tang-5b004934a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0A142F] text-white p-3 rounded-lg text-center hover:bg-[#D4AF37] transition-colors duration-300 border border-[#D4AF37]/30"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/TangB5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0A142F] text-white p-3 rounded-lg text-center hover:bg-[#D4AF37] transition-colors duration-300 border border-[#D4AF37]/30"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { number: "20+", label: "Projets réalisés" },
            { number: "2+", label: "Années d'expérience" },
            { number: "100%", label: "Engagement qualité" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-[#D4AF37]/20"
            >
              <div className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">
                {stat.number}
              </div>
              <div className="text-[#0A142F]/80">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Message inspirant */}
        <div className="text-center mt-16">
          <p className="text-[#0A142F]/70 italic text-lg max-w-2xl mx-auto">
            {`"Ensemble, créons des solutions digitales qui honorent le passé tout
            en innovant pour l'avenir."`}
          </p>
        </div>
      </div>

      {/* Animation CSS */}
      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.2);
          }
        }
        .animate-pulse {
          animation: pulse 3s ease-in-out infinite;
        }
        .delay-500 {
          animation-delay: 0.5s;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
}
