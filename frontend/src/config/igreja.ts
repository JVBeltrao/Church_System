// ─── Identidade da igreja ──────────────────────────────────────────────────────
// Tudo o que identifica a igreja fica NESTE arquivo: nome, contatos, cores, logo, fotos e
// textos da página pública. Nenhuma tela escreve o nome da igreja direto no código.
// Para usar o NEEMIAS em outra igreja, basta editar este arquivo e trocar os arquivos de
// frontend/public/marca/ (logo.png, favicon.png e apple-touch-icon.png).
//
// Os valores cadastrados no banco (/publico/config) têm prioridade sobre os daqui; estes
// valem enquanto o administrador ainda não os cadastrou.

/** Nome interno do projeto (TCC). Não aparece no site: lá vale a identidade da igreja. */
export const SISTEMA = {
  nome: 'NEEMIAS',
  descricao: 'Núcleo Eclesiástico de Eventos, Membros, Infraestrutura e Ação Social',
}

export const IGREJA = {
  nome: 'Assembleia de Deus',
  complemento: 'Jardim Cidade Universitária',
  /** Sigla: título da aba, login e menu do painel. */
  sigla: 'ADJCU',
  /** Forma curta, usada onde há pouco espaço. */
  nomeCurto: 'AD Jardim Cidade Universitária',
  cidade: 'João Pessoa — PB',
  endereco: 'Rua Rejane Freire Correia, 596 — João Pessoa, PB',
  /** Texto usado para achar a igreja no Google Maps (mapa da página inicial e "Como chegar"). */
  enderecoMapa: 'Rua Rejane Freire Correia, 596, João Pessoa - PB',
  /** Quando há culto: aparece no bloco de localização. Vazio = não mostra. */
  horarios: '',
  /** Frase de boas-vindas da página pública. */
  lema: 'Uma família que partilha a vida e caminha com Cristo.',
  /** Arquivo em frontend/public/ */
  logo: '/marca/logo.png',
  /** Nome da campanha de arrecadação exibida na página pública e no painel. */
  campanha: 'Campanha Jardim Cidade Universitária',
}

/**
 * Cores da marca, em hexadecimal. A paleta completa (tons claros e escuros) é gerada a partir
 * delas em src/config/tema.ts.
 *  - primaria: botões, links, destaques (azul da logo)
 *  - destaque: fundos suaves das seções da página pública (bege da logo)
 */
export const CORES = {
  primaria: '#253667',
  destaque: '#FCE6CE',
}

export const REDES_FALLBACK = {
  instagramUrl: 'https://www.instagram.com/adpb_jcu/',
  facebookUrl: 'https://www.facebook.com/adpb.jcu',
  youtubeUrl: 'https://www.youtube.com/@adpbjardimcidadeuniversitaria',
  /** Vazio = o bloco de WhatsApp não aparece. Formato: 55 + DDD + número, só dígitos. */
  whatsappContato: '',
}

// Fotos da seção inicial da página pública (carrossel).
// As atuais são FOTOS DE EXEMPLO do Unsplash (licença Unsplash: uso livre, sem atribuição
// obrigatória), carregadas direto do site deles. Substitua pelas fotos reais da igreja:
//   1. coloque os arquivos em frontend/public/fotos/ (ex.: igreja-1.jpg);
//   2. troque o src abaixo por '/fotos/igreja-1.jpg' (e assim por diante).
// Dá para ter mais ou menos fotos. Dicas: formato paisagem (ex.: 1600×1000 px), JPG com até
// ~300 KB cada, e um alt que descreva a foto para quem usa leitor de tela.
// Fotos com pessoas: só de quem autorizou o uso da imagem.
const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=75`

export const FOTOS_IGREJA: { src: string; alt: string; legenda?: string }[] = [
  // Kelly Sikkema — unsplash.com/photos/x8R7fCFbsHs
  { src: unsplash('photo-1728939862879-a1f788974d2c'), alt: 'Pequena igreja branca com torre, cercada de árvores', legenda: 'Nosso templo' },
  // Waldemar Brandt — unsplash.com/photos/FdhQi6engUg
  { src: unsplash('photo-1642150607290-2c7195c98ce1'), alt: 'Interior de uma igreja com fileiras de bancos de madeira', legenda: 'Cultos' },
  // Edward Cisneros — unsplash.com/photos/QSa-uv4WJ0k
  { src: unsplash('photo-1507692049790-de58290a4334'), alt: 'Grupo de louvor ministrando no palco durante um culto', legenda: 'Louvor' },
  // Joel Muniz — unsplash.com/photos/3k3l2brxmwQ
  { src: unsplash('photo-1599059813005-11265ba4b4ce'), alt: 'Voluntários separando alimentos doados', legenda: 'Projeto Mão Amiga' },
]

// Projeto Mão Amiga (página pública)
export const MAO_AMIGA = {
  /**
   * Chave Pix (telefone). Não aparece escrita na página: o doador paga pelo QR code ou pelo
   * "Pix copia e cola", que já levam a chave e o valor.
   */
  chavePix: '(83) 99694-1235',
  /** Nome e cidade que vão dentro do código Pix (o app do banco mostra o titular real da conta). */
  recebedorPix: 'Mao Amiga ADJCU',
  cidadePix: 'Joao Pessoa',
  /** WhatsApp para receber o comprovante do Pix. Vazio = sem botão de WhatsApp. */
  whatsapp: REDES_FALLBACK.whatsappContato,
  entrega: 'na igreja, nos horários de culto',
}

/** Chave Pix de telefone no formato que os bancos aceitam ao colar: +55 seguido dos dígitos. */
export function chavePixParaCopiar(chave: string): string {
  const digitos = chave.replace(/\D/g, '')
  const ehTelefone = /^\(?\d{2}\)?\s?9?\d{4}-?\d{4}$/.test(chave.trim())
  return ehTelefone ? `+55${digitos}` : chave.trim()
}
