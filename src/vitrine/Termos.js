import { Link } from 'react-router-dom'

export default function Termos() {
  return (
    <section className="v-secao v-secao-topo">
      <div className="v-container v-estreito">
        <p className="v-sobretitulo">Regras de uso</p>
        <h1 className="v-titulo-pagina">Termos de Uso</h1>
        <p className="v-texto">
          Ao usar o site e os cursos da Plataforma Holos, você concorda com os termos abaixo. Eles foram escritos em
          linguagem simples para que fique claro o que oferecemos e o que esperamos de cada participante.
        </p>

        <h2 className="v-subtitulo">1. O que é a Plataforma Holos</h2>
        <p className="v-texto">
          A Plataforma Holos oferece cursos livres de autoconhecimento e desenvolvimento humano, conteúdos gratuitos
          (vídeos e lives) e materiais de apoio. Os cursos têm certificado de conclusão, mas não são cursos de
          graduação, pós-graduação ou formação profissional, e não habilitam para atendimento clínico.
        </p>

        <h2 className="v-subtitulo">2. Não substitui terapia</h2>
        <p className="v-texto">
          Os conteúdos são educativos. Eles não substituem psicoterapia, acompanhamento médico, diagnóstico ou
          tratamento de saúde. Se você estiver em sofrimento intenso ou pensar em tirar a própria vida, procure ajuda
          imediatamente: CVV, pelo telefone 188 ou pelo site cvv.org.br, ou o serviço de emergência mais próximo.
        </p>

        <h2 className="v-subtitulo">3. Compra e acesso</h2>
        <p className="v-texto">
          As compras são feitas por uma plataforma de pagamento parceira, que cuida do pagamento, da emissão do recibo
          e da liberação do acesso. O acesso é pessoal e não pode ser compartilhado. O prazo de acesso de cada curso é
          informado na página do curso antes da compra.
        </p>

        <h2 className="v-subtitulo">4. Direito de desistência</h2>
        <p className="v-texto">
          Pelo Código de Defesa do Consumidor (art. 49), você pode desistir da compra em até 7 dias após a contratação
          e receber o valor de volta. O pedido é feito pela própria plataforma de pagamento ou falando com a gente.
        </p>

        <h2 className="v-subtitulo">5. Direitos autorais</h2>
        <p className="v-texto">
          Aulas, textos, áudios, vídeos, a personagem Almiah, a metodologia Lente Holos e a marca Holos pertencem à
          Plataforma Holos. Você pode usar o material para o seu estudo pessoal, mas não pode copiar, gravar a tela,
          revender ou divulgar o conteúdo dos cursos sem autorização por escrito.
        </p>

        <h2 className="v-subtitulo">6. Convivência</h2>
        <p className="v-texto">
          Em comentários, lives e grupos, pedimos respeito. Mensagens ofensivas, discriminatórias, com propaganda ou
          que exponham a vida de outras pessoas podem ser removidas, e quem insistir pode perder o acesso a esses
          espaços.
        </p>

        <h2 className="v-subtitulo">7. Almiah e inteligência artificial</h2>
        <p className="v-texto">
          A voz da Almiah é gerada por inteligência artificial a partir da voz da Fernanda Lima. O conteúdo
          dos cursos é criado com apoio de inteligência artificial, sob direção e aprovação de Fernanda Lima.
        </p>

        <h2 className="v-subtitulo">8. Seus dados</h2>
        <p className="v-texto">
          O uso dos seus dados segue a nossa <Link to="/privacidade">Política de Privacidade</Link>.
        </p>

        <h2 className="v-subtitulo">9. Mudanças nestes termos</h2>
        <p className="v-texto">
          Estes termos podem ser atualizados. Quando houver mudança importante, avisaremos no site. Para dúvidas,
          fale com a gente pelo Instagram @psi.fernandalima_.
        </p>
        <p className="v-pequeno">Última atualização: dezembro de 2026.</p>
      </div>
    </section>
  )
}
