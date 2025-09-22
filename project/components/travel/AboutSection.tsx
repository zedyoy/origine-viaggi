import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Instagram, Youtube } from 'lucide-react';
import { CtaButton } from './CtaButton';
import darioImage from 'figma:asset/c9f7d6ee97ddc4f7bfdd722e8499e27cb08fee60.png';

export function AboutSection() {
  return (
    <section id="chi-sono" className="py-12 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Mobile-First: Single Column Layout */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Mobile-First: Foto profilo prima del testo */}
          <div className="text-center order-1 lg:order-2">
            <div className="relative inline-block">
              <ImageWithFallback
                src={darioImage}
                alt="Dario - Travel Creator"
                className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 object-cover rounded-2xl mx-auto shadow-xl"
              />
            </div>
            <div className="mt-4 lg:mt-6">
              <h3 className="text-xl lg:text-2xl font-bold text-foreground">Dario</h3>
              <p className="text-base lg:text-lg text-muted-foreground mt-2">
                Travel Creator & Curatore di Esperienze
              </p>
            </div>
          </div>

          {/* Mobile-First: Testo principale */}
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 lg:mb-6 text-center lg:text-left">
              Chi sono
            </h2>
            <div className="space-y-4 text-base lg:text-lg text-muted-foreground leading-relaxed">
              <p>
                Ciao, sono Dario e la mia passione per i viaggi mi ha portato a esplorare 
                oltre 40 paesi in tutti i continenti. Non sono solo un viaggiatore, ma un 
                curatore di esperienze che crede fermamente nel potere trasformativo dei viaggi autentici.
              </p>
              <p>
                Negli ultimi anni ho organizzato decine di viaggi di gruppo, 
                sempre con l'obiettivo di creare connessioni vere tra le persone e 
                scoprire insieme luoghi straordinari lontani dalle rotte turistiche tradizionali.
              </p>
              <p>
                La mia missione è semplice: trasformare ogni viaggio in un'esperienza 
                di crescita personale, dove ogni partecipante può scoprire non solo nuovi 
                luoghi, ma anche nuovi aspetti di se stesso.
              </p>
            </div>

            {/* CTA Button Mobile-First */}
            <div className="mt-6 lg:mt-8 text-center lg:text-left">
              <CtaButton text="Inizia il tuo viaggio" size="lg" />
            </div>

            {/* Social links Mobile-First */}
            <div className="mt-6 lg:mt-8 text-center lg:text-left">
              <h3 className="text-lg font-semibold text-foreground mb-4">Seguimi online</h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => {
                    try {
                      window.open('https://www.instagram.com/_dario.falbo_/', '_blank', 'noopener,noreferrer');
                    } catch (e) {
                      console.log('Link Instagram: https://www.instagram.com/_dario.falbo_/');
                      alert('Link Instagram: https://www.instagram.com/_dario.falbo_/');
                    }
                  }}
                  className="flex items-center justify-center lg:justify-start gap-2 text-primary hover:text-primary-600 transition-colors cursor-pointer bg-transparent border-0 p-3 rounded-lg hover:bg-primary-50"
                  style={{ minHeight: '44px' }}
                >
                  <Instagram size={20} />
                  <span>@_dario.falbo_</span>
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
                  className="flex items-center justify-center lg:justify-start gap-2 text-primary hover:text-primary-600 transition-colors cursor-pointer bg-transparent border-0 p-3 rounded-lg hover:bg-primary-50"
                  style={{ minHeight: '44px' }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-.88-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                  </svg>
                  <span>dario.falbo</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}