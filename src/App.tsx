import { useState, type ReactNode, type MouseEvent } from 'react'
import { ArrowDown, ArrowUpRight, Asterisk, Instagram, Menu, MessageCircle, Plus, ShoppingBag, X } from 'lucide-react'
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Basket, useBasket } from './Basket'
import { business, money, photos, process, products } from './config'

const navigation = [['#paes', 'Nossos pães'], ['#historia', 'Nossa história'], ['#como-pedir', 'Como pedir']]
const marquee = ['Feito à mão', 'Ingredientes de verdade', 'Pequenos lotes', 'Direto do forno']
const orderSteps = ['Escolha seus favoritos.', 'Envie seu pedido pelo WhatsApp.', 'Combine a entrega e aproveite.']

function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }}
    transition={{ duration: 0.55, delay }}>{children}</motion.div>
}

function OrderLink({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 19 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 19 })
  function move(event: MouseEvent<HTMLAnchorElement>) {
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * 0.14)
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18)
  }
  return <motion.a className="button primary" href="#paes" style={{ x, y }} onMouseMove={move}
    onMouseLeave={() => { x.set(0); y.set(0) }}>{children}<ArrowUpRight size={19} /></motion.a>
}

export function App() {
  const basket = useBasket()
  const [basketOpen, setBasketOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(window.scrollY > 32)
  const [feedback, setFeedback] = useState<{ label: string; count: number }>()
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', value => setScrolled(value > 32))
  const parallax = useTransform(scrollY, [0, 800], [0, 125])
  const whatsapp = /^\d{10,15}$/.test(business.whatsapp) ? `https://wa.me/${business.whatsapp}` : null

  return <>
    <a className="skip" href="#conteudo">Ir para o conteúdo</a>
    <header className={`header ${scrolled || menuOpen ? 'solid' : ''}`}>
      <div className="header-inner">
        <a className="wordmark" href="#inicio" aria-label="MIGA. Início">MIGA<span>.</span></a>
        <nav className={menuOpen ? 'nav open' : 'nav'} id="navigation" aria-label="Navegação principal">
          {navigation.map(([href, title]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{title}</a>)}
        </nav>
        <div className="header-actions">
          <button className="order-header" onClick={() => { setMenuOpen(false); setBasketOpen(true) }} aria-label={`Abrir cesta, ${basket.count} itens`}>
            <ShoppingBag size={17} /><span>Fazer pedido</span><b>{basket.count}</b>
          </button>
          <button className="menu-toggle icon-button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-controls="navigation"
            aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
    <main id="conteudo">
      <section className="hero" id="inicio">
        <motion.picture className="hero-media" style={{ y: reduced ? 0 : parallax }}>
          <source media="(max-width: 640px)" srcSet={photos.hero.replace('hero.webp', 'hero-mobile.webp')} />
          <img src={photos.hero} alt="" fetchPriority="high" />
        </motion.picture>
        <div className="wrap hero-inner">
          <motion.p className="eyebrow hero-kicker" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}>
            <Asterisk size={17} /> Padaria artesanal
          </motion.p>
          <h1>{['A vida fica melhor', 'com pão quente.'].map((line, index) =>
            <span className="mask" key={line}><motion.span initial={reduced ? false : { y: '115%' }} animate={{ y: 0 }}
              transition={{ duration: 0.82, delay: index * 0.13, ease: [0.2, 0.7, 0.2, 1] }}>{index ? <em>{line}</em> : line}</motion.span></span>)}</h1>
          <motion.div initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.65 }}>
            <p className="hero-description">Feitos à mão, em pequenos lotes, com ingredientes de verdade e o tempo que um bom pão merece.</p>
            <div className="hero-actions"><OrderLink>Quero meu pão</OrderLink><a href="#historia" className="text-link">Conheça nosso forno <ArrowDown size={16} /></a></div>
          </motion.div>
          <div className="stamp" aria-label="Feito à mão. Feito com carinho.">
            <svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="stamp-ring" d="M60 60 m-42 0 a42 42 0 1 1 84 0 a42 42 0 1 1 -84 0" /></defs>
              <text textLength="260"><textPath href="#stamp-ring">FEITO À MÃO • FEITO COM CARINHO • </textPath></text></svg>
            <Asterisk size={49} strokeWidth={1.15} />
          </div>
        </div>
      </section>
      <div className="marquee" aria-label={marquee.join(', ')}>
        <div className="marquee-track" aria-hidden="true">
          {[0, 1, 2, 3].map(copy => <div className="marquee-set" key={copy}>
            {marquee.map(item => <span key={item}>{item}<Asterisk size={21} strokeWidth={2} /></span>)}
          </div>)}
        </div>
      </div>
      <section className="catalog wrap" id="paes">
        <Reveal className="section-intro">
          <div><p className="eyebrow"><Asterisk size={17} /> Do nosso forno</p><h2>Amor à<br /> primeira <em>fatia.</em></h2></div>
          <div><p>Dos clássicos que lembram casa aos sabores que pedem mais uma fatia.</p>
            <button className="text-link" onClick={() => setBasketOpen(true)}><ShoppingBag size={17} /> Ver minha cesta ({basket.count})</button></div>
        </Reveal>
        <div className="product-grid">
          {products.map((product, index) => <Reveal className="product" key={product.id} delay={(index % 3) * 0.07}>
            <article>
              <div className="product-img"><img src={product.image} alt={product.name} loading="lazy" /></div>
              <div className="product-top"><h3>{product.name}</h3><span>{money(product.price)}</span></div>
              <p>{product.description}</p>
              <button className="add-product" aria-label={`Adicionar ${product.name} à cesta`} onClick={() => {
                basket.change(product.id, 1)
                setFeedback({ label: product.name, count: basket.count + 1 })
              }}><Plus size={18} /> Adicionar à cesta</button>
            </article>
          </Reveal>)}
        </div>
      </section>
      <section className="story" id="historia">
        <div className="wrap story-grid">
          <Reveal className="story-image"><img src={photos.story} alt="Mãos enfarinhadas dobram a massa sobre a bancada" loading="lazy" /></Reveal>
          <Reveal className="story-copy">
            <p className="eyebrow"><Asterisk size={17} /> Nossa história</p>
            <h2>Antes de ser pão, era <em>carinho.</em></h2>
            <p>Tudo começa com farinha nas mãos, uma cozinha aquecida e a vontade de transformar ingredientes simples em algo especial. Acreditamos que fazer pão é mais do que seguir uma receita. É respeitar o tempo, cuidar dos detalhes e compartilhar pequenos momentos de felicidade.</p>
            <p className="handwritten">O tempo faz o sabor.</p>
          </Reveal>
        </div>
      </section>
      <section className="process wrap" aria-labelledby="process-title">
        <Reveal><p className="eyebrow"><Asterisk size={17} /> O processo</p><h2 id="process-title">Da farinha <em>à sua mesa.</em></h2></Reveal>
        <ol className="process-grid">
          {process.map((step, index) => <li key={step.title}><Reveal delay={index * 0.085}>
            <img src={step.image} alt="" loading="lazy" />
            <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}.</span>
            <h3>{step.title}</h3>
          </Reveal></li>)}
        </ol>
      </section>
      <section className="sensory" aria-labelledby="sensory-title">
        <motion.img src={photos.sensory} alt="Pão partido à mão, com o miolo à mostra" loading="lazy"
          initial={reduced ? false : { clipPath: 'inset(9% 0 9% 0)' }} whileInView={{ clipPath: 'inset(0% 0 0% 0)' }}
          viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.25 }} />
        <div className="wrap"><Reveal><h2 id="sensory-title">Tem coisas que a pressa <em>não sabe fazer.</em></h2></Reveal></div>
      </section>
      <section className="order wrap" id="como-pedir">
        <Reveal><p className="eyebrow"><Asterisk size={17} /> Do forno à mesa</p><h2>Como <em>pedir.</em></h2></Reveal>
        <ol className="order-grid">{orderSteps.map((step, index) => <li key={step}>
          <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}.</span><h3>{step}</h3>
        </li>)}</ol>
      </section>
      <section className="faq" aria-labelledby="faq-title">
        <div className="wrap faq-grid">
          <Reveal><p className="eyebrow"><Asterisk size={17} /> FAQ</p><h2 id="faq-title">Perguntas<br /><em>frequentes.</em></h2></Reveal>
          <div>{business.faq.map(item => <details key={item.question}><summary>{item.question}<Plus size={21} /></summary><p>{item.answer}</p></details>)}</div>
        </div>
      </section>
      <section className="final-cta">
        <Reveal className="wrap"><p className="eyebrow"><Asterisk size={17} /> MIGA. Padaria artesanal</p>
          <h2>Seu próximo momento feliz <em>está no forno.</em></h2>
          <p>Escolha seus favoritos e transforme um dia comum em um dia com pão fresquinho.</p>
          <OrderLink>Fazer meu pedido</OrderLink>
        </Reveal>
      </section>
    </main>
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <p>Feito de farinha,<br /> tempo e afeto.</p>
          <nav aria-label="Navegação do rodapé">{navigation.map(([href, title]) => <a key={href} href={href}>{title}</a>)}</nav>
          <div className="footer-contact">
            {business.instagram ? <a href={business.instagram}><Instagram size={17} /> Instagram</a> : <span><Instagram size={17} /> Instagram em breve</span>}
            {whatsapp ? <a href={whatsapp}><MessageCircle size={17} /> WhatsApp</a> : <span><MessageCircle size={17} /> WhatsApp em breve</span>}
            {business.email && <a href={`mailto:${business.email}`}>{business.email}</a>}
          </div>
        </div>
        <a className="footer-mark" href="#inicio" aria-label="MIGA. Voltar ao início">MIGA<span>.</span></a>
      </div>
    </footer>
    <div className="sr-only" role="status">{feedback && `${feedback.label} adicionado. ${feedback.count} na cesta.`}</div>
    {feedback && <motion.div className="toast" key={feedback.count} initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      <button onClick={() => { setFeedback(undefined); setBasketOpen(true) }}><ShoppingBag size={17} /> Adicionado · Ver cesta</button>
      <button className="icon-button" aria-label="Dispensar aviso" onClick={() => setFeedback(undefined)}><X size={17} /></button>
    </motion.div>}
    <Basket open={basketOpen} onClose={() => setBasketOpen(false)} quantities={basket.quantities} change={basket.change} />
  </>
}
