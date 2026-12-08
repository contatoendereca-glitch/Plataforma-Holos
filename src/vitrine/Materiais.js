const MATERIAIS = [
  {
    arquivo: '/downloads/Diario-Holos.pdf',
    capa: '/img/capa-diario.webp',
    titulo: 'Diário Holos',
    texto: 'Quatro perguntas para terminar o dia por inteiro: corpo, alma, espírito e uma pequena ação. Com uma página para imprimir quantas vezes quiser.',
    detalhe: 'PDF · 2 páginas · para imprimir ou escrever no tablet',
  },
  {
    arquivo: '/downloads/Mapa-Holos.pdf',
    capa: '/img/capa-mapa.webp',
    titulo: 'Meu Mapa Holos',
    texto: 'Uma fotografia de onde você está hoje: o que cuida, o que sente e o que dá sentido à sua vida. Refaça a cada três meses e compare.',
    detalhe: 'PDF · 1 página',
  },
]

export default function Materiais() {
  return (
    <section className="v-secao v-secao-topo">
      <div className="v-container v-estreito">
        <p className="v-sobretitulo">Gratuito</p>
        <h1 className="v-titulo-pagina">Materiais para baixar</h1>
        <p className="v-texto v-texto-destaque">Ferramentas simples da Lente Holos para usar no dia a dia, antes mesmo de fazer um curso.</p>
        <div className="mt-grade">
          {MATERIAIS.map((m) => (
            <div key={m.arquivo} className="v-caixa mt-item">
              <img src={m.capa} alt={`Capa do ${m.titulo}`} loading="lazy" />
              <div>
                <p className="v-nome">{m.titulo}</p>
                <p className="v-texto">{m.texto}</p>
                <p className="v-pequeno">{m.detalhe}</p>
                <a className="v-botao" href={m.arquivo} download>Baixar</a>
              </div>
            </div>
          ))}
        </div>
        <p className="v-pequeno">
          Uso pessoal. Os materiais são educativos e não substituem acompanhamento terapêutico.
        </p>
      </div>
    </section>
  )
}
