import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CtaButton } from './CtaButton';

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "Serve esperienza di viaggio precedente? Posso viaggiare da solo/a?",
      answer: "Assolutamente no! I miei viaggi sono pensati per tutti, dai principianti ai viaggiatori esperti. Anzi, molti partecipanti sono alla loro prima esperienza di viaggio di gruppo e si trovano benissimo. Creo sempre un ambiente accogliente dove tutti si sentono a proprio agio."
    },
    {
      question: "Quante persone includete solitamente?",
      answer: "I miei gruppi sono sempre piccoli, massimo 50 persone. Questo mi permette di curare ogni dettaglio, di conoscere personalmente ogni partecipante e di garantire un'esperienza più autentica e familiare."
    },
    {
      question: "Come funziona la scelta degli alloggi e dei pasti?",
      answer: "Scelgo sempre alloggi caratteristici che riflettono la cultura locale, dal piccolo hotel boutique alle guesthouse familiari. Per i pasti, prediligo ristoranti locali e esperienze culinarie autentiche, sempre includendo opzioni per ogni esigenza alimentare."
    },
    {
      question: "Cosa succede dopo aver inviato il modulo?",
      answer: "Ti contatterò entro 24 ore per una breve chiamata conoscitiva. Durante questa chiamata ti spiegherò tutti i dettagli del viaggio, risponderò alle tue domande e valuteremo insieme se il viaggio fa per te. Nessun impegno fino a quando non sarai completamente convinto!"
    },
    {
      question: "Cosa è incluso nel prezzo del viaggio?",
      answer: "Il prezzo include sempre: alloggi, la maggior parte dei pasti, tutte le attività programmate, trasporti locali e la mia assistenza completa. Gli unici extra sono di solito i voli per raggiungere la destinazione e alcuni pasti liberi per permetterti di esplorare autonomamente."
    },
    {
      question: "E se devo cancellare la prenotazione?",
      answer: "Ho una politica di cancellazione flessibile e comprensiva. Le condizioni esatte dipendono dalla tempistica di cancellazione e verranno spiegate chiaramente prima della conferma. La tua tranquillità è importante quanto il viaggio stesso."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 lg:py-20 bg-muted">
      <div className="max-w-4xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-8 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3 lg:mb-4">
            Domande Frequenti
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground">
            Tutto quello che vuoi sapere sui miei viaggi
          </p>
        </div>

        {/* Mobile-First FAQ Items */}
        <div className="space-y-3 lg:space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-4 lg:px-6 py-4 lg:py-5 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                style={{ minHeight: '60px' }}
              >
                <h3 className="text-base lg:text-lg font-semibold text-card-foreground pr-3 lg:pr-4 leading-tight">
                  {faq.question}
                </h3>
                {openFaq === index ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                )}
              </button>
              
              {openFaq === index && (
                <div className="px-4 lg:px-6 pb-4 lg:pb-5">
                  <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile-First Bottom Section */}
        <div className="mt-8 lg:mt-12 text-center space-y-4 lg:space-y-6">
          <div>
            <p className="text-sm lg:text-base text-muted-foreground mb-3 lg:mb-4">
              Non hai trovato la risposta che cercavi?
            </p>
            <button 
              onClick={() => document.getElementById('iscrizione')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-primary hover:text-primary-600 font-semibold transition-colors text-sm lg:text-base py-2 px-4 rounded-lg hover:bg-primary-50"
              style={{ minHeight: '44px' }}
            >
              Contattami direttamente →
            </button>
          </div>
          
          {/* Mobile-First CTA Button */}
          <div className="pt-2 lg:pt-4">
            <CtaButton text="Inizia ora" size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}