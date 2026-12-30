import Header from "@/components/Header";
import HeroMedia from "@/components/HeroMedia";
import Product from "@/components/Product";

const features = [
  { title: "Lightness in motion", text: "A design approach inspired by lightweight construction and flexible movement, from everyday walks to more active days." },
  { title: "Comfort at the core", text: "Thoughtful proportions, supportive silhouettes and materials selected with the wearer’s experience in mind." },
  { title: "Modern craftsmanship", text: "Contemporary shapes meet carefully considered textures, stitching and finishing details." },
];

const questions = [
  { q: "How should I choose the right shoe size?", a: "Measure both feet while standing, then compare the larger measurement against the specific brand’s size chart. Fit can vary between styles, so check the width and toe room as well." },
  { q: "How do I care for leather shoes?", a: "Remove surface dust with a soft cloth, avoid prolonged contact with water, and use a conditioner that is suitable for the type of leather. Let shoes dry naturally before storing them." },
  { q: "What styles are included in the collection?", a: "The lookbook covers classic leather footwear, everyday sneakers, skate-inspired streetwear and athletic silhouettes. Browse the full collection to compare their shapes and details." },
  { q: "Can I order, pay for, or return products here?", a: "This website is a portfolio concept rather than an operating store. Checkout, delivery, product warranties and returns are not currently offered." },
];

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header />
      <main id="main-content">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <HeroMedia />
          <div className="hero-copy">
            <h1 id="hero-title"><span>Step into</span><em>Style.</em></h1>
            <p className="hero-tagline">Walk with ZURFRK</p>
          </div>
        </section>
        <Product />
        <section id="features" className="features" aria-labelledby="features-title">
          <HeroMedia variant="design" />
          <div className="section-shell features-content">
            <p className="eyebrow"><span /> Designed around movement</p>
            <h2 id="features-title">Premium <em>features.</em></h2>
            <p className="features-intro">A footwear concept that brings comfort, construction and modern design together.</p>
            <div className="feature-grid">
              {features.map(feature => <article className="feature-card" key={feature.title}><h3>{feature.title}</h3><p>{feature.text}</p></article>)}
            </div>
          </div>
        </section>
        <section id="why" className="why">
          <div className="section-shell why-inner">
            <div className="why-visual">
              <img src="/picture/whychoose-image.webp" alt="A footwear store with different shoes arranged on display" width="1080" height="1620" loading="lazy" decoding="async" />
            </div>
            <div className="why-content">
              <p className="eyebrow"><span /> Why ZURFRK</p>
              <h2>Confidence in<br /> every <em>step.</em></h2>
              <p className="section-intro">Good footwear is more than an accessory. It is a foundation for the way you dress, move and express yourself.</p>
              <dl className="value-list">
                <div><dt>Timeless versatility</dt><dd>Balance classic elegance and contemporary style, whether dressing for work, downtime or an evening out.</dd></div>
                <div><dt>All-day consideration</dt><dd>Make fit, ease of movement and lasting comfort central to the design concept.</dd></div>
                <div><dt>Details that matter</dt><dd>Recognise thoughtful materials, dependable construction and distinctive finishing as key parts of a quality experience.</dd></div>
              </dl>
            </div>
          </div>
        </section>
        <section id="about" className="about">
          <div className="section-shell about-inner">
            <div className="about-copy">
              <p className="eyebrow"><span /> About ZURFRK</p>
              <h2>A journey to the<br /> perfect <em>pair.</em></h2>
              <p>The idea behind ZURFRK began with a simple search: footwear elegant enough for the working week, comfortable enough for the weekend, and personal enough to reflect its wearer.</p>
              <p>Instead of choosing between refinement and ease, the brand concept explores how both can coexist. The collection brings together leather traditions, street culture and modern silhouettes through a shared attention to detail.</p>
              <div className="mission">Our vision: to make the everyday journey feel a little more confident, considered and effortless.</div>
            </div>
            <div className="about-image-wrap">
              <img src="/picture/about-image.webp" alt="Creative discussion and design planning around a table" width="1080" height="720" loading="lazy" decoding="async" />
              <div className="about-image-caption">Crafted with a purpose.</div>
            </div>
          </div>
          <div className="section-shell about-values">
            <article><h3>Material selection</h3><p>Explore the character and appeal of leather, knit and textile finishes.</p></article>
            <article><h3>Timeless design</h3><p>Draw inspiration from enduring forms without overlooking contemporary tastes.</p></article>
            <article><h3>Attention to detail</h3><p>Consider how small choices in texture, colour and shape define a complete look.</p></article>
          </div>
        </section>
        <section id="style" className="style-section">
          <div className="section-shell style-inner">
            <div className="style-visual"><img src="/picture/subscribe.webp" alt="A collection of colourful classic loafers" width="1080" height="720" loading="lazy" decoding="async" /></div>
            <div>
              <p className="eyebrow"><span /> Style notes</p>
              <h2>Make it <em>your own.</em></h2>
              <p className="section-intro">Build a footwear rotation around three essentials: a versatile everyday sneaker, a refined option for smarter outfits, and a statement pair when you want to stand out.</p>
              <a className="text-link" href="#collection">Explore the lookbook <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>
        <section id="faq" className="faq section-shell">
          <div>
            <p className="eyebrow"><span /> Helpful information</p>
            <h2>Good to <em>know.</em></h2>
            <p className="section-intro">A few essentials about footwear, care and this concept website.</p>
          </div>
          <div className="faq-list">
            {questions.map(({q,a}) => <details key={q}><summary>{q}<span aria-hidden="true" className="faq-plus" /></summary><p>{a}</p></details>)}
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="section-shell footer-inner">
          <div><a href="#home" className="brand"><span className="brand-mark" aria-hidden="true">Z</span><span>ZURFRK<span className="wordmark-dot">.</span></span></a><p>Footwear concept showcase · Not an active store.</p></div>
          <nav aria-label="Footer navigation"><a href="#collection">Collection</a><a href="#features">Features</a><a href="#why">Why ZURFRK</a><a href="#about">About</a><a href="#faq">FAQ</a></nav>
          <a className="back-top" href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
