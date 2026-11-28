export const WHATSAPP_NUMBER = '554399839861';
export const INSTAGRAM_URL = 'https://instagram.com/_aventuras360';
export const INSTAGRAM_HANDLE = '@_aventuras360°';

export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const GENERAL_MESSAGE =
  'Olá! Vi o site da Aventuras360° e gostaria de saber mais sobre os próximos passeios e a disponibilidade de vagas.';

export const tourMessage = (tourName: string, date: string) =>
  `Olá! Vi o site da Aventuras360° e tenho interesse no passeio *${tourName}* (${date}). Pode me passar mais informações e disponibilidade de vagas?`;

export const generalLink = waLink(GENERAL_MESSAGE);
