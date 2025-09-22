import { Instagram, Youtube, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onNavigateToPrivacy: () => void;
}

export function Footer({ onNavigateToPrivacy }: FooterProps) {
  return (
    <footer className="bg-black text-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Mobile-First: Single Column, then 3 columns on desktop */}
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Mobile-First: Info principale */}
          <div className="text-center lg:text-left">
            <h3 className="text-xl lg:text-2xl font-bold mb-3 lg:mb-4 text-white">Dario</h3>
            <p className="text-gray-300 leading-relaxed mb-4 lg:mb-6 text-sm lg:text-base">
              Travel Creator e Curatore di Esperienze autentiche. 
              Da oltre 5 anni organizzo viaggi unici che trasformano 
              il modo di vedere il mondo.
            </p>
            <div className="space-y-2 flex flex-col items-center lg:items-start">
              <div className="flex items-center gap-3 text-gray-200">
                <Mail className="w-4 h-4" />
                <span className="text-sm lg:text-base">origineviaggi@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-200">
                <Phone className="w-4 h-4" />
                <span className="text-sm lg:text-base">+39 123 456 7890</span>
              </div>
            </div>
          </div>

          {/* Mobile-First: Link utili */}
          <div className="text-center lg:text-left">
            <h4 className="text-lg font-semibold mb-3 lg:mb-4 text-white">Link Utili</h4>
            <ul className="space-y-3">
              <li>
                <a href="#chi-sono" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base block py-1">
                  Chi sono
                </a>
              </li>
              <li>
                <a href="#viaggio" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base block py-1">
                  Il Viaggio
                </a>
              </li>
              <li>
                <a href="#testimonianze" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base block py-1">
                  Testimonianze
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base block py-1">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#iscrizione" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base block py-1">
                  Partecipa
                </a>
              </li>
            </ul>
          </div>

          {/* Mobile-First: Social e contatti */}
          <div className="text-center lg:text-left">
            <h4 className="text-lg font-semibold mb-3 lg:mb-4 text-white">Seguimi</h4>
            <div className="space-y-3 lg:space-y-4 mb-4 lg:mb-6">
              <button 
                onClick={() => {
                  try {
                    window.open('https://www.instagram.com/_dario.falbo_/', '_blank', 'noopener,noreferrer');
                  } catch (e) {
                    console.log('Link Instagram: https://www.instagram.com/_dario.falbo_/');
                    alert('Link Instagram: https://www.instagram.com/_dario.falbo_/');
                  }
                }}
                className="flex items-center justify-center lg:justify-start gap-3 text-gray-300 hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-3 rounded-lg hover:bg-white/10 w-full lg:w-auto"
                style={{ minHeight: '44px' }}
              >
                <Instagram className="w-5 h-5" />
                <span className="text-sm lg:text-base">@_dario.falbo_</span>
              </button>
              <button 
                onClick={() => {
                  try {
                    window.open('https://www.tiktok.com/@dario.falbo', '_blank', 'noopener,noreferrer');
                  } catch (e) {
                    console.log('Link TikTok: https://www.tiktok.com/@dario.falbo');
                    alert('Link TikTok: https://www.tiktok.com/@dario.falbo');
                  }
                }}
                className="flex items-center justify-center lg:justify-start gap-3 text-gray-300 hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-3 rounded-lg hover:bg-white/10 w-full lg:w-auto"
                style={{ minHeight: '44px' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-.88-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                </svg>
                <span className="text-sm lg:text-base">dario.falbo</span>
              </button>
            </div>
            
            <p className="text-gray-400 text-xs lg:text-sm">
              Condivido ogni giorno contenuti sui viaggi, 
              consigli e dietro le quinte delle nostre avventure.
            </p>
          </div>
        </div>

        {/* Mobile-First: Separatore */}
        <div className="border-t border-gray-700 mt-8 lg:mt-12 pt-6 lg:pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs lg:text-sm text-center lg:text-left">
              © 2024 Dario. Tutti i diritti riservati.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 text-xs lg:text-sm text-gray-400 text-center">
              <button 
                onClick={onNavigateToPrivacy}
                className="hover:text-white transition-colors cursor-pointer py-2 px-3 rounded-lg hover:bg-white/10"
                style={{ minHeight: '44px' }}
              >
                Privacy Policy
              </button>
              <a href="#" className="hover:text-white transition-colors py-2 px-3 rounded-lg hover:bg-white/10 block" style={{ minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Termini di Servizio</a>
              <a href="#" className="hover:text-white transition-colors py-2 px-3 rounded-lg hover:bg-white/10 block" style={{ minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}