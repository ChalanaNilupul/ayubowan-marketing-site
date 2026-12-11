import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

type Chapter = { at: number; title: string; copy: string };

const CHAPTERS: Chapter[] = [
  {
    at: 0,
    title: "The reservation",
    copy: "Dates, suite, confirm — before the kettle boils.",
  },
  {
    at: 7,
    title: "The arrival",
    copy: "Glass, stone and warm light; the doors already know the hour.",
  },
  {
    at: 14.5,
    title: "The front desk",
    copy: "Check-in is open before you reach the counter.",
  },
  {
    at: 24,
    title: "The room",
    copy: "A key card, a corridor, and the valley at the window.",
  },
  {
    at: 33.5,
    title: "The bedside QR",
    copy: "The room starts talking — breakfast, spa, anything.",
  },
  { at: 42, title: "The morning", copy: "Three taps, and the valley answers." },
];

const EXPAND = 0.18;

const pad = (n: number) => String(n).padStart(2, "0");
const clock = (s: number) =>
  `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (n: number) =>
  n < 0.5 ? 4 * n * n * n : 1 - Math.pow(-2 * n + 2, 3) / 2;

function ChevronDown() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 6l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Film({
  reduced,
  active,
}: {
  reduced: boolean;
  active: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const capRef = useRef<HTMLDivElement>(null);
  const idxRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const railRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (reduced || !active) return;
    const section = sectionRef.current;
    const pin = pinRef.current;
    const text = textRef.current;
    const labels = labelsRef.current;
    const frame = frameRef.current;
    const bar = barRef.current;
    const ui = uiRef.current;
    const video = videoRef.current;
    if (!section || !pin || !text || !labels || !frame || !bar || !ui || !video)
      return;

    let trigger: ScrollTrigger | null = null;
    let tick: (() => void) | null = null;
    let frameRaf = 0;
    let current = 0;
    let duration = 0;
    let chapter = -1;
    let lastSeek = 0;
    let lastClock = "";
    let restTop = 0;
    let restBottom = 0;
    let restSide = 0;

    const onMeta = () => {
      if (video.duration > 0 && Number.isFinite(video.duration))
        duration = video.duration;
    };
    video.addEventListener("loadedmetadata", onMeta);
    if (video.readyState >= 1) onMeta();

    const setChapter = (i: number) => {
      if (i === chapter) return;
      chapter = i;
      if (idxRef.current) idxRef.current.textContent = pad(i + 1);
      if (titleRef.current) titleRef.current.textContent = CHAPTERS[i].title;
      if (copyRef.current) copyRef.current.textContent = CHAPTERS[i].copy;
      railRefs.current.forEach((li, j) =>
        li?.classList.toggle("is-live", j === i),
      );
    };

    const measure = () => {
      const pr = pin.getBoundingClientRect();
      const tr = text.getBoundingClientRect();
      const lr = labels.getBoundingClientRect();
      restTop = Math.max(tr.bottom - pr.top + 26, pr.height * 0.42);
      restBottom = Math.max(pr.bottom - lr.top + 12, 56);
      restSide = Math.max(pr.width * 0.04, 16);
    };

    const apply = (p: number) => {
      // 0 → card in the hero, 1 → full-bleed film
      // sides/bottom open first, the top edge rises once the intro has faded
      const n = clamp01(p / EXPAND);
      const eSide = easeInOut(clamp01(n / 0.45));
      const eTop = easeInOut(clamp01((n - 0.45) / 0.55));
      const top = restTop * (1 - eTop);
      const side = restSide * (1 - eSide);
      const bottom = restBottom * (1 - eSide);
      const radius = 22 * (1 - eSide);

      frame.style.clipPath = `inset(${top.toFixed(2)}px ${side.toFixed(2)}px ${bottom.toFixed(
        2,
      )}px ${side.toFixed(2)}px round ${radius.toFixed(2)}px)`;
      bar.style.bottom = `${bottom.toFixed(2)}px`;
      bar.style.left = `${side.toFixed(2)}px`;
      bar.style.right = `${side.toFixed(2)}px`;
      bar.style.opacity = String(clamp01(1 - eSide));
      text.style.opacity = String(clamp01(1 - (n - 0.36) / 0.26));
      text.style.transform = `translate3d(0, ${(-(eSide * 10 + eTop * 54)).toFixed(1)}px, 0)`;
      text.style.pointerEvents = n > 0.36 ? "none" : "auto";
      labels.style.opacity = String(clamp01(1 - eSide * 1.3));
      labels.style.transform = `translate3d(0, ${(eSide * 16).toFixed(1)}px, 0)`;
      const uiOn = clamp01((n - 0.72) / 0.28);
      ui.style.opacity = String(uiOn);

      const fp = clamp01((p - EXPAND) / (1 - EXPAND));
      if (duration > 0) {
        const t = fp * (duration - 0.06);
        const now = performance.now();
        if (
          now - lastSeek > 1000 / 34 &&
          Math.abs(video.currentTime - t) > 1 / 30
        ) {
          lastSeek = now;
          video.currentTime = t;
        }
        const c = clock(t);
        if (timeRef.current && c !== lastClock) {
          lastClock = c;
          timeRef.current.textContent = c;
        }

        let i = 0;
        for (let j = 0; j < CHAPTERS.length; j++)
          if (t >= CHAPTERS[j].at) i = j;
        setChapter(i);

        const start = CHAPTERS[i].at;
        const end = i + 1 < CHAPTERS.length ? CHAPTERS[i + 1].at : duration;
        const fadeIn = i === 0 ? 1 : Math.min(1, (t - start) / 0.7);
        const fadeOut =
          i === CHAPTERS.length - 1 ? 1 : Math.min(1, (end - t) / 0.7);
        if (capRef.current) {
          capRef.current.style.opacity = String(
            Math.max(0, Math.min(fadeIn, fadeOut)) * uiOn,
          );
        }
      }
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${fp})`;
    };

    tick = () => {
      const target = trigger!.progress;
      const d = target - current;
      if (Math.abs(d) > 0.1) current = target;
      else current += d * 0.22;
      if (Math.abs(target - current) < 0.0003) current = target;
      apply(current);
    };

    const setup = () => {
      measure();
      trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onRefresh: measure,
        onUpdate: () => {
          if (Math.abs(trigger!.progress - current) > 0.1) {
            current = trigger!.progress;
            apply(current);
          }
        },
      });
      ScrollTrigger.refresh();
      current = trigger.progress;
      measure();
      apply(current);
      gsap.ticker.add(tick!);
    };

    frameRaf = requestAnimationFrame(setup);
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("orientationchange", onResize);

    return () => {
      cancelAnimationFrame(frameRaf);
      if (tick) gsap.ticker.remove(tick);
      if (trigger) trigger.kill();
      video.removeEventListener("loadedmetadata", onMeta);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [reduced, active]);

  const intro = (
    <>
      <p
        className="eyebrow stage__eyebrow"
        data-hero
        style={{ "--d": "0ms" } as CSSProperties}
      >
        The connected hospitality ecosystem
      </p>
      <h1
        className="stage__title"
        data-hero
        style={{ "--d": "90ms" } as CSSProperties}
      >
        <span>Smarter stays,</span>
        <em>warmer welcomes.</em>
      </h1>
      <div
        className="stage__sub"
        data-hero
        style={{ "--d": "180ms" } as CSSProperties}
      >
        <p>Crafted for hospitality </p>
        {/* <p>From the first reservation to the final farewell.</p> */}
      </div>
      <div
        className="stage__actions"
        data-hero
        style={{ "--d": "270ms" } as CSSProperties}
      >
        <a className="btn btn--ink" href="#contact">
          Request a demo <ArrowIcon />
        </a>
        <a className="stage__link" href="#system">
          Explore the platform <ArrowIcon />
        </a>
      </div>
    </>
  );

  return (
    <section
      className={`stage${reduced ? " stage--static" : ""}`}
      id="journey"
      ref={sectionRef}
    >
      <div className="stage__pin" ref={pinRef}>
        <div className="stage__text" ref={textRef}>
          {intro}
        </div>

        <div className="stage__frame" ref={frameRef}>
          <video
            className="film__video"
            ref={videoRef}
            src="/media/journey.mp4"
            poster="/frames/still-0.2.jpg"
            muted={!reduced}
            playsInline
            preload={reduced ? "metadata" : "auto"}
            tabIndex={-1}
            controls={reduced}
            disablePictureInPicture={!reduced}
            aria-label="The Ayubowan stay, from booking to breakfast"
          />
          <div className="film__grade" aria-hidden="true" />
          <div className="film__grain" aria-hidden="true" />

          <div className="film__ui" ref={uiRef}>
            <p className="film__obi" aria-hidden="true">
              The stay — one take
            </p>

            <ol className="film__rail" aria-hidden="true">
              {CHAPTERS.map((c, i) => (
                <li
                  key={c.title}
                  ref={(el) => {
                    railRefs.current[i] = el;
                  }}
                >
                  <b>{pad(i + 1)}</b>
                  <span>{c.title}</span>
                </li>
              ))}
            </ol>

            <div className="film__caption" ref={capRef}>
              <p className="film__caption-idx">
                Chapter <span ref={idxRef}>01</span>{" "}
                <i>/ {pad(CHAPTERS.length)}</i>
              </p>
              <h2 className="film__caption-title">
                <span ref={titleRef}>{CHAPTERS[0].title}</span>
              </h2>
              <p className="film__caption-copy" ref={copyRef}>
                {CHAPTERS[0].copy}
              </p>
            </div>

            <div className="film__timeline">
              <span className="film__time" ref={timeRef}>
                00:00
              </span>
              <div className="film__track" aria-hidden="true">
                <span className="film__fill" ref={fillRef} />
              </div>
              <span className="film__time film__time--total">00:47</span>
            </div>
          </div>

          <div className="stage__bar" ref={barRef}>
            <span>
              <b>01</b> / The guest journey
            </span>
            <span className="stage__bar-r">
              Scroll to experience <ChevronDown />
            </span>
          </div>
        </div>

        <div className="stage__labels" ref={labelsRef}>
          <span>Reservations</span>
          <div className="stage__labels-mid">
            <span className="stage__labels-mark" aria-hidden="true">
              <ChevronDown />
            </span>
            <span>Hotel operations</span>
          </div>
          <span>Guest experience</span>
        </div>
      </div>

      {reduced && (
        <div className="chapters-list">
          <div className="shell">
            <ol>
              {CHAPTERS.map((c, i) => (
                <li key={c.title}>
                  <b>{pad(i + 1)}</b>
                  <div>
                    <h3>{c.title}</h3>
                    <p>{c.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </section>
  );
}
