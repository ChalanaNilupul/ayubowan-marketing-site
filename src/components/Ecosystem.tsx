const CAPABILITIES = [
  {
    idx: "01",
    category: "Bookings",
    title: "Reservations & Direct Booking",
    copy: "Manage reservations, room availability and rates while giving guests a direct way to book with your property.",
    tags: ["Booking engine", "Availability", "Room rates"],
    icon: "calendar",
  },
  {
    idx: "02",
    category: "Operations",
    title: "Property Operations",
    copy: "Bring front desk activity, room status, housekeeping and maintenance into a more connected daily workflow.",
    tags: ["Front desk", "Housekeeping", "Maintenance"],
    icon: "building",
  },
  {
    idx: "03",
    category: "Guests",
    title: "Guest Management",
    copy: "Keep guest profiles and stay information organised, giving your team better context throughout each visit.",
    tags: ["Guest profiles", "Stay history", "Check-in & out"],
    icon: "users",
  },
  {
    idx: "04",
    category: "Experience",
    title: "Guest Experience",
    copy: "Give guests a convenient digital space to explore services, make requests and connect with your team.",
    tags: ["Guest portal", "Service requests", "In-room services"],
    icon: "smartphone",
  },
  {
    idx: "05",
    category: "Finance",
    title: "Finance & Payments",
    copy: "Bring billing, guest folios, invoices and payment tracking closer to the day-to-day property workflow.",
    tags: ["Guest folios", "Invoices", "Payments"],
    icon: "wallet",
  },
  {
    idx: "06",
    category: "Insights",
    title: "Distribution & Intelligence",
    copy: "Build a clearer picture of property performance through distribution tools, reporting and operational insights.",
    tags: ["Channels", "Reports", "Insights"],
    icon: "chart",
  },
] as const;

function CapabilityIcon({ name }: { name: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const paths: Record<string, React.ReactNode> = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18M8 14h3M8 17h7" />
      </>
    ),
    building: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="1" />
        <path d="M9 21v-4h6v4M8 7h2M14 7h2M8 11h2M14 11h2" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1H3Z" />
        <path d="M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.5V20h-3" />
      </>
    ),
    smartphone: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M10 5h4M11 18h2" />
      </>
    ),
    wallet: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="2" />
        <path d="M3 9h18M16 14h2M6 5V3h12v2" />
      </>
    ),
    chart: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 3 3 6-7" />
        <path d="M16 6h4v4" />
      </>
    ),
  };

  return (
    <div className="eco__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" {...common}>
        {paths[name]}
      </svg>
    </div>
  );
}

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

              <CapabilityIcon name={item.icon} />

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
