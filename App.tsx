import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, MapPin, Menu, Search, Sparkles, X } from 'lucide-react';
import { Brand, ContactAction, ContactDialog, InstagramIcon, ProductCard, ProductDialog } from './components/StoreUI';
import { categories, products, type Category, type Product } from './data/products';
import { store } from './data/store';

const navigation = [
  { id: 'inicio', label: 'In\u00edcio' },
  { id: 'catalogo', label: 'Nossas joias' },
  { id: 'sobre', label: 'Sobre a Leve' },
  { id: 'contato', label: 'Contato' },
];

const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export default function App() {
  const reducedMotion = useReducedMotion();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [category, setCategory] = useState<'Todas' | Category>('Todas');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [contact, setContact] = useState<{ product?: Product } | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries.find((item) => item.isIntersecting);
      if (entry) setActiveSection(entry.target.id);
    }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });
    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenu) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenu(false);
        document.getElementById('mobile-menu-toggle')?.focus();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [mobileMenu]);

  const filteredProducts = useMemo(() => products.filter((product) =>
    (category === 'Todas' || product.category === category)
    && normalize(`${product.name} ${product.description} ${product.category}`).includes(normalize(query)),
  ), [category, query]);

  const isFiltering = category !== 'Todas' || query.trim() !== '';
  const visibleProducts = expanded || isFiltering ? filteredProducts : filteredProducts.filter((product) => product.featured);

  function openContact(product?: Product) {
    setSelectedProduct(null);
    setMobileMenu(false);
    setContact({ product });
  }

  function navigate(id: string) {
    setMobileMenu(false);
    setActiveSection(id);
    if (id === 'catalogo') setExpanded(true);
  }

  function resetCatalog() {
    setCategory('Todas');
    setQuery('');
    setExpanded(false);
  }

  function selectCategory(nextCategory: 'Todas' | Category) {
    setCategory(nextCategory);
    setExpanded(true);
  }

  const reveal = {
    initial: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reducedMotion ? 0 : 0.6 },
  };

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#conteudo">Pular para o conte&uacute;do</a>
      <div className="announcement"><Sparkles size={12} strokeWidth={1.3} /><span>Prata 925. Leve para todos os momentos.</span></div>

      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Menu principal">
            {navigation.map((item) => (
              <a key={item.id} className={activeSection === item.id ? 'is-active' : ''} href={`#${item.id}`} onClick={() => navigate(item.id)} aria-current={activeSection === item.id ? 'location' : undefined}>{item.label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <a className="header-instagram icon-button" href={store.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram da Leve Pratas"><InstagramIcon size={20} /></a>
            <ContactAction className="button header-contact" onUnavailable={openContact} ariaLabel="Fale com a gente">Fale com a gente</ContactAction>
            <button id="mobile-menu-toggle" className="mobile-menu-toggle icon-button" type="button" aria-label={mobileMenu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={mobileMenu} aria-controls="mobile-menu" onClick={() => setMobileMenu((open) => !open)}>{mobileMenu ? <X size={24} /> : <Menu size={24} strokeWidth={1.5} />}</button>
          </div>
        </div>
        <AnimatePresence>
          {mobileMenu && (
            <motion.nav id="mobile-menu" className="mobile-nav" aria-label="Menu para celular" initial={reducedMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }} transition={{ duration: reducedMotion ? 0 : 0.25 }}>
              {navigation.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => navigate(item.id)}>{item.label}<ArrowRight size={16} /></a>)}
              <ContactAction className="button button-primary" onUnavailable={openContact}>Fale com a gente</ContactAction>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section id="inicio" className="hero" aria-labelledby="hero-title">
          <motion.picture className="hero-picture" initial={{ scale: reducedMotion ? 1 : 1.035, opacity: reducedMotion ? 1 : 0.8 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: reducedMotion ? 0 : 1.4, ease: 'easeOut' }}>
            <source media="(max-width: 640px)" srcSet="images/hero-mobile.jpg" />
            <img src="images/hero-jewelry.jpg" alt="Colar com flor e anel de prata sobre uma concha de madreperola e pedra natural" width="1568" height="784" fetchPriority="high" />
          </motion.picture>
          <div className="container hero-inner">
            <motion.div className="hero-content" initial={reducedMotion ? 'visible' : 'hidden'} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.13, delayChildren: reducedMotion ? 0 : 0.12 } } }}>
              <motion.p className="eyebrow hero-eyebrow" variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>Leve Pratas &nbsp;&middot;&nbsp; Joias em prata 925</motion.p>
              <motion.h1 id="hero-title" variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}><em>Leve</em> para todos<br />os momentos.</motion.h1>
              <motion.p className="hero-description" variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>Joias que abra&ccedil;am a sua ess&ecirc;ncia e deixam<br className="desktop-break" /> o dia a dia ainda mais bonito.</motion.p>
              <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}><a href="#catalogo" className="button button-primary hero-cta" onClick={() => navigate('catalogo')}>Conhe&ccedil;a nossas joias<ArrowRight size={18} strokeWidth={1.5} /></a></motion.div>
            </motion.div>
          </div>
        </section>

        <section id="catalogo" className="catalog section-space" aria-labelledby="catalog-title">
          <div className="container">
            <motion.div className="catalog-heading" {...reveal}>
              <div>
                <p className="eyebrow">Nossa cole&ccedil;&atilde;o</p>
                <h2 id="catalog-title">Encontre o seu pr&oacute;ximo encanto.</h2>
                <p className="section-description">Pequenos detalhes que dizem muito sobre voc&ecirc;.</p>
              </div>
              <button className="text-link collection-link" type="button" onClick={() => { if (expanded || isFiltering) resetCatalog(); else setExpanded(true); }}>{expanded || isFiltering ? 'Ver sele\u00e7\u00e3o em destaque' : 'Ver toda a cole\u00e7\u00e3o'}<ArrowRight size={17} strokeWidth={1.5} /></button>
            </motion.div>

            <div className="catalog-tools">
              <div className="category-tabs" role="group" aria-label="Filtrar joias por categoria">
                {categories.map((item) => <button key={item} className={category === item ? 'is-active' : ''} type="button" aria-pressed={category === item} onClick={() => selectCategory(item)}>{item === 'Todas' ? 'Todas as joias' : item}</button>)}
              </div>
              <form className="search-field" role="search" onSubmit={(event) => event.preventDefault()}>
                <label className="sr-only" htmlFor="product-search">Pesquisar uma joia</label>
                <Search size={18} strokeWidth={1.5} aria-hidden="true" />
                <input id="product-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Encontre sua joia..." autoComplete="off" enterKeyHint="search" />
                {query && <button className="search-clear" type="button" aria-label="Limpar pesquisa" onClick={() => { setQuery(''); document.getElementById('product-search')?.focus(); }}><X size={16} /></button>}
              </form>
            </div>
            <p className="results-count" role="status" aria-live="polite">{isFiltering ? `${filteredProducts.length} ${filteredProducts.length === 1 ? 'joia encontrada' : 'joias encontradas'}` : expanded ? `${products.length} joias para conhecer` : 'Uma sele\u00e7\u00e3o para se apaixonar'}</p>

            {visibleProducts.length > 0 ? (
              <motion.div className="product-grid" key={`${category}-${normalize(query)}`} initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.3 }}>
                {visibleProducts.map((product) => <ProductCard key={product.id} product={product} onSelect={setSelectedProduct} onContact={openContact} />)}
              </motion.div>
            ) : (
              <div className="empty-state"><Search size={30} strokeWidth={1} /><h3>A sua joia pode estar logo ali.</h3><p>N&atilde;o encontramos resultados para &ldquo;{query}&rdquo;{category !== 'Todas' ? ` em ${category.toLowerCase()}` : ''}. Que tal tentar outra busca?</p><button className="button button-outline" type="button" onClick={resetCatalog}>Limpar filtros e ver joias<ArrowRight size={16} /></button></div>
            )}

            {!expanded && !isFiltering && <div className="catalog-more"><button className="button button-outline" type="button" onClick={() => setExpanded(true)}>Explorar todas as joias<ArrowDown size={17} strokeWidth={1.5} /></button><p>Mais detalhes para a sua hist&oacute;ria.</p></div>}
          </div>
        </section>

        <section id="sobre" className="about" aria-labelledby="about-title">
          <div className="container about-inner">
            <motion.div className="about-image" {...reveal}><img src="images/leve-story.jpg" alt="Inspiracao: colar delicado, anel e pulseira de prata combinados com linho natural" width="1254" height="1568" loading="lazy" decoding="async" /></motion.div>
            <motion.div className="about-content" {...reveal}>
              <p className="eyebrow">Prazer, somos a Leve</p>
              <h2 id="about-title">A beleza est&aacute;<br />em ser <em>voc&ecirc;.</em></h2>
              <p>Acreditamos que uma joia n&atilde;o precisa de uma ocasi&atilde;o especial. Ela torna qualquer momento especial.</p>
              <p>Por isso, nossa sele&ccedil;&atilde;o em prata 925 combina delicadeza e personalidade, para acompanhar a sua vida e contar um pouquinho da sua hist&oacute;ria.</p>
              <span className="about-location"><MapPin size={16} strokeWidth={1.5} />De Recife e Jaboat&atilde;o, com leveza.</span>
              <a className="text-link" href={store.instagram} target="_blank" rel="noopener noreferrer">Um pouco mais do nosso universo<ArrowRight size={17} strokeWidth={1.5} /></a>
            </motion.div>
          </div>
        </section>

        <section id="contato" className="contact-section" aria-labelledby="contact-title">
          <motion.div className="container contact-inner" {...reveal}>
            <p className="eyebrow">De perto, do seu jeito</p>
            <h2 id="contact-title">Vamos encontrar a sua joia?</h2>
            <p>Uma d&uacute;vida, um presente ou um encanto &agrave; primeira vista.<br className="desktop-break" /> A gente te ajuda a escolher, com carinho.</p>
            <ContactAction className="button button-primary" onUnavailable={openContact}>Converse com a Leve<ArrowRight size={17} strokeWidth={1.5} /></ContactAction>
          </motion.div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand"><Brand light /><p>Leve para todos os momentos.</p></div>
            <div className="footer-navigation"><h3>Explore a Leve</h3><a href="#catalogo" onClick={() => navigate('catalogo')}>Nossas joias</a><a href="#sobre">Sobre a Leve</a><a href="#contato">Fale com a gente</a></div>
            <div className="footer-navigation"><h3>Seu detalhe favorito</h3><div className="footer-categories">{categories.filter((item) => item !== 'Todas').map((item) => <a key={item} href="#catalogo" onClick={() => { selectCategory(item); setQuery(''); }}>{item}</a>)}</div></div>
            <div className="footer-social"><h3>Nosso universo</h3><a href={store.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon size={17} />{store.instagramHandle}<ArrowRight size={15} /></a><p><MapPin size={15} strokeWidth={1.4} />{store.location}</p></div>
          </div>
          <div className="footer-bottom"><p>&copy; {new Date().getFullYear()} Leve Pratas. Todos os direitos reservados.</p><p>Feito para brilhar com voc&ecirc;.</p></div>
        </div>
      </footer>

      <ContactAction className="floating-whatsapp" onUnavailable={openContact} ariaLabel="Conversar com a Leve Pratas pelo WhatsApp"><span className="floating-label">Vamos conversar?</span></ContactAction>

      {selectedProduct && <ProductDialog key={selectedProduct.id} product={selectedProduct} onClose={() => setSelectedProduct(null)} onContact={openContact} />}
      {contact && <ContactDialog product={contact.product} onClose={() => setContact(null)} />}
    </MotionConfig>
  );
}
