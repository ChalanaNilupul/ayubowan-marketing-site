const WORKFLOWS = [
  {
    number: "01",
    title: "Reservations",
    description: "Bookings and guest details enter one connected system.",
    icon: "calendar",
  },
  {
    number: "02",
    title: "Front desk",
    description: "The team sees arrivals, departures and guest information.",
    icon: "bell",
  },
  {
    number: "03",
    title: "Housekeeping",
    description: "Room readiness and daily tasks stay coordinated.",
    icon: "bed",
  },
  {
    number: "04",
    title: "Guest services",
    description: "Requests and in-stay services reach the right team.",
    icon: "message",
  },
];

function WorkflowIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18M8 14h3" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    bed: (
      <>
        <path d="M3 19V6M3 16h18v3M3 12h18v4M7 12V9h5a3 3 0 0 1 3 3" />
      </>
    ),
    message: (
      <>
        <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.7-3.4A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M8 11h8M8 14h5" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

export default function Inside() {
  return (
    <section className="inside" id="inside" aria-labelledby="inside-title">
      <div className="shell">
        <div className="inside__head">
          <div data-reveal>
            <p className="eyebrow">A closer look inside</p>
            <h2 className="h2" id="inside-title">
              A clearer view of <span>the whole property.</span>
            </h2>
          </div>

          <div className="inside__intro" data-reveal>
            <p>
              Reservations, front desk, housekeeping and guest services.
              Different teams, connected through one shared operational picture.
            </p>
            <span>ONE WORKSPACE · CONNECTED DAILY OPERATIONS</span>
          </div>
        </div>

        <div className="inside__visual" data-reveal>
          <div className="inside__visual-head">
            <span>HOW THE PROPERTY CONNECTS</span>
            <span>THE AYUBOWAN WORKFLOW</span>
          </div>

          <div className="inside__hub">
            <div className="inside__hub-mark">
              <span>AYUBOWAN</span>
              <strong>One connected platform</strong>
              <small>Shared information · Connected teams</small>
            </div>
          </div>

          <div className="inside__workflows">
            {WORKFLOWS.map((item) => (
              <article className="inside__workflow" key={item.number}>
                <div className="inside__workflow-icon">
                  <WorkflowIcon name={item.icon} />
                </div>
                <span className="inside__workflow-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <p className="inside__disclaimer">
            Conceptual illustration of connected hotel workflows. Actual
            features and integrations depend on the selected platform modules.
          </p>
        </div>

        <div className="inside__foot" data-reveal>
          <span>BUILT AROUND THE WAY YOUR PROPERTY WORKS</span>
          <span>ONE CONNECTED VIEW FOR YOUR TEAM</span>
        </div>
      </div>
    </section>
  );
}
