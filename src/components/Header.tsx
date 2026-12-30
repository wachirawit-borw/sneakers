export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#home" className="brand" aria-label="ZURFRK home"><span className="brand-mark" aria-hidden="true">Z</span><span>ZURFRK<span className="wordmark-dot">.</span></span></a>
        <nav aria-label="Main navigation">
          <a href="#home" className="desktop-link">Home</a>
          <a href="#collection">Collection</a>
          <a href="#features">Features</a>
          <a href="#why" className="desktop-link">Why ZURFRK</a>
          <a href="#about">About</a>
          <a href="#faq" className="desktop-link">FAQ</a>
        </nav>
      </div>
    </header>
  );
}
