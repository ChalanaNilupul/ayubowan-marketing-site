import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowIcon, CommissionIcon, QrIcon, ViewsIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

const PROOF = [
  { n: "0%", l: "commission on direct bookings", icon: CommissionIcon },
  { n: "1 QR", l: "opens the guest stay — no app to download", icon: QrIcon },
  {
    n: "3",
    l: "connected views — desk, booking, guest portal",
    icon: ViewsIcon,
  },
];

export function Proof() {
  return (
    <section className="proof" aria-label="Why independents choose Ayubowan">
      <div className="shell proof__grid">
        <div className="proof__lead" data-reveal>
          <p className="eyebrow">Built for independents</p>
          <p className="proof__note">
            One system behind the front desk, the booking page and every guest
            request.
          </p>
        </div>
        {PROOF.map(({ n, l, icon: Icon }) => (
          <div className="proof__item" key={n} data-reveal>
            <span className="proof__icon" aria-hidden="true">
              <Icon />
            </span>
            <strong>{n}</strong>
            <span>{l}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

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
    image: "/frames/still-6.0.jpg",
  },
  {
    number: "02",
    eyebrow: "THE MOMENT OF DECISION",
    title: "Reserve.",
    description:
      "Guests explore availability, choose their stay and make a reservation through a seamless booking experience.",
    detail: "BOOKING · RESERVATIONS",
    image: "/frames/still-0.2.jpg",
  },
  {
    number: "03",
    eyebrow: "A WARM WELCOME",
    title: "Arrive.",
    description:
      "The guest arrives. The front desk has the reservation details ready, helping the team deliver a smoother welcome.",
    detail: "FRONT DESK · GUEST PROFILES",
    image: "/frames/still-20.5.jpg",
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
    image: "/frames/still-44.5.jpg",
  },
];

const PRICING_PLANS = [
  {
    number: "01",
    name: "Starter",
    description: "A stronger foundation for independent stays.",
    monthly: "19,500",
    setup: "50,000–75,000",
    features: [
      "Core hotel management",
      "Reservations and room management",
      "Branded property website",
      "Direct booking experience",
      "Guest portal and service requests",
      "Essential reports",
    ],
  },
  {
    number: "02",
    name: "Growth",
    description: "More connected operations for growing properties.",
    monthly: "34,500",
    setup: "100,000–175,000",
    featured: true,
    features: [
      "Everything in Starter",
      "Expanded room and user capacity",
      "Advanced operational workflows",
      "Guest communication tools",
      "Advanced reporting",
      "Optional integration opportunities",
    ],
  },
  {
    number: "03",
    name: "Resort",
    description: "A tailored platform for larger, complex properties.",
    monthly: "59,500+",
    setup: "200,000–400,000+",
    features: [
      "Everything in Growth",
      "Larger property configurations",
      "Custom workflows",
      "Tailored design and onboarding",
      "Custom integration scoping",
      "Tailored support arrangements",
    ],
  },
];

export function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="shell">
        <div className="pricing__intro" data-reveal>
          <div>
            <p className="eyebrow">INVEST IN BETTER HOSPITALITY</p>
            <h2 className="h2">
              The right foundation.
              <br />
              Room to grow.
            </h2>
          </div>

          <p className="pricing__lead">
            A platform shaped around your property, your team and the way you
            welcome guests. Choose a starting point, then let's shape the right
            setup together.
          </p>
        </div>

        <div className="pricing__caption">
          <span>INDICATIVE PRICING</span>
          <span>ALL PRICES IN LKR</span>
        </div>

        <div className="pricing__grid">
          {PRICING_PLANS.map((plan) => (
            <article
              className={`pricing__card ${
                plan.featured ? "pricing__card--featured" : ""
              }`}
              key={plan.number}
              data-reveal
            >
              {plan.featured && (
                <span className="pricing__recommended">RECOMMENDED</span>
              )}

              <div className="pricing__card-head">
                <span className="pricing__number">{plan.number}</span>
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
              </div>

              <div className="pricing__price">
                <span>FROM</span>
                <div>
                  <span className="pricing__currency">LKR</span>
                  <strong>{plan.monthly}</strong>
                </div>
                <span className="pricing__period">/ MONTH</span>
              </div>

              <div className="pricing__setup">
                <span>ONE-TIME SETUP</span>
                <strong>LKR {plan.setup}</strong>
              </div>

              <div className="pricing__features">
                <span className="pricing__features-title">WHAT'S INCLUDED</span>

                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span aria-hidden="true">+</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <a className="pricing__link" href="#contact">
                Discuss this package <ArrowIcon />
              </a>
            </article>
          ))}
        </div>

        <p className="pricing__note" data-reveal>
          These prices are indicative and subject to property requirements.
          Final setup and subscription costs are confirmed after consultation.
          Third-party services, payment processing fees, taxes and custom
          integrations may incur additional charges.
        </p>
      </div>
    </section>
  );
}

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
                Math.round(self.progress * (JOURNEY.length - 1)),
              );
              setActiveStep(nextStep);
            },
          },
        });

        scenes.forEach((scene, index) => {
          if (index === 0) return;

          timeline
            .to(scenes[index - 1], { autoAlpha: 0, duration: 0.5 }, index - 1)
            .fromTo(
              scene,
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.5 },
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
          From the first hello <br className="journey__break" />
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
              {/* <span className="journey__eyebrow">
                {step.number} — {step.eyebrow}
              </span> */}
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
  function handleDemoRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const subject = `AYUBOWAN Demo Request — ${data.get("propertyName")}`;
    const body = [
      "AYUBOWAN DEMO REQUEST",
      "",
      `Property: ${data.get("propertyName")}`,
      `Contact person: ${data.get("contactName")}`,
      `Email: ${data.get("email")}`,
      `Phone / WhatsApp: ${data.get("phone") || "Not provided"}`,
      `Property type: ${data.get("propertyType")}`,
      `Number of rooms: ${data.get("roomCount")}`,
      `Package interest: ${data.get("package")}`,
      "",
      "Additional information:",
      data.get("message") || "None provided",
    ].join("\n");

    const mailto = `mailto:hello@ayubowan.lk?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  return (
    <section className="contact" id="contact">
      <div className="shell">
        <div className="contact__intro" data-reveal>
          <div>
            <p className="eyebrow">LET'S TALK HOSPITALITY</p>
            <h2 className="display">
              Your next chapter
              <span>starts with a conversation.</span>
            </h2>
          </div>

          <div className="contact__intro-copy">
            <p>
              Tell us a little about your property. We'll use that information
              to understand your operation and arrange a walkthrough of AYUBOWAN
              around your needs.
            </p>
            <a href="mailto:hello@ayubowan.lk" className="contact__email">
              hello@ayubowan.lk <ArrowIcon />
            </a>
          </div>
        </div>

        <div className="contact__layout">
          <aside className="contact__aside" data-reveal>
            <span className="contact__aside-number">GETTING STARTED</span>

            <h3>
              A better way
              <br />
              to welcome guests.
            </h3>

            <p>
              Whether you run a boutique hotel, guesthouse or resort, let's
              explore how a connected system could work for your property.
            </p>

            <div className="contact__steps">
              <div>
                <span>01</span>
                <p>Tell us about your property.</p>
              </div>
              <div>
                <span>02</span>
                <p>We'll understand your requirements.</p>
              </div>
              <div>
                <span>03</span>
                <p>Arrange a personalised platform walkthrough.</p>
              </div>
            </div>

            <div className="contact__aside-foot">
              <span>BUILT FOR HOSPITALITY</span>
              <span>SRI LANKA</span>
            </div>
          </aside>

          <form
            className="contact__form"
            onSubmit={handleDemoRequest}
            data-reveal
          >
            <div className="contact__form-head">
              <div>
                <span className="eyebrow">DEMO ENQUIRY</span>
                <h3>Tell us about your property.</h3>
              </div>
              <span className="contact__required">* REQUIRED FIELDS</span>
            </div>

            <div className="contact__fields">
              <label className="contact__field">
                <span>Property name *</span>
                <input
                  type="text"
                  name="propertyName"
                  placeholder="Your hotel or property name"
                  autoComplete="organization"
                  required
                />
              </label>

              <label className="contact__field">
                <span>Your name *</span>
                <input
                  type="text"
                  name="contactName"
                  placeholder="Full name"
                  autoComplete="name"
                  required
                />
              </label>

              <label className="contact__field">
                <span>Email address *</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="contact__field">
                <span>Phone / WhatsApp</span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+94 7X XXX XXXX"
                  autoComplete="tel"
                />
              </label>

              <label className="contact__field">
                <span>Property type *</span>
                <select name="propertyType" defaultValue="" required>
                  <option value="" disabled>
                    Select property type
                  </option>
                  <option value="Boutique hotel">Boutique hotel</option>
                  <option value="Hotel">Hotel</option>
                  <option value="Resort">Resort</option>
                  <option value="Guesthouse">Guesthouse</option>
                  <option value="Villa">Villa</option>
                  <option value="Other">Other</option>
                </select>
              </label>

              <label className="contact__field">
                <span>Number of rooms *</span>
                <select name="roomCount" defaultValue="" required>
                  <option value="" disabled>
                    Select room capacity
                  </option>
                  <option value="1–10 rooms">1–10 rooms</option>
                  <option value="11–25 rooms">11–25 rooms</option>
                  <option value="26–50 rooms">26–50 rooms</option>
                  <option value="51–100 rooms">51–100 rooms</option>
                  <option value="100+ rooms">100+ rooms</option>
                </select>
              </label>

              <label className="contact__field contact__field--full">
                <span>Package you're interested in</span>
                <select name="package" defaultValue="Not sure yet">
                  <option value="Not sure yet">Not sure yet</option>
                  <option value="Starter">Starter</option>
                  <option value="Growth">Growth</option>
                  <option value="Resort">Resort</option>
                </select>
              </label>

              <label className="contact__field contact__field--full">
                <span>Anything else we should know?</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about your property, current systems or what you'd like to improve..."
                />
              </label>
            </div>

            <div className="contact__submit">
              <p>
                Your details will be placed into an email draft so you can
                review it before sending.
              </p>

              <button className="btn btn--dark" type="submit">
                Request a demo <ArrowIcon />
              </button>
            </div>
          </form>
        </div>

        <div className="contact__bottom" data-reveal>
          <span>BETTER SYSTEMS. WARMER HOSPITALITY.</span>
          <a href="#top">BACK TO THE BEGINNING ↑</a>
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
                <a href="/#system">Direct booking</a>
              </li>
              <li>
                <a href="/#system">Hotel operations</a>
              </li>
              <li>
                <a href="/#system">Guest portal</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Explore</h5>
            <ul>
              <li>
                <a href="/#inside">Inside the platform</a>
              </li>
              <li>
                <a href="/#guest-journey">The guest journey</a>
              </li>
              <li>
                <a href="/#journey">The film</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              <li>
                <a href="/about">About</a>
              </li>
              <li>
                <a href="/terms">Terms of Service</a>
              </li>
              <li>
                <a href="/privacy">Privacy Policy</a>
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

          <span className="footer__craft">
            Crafted by <b>Vixo</b>
          </span>
        </div>
      </div>
    </footer>
  );
}
