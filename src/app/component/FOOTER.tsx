// components/Footer.js
'use client'
import { FaCrown, FaHeart, FaRegCopyright } from 'react-icons/fa';
import { GiAfrica } from 'react-icons/gi';
import Image from 'next/image';
import Link from 'next/link';
import { 
  FaLinkedinIn, 
  FaGithub, 
  FaTwitter, 
  FaInstagram,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt
} from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-[#0A142F] to-[#1A1A2E] text-[#F8F4E9] py-20 px-4 overflow-hidden">
      {/* Éléments décoratifs */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#D4AF37] to-[#B8860B]"></div>
      
      {/* Motifs décoratifs */}
      <div className="absolute top-10 right-10 opacity-5">
        <GiAfrica size={120} className="text-[#D4AF37]" />
      </div>
      <div className="absolute bottom-10 left-10 opacity-5">
        <FaCrown size={80} className="text-[#D4AF37]" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
               
                {/* Sankofa gauche (miroir horizontal) */}
                <Image
                  src="/sankofa.png"
                  alt="Logo gauche"
                  width={32}
                  height={32}
                  className="w-10 h-10 transform -scale-x-100 drop-shadow-[_0_1px_#D4AF37]"
                />
              
                {/* Sankofa droite */}
                <Image
                  src="/sankofa.png"
                  alt="Logo droit"
                  width={32}
                  height={32}
                  className="w-10 h-10 drop-shadow-[_0_1px_#FFFFFF]"
                />
              
                {/* Texte avec effet doré au survol */}
                <span className="relative font-cinzel text-2xl md:text-3xl font-bold flex items-center space-x-3 transition-all duration-500 hover:scale-105 group">
                  Afrique Éclat
                  <span
                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent transition-all duration-500 group-hover:w-full"
                  ></span>
                </span>
              
            </div>
            <p className="text-[#F8F4E9]/80 text-lg mb-6 leading-relaxed">
              Think different. Act different. Be original. 
              <span className="block mt-2">Valoriser la culture africaine à travers l&rsquo;innovation digitale.</span>
            </p>
            <div className="flex items-center gap-2 text-[#D4AF37]">
              <FaHeart className="animate-pulse" />
              <span>Made with passion for African heritage</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-[#F8F4E9] mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-[#D4AF37]">
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'Accueil', href: '#home' },
                { name: 'culture', href: '#culture' },
                { name: 'artisanat', href: '#artisanat' },
                { name: 'Contact', href: '#contact' }
              ].map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    className="text-[#F8F4E9]/70 hover:text-[#D4AF37] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-[#D4AF37] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-[#F8F4E9] mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-[#D4AF37]">
              Contact
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#F8F4E9]/70">
                <FaEnvelope className="text-[#D4AF37]" size={16} />
                <a href="mailto:kingtang337@gmail.com" className="hover:text-[#D4AF37] transition-colors">
                  kingtang337@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-[#F8F4E9]/70">
                <FaMapMarkerAlt className="text-[#D4AF37]" size={16} />
                <span>Afrique & Monde Digital</span>
              </div>
              <div className="flex items-center gap-3 text-[#F8F4E9]/70">
                <FaPhoneAlt className="text-[#D4AF37]" size={16} />
                <a href="tel:+1234567890" className="hover:text-[#D4AF37] transition-colors">
                  (+237) 653-539-102
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-[#F8F4E9]/20 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <h4 className="text-lg font-semibold text-[#F8F4E9]">Suivez-moi sur les réseaux</h4>
            <div className="flex gap-4">
              {[
                { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/ndoh-yannick-tang-5b004934a', label: 'LinkedIn' },
                { icon: FaGithub, href: 'https://github.com/TangB5', label: 'GitHub' },
                
                { icon: FaInstagram, href: 'https://www.instagram.com/kingtang337', label: 'Instagram' }
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="group relative w-12 h-12 rounded-full bg-[#0A142F] border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#0A142F] hover:scale-110 hover:shadow-lg"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                  <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-[#0A142F] text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#F8F4E9]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[#F8F4E9]/60 text-sm">
            <div className="flex items-center gap-2">
              <FaRegCopyright size={14} />
              <span>{currentYear} KingTang. Tous droits réservés.</span>
            </div>
            
            <div className="flex items-center gap-6 text-xs">
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Politique de confidentialité</a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Conditions d&rsquo;utilisation</a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Mentions légales</a>
            </div>
          </div>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#0A142F] rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-xl z-50"
          aria-label="Retour en haut"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      </div>

      {/* Animation CSS */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        .animate-pulse {
          animation: pulse 2s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
}