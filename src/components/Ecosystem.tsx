import { useEffect, useRef, useState } from "react";

const CAPABILITIES = [
  {
    idx: "01",
    category: "Bookings",
    title: "Reservations & Direct Booking",
    copy: "Manage reservations, room availability and rates while giving guests a direct way to book with your property.",
    line: "A direct booking lands at the front desk before the guest does.",
    tags: ["Booking engine", "Availability", "Room rates"],
    icon: "calendar",
  },
  {
    idx: "02",
    category: "Operations",
    title: "Property Operations",
    copy: "Bring front desk activity, room status, housekeeping and maintenance into a more connected daily workflow.",
    line: "Room status, housekeeping and maintenance share one board.",
    tags: ["Front desk", "Housekeeping", "Maintenance"],
    icon: "building",
  },
  {
    idx: "03",
    category: "Guests",
    title: "Guest Management",
    copy: "Keep guest profiles and stay information organised, giving your team better context throughout each visit.",
    line: "Guest profiles carry the last stay into the next one.",
    tags: ["Guest profiles", "Stay history", "Check-in & out"],
    icon: "users",
  },
  {
    idx: "04",
    category: "Experience",
    title: "Guest Experience",
    copy: "Give guests a convenient digital space to explore services, make requests and connect with your team.",
    line: "One QR opens the stay; requests reach the right team.",
    tags: ["Guest portal", "Service requests", "In-room services"],
    icon: "smartphone",
  },
  {
    idx: "05",
    category: "Finance",
    title: "Finance & Payments",
    copy: "Bring billing, guest folios, invoices and payment tracking closer to the day-to-day property workflow.",
    line: "Folios and invoices follow the stay automatically.",
    tags: ["Guest folios", "Invoices", "Payments"],
    icon: "wallet",
  },
  {
    idx: "06",
    category: "Insights",
    title: "Distribution & Intelligence",
    copy: "Build a clearer picture of property performance through distribution tools, reporting and operational insights.",
    line: "Occupancy and channel mix, without the spreadsheet.",
    tags: ["Channels", "Reports", "Insights"],
    icon: "chart",
  },
] as const;

function CapabilityGraphic({ name }: { name: string }) {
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
    <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
      {paths[name]}
    </svg>
  );
}

function CapabilityIcon({ name }: { name: string }) {
  return (
    <div className="eco__icon" aria-hidden="true">
      <CapabilityGraphic name={name} />
    </div>
  );
}

// ring 0 = outer, ring 1 = inner; base is the starting angle in degrees
const SLOTS = [
  { ring: 0, base: 30 },
  { ring: 1, base: 90 },
  { ring: 0, base: 150 },
  { ring: 1, base: 210 },
  { ring: 0, base: 270 },
  { ring: 1, base: 330 },
];

export default function Ecosystem() {
  const stageRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLSpanElement>(null);
  const activeRef = useRef<number | null>(null);
  const [active, setActive] = useState<number | null>(null);

  const pick = (i: number | null) => {
    activeRef.current = i;
    setActive(i);
  };

  useEffect(() => {
    const stage = stageRef.current;
    const beam = beamRef.current;
    if (!stage || !beam) return;
    const chips = Array.from(stage.querySelectorAll<HTMLElement>(".eco__chip"));
    const pulses = Array.from(stage.querySelectorAll<HTMLElement>(".eco__pulse"));
    if (chips.length !== CAPABILITIES.length) return;

    const RINGS = [
      { rx: 430, ry: 155, speed: 0.045, dir: 1, par: 1 },
      { rx: 275, ry: 99, speed: 0.072, dir: -1, par: 1.7 },
    ];
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactMq = window.matchMedia("(max-width: 860px)");
    const isStatic = () => reduceMq.matches || compactMq.matches;

    let raf = 0;
    let running = false;
    let inView = false;
    let last = performance.now();
    let time = 0;
    let speed = 1;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let hovered = false;

    const measure = () => {
      const w = stage.clientWidth;
      const outer = RINGS[0];
      const inner = RINGS[1];
      outer.rx = Math.min(w * 0.44, 430);
      outer.ry = outer.rx * 0.36;
      inner.rx = outer.rx * 0.64;
      inner.ry = inner.rx * 0.36;
      stage.style.setProperty("--rx-out", `${outer.rx.toFixed(1)}px`);
      stage.style.setProperty("--ry-out", `${outer.ry.toFixed(1)}px`);
      stage.style.setProperty("--rx-in", `${inner.rx.toFixed(1)}px`);
      stage.style.setProperty("--ry-in", `${inner.ry.toFixed(1)}px`);
    };

    const clearInline = () => {
      chips.forEach((el) => {
        el.style.transform = "";
        el.style.opacity = "";
        el.style.zIndex = "";
      });
      pulses.forEach((el) => {
        el.style.transform = "";
        el.style.zIndex = "";
      });
      beam.style.opacity = "0";
    };

    const frame = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(48, now - last) / 1000;
      last = now;

      const want = activeRef.current !== null ? 0 : hovered ? 0.28 : 1;
      speed += (want - speed) * 0.1;
      time += dt * speed;
      px += (tx - px) * 0.06;
      py += (ty - py) * 0.06;

      const pos: { x: number; y: number }[] = [];

      SLOTS.forEach((slot, i) => {
        const ring = RINGS[slot.ring];
        const phi = (slot.base * Math.PI) / 180 + ring.dir * ring.speed * time;
        const x = Math.cos(phi) * ring.rx + px * ring.par;
        const y = Math.sin(phi) * ring.ry + py * ring.par;
        const front = Math.sin(phi) > 0;
        const depth = (Math.sin(phi) + 1) / 2;
        const isActive = activeRef.current === i;
        const el = chips[i];
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(
          isActive ? 1.06 : 0.84 + 0.16 * depth
        ).toFixed(3)})`;
        el.style.opacity = String(isActive ? 1 : (0.55 + 0.45 * depth).toFixed(2));
        el.style.zIndex = isActive ? "9" : front ? "7" : "2";
        pos.push({ x, y });
      });

      // amber pulses travel the two rings faster than the chips
      const pulseSpec = [
        { ring: 0, base: 100, mult: 5.5 },
        { ring: 1, base: 250, mult: 4.2 },
      ];
      pulses.forEach((el, i) => {
        const spec = pulseSpec[i];
        const ring = RINGS[spec.ring];
        const phi =
          (spec.base * Math.PI) / 180 +
          ring.dir * ring.speed * spec.mult * time;
        const x = Math.cos(phi) * ring.rx;
        const y = Math.sin(phi) * ring.ry;
        el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        el.style.zIndex = Math.sin(phi) > 0 ? "6" : "1";
      });

      const a = activeRef.current;
      if (a !== null) {
        const p = pos[a];
        const len = Math.hypot(p.x, p.y);
        beam.style.transform = `rotate(${Math.atan2(p.y, p.x)}rad) scaleX(${len.toFixed(1)})`;
        beam.style.opacity = "0.55";
      } else {
        beam.style.opacity = "0";
      }
    };

    const start = () => {
      if (running || isStatic()) return;
      measure();
      running = true;
      last = performance.now();
      stage.classList.add("is-live");
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
        else stop();
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(stage);

    const onMode = () => {
      if (isStatic()) {
        stop();
        clearInline();
        stage.classList.remove("is-live");
      } else if (inView) {
        start();
      }
    };
    reduceMq.addEventListener("change", onMode);
    compactMq.addEventListener("change", onMode);

    const onMove = (e: MouseEvent) => {
      const r = stage.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
    };
    const onEnter = () => {
      hovered = true;
    };
    const onLeave = () => {
      hovered = false;
      tx = 0;
      ty = 0;
    };
    const onResize = () => {
      if (running) measure();
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        if (inView) start();
      } else stop();
    };

    stage.addEventListener("mousemove", onMove);
    stage.addEventListener("mouseenter", onEnter);
    stage.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      stop();
      reduceMq.removeEventListener("change", onMode);
      compactMq.removeEventListener("change", onMode);
      stage.removeEventListener("mousemove", onMove);
      stage.removeEventListener("mouseenter", onEnter);
      stage.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const current = active !== null ? CAPABILITIES[active] : null;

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

        <div className="eco__stage" ref={stageRef} data-reveal aria-hidden="true">
          <span className="eco__ring-line eco__ring-line--outer" />
          <span className="eco__ring-line eco__ring-line--inner" />
          <span className="eco__beam" ref={beamRef} />

          <div className="eco__chips">
            {CAPABILITIES.map((item, i) => (
              <div
                className={`eco__chip${active === i ? " is-active" : ""}`}
                key={item.idx}
                onMouseEnter={() => pick(i)}
                onMouseLeave={() => pick(null)}
              >
                <span className="eco__chip-icon">
                  <CapabilityGraphic name={item.icon} />
                </span>
                <span className="eco__chip-label">{item.category}</span>
              </div>
            ))}
          </div>

          <span className="eco__pulse eco__pulse--outer" />
          <span className="eco__pulse eco__pulse--inner" />

          <div className="eco__core">
            <div className="eco__core-disc">
              <span className="eco__core-halo" />
              <img src="/brand/mark-cream.png" alt="" />
              <span className="eco__core-tag">One system</span>
            </div>
          </div>

          <div className="eco__readout">
            <span className="eco__readout-tag">
              {current ? current.category : "Connected system"}
            </span>
            <p>
              {current
                ? current.line
                : "Every function shares the same guest, room and stay."}
            </p>
          </div>

          <span className="eco__live">
            <i />
            Live
          </span>
        </div>

        <div className="eco__grid">
          {CAPABILITIES.map((item, i) => (
            <article
              className="eco"
              key={item.idx}
              data-reveal
              data-active={active === i ? "true" : undefined}
              onMouseEnter={() => pick(i)}
              onMouseLeave={() => pick(null)}
            >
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
