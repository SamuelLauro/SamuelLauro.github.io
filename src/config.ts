// =====================================================================
// Dados que você mais vai trocar ficam aqui.
// =====================================================================

export const SITE = {
  url: 'https://samuellauro.github.io',
  titulo: 'Samuel Lauro Dev | Sites e sistemas para negócios em Brasília (DF)',
  descricao:
    'Desenvolvedor backend Python em Brasília (DF). Landing pages e sistemas sob medida para barbearias, escolas, lanchonetes e outros negócios.',
  imagemPrevia: '/og.png', // 1200x630, em public/
};

// Número com DDI 55 + DDD + número, só dígitos. Ex.: '5561999998888'
export const WHATSAPP = '5561996404466';

// Mensagem que já aparece escrita quando a pessoa abre o WhatsApp
export const MENSAGEM_WHATSAPP = 'Olá, Samuel! Vi seu portfólio e quero conversar sobre um site ou sistema.';

export function linkWhatsApp(mensagem: string = MENSAGEM_WHATSAPP) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}

export const LINKS = {
  github: 'https://github.com/SamuelLauro',
  linkedin: 'https://www.linkedin.com/in/samuel-lauro',
  // Currículo em public/. Vazio ('') esconde os botões de currículo.
  // Para mostrar de novo: curriculo: '/curriculo-samuel-lauro.pdf'
  curriculo: '',
};

// Links dos projetos. Troque '#' pelo endereço quando estiver no ar.
export const DEMOS = {
  marqueOCorte: 'https://marqueocorte.com.br',
  lanchonete: 'https://samuellauro.github.io/cardapio-demo/',
  desentupidora: '#',
};

// Links externos abrem em nova aba
export function externo(href: string) {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
