import { useEffect, useRef, useState } from 'react'
import { Menu, X, ChevronDown, Check, Ban, ArrowRight, MessageCircle, Repeat, Download } from 'lucide-react'
import { nav, pains, highlights, chapters, techniques, chain, cats, invite, pocket, days, forYou, notForYou, facts, faq } from './data.js'
import { PRICE, CONTACT, buyHref } from './config.js'

const pad = n => String(n).padStart(2, '0')
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null); const [on, setOn] = useState(false)
  useEffect(() => { const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.12 }); io.observe(ref.current); return () => io.disconnect() }, [])
  return <div ref={ref} className={`reveal ${on ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}
const Buy = ({ children, ghost, href = buyHref, ...p }) => (
  <a className={`btn ${ghost ? 'ghost' : ''}`} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})} {...p}>{children}{!ghost && <ArrowRight size={18} />}</a>)
const Book = ({ small }) => (
  <div className={`book3d ${small ? 'small' : ''}`}><div className="book"><img src="/capa.jpg" alt="Capa do ebook Guia do Agoniado — Edição Ampliada" width="512" height="910" /></div><div className="glow" /></div>)
const Chat = ({ msgs, title = 'conversa', typing }) => (
  <div className="phone"><div className="phone-top"><span className="av" /><b>{title}</b></div>
    <div className="msgs">{msgs.map((m, i) => <p key={i} className={m[0] === 'her' ? 'her' : 'me'}>{m[1]}</p>)}{typing && <p className="her typing"><i /><i /><i /></p>}</div></div>)

function Header() {
  const [open, setOpen] = useState(false); const [solid, setSolid] = useState(false)
  useEffect(() => { const f = () => setSolid(scrollY > 20); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return (
    <header className={`header ${solid || open ? 'solid' : ''}`}><div className="wrap bar">
      <a href="#inicio" className="logo" onClick={() => setOpen(false)}>GUIA DO <b>AGONIADO</b></a>
      <nav className={`menu ${open ? 'open' : ''}`}>{nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}<Buy className="mbuy" onClick={() => setOpen(false)}>COMPRAR</Buy></nav>
      <Buy className="hbuy">COMPRAR</Buy>
      <button className="burger" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div></header>)
}

const Hero = () => (
  <section id="inicio" className="hero"><div className="wrap hero-grid">
    <div>
      <p className="kicker">INSTAGRAM · TINDER · FESTAS E BALADAS</p>
      <h1>GUIA DO <em>AGONIADO</em></h1>
      <h2>Do primeiro “oi” ao primeiro encontro: frases prontas, passo a passo e o método para nunca ficar sem assunto.</h2>
      <p className="lead">Aprenda a iniciar conversas, responder stories, desenvolver assuntos e conduzir um papo sem depender da sorte ou ficar pensando durante horas no que mandar.</p>
      <div className="cta-row"><Buy>QUERO DESENROLAR MINHAS CONVERSAS</Buy><Buy ghost href="#guia">CONHECER O GUIA</Buy></div>
    </div>
    <div className="hero-vis"><Book /><div className="float f1">Fiquei na dúvida agora… de qual cidade você é? kkkk</div><div className="float f2">Qual seu nome?</div></div>
  </div></section>)

const Problem = () => (
  <section className="sec alt"><div className="wrap">
    <Reveal><h2 className="title">VOCÊ JÁ PASSOU POR <em>ALGUMA DESSAS SITUAÇÕES?</em></h2></Reveal>
    <div className="grid pains">{pains.map((p, i) => <Reveal key={i} delay={i * 60}><div className="card pain"><MessageCircle size={22} /><p>{p}</p></div></Reveal>)}</div>
    <Reveal><p className="callout">O problema não é necessariamente falta de assunto. Muitas vezes, falta saber <b>como aproveitar os assuntos que já estão na sua frente</b>.</p></Reveal>
  </div></section>)

const Solution = () => (
  <section className="sec" id="guia"><div className="wrap">
    <Reveal><p className="kicker">O GUIA</p><h2 className="title">PARE DE PENSAR DEMAIS. <em>APRENDA A CONVERSAR.</em></h2>
      <p className="lead wide">O Guia do Agoniado é um material prático para desenvolver comunicação e abordagem. Ele reúne em um só lugar o que costuma travar quem quer puxar conversa: o que colocar no perfil, o que mandar no Instagram e no Tinder, o que falar pessoalmente numa festa e como manter o papo andando depois do primeiro “oi”.</p></Reveal>
    <div className="hl">{highlights.map(([a, b], i) => <Reveal key={a} delay={i * 50}><div className="card hl-i"><strong>{a}</strong><span>{b}</span></div></Reveal>)}</div>
  </div></section>)

const Chapters = () => (
  <section className="sec alt" id="capitulos"><div className="wrap">
    <Reveal><p className="kicker">O QUE VOCÊ VAI APRENDER</p><h2 className="title">UM GUIA COMPLETO PARA <em>CADA MOMENTO DA CONVERSA.</em></h2></Reveal>
    <div className="grid chapters">{chapters.map(([t, d], i) => (
      <Reveal key={t} delay={(i % 3) * 70}><article className={`card chapter c${i % 3}`}><span className="num">{pad(i + 1)}</span><h3>{t}</h3><p>{d}</p></article></Reveal>))}</div>
  </div></section>)

const Diagram = ({ i }) => i === 0 ? (
  <div className="dg chain">{chain.map((c, k) => <span key={c}>{c}{k < chain.length - 1 && <i>→</i>}</span>)}<span>…</span></div>
) : i === 1 ? (
  <div className="dg loop"><span>pergunta</span><Repeat size={16} /><span>resposta dela</span><Repeat size={16} /><span>nova pergunta</span></div>
) : (
  <div className="dg qp"><s>“Oi, tudo bem?”</s><i>→</i><b>“Fiquei na dúvida agora… de qual cidade você é?”</b></div>)

const Techniques = () => (
  <section className="sec" id="tecnicas"><div className="wrap">
    <Reveal><p className="kicker">AS 3 TÉCNICAS PRINCIPAIS</p><h2 className="title">O SEGREDO NÃO É TER MIL ASSUNTOS. <em>É SABER CONDUZIR UMA CONVERSA.</em></h2></Reveal>
    <div className="grid techs">{techniques.map(([t, d], i) => (
      <Reveal key={t} delay={i * 90}><article className="card tech"><span className="num">{pad(i + 1)}</span><h3>{t}</h3><p>{d}</p><Diagram i={i} /></article></Reveal>))}</div>
  </div></section>)

function Samples() {
  const keys = Object.keys(cats); const [k, setK] = useState(keys[1])
  const msgs = cats[k].map(t => ['me', t])
  return (
    <section className="sec alt"><div className="wrap samples">
      <Reveal><p className="kicker">MAIS DE 50 ABORDAGENS</p><h2 className="title">NUNCA MAIS FIQUE OLHANDO PARA A TELA <em>SEM SABER O QUE MANDAR.</em></h2>
        <p className="lead">O guia reúne aberturas para diferentes situações. Esta é só uma pequena amostra: escolha uma categoria.</p>
        <div className="chips" role="tablist">{keys.map(c => <button key={c} role="tab" aria-selected={c === k} className={c === k ? 'on' : ''} onClick={() => setK(c)}>{c}</button>)}</div></Reveal>
      <Reveal delay={100}><Chat title={k} msgs={msgs} /></Reveal>
    </div></section>)
}

const Meetup = () => (
  <section className="sec"><div className="wrap two-col">
    <Reveal><p className="kicker">CAPÍTULO 09 · DO PAPO AO ENCONTRO</p><h2 className="title">A CONVERSA NÃO PRECISA <em>TERMINAR NO CELULAR.</em></h2>
      <p className="lead">Dá para conversar semanas e nunca encontrar. O guia ensina a:</p>
      <ul className="ticks">{invite.map(x => <li key={x}><Check size={18} />{x}</li>)}</ul></Reveal>
    <Reveal delay={100}><Chat title="do papo ao convite" msgs={[['her', 'Praia, mas odeio areia nos pés kkkk'], ['me', 'Aí já é conflito de interesses kkkk'], ['her', 'Hahaha pior que é verdade'], ['me', 'A gente falou tanto de pizza que agora fiquei com fome kkkk Bora numa semana dessas? Conheço um lugar bom.'], ['me', 'Se não rolar, sem problema, a gente marca outro dia.']]} /><p className="cap">Convite específico, com saída fácil.</p></Reveal>
  </div></section>)

const Bonus = () => (
  <section className="sec alt" id="bonus"><div className="wrap">
    <Reveal><p className="kicker">2 BÔNUS</p><h2 className="title">E VOCÊ AINDA RECEBE MATERIAIS <em>PARA COLOCAR EM PRÁTICA.</em></h2></Reveal>
    <div className="grid bonus">
      <Reveal><article className="card bn"><div className="mock card-mock">{pocket.map(([t, m]) => <p key={m}><b>{t}</b>{m}</p>)}</div><small>BÔNUS 01</small><h3>CARTÃO DE BOLSO</h3><p>As 10 frases mais versáteis do guia, organizadas para consultar rapidamente pelo celular.</p></article></Reveal>
      <Reveal delay={100}><article className="card bn"><div className="mock diary"><div className="row head"><span>DATA</span><span>CANAL</span><span>FRASE USADA</span><span>RESULTADO</span></div>{[0, 1, 2, 3].map(i => <div className="row" key={i}><span /><span /><span /><span /></div>)}<p>Qual frase rendeu mais respostas?</p></div><small>BÔNUS 02</small><h3>DIÁRIO DE PRÁTICA</h3><p>Um espaço para registrar suas tentativas, frases utilizadas e resultados, além de perguntas para revisar sua evolução semanal.</p></article></Reveal>
    </div>
  </div></section>)

function Plan() {
  const [done, setDone] = useState([])
  const toggle = i => setDone(d => d.includes(i) ? d.filter(x => x !== i) : [...d, i])
  return (
    <section className="sec" id="plano"><div className="wrap narrow">
      <Reveal><p className="kicker">CAPÍTULO 10</p><h2 className="title">7 DIAS PARA SAIR DA TEORIA <em>E COMEÇAR A PRATICAR.</em></h2></Reveal>
      <div className="prog" aria-label={`${done.length} de 7 dias`}><i style={{ width: `${done.length / 7 * 100}%` }} /></div>
      <ol className="tl">{days.map((d, i) => (
        <li key={i} className={done.includes(i) ? 'done' : ''}><button onClick={() => toggle(i)} aria-pressed={done.includes(i)}><span className="dot">{done.includes(i) ? <Check size={16} /> : i + 1}</span><span><small>DIA {i + 1}</small>{d}</span></button></li>))}</ol>
      <p className="callout">O objetivo da semana não é conseguir um número ou um encontro. É agir, mesmo com o frio na barriga. <b>Confiança nasce da prática</b>, e o guia não garante respostas nem encontros.</p>
    </div></section>)
}

const Audience = () => (
  <section className="sec alt"><div className="wrap">
    <Reveal><h2 className="title">ESSE GUIA FOI FEITO <em>PARA QUEM QUER DESTRAVAR.</em></h2></Reveal>
    <div className="grid two">
      <Reveal><div className="card yes"><h3>É PARA VOCÊ QUE:</h3><ul>{forYou.map(x => <li key={x}><Check size={20} />{x}</li>)}</ul></div></Reveal>
      <Reveal delay={90}><div className="card no"><h3>NÃO É PARA QUEM:</h3><ul>{notForYou.map(x => <li key={x}><Ban size={20} />{x}</li>)}</ul></div></Reveal>
    </div>
  </div></section>)

const Offer = () => (
  <section className="sec offer" id="oferta"><div className="wrap offer-grid">
    <Reveal><div className="stack"><Book small /><div className="mini b1"><b>BÔNUS 01</b>Cartão de bolso</div><div className="mini b2"><b>BÔNUS 02</b>Diário de prática</div></div></Reveal>
    <Reveal delay={100}>
      <h2 className="title">TUDO O QUE VOCÊ PRECISA PARA <em>PARAR DE TRAVAR NAS CONVERSAS.</em></h2>
      <h3 className="pname">GUIA DO AGONIADO — EDIÇÃO AMPLIADA</h3>
      <ul className="facts">{facts.map(f => <li key={f}><Check size={18} />{f}</li>)}</ul>
      <div className="price card"><small>INVESTIMENTO</small><strong>{PRICE}</strong></div>
      <Buy>QUERO MEU GUIA AGORA</Buy>
      <p className="note"><Download size={14} /> Pagamento e entrega pelo checkout da Kiwify.</p>
    </Reveal>
  </div></section>)

function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="sec alt" id="faq"><div className="wrap narrow">
      <Reveal><h2 className="title">PERGUNTAS <em>FREQUENTES</em></h2></Reveal>
      {faq.map(([q, a], i) => (
        <div key={q} className={`qa ${open === i ? 'open' : ''}`}>
          <button aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{q}<ChevronDown /></button>
          <div className="ans" id={`a${i}`}><div><p>{a}</p></div></div>
        </div>))}
    </div></section>)
}

const Final = () => (
  <section className="final"><div className="wrap center"><Reveal>
    <h2 className="title big">A PRÓXIMA CONVERSA PODE <em>COMEÇAR COM VOCÊ.</em></h2>
    <p className="lead">Chega de deixar oportunidades passarem porque você não sabe o que falar. Aprenda, pratique e desenvolva sua própria maneira de conversar.</p>
    <Buy>QUERO DESENROLAR MINHAS CONVERSAS</Buy></Reveal></div></section>)

const Footer = () => (
  <footer className="footer"><div className="wrap foot">
    <div><a href="#inicio" className="logo">GUIA DO <b>AGONIADO</b></a><p>Edição Ampliada · Material digital em PDF, 47 páginas. Educação, respeito e próxima!</p></div>
    <div><h4>Navegação</h4>{nav.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</div>
    <div><h4>Contato e informações</h4><span>{CONTACT}</span><a href="#">Termos de uso</a><a href="#">Política de privacidade</a></div>
  </div><p className="copy">© {new Date().getFullYear()} Guia do Agoniado. O guia não garante respostas, interesse ou encontros; o resultado depende da prática e da decisão de cada pessoa.</p></footer>)

export default function App() {
  return (<><Header /><main><Hero /><Problem /><Solution /><Chapters /><Techniques /><Samples /><Meetup /><Bonus /><Plan /><Audience /><Offer /><FAQ /><Final /></main><Footer /></>)
}
