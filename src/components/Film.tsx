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
  const titleRef = useRef<HTMLSpanElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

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
    let pendingSeek = -1;
    let resizing = false;
    let resizeTimer = 0;
    let wasMobile = window.matchMedia("(max-width: 860px)").matches;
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
      if (titleRef.current) titleRef.current.textContent = CHAPTERS[i].title;
      if (copyRef.current) copyRef.current.textContent = CHAPTERS[i].copy;
    };

    const measure = () => {
      // layout offsets: unaffected by the intro's transform/opacity while expanded
      const pinH = pin.clientHeight;
      const pinW = pin.clientWidth;
      const textBottom = text.offsetTop + text.offsetHeight;
      const labelsTop = labels.offsetTop;
      restTop = Math.max(textBottom + 26, pinH * 0.42);
      restBottom = Math.max(pinH - labelsTop + 12, 56);
      restSide = Math.max(pinW * 0.04, 16);
    };

    const timeAt = (p: number) => {
      if (duration <= 0) return -1;
      const fp = clamp01((p - EXPAND) / (1 - EXPAND));
      return fp * (duration - 0.06);
    };

    const seekTo = (t: number, force = false) => {
      if (t < 0 || duration <= 0 || resizing) return;
      if (video.seeking) {
        // keep only the newest target; writing now aborts the in-flight
        // seek and Chrome re-decodes from scratch, which shows as a freeze
        pendingSeek = t;
        return;
      }
      if (!force && Math.abs(video.currentTime - t) < 1 / 60) {
        pendingSeek = -1;
        return;
      }
      pendingSeek = -1;
      try {
        video.currentTime = t;
      } catch {
        /* the next tick retries */
      }
    };

    const onSeeked = () => {
      const t = pendingSeek;
      pendingSeek = -1;
      if (t < 0 || resizing || duration <= 0) return;
      if (Math.abs(video.currentTime - t) < 1 / 60) return;
      try {
        video.currentTime = t;
      } catch {
        /* the next tick retries */
      }
    };
    video.addEventListener("seeked", onSeeked);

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
      const t = timeAt(p);
      if (t >= 0) {
        seekTo(t);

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

    // A scroll stop between chapters rests on a half-blended morph frame.
    // Settle the scroll onto the nearest chapter once the user pauses.
    let snapTimer = 0;
    const snapToChapter = () => {
      if (resizing || duration <= 0) return;
      const rect = section.getBoundingClientRect();
      if (rect.top > 0 || rect.bottom < window.innerHeight - 1) return;
      const maxScroll = section.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const fp = (t: number) =>
        EXPAND + clamp01(t / (duration - 0.06)) * (1 - EXPAND);
      const points = [0, ...CHAPTERS.map((c) => fp(c.at)), 1];
      const p = clamp01((window.scrollY - section.offsetTop) / maxScroll);
      let best = points[0];
      for (const point of points)
        if (Math.abs(point - p) < Math.abs(best - p)) best = point;
      const y = section.offsetTop + best * maxScroll;
      if (Math.abs(window.scrollY - y) < 14) return;
      window.dispatchEvent(
        new CustomEvent("ayubowan:snap", { detail: y }),
      );
    };
    const onScrollIdle = () => {
      window.clearTimeout(snapTimer);
      snapTimer = window.setTimeout(snapToChapter, 180);
    };
    window.addEventListener("scroll", onScrollIdle, { passive: true });

    frameRaf = requestAnimationFrame(setup);

    const settle = () => {
      onMeta();
      measure();
      ScrollTrigger.refresh();
      if (!trigger) return;
      current = trigger.progress;
      apply(current);
      const t = timeAt(current);
      if (t >= 0) seekTo(t, true);
    };

    const onResize = () => {
      resizing = true;
      // re-layout immediately so the intro is never left clipped mid-resize
      measure();
      apply(current);

      // DevTools / window switches into the mobile layout keep the desktop
      // scroll offset, which lands mid-film with the intro already faded out.
      const isMobile = window.matchMedia("(max-width: 860px)").matches;
      if (isMobile && !wasMobile) {
        const r = section.getBoundingClientRect();
        if (r.top < 0 && r.bottom > 0) {
          window.dispatchEvent(new CustomEvent("ayubowan:stage-top"));
        }
      }
      wasMobile = isMobile;

      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizing = false;
        settle();
      }, 180);
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") onResize();
    };

    window.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelAnimationFrame(frameRaf);
      if (tick) gsap.ticker.remove(tick);
      if (trigger) trigger.kill();
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("seeked", onSeeked);
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("scroll", onScrollIdle);
      window.clearTimeout(snapTimer);
      window.clearTimeout(resizeTimer);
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
        <p>
          Direct booking, front desk, housekeeping and the guest portal — one
          system for independent hotels.
        </p>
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
            <div className="film__caption" ref={capRef}>
              <h2 className="film__caption-title">
                <span ref={titleRef}>{CHAPTERS[0].title}</span>
              </h2>
              <p className="film__caption-copy" ref={copyRef}>
                {CHAPTERS[0].copy}
              </p>
            </div>

            <div className="film__timeline">
              <div className="film__track" aria-hidden="true">
                <span className="film__fill" ref={fillRef} />
              </div>
            </div>
          </div>

          <div className="stage__bar" ref={barRef}>
            <span>The guest journey</span>
            <span className="stage__bar-r">
              Scroll to experience <ChevronDown />
            </span>
          </div>
        </div>

        <div className="stage__labels" ref={labelsRef}>
          <span>Reservations</span>
          <div className="stage__labels-mid">
            {/* <span className="stage__labels-mark" aria-hidden="true">
              <ChevronDown />
            </span> */}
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
