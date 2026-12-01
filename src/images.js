const f = (n) => `/img/${n}.webp`
// ar = proporção real da foto (evita "pulo" de layout ao carregar)
const s = (n, ar, alt = '') => ({ src: f(n), ar, alt })

export const IMG = {
  hero: f('chales-1'),
  thiago: f('thiago'),
  tropical: f('tropical'),
  campo: [f('campo-1'), f('campo-2'), f('campo-3')]
}

export const SHOT = {
  chales1: s('chales-1', '2200/1191', 'Vista aérea dos chalés e da praia em Itacaré'),
  chales2: s('chales-2', '819/1024', 'Chalé com varanda de madeira e vista para o coqueiral'),
  chales3: s('chales-3', '960/1280', 'Varanda do chalé junto à piscina'),
  chales4: s('chales-4', '1/1', 'Chalés vistos de cima, entre palmeiras e areia'),
  chales5: s('chales-5', '819/1024', 'Varanda e piscina do chalé'),
  chales6: s('chales-6', '2200/1250', 'Chalé de frente para a restinga'),
  chales7: s('chales-7', '2200/1238', 'Interior do chalé com vista para a varanda'),
  pousada: s('pousada', '1/1', 'Pousada com piscina e chalés de palha'),
  casa1: s('casa-1', '1156/1280', 'Residência litorânea vista de cima, com quadra de beach tennis'),
  casa2: s('casa-2', '2200/1228', 'Terraço com borda infinita sobre o rio'),
  casa3: s('casa-3', '2200/2731', 'Piscina linear e quadra de beach tennis sobre o rio'),
  casa4: s('casa-4', '2200/1088', 'Área de lazer com lareira e piscina'),
  luxo1: s('luxo-1', '2160/2700', 'Residência de 800 m² ao entardecer'),
  luxo2: s('luxo-2', '2160/2700', 'Fachada em pedra e piscina da residência'),
  luxo3: s('luxo-3', '2160/2700', 'Sala integrada com forro de madeira'),
  luxo4: s('luxo-4', '2160/1444', 'Residência de frente para o mar'),
  beiraMar: s('beira-mar', '2160/1542', 'Residência de luxo de frente para o mar'),
  chales8: s('chales-8', '2160/1444', 'Chalé na praia, em Itacaré'),
  beachHouse: s('beach-house', '1388/800', 'Casa de praia com arquitetura contemporânea'),
  portrait: s('home-1', '1637/2048', 'Arquitetura residencial no litoral baiano'),
  varanda: s('varanda', '1024/957', 'Varanda gourmet com piscina no terraço'),
  luxo5: s('luxo-5', '1800/1203', 'Acesso da residência com paisagismo tropical')
}
