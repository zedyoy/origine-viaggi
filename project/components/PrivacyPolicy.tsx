import { ArrowLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header con pulsante back */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-[#F25C4D] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Torna alla home
          </button>
        </div>
      </div>

      {/* Contenuto Privacy Policy */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="prose prose-lg max-w-none">
          <h1><strong>Privacy policy di </strong><a href="http://www.testsite.com/"><strong>www.testsite.com</strong></a></h1>
          <p>Ultimo aggiornamento: [data]</p>
          <p>Siamo [Nome dell'azienda]. Questa privacy policy descrive come raccogliamo, utilizziamo e proteggiamo le tue informazioni personali quando utilizzi i nostri servizi.</p>
          <p>Ci puoi contattare a [indirizzo email].</p>
          
          <hr className="my-8" />
          
          <h2><strong>Indice</strong></h2>
          <ul>
            <li>Introduzione</li>
            <li>Informazioni di contatto</li>
            <li>Tipologie di dati raccolti</li>
            <li>Modalità e luogo del trattamento dei dati personali</li>
            <li>Informazioni dettagliate sul trattamento dei dati personali</li>
            <li>Ulteriori informazioni</li>
            <li>I tuoi diritti in base al Regolamento Generale sulla Protezione dei Dati (GDPR)</li>
            <li>Ulteriori informazioni se la tua sede è in Svizzera</li>
            <li>Ulteriori informazioni se la tua sede è in Brasile</li>
            <li>Ulteriori informazioni se la tua sede è in California</li>
            <li>Ulteriori informazioni se la tua sede è in Virginia</li>
            <li>Ulteriori informazioni se la tua sede è in Colorado</li>
            <li>Ulteriori informazioni se la tua sede è in Connecticut</li>
            <li>Ulteriori informazioni se la tua sede è in Utah</li>
            <li>Ulteriori informazioni sul trattamento e la raccolta dei dati</li>
            <li>Definizioni e riferimenti legali</li>
          </ul>
          
          <hr className="my-8" />
          
          <h2><strong>Introduzione</strong></h2>
          <p><strong>Cosa contiene questa policy?</strong>
          Il presente documento spiega come questo sito web raccoglie, utilizza e protegge i tuoi dati personali per raggiungere le finalità delineate.</p>
          <p><strong>Cosa sono i dati personali?</strong>
          I dati personali sono informazioni che possono essere utilizzate per identificarti direttamente o indirettamente, come nome, cognome, e-mail, tecnologie di tracciamento (ad esempio cookie o pixel di tracciamento), attività e informazioni sul dispositivo utilizzato. Puoi trovare informazioni dettagliate sui tipi di dati raccolti nelle sezioni dedicate di questa privacy policy o nei messaggi mostrati prima della raccolta.</p>
          <p>Questo documento è stato creato utilizzando un <a href="https://www.iubenda.com/it/help/105832">modello di informativa privacy.</a></p>
          
          <hr className="my-8" />
          
          <h2><strong>Informazioni di contatto</strong></h2>
          <p><strong>Indirizzo:</strong><br />
          [Via]<br />
          [Città, CAP]<br />
          [Stato]</p>
          <p><strong>E-mail:</strong> [indirizzo e-mail]</p>
          <p><strong>Telefono:</strong> [numero di telefono]</p>
          
          <hr className="my-8" />
          
          <h2><strong>Tipologie di dati raccolti</strong></h2>
          <p>I dati personali raccolti da questo sito, in modo autonomo o tramite terze parti, possono includere:</p>
          <ul>
            <li>nome;</li>
            <li>cognome;</li>
            <li>indirizzo e-mail;</li>
            <li>strumenti di tracciamento;</li>
            <li>dati di utilizzo</li>
          </ul>
          <p>Dettagli completi su ciascuna tipologia di dati personali raccolti sono forniti nelle sezioni dedicate di questa privacy policy o mediante specifici testi informativi visualizzati prima della raccolta dei dati stessi. I dati personali possono essere liberamente forniti da te o, nel caso di dati di utilizzo, raccolti automaticamente durante l'uso di questo sito web. Se non diversamente specificato, tutti i dati richiesti da questo sito web sono obbligatori. Il rifiuto di comunicarli potrebbe impedire a questo sito web di fornire i propri servizi.
          Nei casi in cui questo sito web indichi alcuni dati come facoltativi, sei libero di astenerti dal comunicare tali dati, senza che ciò abbia alcuna conseguenza sulla disponibilità del servizio o sulla sua operatività.</p>
          <p>L'eventuale utilizzo di cookie - o di altri strumenti di tracciamento - da parte di questo sito web o dei titolari dei servizi terzi utilizzati da questo sito web ha la finalità di fornire il servizio da te richiesto, oltre alle ulteriori finalità descritte nel presente documento.</p>
          <p>Ti assumi la responsabilità dei dati personali di terzi ottenuti, pubblicati o condivisi mediante questo sito web.</p>
          
          <hr className="my-8" />
          
          <h2><strong>Modalità e luogo del trattamento dei dati personali</strong></h2>
          <h3><strong>Modalità di trattamento</strong></h3>
          <p>Adottiamo le opportune misure di sicurezza volte ad impedire l'accesso, la divulgazione, la modifica o la distruzione non autorizzate dei dati personali. Il trattamento viene effettuato mediante strumenti informatici e/o telematici, con modalità organizzative e con logiche strettamente correlate alle finalità indicate.</p>
          <p>Oltre a noi, in alcuni casi, potrebbero avere accesso ai dati altri soggetti coinvolti nell'organizzazione di questo sito web (personale amministrativo, commerciale, marketing, legali).</p>
          <p>Ai dati possono avere accesso anche soggetti esterni nominati, se necessario, responsabili del trattamento da parte nostra.</p>
          <p>È sempre possibile richiedere l'elenco aggiornato di queste terze parti contattandoci attraverso i recapiti riportati in questo documento.</p>
          
          <h3><strong>Luogo</strong></h3>
          <p>I dati sono trattati presso le nostre sedi operative ed in ogni altro luogo in cui le parti coinvolte nel trattamento siano localizzate. I tuoi dati personali potrebbero essere trasferiti in un paese diverso da quello in cui ti trovi. Per ottenere ulteriori informazioni sul luogo del trattamento puoi fare riferimento alla sezione relativa ai dettagli sul trattamento dei dati personali.</p>
          
          <h3><strong>Periodo di conservazione</strong></h3>
          <p>Se non diversamente indicato in questo documento, i dati personali sono trattati e conservati per il tempo richiesto dalla finalità per la quale sono stati raccolti e potrebbero essere conservati per un periodo più lungo a causa di eventuali obbligazioni legali o sulla base del tuo consenso.</p>
          
          <hr className="my-8" />
          
          <h2><strong>I tuoi diritti sulla base del Regolamento Generale sulla Protezione dei Dati (GDPR)</strong></h2>
          <p>Puoi esercitare determinati diritti con riferimento ai tuoi dati da noi trattati. In particolare, nei limiti previsti dalla legge, hai il diritto di:</p>
          <ul>
            <li><strong>Revocare il tuo consenso in ogni momento.</strong> Puoi revocare il consenso al trattamento dei tuoi dati personali precedentemente espresso.</li>
            <li><strong>Opporti al trattamento dei tuoi dati.</strong> Puoi opporti al trattamento dei tuoi dati quando esso avviene in virtù di una base giuridica diversa dal consenso.</li>
            <li><strong>Accedere ai tuoi dati.</strong> Hai diritto ad ottenere informazioni sui dati che trattiamo, su determinati aspetti del trattamento ed a ricevere una copia dei dati trattati.</li>
            <li><strong>Verificare e chiedere la rettificazione.</strong> Puoi verificare la correttezza dei tuoi dati e richiederne l'aggiornamento o la correzione.</li>
            <li><strong>Ottenere la limitazione del trattamento dei tuoi dati.</strong> Puoi richiedere la limitazione del trattamento dei tuoi dati. In tal caso non tratteremo i tuoi dati per alcun altro scopo se non la loro conservazione.</li>
            <li><strong>Ottenere la cancellazione o rimozione dei tuoi dati personali.</strong> Puoi richiedere la cancellazione dei tuoi dati da parte nostra.</li>
            <li><strong>Ricevere i tuoi dati e farli trasferire ad altro titolare.</strong> Hai diritto di ricevere i tuoi dati in formato strutturato, di uso comune e leggibile da dispositivo automatico e, ove tecnicamente fattibile, di ottenerne il trasferimento senza ostacoli ad un altro titolare.</li>
            <li><strong>Proporre reclamo.</strong> Puoi proporre un reclamo all'autorità di controllo della protezione dei dati personali competente o agire in sede giudiziale.</li>
          </ul>
          
          <h3><strong>Come esercitare questi diritti</strong></h3>
          <p>Eventuali richieste di esercizio dei tuoi diritti possono essere indirizzate a noi. Tutti i nostri recapiti si trovano all'inizio di questo documento.</p>
          <p>La richiesta è gratuita e risponderemo nel più breve tempo possibile, in ogni caso entro un mese, fornendoti tutte le informazioni previste dalla legge.</p>
          <p>Eventuali rettifiche, cancellazioni o limitazioni del trattamento saranno comunicate da noi a ciascuno dei destinatari, se esistenti, a cui sono stati trasmessi i dati personali, salvo che ciò si riveli impossibile o implichi uno sforzo sproporzionato. Ti comunicheremo tali destinatari qualora tu lo richieda.</p>
          
          <hr className="my-8" />
          
          <h2><strong>Ulteriori informazioni sul trattamento e la raccolta dei dati</strong></h2>
          <h3><strong>Difesa in giudizio</strong></h3>
          <p>I tuoi dati personali possono essere utilizzati da parte nostra in giudizio o nelle fasi preparatorie alla sua eventuale instaurazione per la difesa da abusi nell'utilizzo di questo sito web o dei servizi connessi. Dichiari di essere consapevole che potremmo essere obbligati a rivelare i dati per ordine delle autorità pubbliche.</p>
          
          <h3><strong>Informazioni non contenute in questa policy</strong></h3>
          <p>Ulteriori informazioni in relazione al trattamento dei dati personali potranno essere richieste a noi in qualsiasi momento utilizzando gli estremi di contatto che si trovano all'inizio di questo documento.</p>
          
          <h3><strong>Modifiche a questa privacy policy</strong></h3>
          <p>Ci riserviamo il diritto di apportare modifiche alla presente privacy policy in qualunque momento notificandotelo su questa pagina e, se possibile, su questo sito web nonché, qualora tecnicamente e legalmente fattibile, inviandoti una notifica attraverso uno degli estremi di contatto di cui siamo in possesso. Si prega dunque di consultare con frequenza questa pagina, facendo riferimento alla data di ultima modifica indicata in fondo. Qualora le modifiche interessino trattamenti basati sul tuo consenso, provvederemo a raccogliere nuovamente il tuo consenso, se necessario.</p>
          
          <hr className="my-8" />
          
          <h2><strong>Definizioni e riferimenti legali</strong></h2>
          <dl className="space-y-4">
            <div>
              <dt><strong>Dati personali (o dati)</strong></dt>
              <dd>Costituisce dato personale qualunque informazione che, direttamente o indirettamente, anche in collegamento con qualsiasi altra informazione, ivi compreso un numero di identificazione personale, renda identificata o identificabile una persona fisica (in altre parole, te).</dd>
            </div>
            
            <div>
              <dt><strong>Dati di utilizzo</strong></dt>
              <dd>Per dati di utilizzo si intendono le informazioni raccolte automaticamente attraverso questo sito web o applicazioni di parti terze, tra cui gli indirizzi IP, le caratteristiche del browser e del sistema operativo, l'orario e il metodo per inoltrare la richiesta, lo stato della risposta, la durata della visita, la sequenza delle pagine consultate, e i dettagli relativi al dispositivo.</dd>
            </div>
            
            <div>
              <dt><strong>Questo sito web</strong></dt>
              <dd>Lo strumento mediante il quale sono raccolti e trattati i tuoi dati personali.</dd>
            </div>
            
            <div>
              <dt><strong>Servizio</strong></dt>
              <dd>Il servizio fornito da questo sito web così come definito nei Termini di servizio e su questo sito.</dd>
            </div>
            
            <div>
              <dt><strong>Cookie</strong></dt>
              <dd>I cookie sono strumenti di tracciamento che consistono in piccole porzioni di dati conservate all'interno del tuo browser.</dd>
            </div>
            
            <div>
              <dt><strong>Strumento di tracciamento</strong></dt>
              <dd>Per strumento di tracciamento s'intende qualsiasi tecnologia - es. cookie, identificativi univoci, web beacons, script integrati, e-tag e fingerprinting - che consenta di tracciarti, per esempio raccogliendo o salvando informazioni sul tuo dispositivo.</dd>
            </div>
          </dl>
          
          <hr className="my-8" />
          
          <p><strong>Informazioni su questo documento</strong></p>
          <p>Questo documento è stato creato utilizzando un <a href="https://www.iubenda.com/it/help/105832">modello di informativa privacy.</a></p>
          <p className="text-sm text-gray-500 mt-8">
            La presente informativa privacy è redatta sulla base di molteplici ordinamenti legislativi.
            Ove non diversamente specificato, questa informativa privacy riguarda esclusivamente questo sito web.
          </p>
        </div>
      </div>
    </div>
  );
}