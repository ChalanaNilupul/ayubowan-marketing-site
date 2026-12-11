const CAPABILITIES = [
  {
    idx: "01",
    category: "Bookings",
    title: "Reservations & Direct Booking",
    copy: "Manage reservations, room availability and rates while giving guests a direct way to book with your property.",
    tags: ["Booking engine", "Availability", "Room rates"],
  },
  {
    idx: "02",
    category: "Operations",
    title: "Property Operations",
    copy: "Bring front desk activity, room status, housekeeping and maintenance into a more connected daily workflow.",
    tags: ["Front desk", "Housekeeping", "Maintenance"],
  },
  {
    idx: "03",
    category: "Guests",
    title: "Guest Management",
    copy: "Keep guest profiles and stay information organised, giving your team better context throughout each visit.",
    tags: ["Guest profiles", "Stay history", "Check-in & out"],
  },
  {
    idx: "04",
    category: "Experience",
    title: "Guest Experience",
    copy: "Give guests a convenient digital space to explore services, make requests and connect with your team.",
    tags: ["Guest portal", "Service requests", "In-room services"],
  },
  {
    idx: "05",
    category: "Finance",
    title: "Finance & Payments",
    copy: "Bring billing, guest folios, invoices and payment tracking closer to the day-to-day property workflow.",
    tags: ["Guest folios", "Invoices", "Payments"],
  },
  {
    idx: "06",
    category: "Insights",
    title: "Distribution & Intelligence",
    copy: "Build a clearer picture of property performance through distribution tools, reporting and operational insights.",
    tags: ["Channels", "Reports", "Insights"],
  },
];

export default function Ecosystem() {
  return (
    <section className="ecosystem" id="system" aria-labelledby="eco-title">
      <div className="shell">
        <div className="eco__head">
          <div data-reveal>
            <p className="eyebrow">The AYUBOWAN ecosystem</p>
            <h2 className="h2" id="eco-title">
              Every part of the stay.
              <span>Connected in one place.</span>
            </h2>
          </div>

          <div className="eco__intro" data-reveal>
            <p>
              Hospitality is made up of countless moving parts. AYUBOWAN brings
              the essential areas of hotel management together in one connected
              platform.
            </p>
            <span className="eco__note">
              ONE PLATFORM · SIX CONNECTED AREAS
            </span>
          </div>
        </div>

        <div className="eco__grid">
          {CAPABILITIES.map((item) => (
            <article className="eco" key={item.idx} data-reveal>
              <div className="eco__top">
                <span className="eco__idx">{item.idx}</span>
                <span className="eco__category">{item.category}</span>
              </div>

              <div className="eco__content">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>

              <div className="eco__tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="eco__foot" data-reveal>
          <span>ONE CONNECTED HOSPITALITY PLATFORM</span>
          <span>DESIGNED AROUND THE ENTIRE STAY</span>
        </div>
      </div>
    </section>
  );
}
