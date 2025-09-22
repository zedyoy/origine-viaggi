import { Heart, Users, Key, Link2 } from 'lucide-react';
import { CtaButton } from './CtaButton';

export function WhyDifferentSection() {
  const features = [
    {
      icon: Heart,
      title: 'Esperienze autentiche',
      description: 'Immergiti nella cultura locale con attività uniche che solo i locali conoscono'
    },
    {
      icon: Users,
      title: 'Gruppo ristretto e affiatato',
      description: 'Massimo 50 persone per garantire connessioni vere e un\'atmosfera familiare'
    },
    {
      icon: Key,
      title: 'Accesso esclusivo',
      description: 'Luoghi segreti e esperienze private che non troverai nei tour tradizionali'
    },
    {
      icon: Link2,
      title: 'Connessioni durature',
      description: 'Amicizie che nascono in viaggio e continuano ben oltre il ritorno a casa'
    }
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Un viaggio, ma diverso
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Quello che rende speciali i miei viaggi non è solo la destinazione, 
            ma il modo in cui la viviamo insieme.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-lg transition-shadow text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <IconComponent className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <CtaButton text="Unisciti alla prossima avventura" size="lg" />
        </div>
      </div>
    </section>
  );
}