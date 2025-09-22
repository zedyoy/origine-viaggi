import { CtaButton } from './CtaButton';

export function MissionSection() {
  return (
    <section className="py-12 lg:py-20 bg-muted">
      <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 lg:mb-12">
          La mia missione
        </h2>
        
        <blockquote className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-medium text-muted-foreground leading-relaxed italic">
          "Viaggiare significa molto più che visitare luoghi. È un'opportunità per 
          crescere, connettersi con persone straordinarie e scoprire parti di noi 
          che non sapevamo esistessero. Ogni viaggio che organizzo è pensato per 
          creare momenti autentici che rimarranno per sempre nella memoria e nel cuore."
        </blockquote>
        
        <div className="mt-6 lg:mt-8 w-16 lg:w-20 h-1 bg-primary mx-auto rounded-full" />
        
        {/* Mobile-First CTA Button */}
        <div className="mt-8 lg:mt-10">
          <CtaButton text="Vivi questa esperienza" size="lg" />
        </div>
      </div>
    </section>
  );
}