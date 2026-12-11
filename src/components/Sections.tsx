import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

export function Manifesto() {
  return (
    <section className="manifesto" aria-labelledby="manifesto-title">
      <div className="shell">
        <div className="manifesto__intro">
          <div className="manifesto__heading" data-reveal>
            <p className="eyebrow">A more connected way to host</p>

            <h2 className="manifesto__title" id="manifesto-title">
              Not another tool to manage.
              <span>One system for the entire stay.</span>
            </h2>
          </div>

          <div className="manifesto__copy" data-reveal>
            <p className="manifesto__lead">
              Great hospitality feels effortless to a guest. Behind the scenes,
              it takes a team moving in sync.
            </p>

            <p>
              AYUBOWAN brings the key parts of a property's operation into one
              connected platform — from the first reservation and the front desk
              to the guest experience during a stay. So your team can spend less
              time switching between disconnected tools and more time looking
              after people.
            </p>
          </div>
        </div>

        <div
          className="manifesto__principles"
          aria-label="The AYUBOWAN approach"
        >
          <article className="manifesto__principle" data-reveal>
            <span className="manifesto__index">01</span>
            <div>
              <h3>One connected picture</h3>
              <p>
                Keep reservation and stay information connected across the
                property.
              </p>
            </div>
          </article>

          <article className="manifesto__principle" data-reveal>
            <span className="manifesto__index">02</span>
            <div>
              <h3>Teams in sync</h3>
              <p>
                Give each part of the operation a clearer view of what needs
                attention.
              </p>
            </div>
          </article>

          <article className="manifesto__principle" data-reveal>
            <span className="manifesto__index">03</span>
            <div>
              <h3>Hospitality first</h3>
              <p>
                Make the systems work quietly in the background, so people stay
                at the centre.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    k: "01",
    title: "Reserve",
    copy: "Availability and rate locked on the property’s own booking page.",
  },
  {
    k: "02",
    title: "Arrive",
    copy: "The front desk opens a reservation that already exists — no re-typing.",
  },
  {
    k: "03",
    title: "In room",
    copy: "The QR knows the suite, the stay and the folio behind it.",
  },
  {
    k: "04",
    title: "Settle",
    copy: "Requests, charges and notes land on the same folio, in order.",
  },
];

export function Flow() {
  const lineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!lineRef.current || !sectionRef.current) return;
    const tween = gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: lineRef.current,
          start: "top 88%",
          end: "top 48%",
          scrub: true,
        },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section className="flow" ref={sectionRef}>
      <div className="shell">
        <div className="flow__head">
          <div data-reveal>
            <p className="eyebrow">One record</p>
            <h2 className="h2">The same guest, at every door.</h2>
          </div>
          <p className="lede" data-reveal>
            No exports, no re-keying, no “can you send that across”. The guest
            is written once and every surface reads the same record, from
            booking to checkout.
          </p>
        </div>
        <div className="flow__steps">
          <div className="flow__line" ref={lineRef} />
          <ol>
            {STEPS.map((s) => (
              <li key={s.k} data-reveal>
                <span>{s.k}</span>
                <h4>{s.title}</h4>
                <p>{s.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Property() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!imgRef.current) return;
    const tween = gsap.fromTo(
      imgRef.current,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: imgRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section className="property" id="property">
      <div className="shell property__grid">
        <div data-reveal>
          <p className="eyebrow">The reference property</p>
          <h2 className="h2">Hatton. Laxapana. 1,100 metres.</h2>
          <p className="lede">
            A cliffside house above the Maskeliya valley, four kilometres from
            Laxapana falls — twelve suites, 80% off-grid, and every surface of
            Ayubowan running live. The reference property the platform was built
            around.
          </p>
          <dl className="property__stats">
            <div>
              <dt>1,100 m</dt>
              <dd>Elevation</dd>
            </div>
            <div>
              <dt>12</dt>
              <dd>Suites</dd>
            </div>
            <div>
              <dt>4 km</dt>
              <dd>To Laxapana</dd>
            </div>
            <div>
              <dt>80%</dt>
              <dd>Off-grid</dd>
            </div>
          </dl>
        </div>
        <figure className="property__media" data-reveal>
          <img
            ref={imgRef}
            src="/frames/still-31.5.jpg"
            alt="The Ayubowan entrance at dusk"
          />
          <figcaption className="property__caption">
            Hill country · Sri Lanka
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Close() {
  return (
    <section className="close" id="contact">
      <div className="shell">
        <img src="/brand/logo-cream.png" alt="Ayubowan" data-reveal />
        <h2 className="display" data-reveal>
          Run the whole stay.
        </h2>
        <p data-reveal>
          See the platform walked through on a live property — booking, front
          desk, housekeeping and the in-room guest portal.
        </p>
        <div className="close__actions" data-reveal>
          <a className="btn btn--cream" href="mailto:hello@ayubowan.lk">
            Request a demo <ArrowIcon />
          </a>
          <a className="btn btn--ghost" href="#journey">
            Watch the film
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__grid">
          <div>
            <img src="/brand/logo-cream.png" alt="Ayubowan" />
            <p className="footer__note">
              One platform for independent hotels — direct booking, front desk,
              housekeeping and an in-room guest portal, built around the stay.
            </p>
          </div>
          <div>
            <h5>System</h5>
            <ul>
              <li>
                <a href="#system">Direct booking</a>
              </li>
              <li>
                <a href="#system">Hotel operations</a>
              </li>
              <li>
                <a href="#system">Guest portal</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Property</h5>
            <ul>
              <li>
                <a href="#property">The house</a>
              </li>
              <li>
                <a href="#system">The platform</a>
              </li>
              <li>
                <a href="#journey">The film</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li>
                <a href="mailto:hello@ayubowan.lk">hello@ayubowan.lk</a>
              </li>
              <li>
                <a href="tel:+94000000000">+94 00 000 0000</a>
              </li>
              <li>Hatton, Sri Lanka</li>
            </ul>
          </div>
        </div>
        <div className="footer__base">
          <span>
            © {new Date().getFullYear()} Ayubowan. All rights reserved.
          </span>
          <span>Concept branding site · platform overview</span>
        </div>
      </div>
    </footer>
  );
}
