import { useEffect, useState } from 'react'
import { nutri, registro, zap } from './dados.js'
import { artigos, sintomas, perguntas } from './conteudo.js'
import Prato from './Prato.jsx'

const menu = [['', 'Início'], ['oncologica', 'Nutrição oncológica'], ['neuronutricao', 'Neuronutrição'], ['sobre', 'Sobre'], ['conteudos', 'Conteúdos'], ['contato', 'Contato']]
const fora = { target: '_blank', rel: 'noopener noreferrer' }
const mapa = encodeURIComponent(nutri.endereco)

function Zap({ msg, className = 'btn', children }) {
  return <a className={className} href={zap(msg)} {...fora}>{children}</a>
}
function Capa({ sobre, titulo, texto }) {
  return <section className="capa"><div className="caixa"><p className="olho">{sobre}</p><h1>{titulo}</h1><p className="lead">{texto}</p></div></section>
}
function Chamada({ titulo = 'Vamos cuidar da sua alimentação?', msg }) {
  return (
    <section className="chamada"><div className="caixa">
      <div><h2>{titulo}</h2><p>Envie uma mensagem e combine sua consulta.</p></div>
      <Zap msg={msg} className="btn claro">Agendar pelo WhatsApp</Zap>
    </div></section>
  )
}
function Lista({ itens }) {
  return <ul className="checks">{itens.map((x) => <li key={x}>{x}</li>)}</ul>
}
function Retrato() {
  return nutri.foto ? <img className="retrato" src={nutri.foto} alt={`${nutri.nome}, nutricionista`} /> : <Prato />
}
function Artigos() {
  return (
    <div className="grade g2">
      {artigos.map((a) => <a key={a.id} className="cartao link" href={`#/artigo/${a.id}`}><h3>{a.titulo}</h3><p>{a.resumo}</p><span>Ler artigo →</span></a>)}
    </div>
  )
}
function Diario() {
  return <div className="destaque"><div><h3>Diário alimentar e de sintomas</h3><p>Imprima, preencha por três dias e leve à consulta.</p></div><a className="btn" href="#/diario">Abrir diário</a></div>
}

function Inicio() {
  return (
    <>
      <section className="hero"><div className="caixa duas">
        <div>
          <p className="olho">Nutrição oncológica · Neuronutrição</p>
          <h1>Alimentação que <em>acompanha você</em> em cada fase do cuidado</h1>
          <p className="lead">Orientação nutricional individual para pacientes oncológicos, familiares e pessoas que querem cuidar da saúde do cérebro, em {nutri.cidade}.</p>
          <p className="botoes"><Zap>Agendar consulta</Zap><a className="btn linha" href="#/oncologica/guia">Guia de sintomas</a></p>
          <p className="registro">{nutri.nome} · Nutricionista · {registro}</p>
        </div>
        <div><Retrato /></div>
      </div></section>
      <section className="faixa"><ul className="caixa">
        <li><b>Mestranda</b>CBB · UENF</li><li><b>Professora</b>Universitária</li><li><b>Policlínica do Servidor</b>PMCG</li><li><b>Hospital Escola</b>Álvaro Alvim</li>
      </ul></section>
      <section><div className="caixa">
        <p className="olho">Áreas de atuação</p><h2>Como posso ajudar</h2>
        <div className="grade g2">
          <a className="cartao link area" href="#/oncologica"><h3>Nutrição oncológica</h3><p>Antes, durante e depois do tratamento: manter o estado nutricional e lidar com sintomas que atrapalham a alimentação.</p><span>Conhecer →</span></a>
          <a className="cartao link area roxo" href="#/neuronutricao"><h3>Neuronutrição</h3><p>A relação entre alimentação e sistema nervoso, aplicada à rotina de cada pessoa.</p><span>Conhecer →</span></a>
        </div>
      </div></section>
      <section className="suave"><div className="caixa">
        <p className="olho">Como funciona</p><h2>Um cuidado em três etapas</h2>
        <ol className="grade g3 passos">
          <li><h3>Escuta e avaliação</h3><p>Histórico de saúde, rotina, preferências, exames e sintomas.</p></li>
          <li><h3>Plano possível</h3><p>Orientações que respeitam o tratamento, o orçamento e a cultura alimentar.</p></li>
          <li><h3>Acompanhamento</h3><p>Ajustes conforme as necessidades mudam.</p></li>
        </ol>
      </div></section>
      <section><div className="caixa"><p className="olho">Conteúdos gratuitos</p><h2>Para ler e compartilhar</h2><Artigos /><Diario /></div></section>
      <section className="suave"><div className="caixa estreita"><h2>Perguntas frequentes</h2>{perguntas.map(([p, r]) => <details key={p}><summary>{p}</summary><p>{r}</p></details>)}</div></section>
      <Chamada />
    </>
  )
}

function Guia() {
  const [sel, setSel] = useState(0)
  const s = sintomas[sel]
  return (
    <section className="suave" id="guia"><div className="caixa">
      <p className="olho">Guia rápido</p><h2>O que você está sentindo?</h2>
      <div className="chips">{sintomas.map((x, i) => <button type="button" key={x.nome} aria-pressed={i === sel} onClick={() => setSel(i)}>{x.nome}</button>)}</div>
      <div className="painel" aria-live="polite"><h3>{s.nome}</h3><Lista itens={s.dicas} /><Zap className="btn linha" msg={`Olá, Daiana! Estou com dúvidas sobre alimentação e ${s.nome.toLowerCase()}.`}>Falar sobre este sintoma</Zap></div>
      <p className="alerta"><b>Procure a equipe de saúde sem demora</b> em caso de febre, vômitos ou diarreia persistentes, sinais de desidratação, dificuldade para engolir ou perda de peso rápida. Estas dicas são gerais e podem não servir para o seu caso.</p>
    </div></section>
  )
}

function Oncologica({ ancora }) {
  useEffect(() => { if (ancora === 'guia') document.getElementById('guia')?.scrollIntoView() }, [ancora])
  return (
    <>
      <Capa sobre="Nutrição oncológica" titulo="Comer bem também durante o tratamento" texto="A alimentação não substitui o tratamento do câncer. Ela ajuda o corpo a atravessá-lo, com orientação adequada a cada fase." />
      <section><div className="caixa"><h2>Em cada fase</h2><div className="grade g3">
        <article className="cartao"><h3>Antes</h3><p>Avaliar o estado nutricional e preparar o corpo e a rotina para o tratamento.</p></article>
        <article className="cartao"><h3>Durante</h3><p>Manejar sintomas, acompanhar o peso e adaptar texturas e horários.</p></article>
        <article className="cartao"><h3>Depois</h3><p>Retomar a rotina e construir hábitos para o longo prazo.</p></article>
      </div></div></section>
      <Guia />
      <Chamada titulo="Precisa de um plano para o seu caso?" msg="Olá, Daiana! Gostaria de agendar uma consulta de nutrição oncológica." />
    </>
  )
}

function Neuro() {
  return (
    <>
      <Capa sobre="Neuronutrição" titulo="Alimentação e cérebro andam juntos" texto="A neuronutrição estuda como alimentação e sistema nervoso se relacionam. O cuidado nutricional soma, e não substitui, o acompanhamento médico e psicológico." />
      <section><div className="caixa duas">
        <div><h2>Para quem pode ser</h2><Lista itens={['Quem quer cuidar da memória e da saúde do cérebro ao envelhecer', 'Quem percebe que rotina, sono e estresse bagunçam a alimentação', 'Pessoas em acompanhamento neurológico que precisam de orientação alimentar', 'Cuidadores com dúvidas sobre as refeições']} /></div>
        <div className="cartao"><h2>O que se observa na consulta</h2><Lista itens={['Padrão alimentar e horários', 'Hidratação e funcionamento do intestino', 'Sono e atividade física', 'Exames, medicamentos e suplementos em uso']} /></div>
      </div></section>
      <Chamada msg="Olá, Daiana! Gostaria de saber sobre consulta de neuronutrição." />
    </>
  )
}

function Sobre() {
  return (
    <>
      <Capa sobre="Sobre" titulo={nutri.nome} texto={`Nutricionista · ${registro}`} />
      <section><div className="caixa duas">
        <div><Retrato /></div>
        <div>
          <h2>Ciência e cuidado na prática</h2>
          <p className="lead">Atuação em nutrição oncológica e neuronutrição, unindo assistência, ensino e pesquisa.</p>
          <Lista itens={['Mestranda no CBB · UENF', 'Professora universitária', 'Atuação na Policlínica do Servidor (PMCG)', 'Atuação no Hospital Escola Álvaro Alvim']} />
          <p><Zap>Entrar em contato</Zap></p>
        </div>
      </div></section>
      <Chamada />
    </>
  )
}

function Conteudos() {
  return (
    <>
      <Capa sobre="Conteúdos" titulo="Informação que ajuda" texto="Textos curtos em linguagem simples." />
      <section><div className="caixa"><Artigos /><Diario /></div></section>
      <Chamada />
    </>
  )
}

function Artigo({ a }) {
  const compartilhar = `https://wa.me/?text=${encodeURIComponent(`${a.titulo} ${window.location.href}`)}`
  return (
    <>
      <Capa sobre="Artigo" titulo={a.titulo} texto={a.resumo} />
      <section><article className="caixa estreita">
        <a href="#/conteudos">← Todos os conteúdos</a>
        {a.blocos.map((b) => <div key={b.titulo}><h2>{b.titulo}</h2><Lista itens={b.itens} /></div>)}
        <p className="alerta">Orientação geral. Converse com sua equipe de saúde antes de mudar a alimentação.</p>
        <p><a className="btn linha" href={compartilhar} {...fora}>Compartilhar no WhatsApp</a></p>
      </article></section>
      <Chamada />
    </>
  )
}

function PaginaDiario() {
  const linhas = ['Café da manhã', 'Lanche', 'Almoço', 'Lanche', 'Jantar', 'Ceia', 'Água (copos)', 'Sintomas', 'Intestino', 'Sono']
  return (
    <section><div className="caixa">
      <h1 className="menor">Diário alimentar e de sintomas</h1>
      <p>Anote o que comeu, o horário, a quantidade aproximada e como se sentiu. Nome: ______________________</p>
      <p className="nao-imprime"><button className="btn" type="button" onClick={() => window.print()}>Imprimir ou salvar em PDF</button></p>
      <div className="rolagem"><table>
        <thead><tr><th></th><th>Dia 1</th><th>Dia 2</th><th>Dia 3</th></tr></thead>
        <tbody>{linhas.map((l, i) => <tr key={i}><th>{l}</th><td /><td /><td /></tr>)}</tbody>
      </table></div>
      <p>{nutri.nome} · Nutricionista · {nutri.telefone}</p>
    </div></section>
  )
}

function Contato() {
  function enviar(e) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    window.open(zap(`Olá, Daiana! Meu nome é ${d.get('nome')}. Gostaria de agendar uma consulta para ${d.get('para')}. Área: ${d.get('area')}. Período preferido: ${d.get('periodo')}.`), '_blank', 'noopener')
  }
  return (
    <>
      <Capa sobre="Contato" titulo="Agende sua consulta" texto="Preencha e envie pelo WhatsApp." />
      <section><div className="caixa duas topo-alinhado">
        <form className="cartao" onSubmit={enviar}>
          <label>Seu nome<input name="nome" required maxLength="60" autoComplete="name" /></label>
          <label>A consulta é para<select name="para"><option>mim</option><option>um familiar</option></select></label>
          <label>Área<select name="area"><option>Nutrição oncológica</option><option>Neuronutrição</option><option>Ainda não sei</option></select></label>
          <label>Período preferido<select name="periodo"><option>manhã</option><option>tarde</option></select></label>
          <button className="btn">Enviar pelo WhatsApp</button>
          <p className="registro">Não envie exames ou diagnósticos neste primeiro contato.</p>
        </form>
        <div>
          <h2>Onde estamos</h2><p>{nutri.endereco}</p>
          <p><a href={zap()} {...fora}>{nutri.telefone}</a> · <a href={nutri.instagram} {...fora}>Instagram</a></p>
          <iframe title="Mapa" src={`https://www.google.com/maps?q=${mapa}&output=embed`} loading="lazy" />
          <p><a className="btn linha" href={`https://www.google.com/maps/search/?api=1&query=${mapa}`} {...fora}>Abrir no Google Maps</a></p>
        </div>
      </div></section>
    </>
  )
}

const rota = () => window.location.hash.replace(/^#\/?/, '')

export default function App() {
  const [caminho, setCaminho] = useState(rota)
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    const mudar = () => { setCaminho(rota()); setAberto(false); window.scrollTo({ top: 0, behavior: 'instant' }) }
    window.addEventListener('hashchange', mudar)
    return () => window.removeEventListener('hashchange', mudar)
  }, [])

  const [pagina, id] = caminho.split('/')
  const artigo = pagina === 'artigo' ? artigos.find((a) => a.id === id) : undefined
  const atual = artigo || pagina === 'diario' ? 'conteudos' : menu.some(([m]) => m === pagina) ? pagina : ''
  const titulo = artigo?.titulo ?? (pagina === 'diario' ? 'Diário alimentar' : atual && menu.find(([m]) => m === atual)[1])

  useEffect(() => {
    document.title = titulo ? `${titulo} | ${nutri.nome}` : `${nutri.nome} | Nutricionista Oncológica em ${nutri.cidade}`
  }, [titulo])

  const Pagina = { oncologica: Oncologica, neuronutricao: Neuro, sobre: Sobre, conteudos: Conteudos, contato: Contato }[atual] ?? Inicio

  return (
    <>
      <header><div className="caixa topo">
        <a className="marca" href="#/"><b>{nutri.nome}</b><small>Nutricionista</small></a>
        <button id="menu" aria-expanded={aberto} aria-controls="nav" onClick={() => setAberto(!aberto)}>Menu</button>
        <nav id="nav" aria-label="Principal">{menu.map(([m, n]) => <a key={n} href={`#/${m}`} aria-current={m === atual ? 'page' : undefined}>{n}</a>)}</nav>
      </div></header>

      <main>{artigo ? <Artigo key={artigo.id} a={artigo} /> : pagina === 'diario' ? <PaginaDiario /> : <Pagina ancora={id} />}</main>

      <footer>
        <div className="caixa colunas3">
          <div><b>{nutri.nome}</b><p>Nutricionista · {registro}<br />Nutrição oncológica e neuronutrição</p></div>
          <div><b>Contato</b><p><a href={zap()} {...fora}>{nutri.telefone}</a><br /><a href={nutri.instagram} {...fora}>@daialmeida.nutri</a></p></div>
          <div><b>Endereço</b><p>{nutri.endereco}</p></div>
        </div>
        <p className="caixa aviso">Conteúdo educativo. Não substitui consulta, diagnóstico ou orientação da equipe de saúde. Em caso de urgência, ligue 192 (SAMU).</p>
      </footer>
      <Zap className="flutua">WhatsApp</Zap>
    </>
  )
}
