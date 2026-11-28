import type { ImageName } from '../lib/images';

/**
 * Catálogo de passeios — edite aqui datas, preços e inclusos.
 * `image` = nome do arquivo em assets-src/posts (rode `npm run assets` após trocar imagens).
 */

export type Category = 'bate-volta' | 'expedicoes' | 'adrenalina';

export const categories: { id: 'todos' | Category; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'bate-volta', label: 'Bate-volta' },
  { id: 'expedicoes', label: 'Expedições & Feriados' },
  { id: 'adrenalina', label: 'Adrenalina' },
];

export const categoryLabel: Record<Category, string> = {
  'bate-volta': 'Bate-volta',
  expedicoes: 'Expedições & Feriados',
  adrenalina: 'Adrenalina',
};

export type TourDate = {
  /** Texto usado na mensagem do WhatsApp, ex: "06 de Dezembro" */
  label: string;
  /** Badge do card, ex: "06" / "DEZ" */
  day: string;
  month: string;
  price?: string;
  note?: string;
};

export type Tour = {
  id: string;
  name: string;
  location: string;
  category: Category;
  image: ImageName;
  imageAlt: string;
  dates: TourDate[];
  badge?: string;
  priceLabel: string;
  price: string;
  priceNote?: string;
  highlights: string[];
  included: string[];
  notIncluded?: string;
  departures: string;
  departuresNote?: string;
  payment: string[];
};

const PAGAMENTO_PADRAO = [
  'Parcelamento no cartão de crédito',
  'PIX ou pagamento à vista',
  'Entrada para garantir a sua vaga',
];

const ROTA_ROLANDIA = 'Rolândia, Cambé, Londrina e rotas';
const ROTA_ARAPONGAS = 'Arapongas, Rolândia, Cambé, Londrina e rotas';
const MARINGA_VALORES = 'Maringá, Sarandi e Marialva: consultar valores.';

export const toursData: Tour[] = [
  {
    id: 'cataratas-iguacu',
    name: 'Cataratas do Iguaçu + Visita ao Paraguai',
    location: 'Foz do Iguaçu - PR',
    category: 'bate-volta',
    image: 'cataratas-iguacu',
    imageAlt: 'Arte do passeio Cataratas do Iguaçu, 06 de dezembro, valor R$ 439,00',
    dates: [
      { label: '06 de Dezembro', day: '06', month: 'DEZ', price: 'R$ 439,00', note: 'Últimas 4 vagas' },
      { label: '31 de Janeiro', day: '31', month: 'JAN', price: 'R$ 459,00', note: 'Grupo em formação' },
    ],
    badge: 'Últimas 4 vagas',
    priceLabel: 'A partir de',
    price: 'R$ 439,00',
    priceNote: 'ou 10x de R$ 49,90 no cartão · entrada de R$ 100,00 garante a vaga',
    highlights: ['Transporte ida e volta', 'Ingresso para as Cataratas', 'Seguro viagem e seguro aventura', 'Guia e kit lanchinho'],
    included: [
      'Transporte ida e volta',
      'Ingresso para as Cataratas',
      'Kit lanchinho',
      'Água no transporte',
      'Seguro viagem',
      'Seguro aventura',
      'Guia acompanhando o grupo',
      'Visita ao Paraguai',
    ],
    notIncluded: 'Parque das Aves é opcional e não está incluso.',
    departures: 'Londrina, Cambé, Rolândia, Arapongas, Mandaguari, Marialva, Sarandi, Maringá e rotas',
    payment: ['Entrada de R$ 100,00 para segurar a vaga', 'Parcelamento em até 10x no cartão de crédito', 'PIX ou pagamento à vista'],
  },
  {
    id: 'aventuras-nas-alturas',
    name: 'Aventuras nas Alturas (Balão e Paraquedas)',
    location: 'Especial Adrenalina',
    category: 'adrenalina',
    image: 'aventuras-nas-alturas',
    imageAlt: 'Arte do passeio Aventuras nas Alturas com balão e paraquedas',
    dates: [{ label: '06 de Dezembro', day: '06', month: 'DEZ' }],
    priceLabel: 'Valores',
    price: 'Consultar valores',
    priceNote: 'Fale com a equipe para valores e formas de pagamento',
    highlights: ['Passeio de balão', 'Salto de paraquedas', 'Instrutores de salto e balão', 'Transporte ida e volta'],
    included: [
      'Transporte ida e volta',
      'Passeio de balão',
      'Salto de paraquedas',
      'Instrutores de salto e balão',
      'Equipamentos de segurança',
      'Seguro viagem',
      'Kit lanchinho',
      'Água',
    ],
    departures: ROTA_ROLANDIA,
    departuresNote: 'Marialva, Mandaguari e Arapongas: consultar detalhes.',
    payment: PAGAMENTO_PADRAO,
  },
  {
    id: 'cachoeira-da-paulina',
    name: 'Cachoeira da Paulina',
    location: 'Piraí do Sul - PR',
    category: 'bate-volta',
    image: 'cachoeira-da-paulina',
    imageAlt: 'Arte do passeio Cachoeira da Paulina em Piraí do Sul',
    dates: [{ label: '13 de Dezembro', day: '13', month: 'DEZ', price: 'R$ 429,00' }],
    priceLabel: 'A partir de',
    price: 'R$ 429,00',
    priceNote: 'ou em até 2x sem juros no cartão',
    highlights: ['Roteiro guiado na Cachoeira da Paulina', 'Saídas do Norte do Paraná', 'Pacote completo pelo WhatsApp'],
    included: [
      'Roteiro guiado na Cachoeira da Paulina',
      'Consulte o detalhamento completo do pacote no WhatsApp',
    ],
    departures: ROTA_ROLANDIA,
    departuresNote: 'Embarques também em Maringá, Sarandi e Marialva.',
    payment: ['Até 2x sem juros no cartão de crédito', 'PIX ou pagamento à vista', 'Entrada para garantir a sua vaga'],
  },
  {
    id: 'rapel-faxinal',
    name: 'Rapel em Faxinal',
    location: 'Faxinal - PR',
    category: 'adrenalina',
    image: 'rapel-faxinal',
    imageAlt: 'Arte do passeio Rapel em Faxinal',
    dates: [{ label: '27 de Dezembro', day: '27', month: 'DEZ' }],
    priceLabel: 'Parcelado em',
    price: '10x de R$ 14,90',
    priceNote: 'no cartão de crédito',
    highlights: ['Transporte ida e volta', 'Entrada em 3 cachoeiras', 'Almoço incluso', 'Seguro viagem e aventura'],
    included: [
      'Transporte ida e volta',
      'Entradas em 3 cachoeiras',
      'Almoço',
      'Seguro viagem e seguro aventura',
      'Kit lanchinho',
      'Água',
    ],
    departures: ROTA_ROLANDIA,
    departuresNote: MARINGA_VALORES,
    payment: ['Parcelamento em 10x de R$ 14,90 no cartão', 'PIX ou pagamento à vista', 'Entrada para garantir a sua vaga'],
  },
  {
    id: 'ribeirao-claro',
    name: 'Aventuras Ribeirão Claro',
    location: 'Ribeirão Claro - PR',
    category: 'adrenalina',
    image: 'ribeirao-claro',
    imageAlt: 'Arte do passeio Aventuras Ribeirão Claro',
    dates: [{ label: '27 de Dezembro', day: '27', month: 'DEZ' }],
    priceLabel: 'Parcelado em',
    price: '10x de R$ 45,90',
    priceNote: 'no cartão de crédito',
    highlights: ['Entrada no Morro do Gavião', 'Tirolesa', 'Guias, condutor e equipamentos', 'Transporte ida e volta'],
    included: [
      'Transporte ida e volta',
      'Entrada no Morro do Gavião',
      'Tirolesa',
      'Brindes',
      'Seguro viagem',
      'Kit lanchinho e água',
      'Guias e condutor',
      'Equipamentos de segurança',
    ],
    departures: ROTA_ARAPONGAS,
    departuresNote: MARINGA_VALORES,
    payment: ['Parcelamento em 10x de R$ 45,90 no cartão', 'PIX ou pagamento à vista', 'Entrada para garantir a sua vaga'],
  },
  {
    id: 'pico-agudo',
    name: 'Expedição Pico Agudo',
    location: 'Sapopema - PR',
    category: 'bate-volta',
    image: 'pico-agudo',
    imageAlt: 'Arte da Expedição Pico Agudo em Sapopema',
    dates: [{ label: '10 de Janeiro', day: '10', month: 'JAN' }],
    priceLabel: 'Parcelado em',
    price: '10x de R$ 45,90',
    priceNote: 'no cartão de crédito',
    highlights: ['Entrada da fazenda e cachoeira', 'Almoço rural', 'Guia local e condutor', 'Transporte ida e volta'],
    included: [
      'Transporte ida e volta',
      'Entrada da fazenda',
      'Almoço rural',
      'Cachoeira',
      'Seguro viagem',
      'Kit lanchinho e água',
      'Guia local e condutor',
      'Equipamentos de segurança',
    ],
    departures: ROTA_ARAPONGAS,
    departuresNote: MARINGA_VALORES,
    payment: ['Parcelamento em 10x de R$ 45,90 no cartão', 'PIX ou pagamento à vista', 'Entrada para garantir a sua vaga'],
  },
  {
    id: 'ilha-do-mel',
    name: 'Aventuras Ilha do Mel',
    location: 'Paranaguá - PR',
    category: 'expedicoes',
    image: 'ilha-do-mel',
    imageAlt: 'Arte da excursão Aventuras Ilha do Mel',
    dates: [{ label: '12 a 15 de Janeiro', day: '12–15', month: 'JAN' }],
    priceLabel: 'Parcelado em',
    price: '10x de R$ 180,90',
    priceNote: 'no cartão de crédito',
    highlights: ['Excursão de 4 dias', 'Praias e trilhas da Ilha do Mel', 'Hospedagem: consultar detalhes'],
    included: [
      'Excursão de 4 dias na Ilha do Mel',
      'Consulte os detalhes de hospedagem e inclusos no WhatsApp',
    ],
    departures: ROTA_ARAPONGAS,
    departuresNote: MARINGA_VALORES,
    payment: ['Parcelamento em 10x de R$ 180,90 no cartão', 'PIX ou pagamento à vista', 'Entrada para garantir a sua vaga'],
  },
  {
    id: 'brotas',
    name: 'Aventuras em Brotas (Rafting + Tirolesa)',
    location: 'Brotas - SP',
    category: 'adrenalina',
    image: 'brotas',
    imageAlt: 'Arte do passeio Aventuras em Brotas com rafting e tirolesa',
    dates: [{ label: '17 de Janeiro', day: '17', month: 'JAN', price: 'R$ 589,00' }],
    priceLabel: 'A partir de',
    price: 'R$ 589,00',
    priceNote: 'consulte o parcelamento no cartão',
    highlights: ['Rafting e tirolesa', 'Cachoeira', 'Almoço incluso', 'Transporte ida e volta'],
    included: [
      'Transporte ida e volta',
      'Rafting',
      'Tirolesa',
      'Cachoeira',
      'Almoço',
      'Seguro viagem',
      'Kit lanchinho e água',
    ],
    departures: ROTA_ARAPONGAS,
    departuresNote: MARINGA_VALORES,
    payment: PAGAMENTO_PADRAO,
  },
  {
    id: 'jalapao',
    name: 'Expedição Jalapão (4 Dias)',
    location: 'Tocantins',
    category: 'expedicoes',
    image: 'jalapao',
    imageAlt: 'Arte da Expedição Jalapão, 26 a 29 de março',
    dates: [{ label: '26 a 29 de Março', day: '26–29', month: 'MAR' }],
    priceLabel: 'Valores',
    price: 'Consultar valores',
    priceNote: 'Pacote completo com hospedagem e refeições',
    highlights: ['Hospedagem (3 noites)', 'Café, almoço e janta', 'Entradas em todos os atrativos', 'Guia local e fotos'],
    included: [
      'Transporte no Jalapão',
      'Entradas em todos os atrativos',
      'Café da manhã, almoço e janta',
      'Hospedagem (3 noites)',
      'Kit lanchinho e água',
      'Guia local e condutor',
      'Equipamentos de segurança',
      'Fotos da expedição',
    ],
    departures: 'Ponto de encontro em Palmas - TO',
    departuresNote: 'O deslocamento até Palmas não está incluso.',
    payment: PAGAMENTO_PADRAO,
  },
  {
    id: 'capitolio',
    name: 'Feriado em Capitólio',
    location: 'Minas Gerais',
    category: 'expedicoes',
    image: 'capitolio',
    imageAlt: 'Arte do Feriado em Capitólio, 18 a 21 de abril',
    dates: [{ label: '18 a 21 de Abril', day: '18–21', month: 'ABR' }],
    priceLabel: 'Valores',
    price: 'Consultar valores',
    priceNote: 'Pacote de feriado com hospedagem',
    highlights: ['Passeio de lancha nos cânions', 'Hospedagem e café da manhã', 'Entradas nos atrativos', 'Transporte ida e volta'],
    included: [
      'Transporte ida e volta',
      'Hospedagem',
      'Entradas nos atrativos',
      'Café da manhã e almoço',
      'Passeio de lancha',
      'Seguro viagem',
      'Kit lanchinho e água',
    ],
    departures: ROTA_ROLANDIA,
    departuresNote: 'Maringá, Sarandi e Marialva: consultar detalhes.',
    payment: PAGAMENTO_PADRAO,
  },
];

export const featuredTour = toursData[0];
