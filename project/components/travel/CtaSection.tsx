import { useEffect } from 'react';
import { CheckCircle, Users } from 'lucide-react';

export function CtaSection() {
  useEffect(() => {
    // Carica lo script di Tally
    const loadTallyScript = () => {
      if (typeof window !== 'undefined') {
        const d = document;
        const w = "https://tally.so/widgets/embed.js";
        const v = function() {
          if (typeof (window as any).Tally !== "undefined") {
            (window as any).Tally.loadEmbeds();
          } else {
            d.querySelectorAll("iframe[data-tally-src]:not([src])").forEach((e: any) => {
              e.src = e.dataset.tallySrc;
            });
          }
        };
        
        if (typeof (window as any).Tally !== "undefined") {
          v();
        } else if (d.querySelector(`script[src="${w}"]`) == null) {
          const s = d.createElement("script");
          s.src = w;
          s.onload = v;
          s.onerror = v;
          d.body.appendChild(s);
        }
      }
    };

    loadTallyScript();
  }, []);

  return (
    <section id="iscrizione" className="py-12 lg:py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 lg:px-6">
        {/* Mobile-First Header */}
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3 lg:mb-4">
            Pronto a partire?
          </h2>
          <p className="text-base lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Fai il primo passo verso un'esperienza indimenticabile. Compila il modulo qui sotto e 
            ti contatterò personalmente per condividere tutti i dettagli del viaggio.
          </p>
        </div>

        {/* Mobile-First: Stack on mobile, side-by-side on desktop */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Mobile-First: Process steps first on mobile */}
          <div className="order-2 lg:order-2 space-y-6 lg:space-y-8">
            <div>
              <h3 className="text-xl lg:text-2xl font-semibold text-foreground mb-4 lg:mb-6 text-center lg:text-left">
                Cosa succede dopo?
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm lg:text-base">Chiamata conoscitiva</h4>
                    <p className="text-muted-foreground text-sm lg:text-base">Ti contatterò per una breve chiamata per conoscerti meglio</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm lg:text-base">Dettagli del viaggio</h4>
                    <p className="text-muted-foreground text-sm lg:text-base">Riceverai tutte le informazioni dettagliate su itinerario e costi</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm lg:text-base">Conferma posto</h4>
                    <p className="text-muted-foreground text-sm lg:text-base">Se tutto ti convince, procediamo con la prenotazione</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile-First Guarantee Box */}
            <div className="bg-accent p-4 lg:p-6 rounded-xl border border-border">
              <div className="flex items-center gap-3 mb-3 lg:mb-4">
                <Users className="w-5 h-5 lg:w-6 lg:h-6 text-accent-foreground" />
                <h4 className="font-semibold text-accent-foreground text-sm lg:text-base">Garanzia di qualità</h4>
              </div>
              <p className="text-accent-foreground/80 text-xs lg:text-sm leading-relaxed">
                Ogni viaggio è limitato a massimo 50 persone per garantire 
                un'esperienza intima e di qualità. I posti sono limitati!
              </p>
            </div>
          </div>

          {/* Mobile-First Form */}
          <div className="order-1 lg:order-1 w-full">
            <div className="bg-muted p-4 lg:p-8 rounded-2xl border border-border">
              <h3 className="text-xl lg:text-2xl font-semibold text-foreground mb-4 lg:mb-6 text-center lg:text-left">
                Modulo di Iscrizione
              </h3>
              
              <div className="w-full">
                <iframe 
                  data-tally-src="https://tally.so/embed/3EpObr?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1" 
                  loading="lazy" 
                  width="100%" 
                  height="320" 
                  frameBorder="0" 
                  marginHeight={0}
                  marginWidth={0}
                  title="Sei interessat*? Compila questo form (tranquill*, non mordo 😉)"
                  className="rounded-lg min-h-[280px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}