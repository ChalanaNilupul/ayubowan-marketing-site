import { ArrowIcon } from "./Icons";

export default function Nav() {
  return (
    <header className="nav">
      <a className="nav__logo" href="/#top" aria-label="Ayubowan — home">
        <img className="l-cream" src="/brand/logo-cream.png" alt="Ayubowan" />
        <img
          className="l-ink"
          src="/brand/logo-ink.png"
          alt=""
          aria-hidden="true"
        />
      </a>
      <nav className="nav__links" aria-label="Primary">
        <a href="/#journey">The film</a>
        <a href="/#system">The platform</a>
        <a href="/#benefits">Why AYUBOWAN</a>
        <a href="/#pricing">Pricing</a>
      </nav>
      <a className="btn nav__cta" href="/#contact">
        Request a demo <ArrowIcon />
      </a>
    </header>
  );
}
