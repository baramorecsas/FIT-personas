export interface Persona {
  id: string;
  name: string;
  role: string;
  quote: string;
  quoteAbove: string;
  avatarId: string;
  archetype: string;
  bio: string;
  mainNeed: {
    quote: string;
    bullets: string[];
    extraNote: string;
  };
  behavior: {
    bullets: string[];
    ignores: string[];
    pattern: string;
  };
  microMoments: string[];
  mindset: {
    bullets: string[];
    internalDialogue: string[];
  };
  relationToBank: {
    text: string;
    bullet: string;
  };
  barriers: {
    bullets: string[];
    bullet: string;
  };
  implications: {
    doBullets: string[];
    doQuotes: string[];
    dontBullets: string[];
    dontQuotes: string[];
  };
  timing: TimingMoment[];
  financialReality: {
    bullets: string[];
    bullet: string;
  };
  businessSignificance: {
    bullets: string[];
    bullet: string;
  };
  techSavviness: number;
  mobileVsDesktop: number;
  accessibilityNeed: string;
  demographics: {
    age: number;
    location: string;
    education: string;
    occupation: string;
    status: string;
  };
  dailyTools: DailyTool[];
  colors: {
    primary: string;
    lightBg: string;
    border: string;
    badge: string;
    gradient: string;
    avatarBg: string;
  };
}

export interface TimingMoment {
  moment: string;
  target: string;
  goal: string;
}

export interface DailyTool {
  name: string;
  icon: string;
}

export interface StickyNote {
  id: string;
  personaId: string;
  text: string;
  author: string;
  createdAt: string;
  color: 'yellow' | 'blue' | 'pink' | 'purple' | 'green';
}
