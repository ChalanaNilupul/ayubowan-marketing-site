const CARDS = [
  {
    idx: "01",
    title: "Direct booking",
    copy: "A booking engine that belongs to the property. Live availability, live rates, no commission in the middle — and it writes straight into the front desk.",
    device: <BookingMock />,
  },
  {
    idx: "02",
    title: "Hotel operations",
    copy: "Arrivals, housekeeping, folios and revenue on one screen — the front desk software people actually like opening.",
    device: <OperationsMock />,
  },
  {
    idx: "03",
    title: "Guest portal",
    copy: "A single QR in the room. Breakfast, spa, laundry and requests route straight to the right team.",
    device: <PortalMock />,
  },
];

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

function BookingMock() {
  return (
    <div
      className="m m-window"
      role="img"
      aria-label="Ayubowan direct booking interface"
    >
      <div className="m-chrome">
        <i />
        <i />
        <i />
        <span className="m-url">ayubowan.lk / reserve</span>
      </div>
      <div className="m-book">
        <div className="m-brand">
          <img src="/brand/logo-ink.png" alt="" aria-hidden="true" />
        </div>
        <h4>Reserve the hill</h4>
        <div className="m-row">
          <span>Check-in</span>
          <b>20 Dec</b>
        </div>
        <div className="m-row">
          <span>Check-out</span>
          <b>22 Dec</b>
        </div>
        <div className="m-row">
          <span>Suite</span>
          <b>Hill View · 04</b>
        </div>
        <div className="m-total">
          <span>2 nights · direct rate</span>
          <b>LKR 96,000</b>
        </div>
        <div className="m-cta">
          Confirm reservation <i />
        </div>
      </div>
    </div>
  );
}

function OperationsMock() {
  return (
    <div
      className="m m-ops"
      role="img"
      aria-label="Ayubowan front desk dashboard"
    >
      <div className="m-ops__head">
        <b>Front desk</b>
        <span className="m-pill">20 Dec</span>
      </div>
      <div className="m-stats">
        <div>
          <b>12</b>
          <span>Arrivals</span>
        </div>
        <div>
          <b>8 / 12</b>
          <span>Rooms ready</span>
        </div>
      </div>
      <ul className="m-list">
        <li>
          <b>04</b>
          <span>Rajapaksa</span>
          <i className="ok">In house</i>
        </li>
        <li>
          <b>07</b>
          <span>Fernando</span>
          <i>Due 14:00</i>
        </li>
        <li>
          <b>02</b>
          <span>De Silva</span>
          <i className="ok">Checked in</i>
        </li>
      </ul>
      <div className="m-rev">
        <span>Revenue today</span>
        <b>LKR 412,000</b>
      </div>
    </div>
  );
}

function PortalMock() {
  return (
    <div
      className="m m-phone"
      role="img"
      aria-label="Ayubowan in-room guest portal"
    >
      <div className="m-phone__screen">
        <div className="m-phone__brand">
          <img src="/brand/mark-ink.png" alt="" aria-hidden="true" />
          <span>Ayubowan</span>
        </div>
        <div className="m-phone__meta">Suite 04 · 20–22 Dec</div>
        <div className="m-photo" />
        <div className="m-item">
          <b>Hill country breakfast</b>
          <span>String hoppers, coconut sambol, tea</span>
        </div>
        <div className="m-qty">
          <button type="button" aria-hidden="true">
            −
          </button>
          <b>1</b>
          <button type="button" aria-hidden="true">
            +
          </button>
          <span>LKR 2,400</span>
        </div>
        <div className="m-cta">Send to room</div>
      </div>
    </div>
  );
}
