'use client'
import { useState, useEffect } from 'react';
import Modal from './modale1'; // N'oubliez pas d'importer le composant Modal

export default function Proverbs() {
  const [activeProverb, setActiveProverb] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  
  // Remplacé par les modales, l'ancien état n'est plus nécessaire
  // const [showShareOptions, setShowShareOptions] = useState(false); 

  // NOUVEAUX ÉTATS POUR LES MODALES
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [infoModalMessage, setInfoModalMessage] = useState('');
  const [showShareModal, setShowShareModal] = useState(false);

  type Proverb = {
    text: string;
    origin: string;
    explanation: string;
    category: string;
  };

  const proverbs: Proverb[] = [
    {
      text: "Seul on va plus vite, ensemble on va plus loin.",
      origin: "Proverbe africain",
      explanation: "Ce proverbe met en avant l'importance de la collaboration et de l'unité. Il enseigne que si l'on peut accomplir des choses seul, c'est en travaillant ensemble que l'on réalise les plus grandes œuvres et que l'on surmonte les défis les plus difficiles.",
      category: "Sagesse collective"
    },
    {
      text: "La parole est comme un œuf : lorsqu'elle tombe, elle se brise.",
      origin: "Proverbe camerounais",
      explanation: "Cette métaphore souligne la fragilité de la parole et la difficulté de réparer les dégâts causés par des mots blessants. Une fois prononcées, les paroles ne peuvent être reprises, tout comme un œuf brisé ne peut être reconstitué.",
      category: "Communication"
    },
    {
      text: "Petit à petit, l'oiseau fait son nid.",
      origin: "Proverbe africain",
      explanation: "Ce proverbe encourage la patience et la persévérance. Il nous rappelle que les grandes réalisations sont le fruit d'efforts constants et réguliers, et que chaque petite action contribue à un objectif plus grand.",
      category: "Persévérance"
    },
    {
      text: "Quand tu ne sais pas où tu vas, souviens-toi d'où tu viens.",
      origin: "Proverbe africain",
      explanation: "Cette sagesse souligne l'importance de connaître ses racines et son histoire pour naviguer dans l'avenir. Nos origines et notre patrimoine culturel sont des boussoles qui nous guident lorsque nous sommes perdus ou incertains.",
      category: "Identité"
    },
    {
      text: "La forêt précède l'homme, le désert le suit.",
      origin: "Proverbe camerounais",
      explanation: "Un proverbe écologique avant l'heure, il met en garde contre l'exploitation inconsidérée de la nature. Si l'homme ne respecte pas son environnement, il provoque sa propre perte en détruisant les ressources dont il dépend.",
      category: "Environnement"
    },
    {
      text: "La main qui donne est toujours au-dessus de celle qui reçoit.",
      origin: "Proverbe africain",
      explanation: "Cette expression valorise la générosité et le partage. Elle enseigne qu'il est plus noble de donner que de recevoir, et que la générosité confère une certaine dignité et respectabilité.",
      category: "Générosité"
    },
    {
      text: "Le soleil ne se lève pas pour un seul être.",
      origin: "Proverbe malgache",
      explanation: "Cette sagesse nous rappelle que le monde ne tourne pas autour d'une seule personne et que nous devons considérer les besoins et le bien-être de toute la communauté.",
      category: "Communauté"
    },
    {
      text: "Qui plante un arbre n'atteint pas de son vivant l'ombre de cet arbre.",
      origin: "Proverbe ivoirien",
      explanation: "Ce proverbe enseigne l'altruisme et la vision à long terme. Nos actions d'aujourd'hui profitent souvent aux générations futures plutôt qu'à nous-mêmes.",
      category: "Legs"
    }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout; 
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setActiveProverb((prev) => (prev + 1) % proverbs.length);
      }, 6000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, proverbs.length]);

  const nextProverb = () => {
    setActiveProverb((prev) => (prev + 1) % proverbs.length);
    setIsAutoPlaying(false);
  };

  const prevProverb = () => {
    setActiveProverb((prev) => (prev - 1 + proverbs.length) % proverbs.length);
    setIsAutoPlaying(false);
  };

  const selectProverb = (index: number) => {
    setActiveProverb(index);
    setIsAutoPlaying(false);
  };
  
  // Fonction utilitaire pour afficher la modale d'information
  const showInfo = (message: string) => {
    setInfoModalMessage(message);
    setShowInfoModal(true);
  };

  const shareProverb = async (platform?: string) => {
    const proverb = proverbs[activeProverb];
    const shareText = `"${proverb.text}" - ${proverb.origin}`;
    const shareUrl = window.location.href;

    // Fermez la modale de partage une fois l'action lancée
    setShowShareModal(false); 
    
    if (platform) {
      // Partage sur des plateformes spécifiques
      let shareLink = '';
      
      switch(platform) {
        case 'twitter':
          shareLink = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
          break;
        case 'facebook':
          shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
          break;
        case 'whatsapp':
          shareLink = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
          break;
        case 'linkedin':
          shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
          break;
        case 'email':
          shareLink = `mailto:?subject=${encodeURIComponent('Un proverbe plein de sagesse')}&body=${encodeURIComponent(shareText + '\n\n' + shareUrl)}`;
          break;
        default:
          break;
      }
      
      if (shareLink) {
        window.open(shareLink, '_blank');
        return;
      }
    }
    
    // Partage natif ou copie dans le presse-papiers
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Un proverbe plein de sagesse',
          text: shareText,
          url: shareUrl,
        });
        console.log('Proverbe partagé avec succès !');
      } catch (error) {
        console.error('Erreur lors du partage :', error);
      }
    } else {
      // Fallback pour les navigateurs qui ne supportent pas l'API de partage
      navigator.clipboard.writeText(shareText).then(() => {
        showInfo('Le proverbe a été copié dans le presse-papiers !');
      });
    }
  };

  const saveProverb = (index?: number) => {
    const proverbIndex = index !== undefined ? index : activeProverb;
    const proverb = proverbs[proverbIndex];
    const savedProverbs = JSON.parse(localStorage.getItem('savedProverbs') || '[]');
    const isProverbAlreadySaved = savedProverbs.some((p: Proverb) => p.text === proverb.text);

    if (!isProverbAlreadySaved) {
      const updatedProverbs = [...savedProverbs, proverb];
      localStorage.setItem('savedProverbs', JSON.stringify(updatedProverbs));
      showInfo("Proverbe enregistré !");
    } else {
      showInfo("Ce proverbe est déjà enregistré.");
    }
  };

  return (
    <section id="culture" className="py-24 px-4 bg-gradient-to-b from-[#F8F4E9] to-[#E8E2D6] relative overflow-hidden">
      {/* ... (votre code JSX existant) */}

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] font-light tracking-widest text-sm mb-2 block">SAGESSE ANCESTRALE</span>
          <h2 className="font-cinzel text-4xl md:text-5xl mb-4 text-[#0A142F]">
            Trésors de <span className="text-[#D4AF37]">Sagesse</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] mx-auto mb-6"></div>
          <p className="text-[#0A142F]/80 max-w-2xl mx-auto text-lg leading-relaxed">
            Découvrez la profondeur et la richesse des proverbes africains, porteurs de connaissances millénaires
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-12 relative">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border-l-4 border-[#D4AF37] transform transition-all duration-500 hover:shadow-2xl">
            <div className="text-6xl text-[#D4AF37] opacity-30 mb-6 font-serif">{`"`}</div>
            
            <div className="relative pl-12">
              <div className="absolute left-0 top-2 w-1 h-16 bg-gradient-to-b from-[#D4AF37] to-[#B8860B] rounded-full"></div>
              
              <p className="font-playfair italic text-2xl md:text-3xl text-[#0A142F] mb-6 leading-relaxed">
                {proverbs[activeProverb].text}
              </p>
              
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <span className="inline-block bg-[#D4AF37]/10 text-[#0A142F] px-4 py-2 rounded-full text-sm font-medium mb-3">
                    {proverbs[activeProverb].category}
                  </span>
                  <p className="font-semibold text-[#B8860B]">{proverbs[activeProverb].origin}</p>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={prevProverb}
                    className="w-10 h-10 rounded-full bg-[#0A142F] text-white flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
                    aria-label="Proverbe précédent"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button 
                    onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                    className="w-10 h-10 rounded-full bg-[#0A142F] text-white flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
                    aria-label={isAutoPlaying ? "Arrêter le défilement" : "Démarrer le défilement"}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {isAutoPlaying ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m-8-12h12a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2V9a2 2 0 012-2z" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      )}
                    </svg>
                  </button>
                  <button 
                    onClick={nextProverb}
                    className="w-10 h-10 rounded-full bg-[#0A142F] text-white flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
                    aria-label="Proverbe suivant"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-[#0A142F] text-[#F8F4E9] rounded-2xl p-6 shadow-lg transform transition-all duration-500">
            <h4 className="font-semibold text-[#D4AF37] mb-3 flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
              </svg>
              Signification profonde
            </h4>
            <p className="leading-relaxed">{proverbs[activeProverb].explanation}</p>
            
            <div className="flex gap-3 mt-4">
              <div className="relative">
                {/* MODIFIER LE BOUTON POUR OUVRIR LA MODALE DE PARTAGE */}
                <button 
                  onClick={() => setShowShareModal(true)}
                  className="flex items-center gap-1 px-3 py-2 bg-[#D4AF37] text-[#0A142F] rounded-full hover:bg-[#B8860B] transition-colors text-sm font-medium"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
                  </svg>
                  Partager
                </button>
              </div>
              
              <button 
                onClick={() => saveProverb()}
                className="flex items-center gap-1 px-3 py-2 bg-[#D4AF37] text-[#0A142F] rounded-full hover:bg-[#B8860B] transition-colors text-sm font-medium"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"/>
                </svg>
                Enregistrer
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mb-12">
          {proverbs.map((_, index) => (
            <button
              key={index}
              onClick={() => selectProverb(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeProverb 
                  ? 'bg-[#D4AF37] w-8' 
                  : 'bg-[#0A142F]/30 hover:bg-[#0A142F]/50'
              }`}
              aria-label={`Voir le proverbe ${index + 1}`}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {proverbs.map((proverb, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-xl p-6 shadow-lg border-l-4 transition-all duration-300 cursor-pointer transform hover:-translate-y-1 hover:shadow-xl ${
                index === activeProverb 
                  ? 'border-[#D4AF37] scale-105 shadow-xl' 
                  : 'border-[#0A142F]/20 hover:border-[#D4AF37]/50'
              }`}
              onClick={() => selectProverb(index)}
            >
              <div className="text-4xl text-[#D4AF37] opacity-50 mb-3">{`"`}</div>
              <p className="font-playfair italic text-lg text-[#0A142F] mb-3 line-clamp-3">
                {proverb.text}
              </p>
              <span className="block text-sm font-medium text-[#B8860B] mb-2">{proverb.origin}</span>
              <span className="inline-block text-xs bg-[#D4AF37]/10 text-[#0A142F] px-2 py-1 rounded mb-4">
                {proverb.category}
              </span>
              
              <div className="flex gap-2 mt-4">
                {/* MODIFIER LE BOUTON POUR OUVRIR LA MODALE DE PARTAGE */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveProverb(index);
                    setShowShareModal(true);
                  }}
                  className="flex items-center gap-1 px-3 py-1 bg-[#0A142F] text-white rounded-full hover:bg-[#D4AF37] transition-colors text-xs"
                >
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
                  </svg>
                  Partager
                </button>
                
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    saveProverb(index);
                  }}
                  className="flex items-center gap-1 px-3 py-1 border border-[#0A142F] text-[#0A142F] rounded-full hover:bg-[#0A142F] hover:text-white transition-colors text-xs"
                >
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"/>
                  </svg>
                  Enregistrer
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-[#0A142F]/70 mb-6">Explorez davantage ces perles de sagesse</p>
          <div className="flex justify-center gap-4">
            {/* MODIFIER LE BOUTON POUR OUVRIR LA MODALE DE PARTAGE */}
            <button 
              onClick={() => setShowShareModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-[#0A142F] text-white rounded-full hover:bg-[#D4AF37] transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
              </svg>
              Partager
            </button>
            <button 
              onClick={() => saveProverb()}
              className="flex items-center gap-2 px-6 py-3 border-2 border-[#0A142F] text-[#0A142F] rounded-full hover:bg-[#0A142F] hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"/>
              </svg>
              Enregistrer
            </button>
          </div>
        </div>
      </div>

      {/* AJOUTEZ ICI LES MODALES AVANT LA FERMETURE DE LA SECTION */}
      {/* Modale d'Information (remplace les alertes) */}
      <Modal 
        isOpen={showInfoModal} 
        onClose={() => setShowInfoModal(false)}
        title="Notification"
      >
        <p className="text-[#0A142F]">{infoModalMessage}</p>
        <div className="flex justify-end mt-4">
            <button 
                onClick={() => setShowInfoModal(false)}
                className="px-4 py-2 bg-[#D4AF37] text-[#0A142F] rounded-full hover:bg-[#B8860B] transition-colors text-sm font-medium"
            >
                Compris
            </button>
        </div>
      </Modal>

      {/* Modale de Partage */}
      <Modal 
        isOpen={showShareModal} 
        onClose={() => setShowShareModal(false)}
        title="Partager ce Proverbe"
      >
          <p className="mb-4 text-[#0A142F]/80">
              Choisissez une plateforme pour partager la sagesse :
          </p>
          <div className="grid grid-cols-2 gap-3">
              <button 
                  onClick={() => shareProverb('twitter')}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0A142F] text-white rounded-md hover:bg-[#D4AF37] transition-colors text-sm"
              >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/></svg>
                  Twitter
              </button>
              <button 
                  onClick={() => shareProverb('facebook')}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0A142F] text-white rounded-md hover:bg-[#D4AF37] transition-colors text-sm"
              >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z"/></svg>
                  Facebook
              </button>
              <button 
                  onClick={() => shareProverb('whatsapp')}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0A142F] text-white rounded-md hover:bg-[#D4AF37] transition-colors text-sm"
              >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.864 3.49"/></svg>
                  WhatsApp
              </button>
              <button 
                  onClick={() => shareProverb('linkedin')}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0A142F] text-white rounded-md hover:bg-[#D4AF37] transition-colors text-sm"
              >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.7 3H4.3A1.3 1.3 0 0 0 3 4.3v15.4A1.3 1.3 0 0 0 4.3 21h15.4a1.3 1.3 0 0 0 1.3-1.3V4.3A1.3 1.3 0 0 0 19.7 3zM8.339 18.338H5.667v-8.59h2.672v8.59zM7.004 8.574a1.548 1.548 0 1 1 0-3.096 1.548 1.548 0 0 1 0 3.096zm11.335 9.764H15.67v-4.177c0-.996-.018-2.278-1.388-2.278-1.39 0-1.601 1.086-1.601 2.206v4.25h-2.667v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.779 3.203 4.092v4.71z"/></svg>
                  LinkedIn
              </button>
              <button 
                  onClick={() => shareProverb('email')}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0A142F] text-white rounded-md hover:bg-[#D4AF37] transition-colors text-sm"
              >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z"/></svg>
                  Email
              </button>
              <button 
                  onClick={() => shareProverb()}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0A142F] text-white rounded-md hover:bg-[#D4AF37] transition-colors text-sm"
              >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
                  Copier
              </button>
          </div>
      </Modal>
    </section>
  );
}