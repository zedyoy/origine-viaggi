import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Menu } from 'lucide-react';
import { useState } from 'react';

export function HeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Immagine di sfondo */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1660076549254-a929cebf5c1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHN1bnNldCUyMGNsb3VkcyUyMHBhbm9yYW1pY3xlbnwxfHx8fDE3NTgwMjc4NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Montagne al tramonto"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Header Mobile-First */}
      <header className="absolute top-0 left-0 right-0 z-20 p-4 lg:p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="text-white text-xl lg:text-2xl font-bold">
            Dario
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2 rounded-lg bg-black/20 backdrop-blur-sm border border-white/20"
            style={{ minHeight: '44px', minWidth: '44px' }}
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Desktop Navigazione */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-white/90">
            <button onClick={() => scrollToSection('chi-sono')} className="hover:text-white transition-colors text-sm lg:text-base">Chi sono</button>
            <button onClick={() => scrollToSection('viaggio')} className="hover:text-white transition-colors text-sm lg:text-base">Il Viaggio</button>
            <button onClick={() => scrollToSection('testimonianze')} className="hover:text-white transition-colors text-sm lg:text-base">Testimonianze</button>
            <button onClick={() => scrollToSection('faq')} className="hover:text-white transition-colors text-sm lg:text-base">FAQ</button>
            <Button 
              onClick={() => scrollToSection('iscrizione')}
              className="bg-primary hover:bg-primary-600 text-primary-foreground px-4 lg:px-6 py-2 text-sm lg:text-base rounded-lg border-0"
              style={{ minHeight: '44px' }}
            >
              Partecipa
            </Button>
          </nav>

          {/* Data */}
          <div className="hidden lg:block absolute top-6 right-6 text-white/70 text-sm">
            martedì 16 settembre 2025
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-black/90 backdrop-blur-sm border-t border-white/20 p-4">
            <nav className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('chi-sono')} className="text-white text-left py-3 px-4 hover:bg-white/10 rounded-lg transition-colors" style={{ minHeight: '44px' }}>Chi sono</button>
              <button onClick={() => scrollToSection('viaggio')} className="text-white text-left py-3 px-4 hover:bg-white/10 rounded-lg transition-colors" style={{ minHeight: '44px' }}>Il Viaggio</button>
              <button onClick={() => scrollToSection('testimonianze')} className="text-white text-left py-3 px-4 hover:bg-white/10 rounded-lg transition-colors" style={{ minHeight: '44px' }}>Testimonianze</button>
              <button onClick={() => scrollToSection('faq')} className="text-white text-left py-3 px-4 hover:bg-white/10 rounded-lg transition-colors" style={{ minHeight: '44px' }}>FAQ</button>
              <Button 
                onClick={() => scrollToSection('iscrizione')}
                className="bg-primary hover:bg-primary-600 text-primary-foreground text-left mt-2"
                style={{ minHeight: '48px' }}
              >
                Partecipa
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Contenuto centrale Mobile-First */}
      <div className="relative z-10 text-center text-white px-4 lg:px-6 max-w-4xl mx-auto">
        {/* Titolo principale Mobile-First */}
        <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 lg:mb-6 leading-tight">
          Scopri il mondo con me —<br />
          un viaggio unico verso <br />
          <span className="text-primary">DESTINAZIONE</span>
        </h1>

        {/* Sottotitolo Mobile-First */}
        <p className="text-lg sm:text-xl lg:text-2xl mb-8 lg:mb-10 text-white/90 max-w-3xl mx-auto leading-relaxed">
          Unisciti a un gruppo speciale per vivere un'avventura autentica curata personalmente da Dario.
        </p>

        {/* Pulsanti Mobile-First */}
        <div className="flex flex-col gap-4 sm:flex-row sm:gap-4 justify-center">
          <Button 
            onClick={() => scrollToSection('iscrizione')}
            className="bg-primary hover:bg-primary-600 text-primary-foreground px-6 lg:px-8 text-base lg:text-lg rounded-lg border-0 w-full sm:w-auto"
            size="lg"
            style={{ minHeight: '48px' }}
          >
            Partecipa ora
          </Button>
          <Button 
            onClick={() => scrollToSection('viaggio')}
            variant="outline"
            className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-secondary-900 px-6 lg:px-8 text-base lg:text-lg rounded-lg w-full sm:w-auto font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            size="lg"
            style={{ minHeight: '48px' }}
          >
            Scopri di più
          </Button>
        </div>
      </div>

      {/* Indicatore scroll */}
      <div className="absolute bottom-6 lg:bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}