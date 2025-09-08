'use client'
import { useState, useRef, useEffect } from 'react';
import Modal from './Modale2'; // N'oubliez pas d'importer la modale

type GalleryItem = {
  id: number;
  src: string;
  alt: string;
  title: string;
  category: string;
  description: string;
};

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement | null>(null);

  // NOUVEAUX ÉTATS POUR LES MODALES DE NOTIFICATION ET DE PARTAGE
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [infoModalMessage, setInfoModalMessage] = useState('');
  const [showShareModal, setShowShareModal] = useState(false);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      src: "./image7.jpg",
      alt: "Art africain traditionnel",
      title: "Symboles ancestraux",
      category: "art",
      description: "Œuvre inspirée des symboles traditionnels africains, porteurs de sagesse millénaire."
    },
    {
      id: 2,
      src: "./image11.jpg",
      alt: "Tissus africains colorés",
      title: "Textiles vibrants",
      category: "textile",
      description: "Tissages traditionnels aux couleurs éclatantes, racontant l'histoire des peuples."
    },
    {
      id: 3,
      src: "./image8.jpg",
      alt: "Masques traditionnels",
      title: "Masques cérémoniels",
      category: "art",
      description: "Masques utilisés dans les cérémonies traditionnelles, chargés de spiritualité."
    },
    {
      id: 4,
      src: "./image1.jpg",
      alt: "Motifs africains",
      title: "Motifs traditionnels",
      category: "design",
      description: "Patterns géométriques inspirés des arts ancestraux africains."
    },
    {
      id: 5,
      src: "./image10.jpg",
      alt: "Art contemporain africain",
      title: "Modernité africaine",
      category: "art",
      description: "Fusion entre techniques traditionnelles et expressions contemporaines."
    },
    {
      id: 6,
      src: "./image5.jpg",
      alt: "Créations artisanales",
      title: "Savoir-faire ancestral",
      category: "artisanat",
      description: "Pièces uniques créées par des artisans perpétuant des techniques ancestrales."
    },
    {
      id: 7,
      src: "./image13.jpg",
      alt: "Sculptures modernes",
      title: "Formes contemporaines",
      category: "sculpture",
      description: "Sculptures revisitant les formes traditionnelles avec des matériaux modernes."
    },
    {
      id: 8,
      src: "./image14.jpg",
      alt: "Peintures murales",
      title: "Murals urbains",
      category: "art",
      description: "Art mural contemporain s'inspirant des motifs et récits africains."
    },
    {
      id: 9,
      src: "./image9.jpg",
      alt: "Bijoux traditionnels",
      title: "Parures ethniques",
      category: "artisanat",
      description: "Bijoux artisanaux incorporant perles, métaux et symboles traditionnels."
    }
  ];

  const categories = ['all', 'art', 'textile', 'design', 'artisanat', 'sculpture'];
  
  const filteredItems = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

   const openModal = (item: GalleryItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
    document.body.style.overflow = 'auto';
  };

  // NOUVELLE FONCTION POUR GÉRER L'ENREGISTREMENT
  const saveItem = () => {
    if (selectedItem) {
      const savedItems = JSON.parse(localStorage.getItem('savedGalleryItems') || '[]');
      const isItemAlreadySaved = savedItems.some((item: GalleryItem) => item.id === selectedItem.id);

      if (!isItemAlreadySaved) {
        const updatedItems = [...savedItems, selectedItem];
        localStorage.setItem('savedGalleryItems', JSON.stringify(updatedItems));
        showInfo('Article ajouté aux favoris ! ❤️');
      } else {
        showInfo('Cet article est déjà dans vos favoris.');
      }
    }
    // Fermer la modale principale pour ne pas la laisser ouverte
    closeModal();
  };

  // NOUVELLE FONCTION POUR LE PARTAGE
  const shareItem = async () => {
    if (selectedItem) {
      const shareText = `Découvrez cette œuvre magnifique : "${selectedItem.title}" - ${selectedItem.alt}.`;
      
      if (navigator.share) {
        try {
          await navigator.share({
            title: selectedItem.title,
            text: shareText,
            url: window.location.href,
          });
          console.log('Article partagé avec succès !');
        } catch (error) {
          console.error('Erreur lors du partage :', error);
        }
      } else {
        navigator.clipboard.writeText(shareText).then(() => {
          showInfo('Description de l\'œuvre copiée dans le presse-papiers !');
        });
      }
    }
    // Fermer la modale principale pour ne pas la laisser ouverte
    closeModal();
  };
  
  // Fonction utilitaire pour afficher la modale d'information
  const showInfo = (message: string) => {
    setInfoModalMessage(message);
    setShowInfoModal(true);
  };

  // Fonction pour ouvrir la modale de partage avec les options
  const openShareModal = () => {
    // Ferme la modale principale
    closeModal();
    // Ouvre la modale de partage
    setShowShareModal(true);
  }

  // Fonction pour le partage sur les réseaux sociaux
  const shareOnPlatform = (platform: string) => {
    if (!selectedItem) return;
    const shareText = `Découvrez cette œuvre : "${selectedItem.title}" (${selectedItem.category})`;
    const shareUrl = window.location.href;
    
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
        shareLink = `mailto:?subject=${encodeURIComponent('Une œuvre artistique à découvrir')}&body=${encodeURIComponent(shareText + '\n\n' + shareUrl)}`;
        break;
      default:
        break;
    }
    
    if (shareLink) {
      window.open(shareLink, '_blank');
      setShowShareModal(false);
    }
  };


  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isModalOpen) closeModal();
        if (showInfoModal) setShowInfoModal(false);
        if (showShareModal) setShowShareModal(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isModalOpen, showInfoModal, showShareModal]);

  useEffect(() => {
    if (isModalOpen) {
      modalRef.current?.focus();
    }
  }, [isModalOpen]);

  return (
    <section id="artisanat" className="py-24 px-4 bg-gradient-to-b from-[#0A142F] to-[#1A1A2E] relative overflow-hidden">
      {/* Éléments décoratifs d'arrière-plan */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#D4AF37]/10 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0A142F] to-transparent"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] font-light tracking-widest text-sm mb-2 block">COLLECTION EXCLUSIVE</span>
          <h2 className="font-cinzel text-4xl md:text-5xl mb-4 text-[#F8F4E9]">
            Galerie <span className="text-[#D4AF37]">Artistique</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] mx-auto mb-6"></div>
          <p className="text-[#F8F4E9]/80 max-w-2xl mx-auto text-lg leading-relaxed">
            Explorez la diversité et la richesse des expressions artistiques africaines à travers les œuvres sélectionnées
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-3 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                activeFilter === category 
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#0A142F] shadow-lg' 
                  : 'bg-[#0A142F] text-[#F8F4E9] border border-[#D4AF37]/30 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]'
              }`}
            >
              {category === 'all' ? 'Tous' : category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="group relative rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-700 hover:scale-[1.02]"
              onClick={() => openModal(item)}
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={item.src} 
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A142F]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block text-xs bg-[#D4AF37] text-[#0A142F] px-3 py-1 rounded-full mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-white text-xl font-semibold mb-1">{item.title}</h3>
                  <p className="text-[#F1E5AC] text-sm">{item.alt}</p>
                </div>
                
                <div className="absolute top-4 right-4 w-10 h-10 bg-[#0A142F]/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal d'image agrandie */}
        {isModalOpen && selectedItem && (
          <div className="fixed inset-0 bg-[#0A142F]/95 z-50 flex items-center justify-center p-4">
            <div 
              ref={modalRef}
              className="relative bg-[#1A1A2E] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              tabIndex={0}
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#0A142F]/80 rounded-full flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A142F] transition-colors duration-300"
                aria-label="Fermer"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="aspect-square">
                  <img 
                    src={selectedItem.src} 
                    alt={selectedItem.alt}
                    className="w-full h-full object-contain"
                  />
                </div>
                
                <div className="p-8 flex flex-col justify-center">
                  <span className="text-[#D4AF37] text-sm font-medium mb-2">{selectedItem.category.toUpperCase()}</span>
                  <h3 className="text-2xl font-bold text-white mb-4">{selectedItem.title}</h3>
                  <p className="text-[#F8F4E9]/90 mb-6 leading-relaxed">{selectedItem.description}</p>
                  <div className="flex items-center gap-4">
                    {/* BOUTON AJOUTER AUX FAVORIS MAINTENANT FONCTIONNEL */}
                    <button 
                      onClick={saveItem}
                      className="flex items-center gap-2 text-[#D4AF37] hover:text-[#F1E5AC] transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                      Ajouter aux favoris
                    </button>

                    {/* BOUTON PARTAGER MAINTENANT FONCTIONNEL */}
                    <button 
                      onClick={openShareModal}
                      className="flex items-center gap-2 text-[#D4AF37] hover:text-[#F1E5AC] transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                      Partager
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODALE D'INFORMATION (REMPLACE LES ALERTES) */}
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
                OK
            </button>
        </div>
      </Modal>

      {/* MODALE DE PARTAGE (POUR LES OPTIONS) */}
      <Modal 
          isOpen={showShareModal} 
          onClose={() => setShowShareModal(false)}
          title="Partager cette œuvre"
      >
          <p className="mb-4 text-[#0A142F]/80">
              Choisissez une plateforme pour partager :
          </p>
          <div className="grid grid-cols-2 gap-3">
              <button onClick={() => shareOnPlatform('twitter')} className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0A142F] text-white rounded-md hover:bg-[#D4AF37] transition-colors text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/></svg>Twitter
              </button>
              <button onClick={() => shareOnPlatform('facebook')} className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0A142F] text-white rounded-md hover:bg-[#D4AF37] transition-colors text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z"/></svg>Facebook
              </button>
              <button onClick={() => shareOnPlatform('whatsapp')} className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0A142F] text-white rounded-md hover:bg-[#D4AF37] transition-colors text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.864 3.49"/></svg>WhatsApp
              </button>
              <button onClick={() => shareOnPlatform('linkedin')} className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0A142F] text-white rounded-md hover:bg-[#D4AF37] transition-colors text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.7 3H4.3A1.3 1.3 0 0 0 3 4.3v15.4A1.3 1.3 0 0 0 4.3 21h15.4a1.3 1.3 0 0 0 1.3-1.3V4.3A1.3 1.3 0 0 0 19.7 3zM8.339 18.338H5.667v-8.59h2.672v8.59zM7.004 8.574a1.548 1.548 0 1 1 0-3.096 1.548 1.548 0 0 1 0 3.096zm11.335 9.764H15.67v-4.177c0-.996-.018-2.278-1.388-2.278-1.39 0-1.601 1.086-1.601 2.206v4.25h-2.667v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.779 3.203 4.092v4.71z"/></svg>LinkedIn
              </button>
              <button onClick={() => shareOnPlatform('email')} className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0A142F] text-white rounded-md hover:bg-[#D4AF37] transition-colors text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z"/></svg>Email
              </button>
              <button onClick={shareItem} className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0A142F] text-white rounded-md hover:bg-[#D4AF37] transition-colors text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>Copier
              </button>
          </div>
      </Modal>

    </section>
  );
}