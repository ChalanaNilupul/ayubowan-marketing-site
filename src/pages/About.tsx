import { ArrowIcon } from "../components/Icons";

const PRINCIPLES = [
  {
    n: "01",
    title: "One system, not five",
    copy: "A booking that reaches the front desk before the guest does. A room board that housekeeping and maintenance actually share. Fewer tools, fewer handovers, fewer things that fall through.",
  },
  {
    n: "02",
    title: "Hospitality first",
    copy: "Software should take the repetitive work off the desk so the team can look up when a guest walks in. Every screen is judged by one question: does this help someone welcome better?",
  },
  {
    n: "03",
    title: "Made in Sri Lanka",
    copy: "Built in the hill country for the way independent properties here actually run — small teams, long tenures, high standards, and guests from everywhere.",
  },
];

export default function AboutPage() {
  return (
    <article className="page">
      <header className="page-hero">
        <div className="shell">
          <p className="eyebrow" data-reveal>
            About Ayubowan
          </p>
          <h1 className="page-title" data-reveal>
            A welcome that <em>remembers you.</em>
          </h1>
          <p className="page-lede" data-reveal>
            Ayubowan is the Sri Lankan greeting that wishes you a long life. It
            is the first thing a guest hears and the feeling a good stay leaves
            behind — and it is the standard this platform is held to.
          </p>
        </div>
      </header>

      <figure
        className="about__banner"
        data-reveal
        onContextMenu={(e) => e.preventDefault()}
      >
        <img
          src="/media/about-banner.webp"
          alt="Aerial view of a river, a footbridge and terraced paddy fields in the Sri Lankan hill country"
          width={4000}
          height={2250}
          loading="eager"
          decoding="async"
          draggable={false}
        />
      </figure>

      <section className="about__story" aria-labelledby="about-story">
        <div className="shell about__story-grid">
          <div className="about__rail" data-reveal>
            <p className="eyebrow" id="about-story">
              Why we exist
            </p>
          </div>
          <div className="about__body" data-reveal>
            <p className="about__lead">
              Independent hotels do not lose guests to better hospitality. They
              lose them to better systems.
            </p>
            <p>
              A direct booking that never reaches the front desk. A room marked
              clean that housekeeping cannot see. A guest with a question at
              eleven at night and no one to ask. None of these are service
              failures — they are connection failures.
            </p>
            <p>
              AYUBOWAN brings the reservation, the front desk, the room board
              and the guest portal into one place, around one record of the
              stay. It is built so a small team can run a property with the
              calm of a much larger one, and so a guest experiences none of the
              machinery behind it.
            </p>
          </div>
        </div>
      </section>

      <section className="about__principles" aria-labelledby="about-principles">
        <div className="shell">
          <div className="about__principles-head" data-reveal>
            <p className="eyebrow">What guides us</p>
            <h2 id="about-principles">
              Three ideas behind
              <span> everything we build.</span>
            </h2>
          </div>
          <ol className="about__grid">
            {PRINCIPLES.map((p) => (
              <li key={p.n} data-reveal>
                <span className="about__num">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about__band">
        <div className="shell">
          <p className="about__quote" data-reveal>
            “The best hospitality technology is the kind a guest never
            notices.”
          </p>
        </div>
      </section>

      <section className="page-cta">
        <div className="shell page-cta__inner" data-reveal>
          <div>
            <p className="eyebrow">See it in context</p>
            <h2>Bring your property into view.</h2>
            <p className="page-cta__note">
              A short walkthrough, mapped to how your team runs a stay today.
            </p>
          </div>
          <div className="page-cta__actions">
            <a className="btn btn--ink" href="/#contact">
              Request a demo <ArrowIcon />
            </a>
            <a className="stage__link" href="/#system">
              Explore the platform <ArrowIcon />
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
