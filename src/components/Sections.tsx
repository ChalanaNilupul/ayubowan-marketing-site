import { useEffect, useRef, useState } from "react";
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

const JOURNEY = [
  {
    number: "01",
    eyebrow: "THE FIRST IMPRESSION",
    title: "Discover.",
    description:
      "Every memorable stay begins somewhere. A beautiful digital experience introduces the property and invites guests to explore.",
    detail: "PROPERTY WEBSITE · DIGITAL PRESENCE",
    image: "/frames/still-0.2.jpg",
  },
  {
    number: "02",
    eyebrow: "THE MOMENT OF DECISION",
    title: "Reserve.",
    description:
      "Guests explore availability, choose their stay and make a reservation through a seamless booking experience.",
    detail: "BOOKING · RESERVATIONS",
    image: "/frames/still-6.0.jpg",
  },
  {
    number: "03",
    eyebrow: "A WARM WELCOME",
    title: "Arrive.",
    description:
      "The guest arrives. The front desk has the reservation details ready, helping the team deliver a smoother welcome.",
    detail: "FRONT DESK · GUEST PROFILES",
    image: "/frames/still-12.5.jpg",
  },
  {
    number: "04",
    eyebrow: "EVERY MOMENT MATTERS",
    title: "Experience.",
    description:
      "From room readiness to guest requests, the hotel team stays connected throughout the guest's experience.",
    detail: "OPERATIONS · HOUSEKEEPING · GUEST SERVICES",
    image: "/frames/still-36.0.jpg",
  },
  {
    number: "05",
    eyebrow: "UNTIL WE MEET AGAIN",
    title: "Depart.",
    description:
      "A clear checkout brings the stay together, with billing and guest history connected to the same journey.",
    detail: "BILLING · CHECKOUT · GUEST HISTORY",
    image: "/frames/still-40.5.jpg",
  },
];

export function Flow() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Automatically rebuild or destroy animations when the viewport changes.
    const media = gsap.matchMedia(section);

    // Mobile and reduced-motion: use the normal document layout.
    media.add("(max-width: 860px), (prefers-reduced-motion: reduce)", () => {
      setActiveStep(0);
    });

    // Desktop: enable the pinned cinematic experience.
    media.add(
      "(min-width: 861px) and (prefers-reduced-motion: no-preference)",
      () => {
        const scenes = gsap.utils.toArray<HTMLElement>(".journey__scene");

        gsap.set(scenes.slice(1), { autoAlpha: 0 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".journey__stage",
            start: "top top",
            end: "+=400%",
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextStep = Math.min(
                JOURNEY.length - 1,
                Math.floor(self.progress * JOURNEY.length),
              );
              setActiveStep(nextStep);
            },
          },
        });

        scenes.forEach((scene, index) => {
          if (index === 0) return;

          timeline
            .to(scenes[index - 1], { autoAlpha: 0, duration: 1 }, index - 1)
            .fromTo(
              scene,
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 1 },
              index - 1,
            );
        });

        ScrollTrigger.refresh();
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section className="journey" id="guest-journey" ref={sectionRef}>
      <div className="journey__intro shell">
        <span className="eyebrow">THE GUEST JOURNEY</span>
        <h2 className="h2">
          From the first hello
          <br />
          to the last goodbye.
        </h2>
        <p>
          A connected experience for every guest, and a clearer picture for
          every team behind the stay.
        </p>
      </div>

      <div className="journey__stage">
        <div className="journey__progress">
          <span>THE JOURNEY</span>
          <div className="journey__progress-track">
            <div
              className="journey__progress-fill"
              style={{ width: `${((activeStep + 1) / JOURNEY.length) * 100}%` }}
            />
          </div>
          <span>{String(activeStep + 1).padStart(2, "0")} / 05</span>
        </div>

        {JOURNEY.map((step, index) => (
          <article
            className={`journey__scene ${index === 0 ? "is-active" : ""}`}
            key={step.number}
          >
            <div className="journey__image">
              <img
                src={step.image}
                alt=""
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>
            <div className="journey__shade" />

            <div className="journey__content shell">
              <span className="journey__eyebrow">
                {step.number} — {step.eyebrow}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <span className="journey__detail">{step.detail}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function PlatformBenefits() {
  const benefits = [
    {
      number: "01",
      title: "A clearer view of every stay.",
      description:
        "Keep booking and guest information connected, from the first reservation through checkout.",
    },
    {
      number: "02",
      title: "Operations that move together.",
      description:
        "Connect front desk, housekeeping and guest services with a shared picture of what's happening across the property.",
    },
    {
      number: "03",
      title: "More time for hospitality.",
      description:
        "Reduce the friction of disconnected tools and repetitive work, so your team can focus on the people they welcome.",
    },
  ];

  return (
    <section className="benefits" id="benefits">
      <div className="shell">
        <div className="benefits__intro" data-reveal>
          <div>
            <p className="eyebrow">WHY AYUBOWAN</p>
            <h2 className="h2">
              Better systems.
              <br />
              Warmer hospitality.
            </h2>
          </div>

          <p className="benefits__lead">
            Hospitality is about people. AYUBOWAN connects the essential systems
            behind every stay, helping hotel teams work together and deliver a
            more thoughtful guest experience.
          </p>
        </div>

        <div className="benefits__list">
          {benefits.map((benefit) => (
            <article
              className="benefits__item"
              key={benefit.number}
              data-reveal
            >
              <span className="benefits__number">{benefit.number}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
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
