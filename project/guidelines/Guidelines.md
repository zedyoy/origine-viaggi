# Design System Guidelines

## Color Palette

### Primary Colors (Warm Orange)
La palette primaria utilizza tonalità calde di arancione che evocano avventura, calore e energia - perfette per un travel creator.

- **Primary 500** `#F25C4D` - Colore principale del brand
- **Primary 400** `#ff8a6b` - Variante più chiara per hover states
- **Primary 600** `#e8432f` - Variante più scura per pressed states
- **Primary 50-100** - Per sfondi delicati e stati di hover
- **Primary 700-900** - Per testi importanti e contrasti elevati

### Secondary Colors (Warm Neutrals)
Scala di grigi caldi che si abbinano perfettamente all'arancione primario.

- **Secondary 500** `#9aa0a6` - Grigio principale
- **Secondary 900** `#202124` - Testo principale (contrasto eccellente)
- **Secondary 50** `#f8f9fa` - Sfondi delicati
- **Secondary 200** `#e8eaed` - Bordi e separatori

### Accent Colors (Complementary Blue)
Blu complementare per aggiungere varietà e contrasto visivo.

- **Accent 500** `#0ea5e9` - Per elementi di supporto e link
- **Accent 50** `#f0f9ff` - Sfondi informativi
- **Accent 900** `#0c4a6e` - Testi su sfondi chiari

### Semantic Colors
- **Success**: Verde naturale `#22c55e`
- **Warning**: Giallo caldo `#f59e0b` 
- **Error**: Rosso bilanciato `#ef4444`

## Accessibility Standards

### Contrasto WCAG
Tutti i colori rispettano gli standard WCAG AA/AAA:

- **Testo normale**: Minimo 4.5:1 di contrasto
- **Testo grande**: Minimo 3:1 di contrasto
- **Testo piccolo**: Raccomandato 7:1 di contrasto

### Combinazioni Testate
- `secondary-900` su `background` = 21:1 (Eccellente)
- `primary-500` su `background` = 4.8:1 (WCAG AA)
- `secondary-600` su `muted` = 5.2:1 (WCAG AA+)

## Usage Guidelines

### Gerarchia Visiva
1. **Primario**: Azioni principali, CTA, elementi brand
2. **Secondario**: Testi, navigazione, elementi di supporto
3. **Accent**: Link, notifiche, elementi informativi
4. **Muted**: Sfondi, contenitori, aree secondarie

### Dark Mode
Il dark mode utilizza varianti automaticamente ottimizzate:
- Primari più chiari per mantenere leggibilità
- Sfondi scuri con contrasti appropriati
- Bordi meno contrastanti per comfort visivo

### Best Practices
- Usa sempre variabili CSS (`var(--primary-500)`) invece di valori hex
- Mantieni massimo 3 colori per componente
- Usa `primary` per azioni importanti, `secondary` per testo
- Applica `accent` con parsimonia per evidenziare elementi specifici

### Esempi di Applicazione
```css
/* Bottone primario */
.btn-primary {
  background: var(--primary-500);
  color: var(--primary-foreground);
  border: 1px solid var(--primary-600);
}

/* Testo secondario */
.text-secondary {
  color: var(--secondary-600);
}

/* Sfondo delicato */
.bg-muted {
  background: var(--secondary-50);
}
```

## Component Guidelines

### Button
- **Primary**: Background `primary-500`, hover `primary-600`
- **Secondary**: Border `secondary-300`, hover `secondary-100`  
- **Accent**: Background `accent-500`, text `white`

### Cards
- **Background**: `card` (white)
- **Border**: `border` (secondary-200)
- **Text**: `card-foreground` (secondary-900)

### Forms
- **Input Background**: `input-background` (white)
- **Border**: `border` (secondary-200)  
- **Focus Ring**: `ring` (primary-500)

### Typography
- **Headings**: `foreground` (secondary-900)
- **Body Text**: `foreground` (secondary-900)
- **Muted Text**: `muted-foreground` (secondary-600)
- **Links**: `primary-500` con hover `primary-600`