const CARDS = [
  {
    idx: '01',
    title: 'Direct booking',
    copy: 'A booking engine that belongs to the property. Live availability, live rates, no commission in the middle — and it writes straight into the front desk.',
    device: <BookingMock />,
  },
  {
    idx: '02',
    title: 'Hotel operations',
    copy: 'Arrivals, housekeeping, folios and revenue on one screen — the front desk software people actually like opening.',
    device: <OperationsMock />,
  },
  {
    idx: '03',
    title: 'Guest portal',
    copy: 'A single QR in the room. Breakfast, spa, laundry and requests route straight to the right team.',
    device: <PortalMock />,
  },
]

export default function Ecosystem() {
  return (
    <section className="ecosystem" id="system">
      <div className="shell">
        <div className="eco__head">
          <div data-reveal>
            <p className="eyebrow">The platform</p>
            <h2 className="h2">Three surfaces. One product.</h2>
          </div>
          <p className="lede" data-reveal>
            Ayubowan is licensed to the property, not the guest: one platform covering booking,
            operations and the room itself — instead of three integrations stitched together after
            the fact.
          </p>
        </div>

        <div className="eco__grid">
          {CARDS.map((c) => (
            <article className="eco" key={c.idx} data-reveal>
              <span className="eco__idx">{c.idx}</span>
              <h3>{c.title}</h3>
              <p>{c.copy}</p>
              <div className="eco__device">{c.device}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function BookingMock() {
  return (
    <div className="m m-window" role="img" aria-label="Ayubowan direct booking interface">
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
  )
}

function OperationsMock() {
  return (
    <div className="m m-ops" role="img" aria-label="Ayubowan front desk dashboard">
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
  )
}

function PortalMock() {
  return (
    <div className="m m-phone" role="img" aria-label="Ayubowan in-room guest portal">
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
  )
}
