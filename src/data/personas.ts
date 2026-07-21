import { Persona } from '../types';

export const personas: Persona[] = [
  {
    id: 'petr',
    name: 'Petr',
    role: 'IT specialista',
    quote: '„Vím, že bych si měl odkládat… ale vždycky se to nějak rozplyne."',
    quoteAbove: 'Chci mít ve financích pořádek, ale nedaří se mi to udržet',
    avatarId: 'petr',
    archetype: 'Snaživý bez systému',
    bio: 'Petr není člověk, který by měl finanční problémy. Má stabilní práci, pravidelný příjem a většinou mu po zaplacení běžných výdajů něco zůstane. Právě proto má pocit, že by měl být dál. Měl by mít rezervu. Měl by mít větší jistotu. Měl by mít své finance pod kontrolou.\n\nPo výplatě si občas pošle peníze na spořicí účet a má dobrý pocit, že tentokrát to vyjde. Jenže pak přijde běžný život. Vyšší nákup, víkend s přáteli, dárek, servis auta. Nejsou to velké impulzivní nákupy. Peníze se prostě postupně rozpustí mezi ostatními výdaji.\n\nAplikaci George používá pravidelně. Večer na gauči často projíždí účet a snaží se pochopit, kam peníze odešly. Nehledá pomoc s investováním ani složité analýzy. Hledá odpověď na otázku, proč se mu nedaří dostat dál.\n\nNa konci měsíce se opakuje stejný pocit: "Zase jsem nic neušetřil." A nejvíc ho frustruje, že ví, že by to mělo jít. Má z čeho. Jen to neumí dlouhodobě udržet.',
    mainNeed: {
      quote: '„Pomoz mi vytvořit systém, který bude fungovat dlouhodobě."',
      bullets: [
        'odkládat pravidelně bez přemýšlení',
        'nepřicházet o peníze, které zbydou',
        'vytvořit si stabilní rezervu'
      ],
      extraNote: '👉 Petr nepoužívá George/FIT proto, že by nerozuměl financím. Používá ho, protože hledá způsob, jak své dobré úmysly přetavit v dlouhodobý návyk.'
    },
    behavior: {
      bullets: [
        'kontroluje účet pravidelně',
        'sleduje, kolik mu zbývá',
        'odkládá peníze nepravidelně',
        'spořicí účet používá jako dočasný buffer',
        'opakovaně "začíná od začátku"'
      ],
      ignores: [
        'dlouhé edukativní články',
        'komplexní finanční strategie',
        'pokročilé investiční produkty'
      ],
      pattern: 'odložím → použiju → začnu znovu'
    },
    microMoments: [
      '👉 Po výplatě si pošle část peněz na spořicí účet a má pocit, že tentokrát už buduje rezervu.',
      '👉 Na konci měsíce otevře George a říká si: "Jak je možné, že jsem zase na začátku?"',
      '👉 Když se snaží spořit, nemá jistotu, že to vydrží → vzdá to',
      '👉 Frustruje ho, když vidí doporučení bez jasného konkrétního kroku'
    ],
    mindset: {
      bullets: [
        'chce mít finance pod kontrolou',
        'není mu to jedno, cítí zodpovědnost',
        'cítí, že by v jeho věku měl být "dál"',
        'problém nevnímá jako nedostatek peněz ale neschopnost udržet je',
        'mentální model: "Musím si to nějak líp nastavit, ale nevím jak přesně."'
      ],
      internalDialogue: [
        '"Tentokrát na spořák už nesáhnu"',
        '"Nedělám nic špatně, tak proč nejsem dál?"',
        '"Možná bych to měl dělat nějak systematičtěji."'
      ]
    },
    relationToBank: {
      text: 'George = přehled, FIT = potenciální pomocník. Na rozdíl od Dagmar se FIT nevyhýbá. Je ochotný si doporučení přečíst. Potřebuje ale okamžitě pochopit, co má udělat dál. Ví, co se děje, neví, co s tím má dělat.',
      bullet: '👉 chce konkrétní guidance a akce'
    },
    barriers: {
      bullets: [
        'chybějící systém',
        'slabé finanční návyky',
        '"rozplynutí" přebytku',
        'opakovaná frustrace ze selhání'
      ],
      bullet: '👉 problém není neznalost, ale exekuce'
    },
    implications: {
      doBullets: [
        'automatizovat (trvalý příkaz / pravidla)',
        'dát jasný next step ("odlož X Kč teď")',
        'pracovat s jednoduchými návyky',
        'ukazovat pokrok (i malý)'
      ],
      doQuotes: [
        '"Nastavte si jednoduchý systém, který to udělá za vás."',
        '"Pošlete si X Kč hned po výplatě."',
        '"Třetí měsíc po sobě vám nejvíce peněz navíc odchází na restaurace a volný čas."',
        '"Pokud si po výplatě odložíte 1 500 Kč a 30 dní na ně nesáhnete, vytvoříte první rezervu během 4 měsíců."',
        '"Tento měsíc vám zůstalo o 4 200 Kč méně než obvykle. Nejvíce se na tom podílelo cestování"'
      ],
      dontBullets: [
        'pouze zobrazovat data',
        'komplexní analýzy',
        'obecné rady bez akce',
        'investice jako první krok'
      ],
      dontQuotes: [
        '"Měli byste lépe hospodařit."',
        '"Vaše výdaje jsou vysoké."',
        '"Začněte investovat."',
        '"Optimalizujte své finance."'
      ]
    },
    timing: [
      {
        moment: '1. Po výplatě (nejvyšší priorita)',
        target: 'Moment rozhodnutí',
        goal: 'Cíl: podpořit vytvoření rezervy, nastavit plán'
      },
      {
        moment: '2. Polovina měsíce',
        target: 'Moment korekce',
        goal: 'Cíl: upozornit na trend, dát možnost změnit chování'
      },
      {
        moment: '3. Při přesunu peněz ze spoření',
        target: 'Moment ohrožení cíle',
        goal: 'Cíl: připomenout souvislosti, ukázat dopad'
      },
      {
        moment: '4. Konec měsíce',
        target: 'Moment reflexe',
        goal: 'Cíl: vysvětlit výsledek, pojmenovat hlavní příčiny, podpořit další pokus'
      }
    ],
    financialReality: {
      bullets: [
        'pozitivní / neutrální rozpočet',
        'pravidelný příjem',
        'malý až střední přebytek',
        'rezerva < 1 měsíc'
      ],
      bullet: '👉 peníze vznikají, ale neudrží se v čase'
    },
    businessSignificance: {
      bullets: [
        'středně velký segment',
        'budování rezerv',
        'aktivaci spoření',
        'posun do další kategorie'
      ],
      bullet: '👉 nejvyšší potenciál změny chování'
    },
    techSavviness: 7,
    mobileVsDesktop: 20,
    accessibilityNeed: 'Jasné navigační nápovědy a přímé akční výzvy bez složitých přechodů.',
    demographics: {
      age: 31,
      location: 'Brno, Česká republika',
      education: 'Bc. z informatiky',
      occupation: 'IT specialista',
      status: 'Partnerka, bez dětí'
    },
    dailyTools: [
      { name: 'George', icon: 'Settings' },
      { name: 'Spotify', icon: 'Volume2' },
      { name: 'VS Code', icon: 'Code' },
      { name: 'Slack', icon: 'MessageSquare' }
    ],
    colors: {
      primary: 'bg-indigo-600 text-indigo-600',
      lightBg: 'bg-indigo-50/60 dark:bg-indigo-950/10',
      border: 'border-indigo-200 dark:border-indigo-900/30',
      badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
      gradient: 'from-indigo-500 to-indigo-600',
      avatarBg: '#E0E7FF'
    }
  }
];
