import { useEffect, useRef, useState } from 'react';
import {
  products,
  testimonials,
  CATEGORIES,
  INSTAGRAM_URL,
  REEL_URL,
} from './data/products.js';

/* ── Scroll-reveal hook: adds .is-visible when element enters view ── */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

const formatPrice = (n) => `SAR ${n.toLocaleString('en-US')}`;

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <a className="brand" href="#top" aria-label="Lazawaal Boutique home">
        <img src="/images/lazawaal-logo.png" alt="Lazawaal Boutique logo" />
        <span className="brand__text">
          <span className="brand__name">Lazawaal</span>
          <span className="brand__sub">Boutique · Khobar</span>
        </span>
      </a>
      <nav className="nav" aria-label="Main navigation">
        <a href="#collections">Collections</a>
        <a href="#shop">Shop</a>
        <a href="#about">About</a>
        <a href="#order">Order</a>
      </nav>
      <a className="header__ig" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Lazawaal on Instagram">
        <InstagramIcon />
        <span>@la.zawaal</span>
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <p className="hero__eyebrow hero-anim" style={{ animationDelay: '0.05s' }}>
          Khobar · Saudi Arabia
        </p>
        <img
          className="hero__logo hero-anim"
          style={{ animationDelay: '0.15s' }}
          src="/images/lazawaal-logo.png"
          alt="Lazawaal — لازوال"
        />
        <h1 className="hero__title hero-anim" style={{ animationDelay: '0.3s' }}>
          Pakistani designer collections,
          <em> now in Khobar</em>
        </h1>
        <p className="hero__tagline hero-anim" style={{ animationDelay: '0.45s' }}>
          Designed in-house, made for your wardrobe — Formals, Casual and
          Luxury Pret with elegant embroidery and pearl detailing.
        </p>
        <div className="hero__ctas hero-anim" style={{ animationDelay: '0.6s' }}>
          <a className="btn btn--gold" href="#shop">
            Explore Collection
          </a>
          <a className="btn btn--outline" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Order via DM
          </a>
        </div>
      </div>
      <div className="hero__cards hero-anim" style={{ animationDelay: '0.75s' }} aria-hidden="true">
        <figure className="hero__card hero__card--left">
          <img src="/images/product-panel-2.jpg" alt="" />
        </figure>
        <figure className="hero__card hero__card--right">
          <img src="/images/product-panel-4.jpg" alt="" />
        </figure>
      </div>
    </section>
  );
}

function Marquee() {
  const row = 'FORMALS ✦ CASUAL ✦ LUXURY PRET ✦ KHOBAR ✦ LAZAWAAL ✦ ';
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        <span>{row.repeat(3)}</span>
        <span>{row.repeat(3)}</span>
      </div>
    </div>
  );
}

const COLLECTIONS = [
  {
    name: 'Formals',
    blurb: 'Embroidered ensembles for festive evenings and celebrations.',
    image: '/images/product-panel-3.jpg',
    alt: 'Coral embroidered formal set',
  },
  {
    name: 'Casual',
    blurb: 'Breathable everyday pret with delicate threadwork.',
    image: null,
    tone: '#dcebe0',
  },
  {
    name: 'Luxury Pret',
    blurb: 'Pearl detailing and hand-finished embellishment, in limited pieces.',
    image: '/images/product-panel-1.jpg',
    alt: 'Lavender 2-piece suit with pearl sleeve detailing',
  },
];

function Collections({ onSelect }) {
  return (
    <section className="section" id="collections">
      <div className="section__head reveal">
        <p className="eyebrow">The Collections</p>
        <h2>Three ways to be graceful</h2>
      </div>
      <div className="collections">
        {COLLECTIONS.map((c, i) => (
          <button
            key={c.name}
            type="button"
            className="collection-card reveal"
            style={{ transitionDelay: `${i * 0.12}s` }}
            onClick={() => onSelect(c.name)}
          >
            <span className="collection-card__media" style={c.tone ? { background: c.tone } : undefined}>
              {c.image ? (
                <img src={c.image} alt={c.alt} loading="lazy" />
              ) : (
                <span className="placeholder-mark" aria-hidden="true">لازوال</span>
              )}
            </span>
            <span className="collection-card__body">
              <span className="collection-card__name">{c.name}</span>
              <span className="collection-card__blurb">{c.blurb}</span>
              <span className="collection-card__link">Shop {c.name} →</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function ProductMedia({ product, large = false }) {
  if (product.image) {
    return (
      <img
        className={large ? 'modal__img' : 'product-card__img'}
        src={product.image}
        alt={product.imageAlt || product.name}
        loading="lazy"
      />
    );
  }
  return (
    <div
      className={large ? 'placeholder placeholder--large' : 'placeholder'}
      style={{ background: product.tone || '#f3ecdc' }}
      role="img"
      aria-label={product.name}
    >
      <span className="placeholder__watermark" aria-hidden="true">لازوال</span>
      <span className="placeholder__initial" aria-hidden="true">
        {product.name.charAt(0)}
      </span>
    </div>
  );
}

function QuickView({ product, onClose }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const orderMessage = `Assalam-o-Alaikum Lazawaal Boutique! I would like to order the "${product.name}" (${formatPrice(product.price)}) in size ${size}. Please share availability and delivery details. Thank you!`;

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = orderMessage;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal__media">
          <ProductMedia product={product} large />
        </div>
        <div className="modal__body">
          <p className="eyebrow">{product.category}</p>
          <h3>{product.name}</h3>
          {product.brand && <p className="modal__brand">{product.brand}</p>}
          <p className="modal__price">{formatPrice(product.price)}</p>
          <p className="modal__desc">{product.description}</p>
          <p className="modal__size-label">
            {product.sizes.length === 1 ? `Available size: ${product.sizes[0]}` : 'Select size'}
          </p>
          <div className="size-row">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                className={`size-btn ${size === s ? 'size-btn--active' : ''}`}
                onClick={() => setSize(s)}
                aria-pressed={size === s}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="modal__actions">
            <a className="btn btn--gold" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              Order via DM
            </a>
            <button type="button" className="btn btn--outline" onClick={copyMessage}>
              {copied ? 'Message copied ✓' : 'Copy order message'}
            </button>
          </div>
          <p className="modal__note">
            Copy the message, then paste it into our Instagram DM — we will
            confirm availability and delivery.
          </p>
        </div>
      </div>
    </div>
  );
}

function Shop({ filter, setFilter }) {
  const [selected, setSelected] = useState(null);
  const visible =
    filter === 'All' ? products : products.filter((p) => p.category === filter);

  return (
    <section className="section section--alt" id="shop">
      <div className="section__head reveal">
        <p className="eyebrow">Shop</p>
        <h2>Featured pieces</h2>
        <p className="section__sub">
          Prices shown are demo prices — DM us on Instagram for final prices
          and availability.
        </p>
      </div>

      <div className="filter-tabs reveal" role="tablist" aria-label="Filter by category">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={filter === c}
            className={`filter-tab ${filter === c ? 'filter-tab--active' : ''}`}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="products" key={filter}>
        {visible.map((p, i) => (
          <article
            key={p.id}
            className="product-card"
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <button
              type="button"
              className="product-card__media"
              onClick={() => setSelected(p)}
              aria-label={`View ${p.name}`}
            >
              <ProductMedia product={p} />
              <span className="product-card__tag">{p.category}</span>
            </button>
            <div className="product-card__body">
              <h3>{p.name}</h3>
              <p className="product-card__meta">
                {p.sizes.length === 1
                  ? `Size ${p.sizes[0]}`
                  : `Sizes ${p.sizes.join(' · ')}`}
              </p>
              <div className="product-card__row">
                <span className="product-card__price">{formatPrice(p.price)}</span>
                <button
                  type="button"
                  className="product-card__order"
                  onClick={() => setSelected(p)}
                >
                  Order via DM
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <QuickView product={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="about__media reveal">
        <img
          src="/images/product-panel-4.jpg"
          alt="Coral embroidered formal set by Lazawaal Boutique"
          loading="lazy"
        />
        <span className="about__badge">لازوال</span>
      </div>
      <div className="about__body reveal">
        <p className="eyebrow">Our Craft</p>
        <h2>Designed in-house in Khobar</h2>
        <p>
          Lazawaal brings Pakistani designer collections to Khobar — elegant
          embroidery, pearl detailing and graceful silhouettes, curated and
          finished in-house for your wardrobe.
        </p>
        <p>
          Every piece is chosen for its craftsmanship: floral threadwork,
          hand-applied embellishment and fabrics that drape beautifully,
          from everyday casual pret to luxury formals.
        </p>
        <ul className="about__stats">
          <li>
            <strong>In-house</strong>
            <span>design &amp; finishing</span>
          </li>
          <li>
            <strong>Premium</strong>
            <span>fabrics &amp; embroidery</span>
          </li>
          <li>
            <strong>Khobar</strong>
            <span>based, KSA delivery</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Lookbook() {
  const shots = [
    { src: '/images/product-panel-1.jpg', alt: 'Lavender 2-piece suit, floral embroidery detail' },
    { src: '/images/product-panel-3.jpg', alt: 'Coral formal set with gold embroidery' },
    { src: '/images/product-panel-2.jpg', alt: 'Lavender suit full view with trouser' },
    { src: '/images/product-panel-4.jpg', alt: 'Coral formal set alternate view' },
  ];
  return (
    <section className="section section--alt" id="lookbook">
      <div className="section__head reveal">
        <p className="eyebrow">Lookbook</p>
        <h2>From the boutique rail</h2>
      </div>
      <div className="lookbook reveal">
        {shots.map((s) => (
          <figure key={s.src} className="lookbook__item">
            <img src={s.src} alt={s.alt} loading="lazy" />
          </figure>
        ))}
      </div>

      <a
        className="reel-card reveal"
        href={REEL_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Watch the Lazawaal collection reel on Instagram"
      >
        <span className="reel-card__media">
          <img src="/images/product-panel-2.jpg" alt="" loading="lazy" />
          <span className="reel-card__play" aria-hidden="true">▶</span>
        </span>
        <span className="reel-card__body">
          <span className="eyebrow">On Instagram</span>
          <span className="reel-card__title">Watch the collection reel</span>
          <span className="reel-card__sub">
            See the Noor Lavender 2-piece suit up close — floral embroidery
            and pearl sleeve detailing, @la.zawaal
          </span>
        </span>
      </a>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <div className="section__head reveal">
        <p className="eyebrow">Kind Words</p>
        <h2>Loved in Khobar</h2>
      </div>
      <div className="testimonials">
        {testimonials.map((t, i) => (
          <blockquote
            key={t.name}
            className="testimonial reveal"
            style={{ transitionDelay: `${i * 0.12}s` }}
          >
            <p>“{t.quote}”</p>
            <footer>
              <strong>{t.name}</strong>
              <span>{t.place}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function OrderSteps() {
  const steps = [
    {
      title: 'DM us on Instagram',
      text: 'Message @la.zawaal with the design you love — or copy the ready order message from any product.',
    },
    {
      title: 'Choose design & size',
      text: 'We confirm availability, size and final price with you directly in the DM.',
    },
    {
      title: 'Delivery across KSA',
      text: 'Your piece is packed with care and delivered to your doorstep in Khobar and across Saudi Arabia.',
    },
  ];
  return (
    <section className="section section--dark" id="order">
      <div className="section__head reveal">
        <p className="eyebrow eyebrow--light">How to Order</p>
        <h2>Three graceful steps</h2>
      </div>
      <div className="steps">
        {steps.map((s, i) => (
          <div
            key={s.title}
            className="step reveal"
            style={{ transitionDelay: `${i * 0.12}s` }}
          >
            <span className="step__num">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
      <div className="order-cta reveal">
        <a className="btn btn--gold btn--large" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
          <InstagramIcon /> Order via Instagram DM
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <img className="footer__logo" src="/images/lazawaal-logo.png" alt="Lazawaal Boutique" />
      <p className="footer__name">Lazawaal Boutique</p>
      <p className="footer__line">Formals · Casual · Luxury Pret</p>
      <p className="footer__line">📍 Khobar, Saudi Arabia</p>
      <a className="footer__ig" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
        <InstagramIcon /> @la.zawaal — Order via DM
      </a>
      <p className="footer__copy">
        © {new Date().getFullYear()} Lazawaal Boutique. Designed in-house,
        made for your wardrobe.
      </p>
    </footer>
  );
}

export default function App() {
  const [filter, setFilter] = useState('All');
  const rootRef = useReveal();

  const goToCategory = (category) => {
    setFilter(category);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={rootRef}>
      <div className="announcement">
        Khobar, Saudi Arabia — Order via Instagram DM
      </div>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Collections onSelect={goToCategory} />
        <Shop filter={filter} setFilter={setFilter} />
        <About />
        <Lookbook />
        <Testimonials />
        <OrderSteps />
      </main>
      <Footer />
    </div>
  );
}
