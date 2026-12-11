import { useState, type ReactNode } from "react";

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

const TABS = [
  {
    id: "desk",
    number: "01",
    label: "Front desk",
    caption:
      "Arrivals, departures, room status and guest requests on one screen — no re-typing between systems.",
    replaces: ["Register book", "Excel room list", "WhatsApp groups"],
  },
  {
    id: "booking",
    number: "02",
    label: "Direct booking",
    caption:
      "Your own website takes the booking at 0% commission, and the reservation appears at the front desk instantly.",
    replaces: ["Booking widget fees", "OTA extranets", "Double entry"],
  },
  {
    id: "portal",
    number: "03",
    label: "Guest portal",
    caption:
      "Guests open their stay from a QR code — no app — and every request lands with the team that handles it.",
    replaces: ["Room phone calls", "Paper compendium", "Front-desk queues"],
  },
];

function WorkflowIcon({ name }: { name: string }) {
  const icons: Record<string, ReactNode> = {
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

function ScreenBar({ label }: { label: string }) {
  return (
    <div className="scr__bar">
      <span className="scr__brand">
        <b>AYUBOWAN</b>
        <i>{label}</i>
      </span>
      <span className="scr__meta">Thu 11 Dec · 09:42</span>
    </div>
  );
}

const ROOMS = [
  { n: "01", s: "ready", l: "Ready" },
  { n: "02", s: "stay", l: "In stay" },
  { n: "03", s: "clean", l: "Cleaning" },
  { n: "04", s: "ready", l: "Ready" },
  { n: "05", s: "stay", l: "In stay" },
  { n: "06", s: "ready", l: "Ready" },
  { n: "07", s: "clean", l: "Cleaning" },
  { n: "08", s: "ready", l: "Ready" },
  { n: "09", s: "stay", l: "In stay" },
  { n: "10", s: "clean", l: "Cleaning" },
  { n: "11", s: "stay", l: "In stay" },
  { n: "12", s: "ready", l: "Ready" },
];

function FrontDesk() {
  return (
    <div className="scr scr--fd">
      <ScreenBar label="Front desk" />

      <div className="scr__body">
        <div className="fd__stats">
          <div>
            <b>06</b>
            <span>Arrivals</span>
          </div>
          <div>
            <b>04</b>
            <span>Departures</span>
          </div>
          <div>
            <b>18</b>
            <span>In house</span>
          </div>
          <div>
            <b>02</b>
            <span>Open requests</span>
          </div>
        </div>

        <div className="fd__cols">
          <section className="scr__panel">
            <header>
              <span className="scr__label">Arrivals today</span>
              <span className="scr__tag">6 guests</span>
            </header>
            <ul className="fd__list">
              <li>
                <div>
                  <b>Nunan Perera</b>
                  <span>Hill View Suite · 14:00</span>
                </div>
                <em className="is-ready">Ready</em>
              </li>
              <li>
                <div>
                  <b>Maya Fernando</b>
                  <span>Tea Loft · 14:30</span>
                </div>
                <em className="is-clean">Cleaning</em>
              </li>
              <li>
                <div>
                  <b>Daniel &amp; Ana Ruiz</b>
                  <span>Garden Room · 15:00</span>
                </div>
                <em className="is-ready">Ready</em>
              </li>
              <li>
                <div>
                  <b>Sophie &amp; Liam Berger</b>
                  <span>River Villa · 15:30</span>
                </div>
                <em className="is-ready">Ready</em>
              </li>
              <li>
                <div>
                  <b>Kenji Watanabe</b>
                  <span>Tea Loft · 16:00</span>
                </div>
                <em className="is-clean">Cleaning</em>
              </li>
            </ul>
          </section>

          <section className="scr__panel">
            <header>
              <span className="scr__label">Rooms</span>
              <span className="scr__tag">12 rooms</span>
            </header>
            <div className="fd__rooms">
              {ROOMS.map((r) => (
                <span className={`fd__room is-${r.s}`} key={r.n}>
                  <b>{r.n}</b>
                  <i>{r.l}</i>
                </span>
              ))}
            </div>
            <div className="fd__legend">
              <span className="is-ready">Ready</span>
              <span className="is-stay">In stay</span>
              <span className="is-clean">Cleaning</span>
            </div>
          </section>

          <section className="scr__panel">
            <header>
              <span className="scr__label">Guest requests</span>
              <span className="scr__tag">2 open</span>
            </header>
            <ul className="fd__reqs">
              <li>
                <div>
                  <b>Airport transfer</b>
                  <span>Hill View · 18:30</span>
                </div>
                <em className="is-stay">Assigned</em>
              </li>
              <li>
                <div>
                  <b>Extra towels</b>
                  <span>Tea Loft · now</span>
                </div>
                <em className="is-new">New</em>
              </li>
              <li>
                <div>
                  <b>Breakfast in room</b>
                  <span>Garden · 07:30</span>
                </div>
                <em className="is-ready">Done</em>
              </li>
              <li>
                <div>
                  <b>Laundry pickup</b>
                  <span>River Villa · 08:00</span>
                </div>
                <em className="is-ready">Done</em>
              </li>
              <li>
                <div>
                  <b>Dinner reservation</b>
                  <span>Hill View · 19:30</span>
                </div>
                <em className="is-ready">Done</em>
              </li>
              <li>
                <div>
                  <b>Spa booking</b>
                  <span>Garden · 16:00</span>
                </div>
                <em className="is-ready">Done</em>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

const DAYS = [
  { d: "Mon 15", r: "42,000", a: "4 left" },
  { d: "Tue 16", r: "42,000", a: "4 left" },
  { d: "Wed 17", r: "46,000", a: "2 left" },
  { d: "Thu 18", r: "46,000", a: "2 left" },
  { d: "Fri 19", r: "52,000", a: "1 left" },
  { d: "Sat 20", r: "52,000", a: "Sold out", sold: true },
  { d: "Sun 21", r: "52,000", a: "Sold out", sold: true },
];

function Booking() {
  return (
    <div className="scr scr--bk">
      <ScreenBar label="Direct booking" />

      <div className="scr__body bk">
        <section className="scr__panel bk__site">
          <header>
            <span className="scr__label">Your website</span>
            <span className="scr__tag is-accent">0% commission</span>
          </header>

          <div className="bk__mark">
            <span>⌂</span>
            <div>
              <b>The Bungalow</b>
              <i>Hatton · Sri Lanka</i>
            </div>
          </div>

          <div className="bk__stay">
            <div>
              <span>Check-in</span>
              <b>20 Dec</b>
            </div>
            <div>
              <span>Check-out</span>
              <b>22 Dec</b>
            </div>
            <div>
              <span>Guests</span>
              <b>2</b>
            </div>
          </div>

          <div className="bk__room">
            <div>
              <b>Hill View Suite</b>
              <span>2 nights · breakfast included</span>
            </div>
            <strong>LKR 84,000</strong>
          </div>

          <span className="bk__cta">Book direct</span>
          <p className="bk__note">
            Free cancellation until 18 Dec · Secure payment · No booking fees
          </p>

          <div className="bk__site-foot">
            <span>Rooms</span>
            <span>Dining</span>
            <span>Experiences</span>
            <span>Contact</span>
          </div>
        </section>

        <section className="scr__panel">
          <header>
            <span className="scr__label">Rates &amp; availability</span>
            <span className="scr__tag">Next 7 days</span>
          </header>

          <div className="bk__cal">
            {DAYS.map((day) => (
              <div className={`bk__day${day.sold ? " is-sold" : ""}`} key={day.d}>
                <span>{day.d}</span>
                <b>LKR {day.r}</b>
                <i>{day.a}</i>
              </div>
            ))}
          </div>

          <div className="bk__sources">
            <div>
              <span>Direct</span>
              <b>38</b>
            </div>
            <div>
              <span>OTA</span>
              <b>12</b>
            </div>
            <div>
              <span>Walk-in</span>
              <b>3</b>
            </div>
          </div>

          <div className="bk__foot">
            <span>Commission paid on direct bookings</span>
            <b>LKR 0</b>
          </div>
        </section>
      </div>
    </div>
  );
}

function Portal() {
  return (
    <div className="scr scr--gp">
      <ScreenBar label="Guest portal" />

      <div className="scr__body gp">
        <div className="gp__phone">
          <div className="gp__screen">
            <span className="gp__mark">⌂</span>
            <span className="gp__eyebrow">The Bungalow · Hatton</span>
            <b className="gp__welcome">Welcome back, Nunan</b>
            <span className="gp__stay">Hill View Suite · until 22 Dec</span>

            <div className="gp__actions">
              <span>Breakfast</span>
              <span>Transfer</span>
              <span>Housekeeping</span>
              <span>Spa</span>
            </div>

            <div className="gp__req">
              <div>
                <b>Airport transfer</b>
                <span>Today · 18:30</span>
              </div>
              <em>Confirmed</em>
            </div>
            <div className="gp__req">
              <div>
                <b>Breakfast in room</b>
                <span>Tomorrow · 07:30</span>
              </div>
              <em className="is-new">Sent</em>
            </div>
          </div>
        </div>

        <div className="gp__notes">
          <span className="scr__label">How it works</span>
          <ul>
            <li>
              <b>No app to install</b>
              <span>
                Opens from the in-room QR or the link in the booking
                confirmation.
              </span>
            </li>
            <li>
              <b>Requests reach the right team</b>
              <span>
                Housekeeping, front desk and services all see the same request.
              </span>
            </li>
            <li>
              <b>One record through the stay</b>
              <span>
                Every request stays attached to the guest, the room and the
                reservation.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Inside() {
  const [tab, setTab] = useState(0);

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
              Different teams, connected through one shared operational
              picture.
            </p>
            <span>ONE WORKSPACE · CONNECTED DAILY OPERATIONS</span>
          </div>
        </div>

        <div className="inside__visual" data-reveal>
          <div className="inside__visual-head">
            <span>Inside the platform</span>
            <span>Illustrative interface · concept preview</span>
          </div>

          <div className="preview">
            <div className="preview__bar">
              <div
                className="preview__tabs"
                role="tablist"
                aria-label="Platform preview"
              >
                {TABS.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    id={`preview-tab-${t.id}`}
                    aria-selected={tab === i}
                    aria-controls={`preview-panel-${t.id}`}
                    tabIndex={tab === i ? 0 : -1}
                    className={`preview__tab${tab === i ? " is-on" : ""}`}
                    onClick={() => setTab(i)}
                    onKeyDown={(event) => {
                      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft")
                        return;
                      event.preventDefault();
                      const next =
                        (i + (event.key === "ArrowRight" ? 1 : -1) + TABS.length) %
                        TABS.length;
                      setTab(next);
                      document.getElementById(`preview-tab-${TABS[next].id}`)?.focus();
                    }}
                  >
                    <span>{t.number}</span> {t.label}
                  </button>
                ))}
              </div>
              <span className="preview__hint">Click to explore</span>
            </div>

            <div
              className="preview__screen"
              role="tabpanel"
              id={`preview-panel-${TABS[tab].id}`}
              aria-labelledby={`preview-tab-${TABS[tab].id}`}
            >
              {tab === 0 && <FrontDesk />}
              {tab === 1 && <Booking />}
              {tab === 2 && <Portal />}
            </div>

            <div className="preview__foot">
              <p className="preview__caption">{TABS[tab].caption}</p>
              <div className="preview__replaces">
                <span>Replaces</span>
                {TABS[tab].replaces.map((item) => (
                  <i key={item}>{item}</i>
                ))}
              </div>
            </div>
          </div>

          <div className="inside__workflows-head">
            <span>The four teams it connects</span>
            <span>One shared guest record</span>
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
            Illustrative interface for concept demonstration. Final screens,
            modules and integrations depend on the agreed platform setup.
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
