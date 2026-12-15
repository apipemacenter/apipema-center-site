export type StoreCategory = 'Serviços' | 'Moda' | 'Alimentação';

export type CardSurfaceTone = 'light' | 'olive';

export type BentoSpan = 'hero' | 'wide' | 'feature' | 'medium' | 'compact';

export interface StoreTheme {
  bg: string;
  bgGradient: string;
  surface: string;
  stageBg: string;
  stageTone: 'dark' | 'light';
  logoTreatment?: 'default' | 'invert-pearl' | 'invert-champagne';
  ribbonGradient?: string;
  ink: string;
  muted: string;
  accent: string;
  accentHover: string;
  accentText: string;
  accentSoft: string;
  navAccent?: string;
  navAccentHover?: string;
  secondary?: string;
  border: string;
  isDark?: boolean;
}

export interface StoreBrand {
  id: string;
  name: string;
  subtitle?: string;
  category: StoreCategory;
  summary: string;
  about: string;
  experience: string;
  highlights: [string, string, string];
  instagramUrl: string;
  instagramHandle: string;
  logo: string;
  width: number;
  height: number;
  logoScale?: 'wide' | 'tall' | 'compact';
  surfaceTone?: CardSurfaceTone;
  bentoSpan?: BentoSpan;
  theme: StoreTheme;
}

export const storeCategories: Array<'Todas' | StoreCategory> = [
  'Todas',
  'Serviços',
  'Moda',
  'Alimentação',
];

export const storeBrands: StoreBrand[] = [
  // Serviços
  {
    id: 'dryclean-usa',
    name: 'DryClean USA',
    category: 'Serviços',
    summary: 'Lavanderia especializada e cuidados sob medida para suas peças.',
    about:
      'A DryClean USA oferece lavanderia especializada com atenção aos tecidos delicados, roupas sociais e itens do dia a dia que exigem acabamento impecável.',
    experience:
      'No Apipema Center, você encontra praticidade para deixar e retirar suas peças no Jardim Apipema, combinando agilidade com o padrão reconhecido da marca.',
    highlights: [
      'Cuidado especializado para roupas sociais e tecidos delicados',
      'Acabamento profissional com foco em conservação',
      'Retirada prática no coração do Jardim Apipema',
    ],
    instagramUrl: 'https://www.instagram.com/drycleanusasalvador/',
    instagramHandle: '@drycleanusasalvador',
    logo: '/images/stores/dryclean-usa.webp',
    width: 260,
    height: 82,
    logoScale: 'wide',
    surfaceTone: 'light',
    bentoSpan: 'compact',
    theme: {
      bg: '#09244A',
      bgGradient:
        'radial-gradient(62% 52% at 24% 26%, rgba(30, 114, 210, 0.28) 0%, transparent 72%), linear-gradient(155deg, #0D3161 0%, #092347 56%, #05162E 100%)',
      surface: '#103466',
      stageBg: '#FFFFFF',
      stageTone: 'light',
      ribbonGradient: 'linear-gradient(90deg, #0A4E8F 0%, #EE2B54 100%)',
      ink: '#F2F7FF',
      muted: '#B6CBE6',
      accent: '#8AD0FF',
      accentHover: '#A9DDFF',
      accentText: '#071E3D',
      accentSoft: 'rgba(138, 208, 255, 0.14)',
      navAccent: '#0A4E8F',
      navAccentHover: '#073A6B',
      secondary: '#F43F63',
      border: 'rgba(138, 208, 255, 0.22)',
      isDark: true,
    },
  },
  {
    id: 'health-pilates',
    name: 'Health Pilates',
    category: 'Serviços',
    summary: 'Estúdio de pilates dedicado à saúde, postura e bem-estar.',
    about:
      'A Health Pilates reúne acompanhamento dedicado em um estúdio pensado para quem busca fortalecimento, mobilidade, equilíbrio postural e qualidade de vida.',
    experience:
      'Com fácil acesso e manobrista no Apipema Center, fica mais simples encaixar sua rotina de movimento e bem-estar ao longo da semana.',
    highlights: [
      'Acompanhamento focado em postura e mobilidade',
      'Ambiente claro, organizado e acolhedor',
      'Localização conveniente para a rotina no Jardim Apipema',
    ],
    instagramUrl: 'https://www.instagram.com/healthpilatesoficial/',
    instagramHandle: '@healthpilatesoficial',
    logo: '/images/stores/health-pilates.webp',
    width: 480,
    height: 154,
    logoScale: 'wide',
    surfaceTone: 'light',
    bentoSpan: 'medium',
    theme: {
      bg: '#0B334B',
      bgGradient:
        'radial-gradient(62% 52% at 24% 26%, rgba(28, 152, 218, 0.26) 0%, transparent 72%), linear-gradient(155deg, #104362 0%, #0B3148 56%, #061E2E 100%)',
      surface: '#11415E',
      stageBg: '#FFFFFF',
      stageTone: 'light',
      ribbonGradient: 'linear-gradient(90deg, #1590D0 0%, #78D5FA 56%, #4B6496 100%)',
      ink: '#F0F9FE',
      muted: '#B4D1E3',
      accent: '#78D5FA',
      accentHover: '#9CE1FD',
      accentText: '#062030',
      accentSoft: 'rgba(120, 213, 250, 0.14)',
      navAccent: '#1273A8',
      navAccentHover: '#0C557D',
      secondary: '#93B4E8',
      border: 'rgba(120, 213, 250, 0.22)',
      isDark: true,
    },
  },
  {
    id: 'barbearia-sinhozinho',
    name: 'Barbearia Sinhozinho',
    category: 'Serviços',
    summary: 'Barbearia tradicional com atendimento próximo e cuidados masculinos.',
    about:
      'A Barbearia Sinhozinho resgata o cuidado clássico de barbearia com cortes precisos, barba bem feita e atendimento personalizado sem pressa.',
    experience:
      'Um espaço confortável e tradicional dentro do Apipema Center para renovar o visual com praticidade e atenção aos detalhes.',
    highlights: [
      'Cortes clássicos e modernos com acabamento preciso',
      'Cuidado completo para barba e bem-estar masculino',
      'Atendimento próximo em ambiente tradicional',
    ],
    instagramUrl: 'https://www.instagram.com/barbeariasinhozinho/',
    instagramHandle: '@barbeariasinhozinho',
    logo: '/images/stores/barbearia-sinhozinho.webp',
    width: 336,
    height: 260,
    logoScale: 'tall',
    surfaceTone: 'light',
    bentoSpan: 'medium',
    theme: {
      bg: '#1D1A17',
      bgGradient:
        'radial-gradient(60% 50% at 24% 26%, rgba(201, 165, 107, 0.15) 0%, transparent 72%), linear-gradient(155deg, #25201C 0%, #1B1815 56%, #110F0D 100%)',
      surface: '#26211C',
      stageBg: '#FBF8F3',
      stageTone: 'light',
      ribbonGradient: 'linear-gradient(90deg, #23201D 0%, #C99E57 52%, #23201D 100%)',
      ink: '#F5EFE6',
      muted: '#C8BFB2',
      accent: '#D8B579',
      accentHover: '#E7CB97',
      accentText: '#191612',
      accentSoft: 'rgba(216, 181, 121, 0.15)',
      navAccent: '#23201D',
      navAccentHover: '#0F0E0D',
      secondary: '#C99E57',
      border: 'rgba(216, 181, 121, 0.24)',
      isDark: true,
    },
  },
  {
    id: 'la-formme',
    name: 'La Formme',
    subtitle: 'Centro de Estética por Marcella Peres',
    category: 'Serviços',
    summary: 'Centro de estética por Marcella Peres com protocolos personalizados.',
    about:
      'A La Formme Centro de Estética, assinada por Marcella Peres, oferece cuidados estéticos pensados para valorizar a beleza natural com sensibilidade e técnica.',
    experience:
      'Em um ambiente reservado e acolhedor no Apipema Center, cada atendimento prioriza conforto, escuta e bem-estar.',
    highlights: [
      'Protocolos estéticos voltados ao cuidado individual',
      'Ambiente reservado, leve e acolhedor',
      'Atendimento conduzido com atenção técnica',
    ],
    instagramUrl: 'https://www.instagram.com/laformme/',
    instagramHandle: '@laformme',
    logo: '/images/stores/la-formme.webp',
    width: 284,
    height: 260,
    logoScale: 'tall',
    surfaceTone: 'light',
    bentoSpan: 'feature',
    theme: {
      bg: '#4E252E',
      bgGradient:
        'radial-gradient(62% 52% at 24% 26%, rgba(196, 122, 134, 0.24) 0%, transparent 72%), linear-gradient(155deg, #5B2C36 0%, #48212A 56%, #31141B 100%)',
      surface: '#5D2E38',
      stageBg: '#FFF9FA',
      stageTone: 'light',
      ribbonGradient: 'linear-gradient(90deg, #A45B66 0%, #E8B1BB 100%)',
      ink: '#FDF3F5',
      muted: '#DEC2C8',
      accent: '#F0BDC6',
      accentHover: '#F7D2D9',
      accentText: '#33141C',
      accentSoft: 'rgba(240, 189, 198, 0.15)',
      navAccent: '#8E4452',
      navAccentHover: '#6E323E',
      secondary: '#E292A1',
      border: 'rgba(240, 189, 198, 0.24)',
      isDark: true,
    },
  },
  {
    id: 'anna-pegova',
    name: 'Anna Pegova',
    subtitle: 'Paris',
    category: 'Serviços',
    summary: 'Tradicional marca francesa de estética facial, corporal e dermocosméticos.',
    about:
      'A Anna Pegova traz a tradição da cosmetologia francesa para Salvador, unindo dermocosméticos reconhecidos e tratamentos faciais e corporais conduzidos com rigor.',
    experience:
      'Presente logo na fachada principal do Apipema Center, é um endereço de referência no Jardim Apipema para cuidados contínuos com a pele.',
    highlights: [
      'Tratamentos faciais e corporais com tradição francesa',
      'Linha completa de dermocosméticos da marca',
      'Acesso direto pela fachada do Apipema Center',
    ],
    instagramUrl: 'https://www.instagram.com/annapegovasalvador/',
    instagramHandle: '@annapegovasalvador',
    logo: '/images/stores/anna-pegova.svg',
    width: 329,
    height: 96,
    logoScale: 'wide',
    surfaceTone: 'light',
    bentoSpan: 'hero',
    theme: {
      bg: '#1B1816',
      bgGradient:
        'radial-gradient(60% 50% at 24% 26%, rgba(204, 173, 120, 0.16) 0%, transparent 72%), linear-gradient(155deg, #231F1C 0%, #191614 56%, #100E0D 100%)',
      surface: '#24201C',
      stageBg: '#13110F',
      stageTone: 'dark',
      logoTreatment: 'invert-champagne',
      ribbonGradient: 'linear-gradient(90deg, #B89762 0%, #E8D5B2 100%)',
      ink: '#F5EFE6',
      muted: '#C8BFAF',
      accent: '#D8BE90',
      accentHover: '#E8D3AC',
      accentText: '#191614',
      accentSoft: 'rgba(216, 190, 144, 0.15)',
      navAccent: '#231F20',
      navAccentHover: '#110F10',
      secondary: '#B89762',
      border: 'rgba(216, 190, 144, 0.24)',
      isDark: true,
    },
  },
  {
    id: 'abtm',
    name: 'ABTM',
    subtitle: 'Associação Baiana de Tênis de Mesa',
    category: 'Serviços',
    summary: 'Associação Baiana de Tênis de Mesa com treinos e prática esportiva.',
    about:
      'A ABTM (Associação Baiana de Tênis de Mesa) incentiva a prática, o aperfeiçoamento técnico e a convivência em torno do tênis de mesa em Salvador.',
    experience:
      'No Apipema Center, o espaço aproxima atletas, iniciantes e entusiastas do esporte em uma localização acessível e bem estruturada.',
    highlights: [
      'Espaço dedicado ao tênis de mesa em Salvador',
      'Ambiente voltado a treinos, técnica e comunidade esportiva',
      'Localização acessível no Jardim Apipema',
    ],
    instagramUrl: 'https://www.instagram.com/abtm_salvador/',
    instagramHandle: '@abtm_salvador',
    logo: '/images/stores/abtm.webp',
    width: 480,
    height: 119,
    logoScale: 'wide',
    surfaceTone: 'light',
    bentoSpan: 'medium',
    theme: {
      bg: '#071A5E',
      bgGradient:
        'radial-gradient(62% 52% at 24% 26%, rgba(230, 30, 42, 0.2) 0%, transparent 70%), linear-gradient(155deg, #0B247D 0%, #061856 56%, #030D33 100%)',
      surface: '#0C2475',
      stageBg: '#02165E',
      stageTone: 'dark',
      ribbonGradient: 'linear-gradient(90deg, #E61E2A 0%, #38BDF8 100%)',
      ink: '#F4F7FF',
      muted: '#B8C6EA',
      accent: '#F5F7FF',
      accentHover: '#DCE6FF',
      accentText: '#071A5E',
      accentSoft: 'rgba(245, 247, 255, 0.14)',
      navAccent: '#0D258A',
      navAccentHover: '#081A66',
      secondary: '#F0323E',
      border: 'rgba(184, 198, 234, 0.24)',
      isDark: true,
    },
  },
  {
    id: 'printt-cores',
    name: 'Printt Cores',
    category: 'Serviços',
    summary: 'Soluções gráficas, impressões e acabamentos para o dia a dia.',
    about:
      'A Printt Cores entrega soluções gráficas com fidelidade de cor, impressões rápidas e acabamentos pensados para atender projetos pessoais, acadêmicos e corporativos.',
    experience:
      'A conveniência de resolver materiais impressos e personalizados sem sair do Jardim Apipema, com atendimento ágil no Apipema Center.',
    highlights: [
      'Impressões coloridas com nitidez e atenção ao acabamento',
      'Soluções práticas para demandas pessoais e profissionais',
      'Atendimento ágil com fácil acesso no Jardim Apipema',
    ],
    instagramUrl: 'https://www.instagram.com/printtcores/',
    instagramHandle: '@printtcores',
    logo: '/images/stores/printt-cores.webp',
    width: 480,
    height: 125,
    logoScale: 'wide',
    surfaceTone: 'light',
    bentoSpan: 'medium',
    theme: {
      bg: '#0C244A',
      bgGradient:
        'radial-gradient(56% 48% at 22% 24%, rgba(236, 0, 140, 0.18) 0%, transparent 66%), radial-gradient(50% 44% at 80% 72%, rgba(0, 174, 239, 0.16) 0%, transparent 68%), linear-gradient(155deg, #102F60 0%, #0B2145 56%, #06132B 100%)',
      surface: '#123163',
      stageBg: '#FFFFFF',
      stageTone: 'light',
      ribbonGradient:
        'linear-gradient(90deg, #00AEEF 0%, #EC008C 36%, #FACC15 72%, #F97316 100%)',
      ink: '#F2F7FF',
      muted: '#B6C9E4',
      accent: '#F7C948',
      accentHover: '#FBD973',
      accentText: '#091B38',
      accentSoft: 'rgba(247, 201, 72, 0.14)',
      navAccent: '#0B3D7E',
      navAccentHover: '#072C5C',
      secondary: '#F45BA8',
      border: 'rgba(182, 201, 228, 0.22)',
      isDark: true,
    },
  },
  {
    id: 'studio-que-beleza',
    name: 'Studio Que Beleza',
    category: 'Serviços',
    summary: 'Salão de beleza e cuidados capilares em ambiente acolhedor.',
    about:
      'O Studio Que Beleza combina técnica e acolhimento em serviços de beleza e cuidados capilares para destacar o estilo de cada cliente.',
    experience:
      'Um endereço prático no Apipema Center para momentos de autocuidado, preparo para eventos e manutenção da rotina.',
    highlights: [
      'Cuidados capilares e serviços de salão no Jardim Apipema',
      'Atendimento atento ao estilo de cada cliente',
      'Ambiente acolhedor com manobrista no centro comercial',
    ],
    instagramUrl: 'https://www.instagram.com/quebelezastudio/',
    instagramHandle: '@quebelezastudio',
    logo: '/images/stores/studio-que-beleza.webp',
    width: 480,
    height: 225,
    logoScale: 'compact',
    surfaceTone: 'light',
    bentoSpan: 'compact',
    theme: {
      bg: '#2D2318',
      bgGradient:
        'radial-gradient(62% 52% at 24% 26%, rgba(214, 178, 114, 0.2) 0%, transparent 72%), linear-gradient(155deg, #362A1D 0%, #292016 56%, #1A140E 100%)',
      surface: '#382B1E',
      stageBg: '#FFFDF8',
      stageTone: 'light',
      ribbonGradient: 'linear-gradient(90deg, #B99352 0%, #E7CE9B 100%)',
      ink: '#F7F0E4',
      muted: '#D1C3AE',
      accent: '#DFBE82',
      accentHover: '#EED29E',
      accentText: '#1F170F',
      accentSoft: 'rgba(223, 190, 130, 0.16)',
      navAccent: '#8F6D36',
      navAccentHover: '#6E5225',
      secondary: '#C9A563',
      border: 'rgba(223, 190, 130, 0.25)',
      isDark: true,
    },
  },

  // Moda
  {
    id: 'ivna-aragao',
    name: 'Ivna Aragão',
    category: 'Moda',
    summary: 'Moda feminina e curadoria autoral de peças selecionadas.',
    about:
      'Ivna Aragão apresenta uma curadoria cuidadosa de moda feminina, reunindo peças versáteis, caimento elegante e olhar atento às tendências e ao consumo consciente.',
    experience:
      'No Apipema Center, o espaço convida a descobrir combinações com atendimento próximo e escolhas pensadas para diferentes ocasiões.',
    highlights: [
      'Curadoria selecionada de vestuário e acessórios femininos',
      'Atendimento próximo e consultivo na escolha das peças',
      'Estilo contemporâneo em espaço acolhedor',
    ],
    instagramUrl: 'https://www.instagram.com/ivnaaragao/',
    instagramHandle: '@ivnaaragao',
    logo: '/images/stores/ivna-aragao.webp',
    width: 480,
    height: 227,
    logoScale: 'compact',
    surfaceTone: 'light',
    bentoSpan: 'medium',
    theme: {
      bg: '#53291C',
      bgGradient:
        'radial-gradient(62% 52% at 24% 26%, rgba(212, 138, 102, 0.24) 0%, transparent 72%), linear-gradient(155deg, #613122 0%, #4E261A 56%, #34170F 100%)',
      surface: '#613223',
      stageBg: '#FFFBF8',
      stageTone: 'light',
      ribbonGradient: 'linear-gradient(90deg, #B56A4C 0%, #E7B095 100%)',
      ink: '#FAF0EA',
      muted: '#DFC3B5',
      accent: '#F2BEA3',
      accentHover: '#F8D2BE',
      accentText: '#351810',
      accentSoft: 'rgba(242, 190, 163, 0.15)',
      navAccent: '#99543A',
      navAccentHover: '#7A402A',
      secondary: '#DE9271',
      border: 'rgba(242, 190, 163, 0.24)',
      isDark: true,
    },
  },
  {
    id: 'gemma-boutique',
    name: 'Gemma Boutique',
    category: 'Moda',
    summary: 'Curadoria refinada de acessórios, bolsas e peças para ocasiões especiais.',
    about:
      'A Gemma Boutique reúne uma seleção refinada de acessórios, clutches e peças exclusivas pensadas para noivas, madrinhas e celebrações marcantes.',
    experience:
      'Com estética atemporal e atendimento dedicado no Apipema Center, cada detalhe valoriza produções sofisticadas e inesquecíveis.',
    highlights: [
      'Curadoria de acessórios e peças para ocasiões especiais',
      'Seleção elegante com foco em acabamento e detalhes',
      'Atendimento dedicado no Apipema Center',
    ],
    instagramUrl: 'https://www.instagram.com/gemma.loc/',
    instagramHandle: '@gemma.loc',
    logo: '/images/stores/gemma-boutique.webp',
    width: 480,
    height: 135,
    logoScale: 'wide',
    surfaceTone: 'olive',
    bentoSpan: 'wide',
    theme: {
      bg: '#2B3625',
      bgGradient:
        'radial-gradient(62% 52% at 24% 26%, rgba(149, 190, 62, 0.14) 0%, transparent 72%), linear-gradient(155deg, #2F3B28 0%, #242E1F 56%, #1A2216 100%)',
      surface: '#232C1E',
      stageBg: '#1D2619',
      stageTone: 'dark',
      ribbonGradient: 'linear-gradient(90deg, #C9BC9C 0%, #95BE3E 100%)',
      ink: '#F4EFE6',
      muted: '#C8C2B6',
      accent: '#C9BC9C',
      accentHover: '#DDD2B6',
      accentText: '#1E271A',
      accentSoft: 'rgba(201, 188, 156, 0.15)',
      navAccent: '#2B3625',
      navAccentHover: '#1D2619',
      secondary: '#95BE3E',
      border: 'rgba(201, 188, 156, 0.24)',
      isDark: true,
    },
  },
  {
    id: 'eliane-ottoni',
    name: 'Eliane Ottoni',
    category: 'Moda',
    summary: 'Joias, adornos e peças exclusivas com design elegante.',
    about:
      'Eliane Ottoni traduz elegância e personalidade em joias e adornos criados para acompanhar desde produções cotidianas até momentos especiais.',
    experience:
      'Um ponto tradicional no Apipema Center para quem valoriza design autoral, bom gosto e escolhas marcantes para presentear ou usar.',
    highlights: [
      'Joias e adornos com identidade marcante',
      'Peças versáteis para o dia a dia e ocasiões especiais',
      'Atendimento personalizado no Jardim Apipema',
    ],
    instagramUrl: 'https://www.instagram.com/elianeottoni_/',
    instagramHandle: '@elianeottoni_',
    logo: '/images/stores/eliane-ottoni.webp',
    width: 480,
    height: 199,
    logoScale: 'compact',
    surfaceTone: 'light',
    bentoSpan: 'medium',
    theme: {
      bg: '#161615',
      bgGradient:
        'radial-gradient(60% 50% at 24% 26%, rgba(225, 222, 214, 0.1) 0%, transparent 72%), linear-gradient(155deg, #1D1D1B 0%, #141413 56%, #0A0A09 100%)',
      surface: '#20201E',
      stageBg: '#0E0E0D',
      stageTone: 'dark',
      logoTreatment: 'invert-pearl',
      ribbonGradient: 'linear-gradient(90deg, #9E998E 0%, #ECE9E0 100%)',
      ink: '#F4F3EF',
      muted: '#BDBBB3',
      accent: '#E6E3DA',
      accentHover: '#F5F3EC',
      accentText: '#121211',
      accentSoft: 'rgba(230, 227, 218, 0.13)',
      navAccent: '#181818',
      navAccentHover: '#0A0A0A',
      secondary: '#A5A196',
      border: 'rgba(230, 227, 218, 0.2)',
      isDark: true,
    },
  },

  // Alimentação
  {
    id: 'o-grao',
    name: 'Grão',
    subtitle: 'Alimentos que Transformam',
    category: 'Alimentação',
    summary: 'Empório natural com produtos selecionados e alimentação equilibrada.',
    about:
      'O Grão reúne produtos naturais, ingredientes selecionados e opções voltadas para uma alimentação equilibrada e saborosa no dia a dia.',
    experience:
      'Uma parada prática no Apipema Center para abastecer a rotina com escolhas nutritivas e atendimento atencioso.',
    highlights: [
      'Seleção de alimentos naturais e empório saudável',
      'Opções práticas para uma rotina equilibrada',
      'Atendimento próximo no Jardim Apipema',
    ],
    instagramUrl: 'https://www.instagram.com/vivaograo/',
    instagramHandle: '@vivaograo',
    logo: '/images/stores/o-grao.webp',
    width: 222,
    height: 260,
    logoScale: 'tall',
    surfaceTone: 'light',
    bentoSpan: 'medium',
    theme: {
      bg: '#183C22',
      bgGradient:
        'radial-gradient(62% 52% at 24% 26%, rgba(232, 194, 72, 0.16) 0%, transparent 72%), linear-gradient(155deg, #1E4A2A 0%, #16371F 56%, #0D2313 100%)',
      surface: '#1F4B2C',
      stageBg: '#FCFDF9',
      stageTone: 'light',
      ribbonGradient: 'linear-gradient(90deg, #2D7B39 0%, #63B958 52%, #E5B935 100%)',
      ink: '#F3F7EE',
      muted: '#BCD2BF',
      accent: '#F0C64F',
      accentHover: '#F7D677',
      accentText: '#112A18',
      accentSoft: 'rgba(240, 198, 79, 0.15)',
      navAccent: '#256931',
      navAccentHover: '#1A4E23',
      secondary: '#7DD67A',
      border: 'rgba(240, 198, 79, 0.24)',
      isDark: true,
    },
  },
  {
    id: 'eny-confeitaria',
    name: 'Eny Confeitaria',
    subtitle: 'Confeitaria & Café',
    category: 'Alimentação',
    summary: 'Doces artesanais, tortas e pausas especiais com café.',
    about:
      'A Eny Confeitaria e Café conquista pelo cuidado artesanal em doces, bolos, tortas e bebidas preparadas para tornar qualquer pausa mais acolhedora.',
    experience:
      'O ponto ideal no Apipema Center para um café tranquilo, encontros rápidos ou encomendas especiais no Jardim Apipema.',
    highlights: [
      'Confeitaria artesanal com bolos, doces e tortas',
      'Espaço convidativo para café e pausas no dia',
      'Opções deliciosas para consumo local ou levar',
    ],
    instagramUrl: 'https://www.instagram.com/enyconfeitariaecafe/',
    instagramHandle: '@enyconfeitariaecafe',
    logo: '/images/stores/eny-confeitaria.webp',
    width: 260,
    height: 260,
    logoScale: 'tall',
    surfaceTone: 'light',
    bentoSpan: 'medium',
    theme: {
      bg: '#3E241C',
      bgGradient:
        'radial-gradient(62% 52% at 24% 26%, rgba(240, 185, 170, 0.18) 0%, transparent 72%), linear-gradient(155deg, #4B2C22 0%, #3A2119 56%, #26140F 100%)',
      surface: '#4A2B22',
      stageBg: '#2B1712',
      stageTone: 'dark',
      ribbonGradient: 'linear-gradient(90deg, #D99B8C 0%, #F5CFC3 100%)',
      ink: '#FAF0EA',
      muted: '#DEC3B8',
      accent: '#F3C5B6',
      accentHover: '#F9D8CD',
      accentText: '#2A1610',
      accentSoft: 'rgba(243, 197, 182, 0.15)',
      navAccent: '#7A4C3A',
      navAccentHover: '#5E3829',
      secondary: '#E596A1',
      border: 'rgba(243, 197, 182, 0.24)',
      isDark: true,
    },
  },
];

const bentoOrderIds = [
  'anna-pegova',
  'gemma-boutique',
  'o-grao',
  'studio-que-beleza',
  'printt-cores',
  'barbearia-sinhozinho',
  'health-pilates',
  'dryclean-usa',
  'la-formme',
  'eny-confeitaria',
  'ivna-aragao',
  'eliane-ottoni',
  'abtm',
];

export const bentoStoreBrands: StoreBrand[] = bentoOrderIds
  .map((id) => storeBrands.find((brand) => brand.id === id))
  .filter((brand): brand is StoreBrand => brand !== undefined);
