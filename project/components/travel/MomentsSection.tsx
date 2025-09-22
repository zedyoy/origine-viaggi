import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { CtaButton } from './CtaButton';

export function MomentsSection() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Momenti dalle nostre avventure
          </h2>
          <p className="text-xl text-muted-foreground">
            Ogni viaggio è una storia che vale la pena raccontare
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1499591934245-40b55745b905?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBtYXAlMjBjYW1lcmElMjBub3RlYm9va3xlbnwxfHx8fDE3NTgwMjc5MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Momenti di viaggio con mappa, penna e fotocamera"
            className="w-full h-96 object-cover rounded-2xl shadow-xl"
          />
          
          {/* Overlay con pulsante */}
          <div className="absolute inset-0 bg-black/40 rounded-2xl flex items-center justify-center">
            <div className="text-center text-white">
              <h3 className="text-2xl font-bold mb-4">
                Scopri i momenti più belli
              </h3>
              <p className="text-lg mb-6">
                Foto, video e storie dai nostri viaggi passati
              </p>
              <Button className="bg-primary hover:bg-primary-600 text-primary-foreground px-8 py-3 rounded-lg border-0">
                Guarda di più dai viaggi passati
              </Button>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <CtaButton text="Scrivi la tua storia di viaggio" size="lg" />
        </div>
      </div>
    </section>
  );
}