// Página "Ao vivo e vídeos". Para acrescentar um vídeo, copie uma linha de VIDEOS e troque o id (o código depois de youtu.be/).
export const CANAL_YOUTUBE = 'https://www.youtube.com/@psicanalista.fernandalima'
// Link do canal do WhatsApp: fica vazio até o canal ser aberto (aí o botão "em breve" vira convite).
export const CANAL_WHATSAPP = ''
export const WHATSAPP_JORNADA =
  'https://wa.me/5521998335039?text=' +
  encodeURIComponent('Olá, Fernanda! Quero entrar na lista de espera da Jornada Holos.')

export const VIDEOS = [
  { id: 'Zb1ZDZxNFvo', titulo: 'Isso é espiritual? O que é o mundo espiritual', frente: 'Espírito' },
]

// Lives: deixe a lista vazia enquanto não houver data marcada.
export const LIVES = [
  // { data: '2027-02-10T20:00:00-03:00', titulo: 'Ansiedade e fé', onde: 'Instagram @psi.fernandalima_' },
]
