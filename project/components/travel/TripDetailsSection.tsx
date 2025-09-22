import { MapPin, Calendar, Activity, Globe } from 'lucide-react';
import { CtaButton } from './CtaButton';

export function TripDetailsSection() {
  const details = [
    {
      icon: MapPin,
      title: 'Luogo',
      value: '[DESTINAZIONE]',
      description: 'Un posto magico lontano dalle masse'
    },
    {
      icon: Calendar,
      title: 'Data',
      value: '[DATA o Periodo]',
      description: 'Periodo perfetto per visitare'
    },
    {
      icon: Activity,
      title: 'Attività',
      value: 'Esperienze autentiche',
      description: 'Trekking, cultura locale, gastronomia'
    },
    {
      icon: Globe,
      title: 'Lingua',
      value: 'Italiano',
      description: 'Viaggio completamente in italiano'
    }
  ];

  return (
    <section id="viaggio" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Cosa vivrai in questo viaggio
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ogni dettaglio è pensato per offrirti un'esperienza indimenticabile, 
            autentica e ricca di significato.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {details.map((detail, index) => {
            const IconComponent = detail.icon;
            return (
              <div key={index} className="text-center p-6 rounded-2xl bg-muted hover:shadow-lg transition-shadow border border-border">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {detail.title}
                </h3>
                <p className="text-xl font-bold text-primary mb-2">
                  {detail.value}
                </p>
                <p className="text-sm text-muted-foreground">
                  {detail.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <CtaButton text="Prenota il tuo posto" size="lg" />
        </div>
      </div>
    </section>
  );
}