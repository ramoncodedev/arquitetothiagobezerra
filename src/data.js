import { SHOT, IMG } from './images.js'

export const WHATSAPP = 'https://wa.me/5573991438294?text=Ol%C3%A1%2C%20Thiago!%20Vi%20seu%20site%20e%20quero%20conversar%20sobre%20um%20projeto.'
export const EMAIL = 'contato@thiagobezerra.com.br'
export const INSTAGRAM = 'https://www.instagram.com/arquitetothiagobezerra/'
export const YOUTUBE = 'https://www.youtube.com/c/ArquitetoThiagobezerra'

export const NAV = [
  { href: '/#projetos', label: 'Projetos' },
  { href: '/litoral-da-bahia', label: 'Litoral' },
  { href: '/#processo', label: 'Processo' },
  { href: '/#faq', label: 'Perguntas' },
  { href: '/#contato', label: 'Contato' }
]

export const VIDEO = { id: 'EYAQiq1HCpA', url: 'https://youtu.be/EYAQiq1HCpA' }

export const PILLARS = ['Residencial', 'Hotelaria', 'Gestão de obra', 'Gestão remota']

export const STATS = [
  { to: 10, prefix: '+', suffix: '', label: 'anos de atuação no litoral baiano' },
  { to: 10000, prefix: '+', suffix: ' m²', label: 'construídos, com aprovações e obra' },
  { to: 50, prefix: '+', suffix: '', label: 'projetos entregues, entre residências e hotelaria' }
]

export const PROJECTS = [
  {
    slug: 'chales-mata-atlantica',
    n: '01',
    left: 'Chalés',
    right: 'Mata Atlântica',
    title: 'Chalés Mata Atlântica',
    place: 'Itacaré · BA',
    kind: 'Hotelaria',
    short: 'Chalés à beira-mar integrados à Mata Atlântica, com licenciamento ambiental, ventilação cruzada, pedra local e Cumaru certificado.',
    lead: 'Chalés à beira-mar, em Itacaré, pensados para conversar com a Mata Atlântica em vez de competir com ela.',
    body: [
      'O projeto passou por licenciamento ambiental e trabalha com o que a costa oferece: ventilação cruzada para refrescar sem depender de máquina, pedra local e madeira Cumaru certificada.',
      'É hotelaria feita para quem hospeda e para quem constrói: cada decisão de material e implantação considera o clima, a maresia e a manutenção de longo prazo.'
    ],
    facts: [
      ['Tipologia', 'Hotelaria'],
      ['Local', 'Itacaré, Bahia'],
      ['Escopo', 'Projeto e licenciamento ambiental']
    ],
    highlights: ['Licenciamento ambiental', 'Ventilação cruzada', 'Pedra local', 'Cumaru certificado'],
    hero: SHOT.chales1,
    hscroll: [SHOT.chales2, SHOT.chales3, SHOT.chales4, SHOT.chales5],
    wide: [SHOT.chales6, SHOT.chales7]
  },
  {
    slug: 'residencia-litoranea',
    n: '02',
    left: 'Residência',
    right: 'Litorânea',
    title: 'Residência Litorânea',
    place: 'Litoral da Bahia',
    kind: 'Residencial',
    short: 'Casa de alto padrão com acabamentos de luxo, quadra de beach tennis, paisagismo e materiais pensados para o clima da costa.',
    lead: 'Uma casa de alto padrão que abre os terraços para a paisagem e foi detalhada para aguentar o clima da costa.',
    body: [
      'Acabamentos de luxo convivem com uma lista prática: quadra de beach tennis, paisagismo desenhado junto com a arquitetura e materiais escolhidos para a maresia.',
      'O resultado é uma residência de lazer completa, onde o terraço, a piscina e o verde fazem parte da planta desde o primeiro risco.'
    ],
    facts: [
      ['Tipologia', 'Residencial de alto padrão'],
      ['Local', 'Litoral da Bahia'],
      ['Escopo', 'Projeto, paisagismo e materiais']
    ],
    highlights: ['Quadra de beach tennis', 'Paisagismo integrado', 'Acabamentos de luxo', 'Materiais para o clima'],
    hero: SHOT.casa2,
    hscroll: [SHOT.casa1, SHOT.casa3, SHOT.casa4],
    wide: []
  },
  {
    slug: 'residencia-800m',
    n: '03',
    left: 'Residência',
    right: '800 m²',
    title: 'Residência de Luxo 800 m²',
    place: 'Praia particular · BA',
    kind: 'Residencial',
    short: 'Projeto completo, aprovações, gestão de obra e entrega para cliente internacional, acompanhado à distância do começo ao fim.',
    lead: 'Oitocentos metros quadrados em praia particular, projetados, aprovados e entregues para um cliente que acompanhou tudo de longe.',
    body: [
      'Do projeto às aprovações, da gestão da obra à entrega: o escritório conduziu todas as etapas, com relatórios, vídeo da obra e decisões aprovadas por escrito.',
      'É o tipo de trabalho em que a gestão remota deixa de ser promessa e vira rotina: o cliente decide com informação, mesmo a milhares de quilômetros.'
    ],
    facts: [
      ['Tipologia', 'Residencial de luxo'],
      ['Área', '800 m²'],
      ['Local', 'Praia particular, Bahia'],
      ['Escopo', 'Projeto, aprovações, gestão de obra e entrega']
    ],
    highlights: ['Cliente internacional', 'Gestão remota', 'Aprovações em várias instâncias', 'Entrega completa'],
    hero: SHOT.luxo4,
    hscroll: [SHOT.luxo1, SHOT.luxo2, SHOT.luxo3],
    wide: [SHOT.luxo5]
  }
]

export const FIELD = [
  { img: IMG.campo[0], t: 'Chalés de temporada', p: 'Itacaré · BA' },
  { img: IMG.campo[1], t: 'Resort de frente de praia', p: 'Itacaré · BA' },
  { img: IMG.campo[2], t: 'Vila rústica com área gourmet', p: 'Costa baiana' }
]

// ordem norte → sul (esquema ilustrativo, não é mapa fiel)
export const CITIES = ['Praia do Forte', 'Salvador', 'Barra Grande', 'Itacaré', 'Ilhéus', 'Canavieiras', 'Trancoso']

export const DIFFS = [
  {
    k: 'BA-001',
    t: 'Jurisdição ambiental',
    p: 'INEMA, IBAMA e prefeitura mudam de lugar para lugar: APAs em Praia do Forte e Itacaré, regras de APP em Trancoso e Barra Grande, condicionantes de manguezal em Canavieiras.'
  },
  {
    k: 'BA-002',
    t: 'APPs e recuos',
    p: 'Restinga, manguezal, fragmentos de Mata Atlântica e topos de morro têm regras próprias. A análise de APP acontece antes da compra do terreno, porque a planta comum não mostra esses recuos.'
  },
  {
    k: 'BA-003',
    t: 'Gestão para quem está longe',
    p: 'Supervisão semanal, relatórios estruturados e vídeo da obra. As decisões importantes chegam ao cliente em português ou inglês, com projetos para EUA, Europa e Oriente Médio.'
  }
]

export const PHASES = [
  { t: 'Projeto', min: 3, max: 5, w: 22 },
  { t: 'Licenciamento', min: 4, max: 8, w: 34 },
  { t: 'Obra', min: 12, max: 18, w: 78 }
]

export const FAQ = [
  {
    q: 'Estrangeiros podem comprar e construir no litoral da Bahia?',
    a: 'Sim, não há restrição de nacionalidade. Normalmente é preciso CPF, em alguns casos conta bancária brasileira, e a due diligence do terreno. O escritório indica contatos jurídicos de confiança.'
  },
  {
    q: 'Quanto tempo leva de ponta a ponta?',
    a: 'Para residências de 300 a 600 m², algo entre 24 e 36 meses: projeto (3 a 5 meses), licenciamento (4 a 8 meses) e obra (12 a 18 meses). Acelerar o licenciamento costuma atrasar o projeto.'
  },
  {
    q: 'Em quais cidades o escritório atua?',
    a: 'Em todo o litoral baiano, de Salvador a Trancoso. Cada localidade tem exigências próprias, e o trabalho começa entendendo as do seu terreno.'
  },
  {
    q: 'Como funciona a gestão para quem mora fora do Brasil?',
    a: 'Vídeo semanal da obra, custos por escrito em cada etapa, contato direto com a equipe e a sua aprovação nas decisões relevantes. Atendimento em português e inglês.'
  },
  {
    q: 'Por que não contratar só um arquiteto local?',
    a: 'Um arquiteto local costuma cobrir cerca de metade do caminho: projeto e aprovação municipal. Aqui o processo é completo, incluindo licenciamento ambiental e acompanhamento da obra.'
  }
]
