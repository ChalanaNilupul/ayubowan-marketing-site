const metrics = [
  ['Occupancy', '78%', 'Sample overview'],
  ['Arrivals today', '08', 'Illustrative data'],
  ['Rooms available', '06', 'Room status concept'],
  ['Guest requests', '04', 'Needs attention'],
]
const arrivals = [
  ['Amelia Perera', 'Garden Suite 02', '10:30 AM', 'Arriving'],
  ['Daniel Fernando', 'Hill View 04', '12:15 PM', 'Confirmed'],
  ['Maya de Silva', 'Forest Villa 01', '02:00 PM', 'Preparing'],
]
const rooms = [
  ['01', 'Forest Villa', 'Occupied', 'occupied'],
  ['02', 'Garden Suite', 'Ready', 'ready'],
  ['03', 'Valley Room', 'Cleaning', 'cleaning'],
  ['04', 'Hill View', 'Occupied', 'occupied'],
]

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
              Bring the daily picture into focus. From arrivals and room
              readiness to the details your team needs to keep a stay moving
              smoothly.
            </p>
            <span>ONE WORKSPACE · CONNECTED DAILY OPERATIONS</span>
          </div>
        </div>

        <div className="inside__frame" data-reveal>
          <aside className="inside__sidebar" aria-label="Illustrative dashboard navigation">
            <div className="inside__brand">
              <img src="/brand/mark-cream.png" alt="" />
              <span>AYUBOWAN</span>
            </div>
            <div className="inside__property">
              <small>PROPERTY</small>
              <b>Hill Country Retreat</b>
              <span>Sri Lanka</span>
            </div>
            <nav className="inside__menu" aria-label="Dashboard preview">
              <span className="is-active">▦ <b>Overview</b></span>
              <span>▣ <b>Reservations</b></span>
              <span>▤ <b>Rooms</b></span>
              <span>♙ <b>Guests</b></span>
              <span>☷ <b>Operations</b></span>
              <span>⌁ <b>Reports</b></span>
            </nav>
            <div className="inside__sidebar-foot">
              <i>HR</i>
              <span><b>Property team</b><small>Workspace preview</small></span>
            </div>
          </aside>

          <div className="inside__workspace">
            <header className="inside__topbar">
              <div><small>PROPERTY / OVERVIEW</small><h3>Good morning, team</h3></div>
              <div className="inside__topbar-right">
                <span>Thursday, 20 December</span><i>HR</i>
              </div>
            </header>
            <div className="inside__content">
              <div className="inside__welcome">
                <div><small>YOUR PROPERTY AT A GLANCE</small><h4>Today at Hill Country Retreat</h4></div>
                <span>ILLUSTRATIVE PREVIEW</span>
              </div>
              <div className="inside__metrics">
                {metrics.map(([label, value, note]) => (
                  <article key={label}>
                    <small>{label}</small><b>{value}</b><span>{note}</span>
                  </article>
                ))}
              </div>
              <div className="inside__panels">
                <section className="inside__panel">
                  <header>
                    <div><small>THE FRONT DESK</small><h5>Upcoming arrivals</h5></div>
                    <span>View all ↗</span>
                  </header>
                  <div className="inside__table-wrap">
                    <table>
                      <thead><tr><th>GUEST</th><th>ROOM</th><th>ARRIVAL</th><th>STATUS</th></tr></thead>
                      <tbody>
                        {arrivals.map(([guest, room, time, status]) => (
                          <tr key={guest}>
                            <td>{guest}</td><td>{room}</td><td>{time}</td>
                            <td><i className={`inside__status inside__status--${status.toLowerCase()}`}>{status}</i></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
                <section className="inside__panel inside__room-panel">
                  <header>
                    <div><small>ROOM OVERVIEW</small><h5>Room status</h5></div>
                    <span>04 rooms</span>
                  </header>
                  <div className="inside__room-list">
                    {rooms.map(([number, type, status, tone]) => (
                      <div className="inside__room" key={number}>
                        <i>{number}</i>
                        <span><b>{type}</b><small>Room {number}</small></span>
                        <em className={`inside__room-status inside__room-status--${tone}`}>{status}</em>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
              <p className="inside__disclaimer">
                Concept interface · Property names, figures and guest details are illustrative sample data.
              </p>
            </div>
          </div>
        </div>
        <div className="inside__foot" data-reveal>
          <span>BUILT AROUND THE WAY YOUR PROPERTY WORKS</span>
          <span>ONE CONNECTED VIEW FOR YOUR TEAM</span>
        </div>
      </div>
    </section>
  )
}
