'use client';
import { useState, useEffect } from 'react';
import { ReactNode, CSSProperties } from 'react';
import 'primeicons/primeicons.css';
import Image from 'next/image';

type LinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  style?: CSSProperties;
  smooth?: boolean;
};

const Link = ({ href, className, children, onClick, style, smooth = true }: LinkProps) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith('#') && smooth) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    if (onClick) onClick();
  };

  return (
    <a href={href} className={className} onClick={handleClick} style={style}>
      {children}
    </a>
  );
};

const MenuIcon = () => <i className="pi pi-bars" style={{ fontSize: '1.5rem' }}></i>;
const CloseIcon = () => <i className="pi pi-times" style={{ fontSize: '1.5rem' }}></i>;

const customColors = {
  'deep-navy': '#0A142F',
  'royal-gold': '#D4AF37',
  'cream-white': '#F8F4E9',
  'dark-velvet': '#1A1A2E',
  'light-gold': '#F1E5AC',
  'rich-bronze': '#B8860B',
};

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 1);

      const sections = ['accueil', 'culture', 'galerie', 'artisanat', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navItems = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'culture', label: 'Culture' },
    { id: 'artisanat', label: 'Artisanat' },
    { id: 'contact', label: 'Contact' },
  ];

  if (!isMounted) return null;

  return (
    <header
      className={`
        fixed w-full top-0 z-50 transition-all duration-500
        ${isScrolled
          ? 'py-3 bg-opacity-95 backdrop-blur-xl shadow-2xl'
          : 'py-5 bg-opacity-0 backdrop-blur-none shadow-none'
        }
      `}
      style={{
        backgroundImage: isScrolled
          ? `linear-gradient(135deg, ${customColors['deep-navy']}ee 0%, ${customColors['dark-velvet']}ee 100%)`
          : 'none',
        borderBottom: isScrolled ? `1px solid ${customColors['royal-gold']}30` : 'none',
      }}
    >
      <div className="container mx-auto px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <Link
  href="#"
  className="font-cinzel text-xl md:text-3xl font-bold flex items-center space-x-3 transition-all duration-500 hover:scale-105 group"
  onClick={() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeMenu();
  }}
  style={{ color: customColors['cream-white'] }}
  smooth={false}
>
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
  <span className="relative hidden md:inline-block">
    Afrique Éclat
    <span
      className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent transition-all duration-500 group-hover:w-full"
    ></span>
  </span>
</Link>


        {/* Bouton mobile */}
        <button
          className="md:hidden focus:outline-none p-3 rounded-xl transition-all duration-300 hover:bg-[#D4AF37] hover:bg-opacity-20 group"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          style={{ color: customColors['cream-white'] }}
        >
          <span className="group-hover:scale-110 transition-transform duration-300">
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </span>
        </button>

        {/* Navigation */}
        <nav
          className={`
            fixed top-[72px] left-0 w-full md:static md:w-auto
            transition-all duration-500
            ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 md:max-h-full opacity-0 md:opacity-100'}
            md:opacity-100 overflow-hidden md:overflow-visible
          `}
          style={{
            backgroundColor: isMenuOpen ? customColors['dark-velvet'] : 'transparent',
            backdropFilter: isMenuOpen ? 'blur(20px)' : 'none',
          }}
          aria-label="Main navigation"
        >
          <ul className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-6 py-6 md:py-0">
            {navItems.map((item) => (
              <li key={item.id} className="w-full md:w-auto text-center">
                <Link
                  href={`#${item.id}`}
                  className={`
                    block font-medium relative px-6 py-2 transition-all duration-300 group/navlink rounded-xl
                    ${activeSection === item.id
                      ? 'text-[#D4AF37]'
                      : 'text-[#F8F4E9] hover:text-[#D4AF37]'
                    }
                  `}
                  onClick={closeMenu}
                >
                  <span className="relative flex items-center justify-center gap-2">
                    {item.label}
                    <span
                      className={`
                        absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#B8860B]
                        transition-all duration-500
                        ${activeSection === item.id ? 'w-3/4' : 'w-0 group-hover/navlink:w-3/4'}
                      `}
                    ></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}