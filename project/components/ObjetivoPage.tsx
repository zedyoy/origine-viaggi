import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';
import { Lightbulb, Sparkles } from 'lucide-react';

interface ObjetivoPageProps {
  onCreateGoal: (goal: any) => void;
}

export function ObjetivoPage({ onCreateGoal }: ObjetivoPageProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [year, setYear] = useState('2025');

  const handleSubmit = () => {
    if (title && description) {
      onCreateGoal({
        title,
        description,
        year,
        createdAt: new Date()
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-6">
        {/* Titolo principale */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Trasforma i tuoi obiettivi in realtà
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ricevi un piano dettagliato con azioni concrete da fare ogni giorno per
            raggiungere il tuo obiettivo.
          </p>
        </div>

        {/* Card principale */}
        <Card className="bg-white shadow-lg rounded-2xl overflow-hidden mb-8">
          {/* Header colorato */}
          <div className="bg-gradient-to-r from-[#0067F2] to-[#00B374] p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-2">
              Qual è il tuo obiettivo per quest'anno?
            </h2>
            <p className="text-blue-100">
              Descrivi cosa vuoi raggiungere e riceverai un piano dettagliato
            </p>
          </div>

          <CardContent className="p-8 space-y-6">
            {/* Titolo dell'obiettivo */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Titolo dell'obiettivo
              </label>
              <Input
                id="title"
                placeholder="Es. Imparare a suonare la chitarra"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Descrizione dettagliata */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Descrivi il tuo obiettivo in dettaglio
              </label>
              <Textarea
                id="description"
                placeholder="Sii specifico! Es. Voglio imparare a suonare la chitarra partendo da zero. Il mio obiettivo è riuscire a suonare almeno 10 canzoni complete (accordi e ritmo) entro dicembre 2025. Voglio dedicare 30 minuti al giorno alla pratica..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full min-h-32"
              />
            </div>

            {/* Anno di completamento */}
            <div>
              <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
                Anno di completamento
              </label>
              <Input
                id="year"
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-32"
              />
            </div>

            {/* Box suggerimenti */}
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <div className="flex items-start gap-3">
                <Lightbulb className="text-[#0067F2] mt-1 flex-shrink-0" size={20} />
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">
                    💡 Per ricevere un piano super-dettagliato:
                  </h3>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li>• Includi numeri specifici (es. "10 canzoni", "5km", "2 ore al giorno")</li>
                    <li>• Specifica il tuo livello attuale (es. "principiante assoluto")</li>
                    <li>• Indica quanto tempo puoi dedicare (es. "30 minuti al giorno")</li>
                    <li>• Aggiungi eventuali scadenze intermedie</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Pulsante principale */}
            <div className="text-center pt-4">
              <Button
                onClick={handleSubmit}
                disabled={!title || !description}
                className="bg-[#0067F2] hover:bg-[#0052CC] text-white px-8 py-3 rounded-xl text-lg font-medium"
                size="lg"
              >
                <Sparkles className="mr-2" size={20} />
                Crea il mio piano dettagliato
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Sezione Come funziona */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-12">
            Come funziona?
          </h2>
          
          <div className="flex justify-center items-center gap-8 max-w-3xl mx-auto">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0067F2] text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4 mx-auto">
                1
              </div>
              <h3 className="font-medium text-gray-900 mb-2">
                Descrivi il tuo obiettivo
              </h3>
            </div>

            {/* Freccia */}
            <div className="text-gray-400">→</div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-[#00B374] text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4 mx-auto">
                2
              </div>
              <h3 className="font-medium text-gray-900 mb-2">
                Ricevi il piano personalizzato
              </h3>
            </div>

            {/* Freccia */}
            <div className="text-gray-400">→</div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4 mx-auto">
                3
              </div>
              <h3 className="font-medium text-gray-900 mb-2">
                Segui le attività giornaliere
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}