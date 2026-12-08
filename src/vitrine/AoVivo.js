import { CANAL_YOUTUBE, CANAL_WHATSAPP, WHATSAPP_JORNADA, VIDEOS, LIVES } from '../data/aovivo'

const fmt = (iso) =>
  new Date(iso).toLocaleString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', hour: '2-digit', minute: '2-digit' })

export default function AoVivo() {
  const proximas = LIVES.filter((l) => new Date(l.data) > new Date()).sort((a, b) => a.data.localeCompare(b.data))
  return (
    <section className="v-secao v-secao-topo">
      <div className="v-container v-estreito">
        <p className="v-sobretitulo">Conteúdo aberto</p>
        <h1 className="v-titulo-pagina">Ao vivo e vídeos</h1>
        <p className="v-texto v-texto-destaque">
          Encontros ao vivo e vídeos gratuitos para quem quer começar a olhar para a própria vida com mais cuidado.
        </p>

        <h2 className="v-subtitulo">Próximas lives</h2>
        {proximas.length ? (
          <ul className="av-lives">
            {proximas.map((l) => (
              <li key={l.data} className="v-caixa">
                <p className="v-pequeno">{fmt(l.data)}</p>
                <p className="v-nome">{l.titulo}</p>
                <p className="v-pequeno">{l.onde}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="v-caixa v-caixa-aviso">
            <p className="v-texto">
              As próximas datas serão anunciadas em breve. Para ser avisada, siga{' '}
              <a href="https://instagram.com/psi.fernandalima_" target="_blank" rel="noreferrer">@psi.fernandalima_</a>
              {CANAL_WHATSAPP ? ' ou entre no canal do WhatsApp.' : '.'}
            </p>
          </div>
        )}

        <h2 className="v-subtitulo">Vídeos</h2>
        <div className="av-videos">
          {VIDEOS.map((v) => (
            <figure key={v.id} className="av-video">
              <div className="av-moldura">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                  title={v.titulo}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <figcaption>
                <span className="v-pequeno">{v.frente}</span>
                <span className="v-nome">{v.titulo}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <a className="v-botao v-botao-linha" href={CANAL_YOUTUBE} target="_blank" rel="noreferrer">
            Ver o canal no YouTube
          </a>
        </p>

        <h2 className="v-subtitulo">Fique por perto</h2>
        <div className="av-convites">
          <div className="v-caixa">
            <p className="v-nome">Canal do WhatsApp</p>
            <p className="v-texto">Avisos de lives, vídeos novos e lançamentos de cursos, direto no seu celular.</p>
            {CANAL_WHATSAPP ? (
              <a className="v-botao" href={CANAL_WHATSAPP} target="_blank" rel="noreferrer">Entrar no canal</a>
            ) : (
              <span className="v-botao v-botao-inativo" aria-disabled="true">Em breve</span>
            )}
          </div>
          <div className="v-caixa">
            <p className="v-nome">Lista de espera da Jornada Holos</p>
            <p className="v-texto">
              Uma jornada guiada de 21 dias para desacelerar, se escutar e reorganizar a vida por dentro. Quem está na
              lista recebe o convite antes de todo mundo.
            </p>
            <a className="v-botao" href={WHATSAPP_JORNADA} target="_blank" rel="noreferrer">Quero entrar na lista</a>
          </div>
        </div>
      </div>
    </section>
  )
}
