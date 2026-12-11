import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Nav from "./components/Nav";
import Film from "./components/Film";
import Ecosystem from "./components/Ecosystem";
import Inside from "./components/Inside";
import {
  Proof,
  Manifesto,
  Flow,
  PlatformBenefits,
  Pricing,
  Close,
  Footer,
} from "./components/Sections";
import AboutPage from "./pages/About";
import LegalPage from "./pages/Legal";

gsap.registerPlugin(ScrollTrigger);

const PRELOAD = ["/frames/still-0.2.jpg", "/frames/still-31.5.jpg"];

/* Dev aid: ?preloader=hold keeps the loader up until you click or press a key;
   ?preloader=3000 holds it for at least three seconds. */
const preloaderArg =
  typeof window === "undefined"
    ? null
    : new URLSearchParams(window.location.search).get("preloader");
const HOLD_PRELOADER = preloaderArg === "hold";
const PRELOADER_MS =
  preloaderArg && /^\d+$/.test(preloaderArg)
    ? Math.max(1100, Number(preloaderArg))
    : 1100;

type Route = "home" | "about" | "terms" | "privacy";

const readRoute = (): Route => {
  const p = window.location.pathname.replace(/\/+$/, "").toLowerCase();
  if (p === "/about") return "about";
  if (p === "/terms") return "terms";
  if (p === "/privacy") return "privacy";
  return "home";
};

const META: Record<Route, { title: string; description: string }> = {
  home: {
    title: "Ayubowan | Hospitality Management & Guest Experience Platform",
    description:
      "Discover Ayubowan, an integrated hospitality platform bringing hotel operations, direct bookings, front desk management, housekeeping and guest experiences together.",
  },
  about: {
    title: "About | Ayubowan — A warmer way to host",
    description:
      "Ayubowan is a Sri Lankan greeting and a hospitality platform: one connected system for independent hotels, built around the stay.",
  },
  terms: {
    title: "Terms of Service | Ayubowan",
    description:
      "The terms that govern use of the Ayubowan website and demo enquiries.",
  },
  privacy: {
    title: "Privacy Policy | Ayubowan",
    description:
      "How the Ayubowan website handles information, including demo enquiries and the absence of tracking cookies.",
  },
};

export default function App() {
  const [route] = useState<Route>(readRoute);
  const isHome = route === "home";
  const [reduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [ready, setReady] = useState(reduced || !isHome);
  const [loaded, setLoaded] = useState(reduced ? 1 : 0);
  const [showPreloader, setShowPreloader] = useState(isHome);
  const [dismissed, setDismissed] = useState(!HOLD_PRELOADER);
  const holdActive = HOLD_PRELOADER && !dismissed;

  useEffect(() => {
    const meta = META[route];
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", meta.description);
  }, [route]);

  useEffect(() => {
    if (reduced || !isHome) return;
    let done = 0;
    let settled = false;
    const settle = () => {
      if (settled) return;
      settled = true;
      setReady(true);
    };
    PRELOAD.forEach((src) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        done += 1;
        setLoaded(done / PRELOAD.length);
        if (done === PRELOAD.length) settle();
      };
      img.src = src;
    });
    const timer = window.setTimeout(settle, 5000);
    return () => window.clearTimeout(timer);
  }, [reduced, isHome]);

  useEffect(() => {
    if (!isHome) return;
    document.documentElement.classList.toggle("preloading", !ready || holdActive);
    if (!ready) return;
    requestAnimationFrame(() => ScrollTrigger.refresh());
    if (holdActive) {
      console.info(
        "[preloader] held by ?preloader=hold — click, press a key, or tap to release.",
      );
      return;
    }
    const t = window.setTimeout(() => setShowPreloader(false), PRELOADER_MS);
    return () => window.clearTimeout(t);
  }, [ready, holdActive, isHome]);

  useEffect(() => {
    if (!holdActive) return;
    const release = () => setDismissed(true);
    window.addEventListener("pointerdown", release, { once: true });
    window.addEventListener("keydown", release, { once: true });
    return () => {
      window.removeEventListener("pointerdown", release);
      window.removeEventListener("keydown", release);
    };
  }, [holdActive]);

  useEffect(() => {
    if (!isHome || !ready) return;
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY < y - 4) window.scrollTo(0, y);
    }, 80);
    return () => window.clearTimeout(t);
  }, [isHome, ready]);

  useEffect(() => {
    if (reduced) {
      document.body.classList.add("is-ready");
      return;
    }
    const lenis = new Lenis({
      lerp: 0.11,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    const raf = (time: number) => lenis.raf(time * 1000);
    let lastY = window.scrollY;
    const onScroll = () => {
      ScrollTrigger.update();
      const y = window.scrollY;
      document.body.classList.toggle("is-scrolled", y > 24);
      if (y !== lastY) {
        document.body.classList.toggle("nav-hidden", y > lastY && y > 72);
        lastY = y;
      }
    };
    const onStageTop = () =>
      lenis.scrollTo(0, { immediate: true, force: true });
    const onSnap = (e: Event) => {
      lenis.scrollTo((e as CustomEvent<number>).detail, {
        duration: 0.65,
        lock: true,
      });
    };
    lenis.on("scroll", onScroll);
    window.addEventListener("ayubowan:stage-top", onStageTop);
    window.addEventListener("ayubowan:snap", onSnap);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      window.removeEventListener("ayubowan:stage-top", onStageTop);
      window.removeEventListener("ayubowan:snap", onSnap);
      lenis.off("scroll", onScroll);
      lenis.destroy();
    };
  }, [reduced]);

  useEffect(() => {
    if (!reduced) return;
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      document.body.classList.toggle("is-scrolled", y > 24);
      if (y !== lastY) {
        document.body.classList.toggle("nav-hidden", y > lastY && y > 72);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);

  useEffect(() => {
    if (!ready) return;
    document.body.classList.add("is-ready");
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.06 },
    );
    els.forEach((el) => io.observe(el));
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    return () => io.disconnect();
  }, [ready]);

  return (
    <>
      {isHome && showPreloader && (
        <div
          className="preloader"
          data-done={ready && !holdActive}
          aria-hidden={ready && !holdActive}
        >
          <div className="preloader__inner">
            <img
              className="preloader__mark"
              src="/brand/mark-cream.png"
              alt=""
            />
            <div className="preloader__bar">
              <div
                className="preloader__fill"
                style={{ width: `${Math.round(loaded * 100)}%` }}
              />
            </div>
            <span className="preloader__label">Ayubowan</span>
          </div>
        </div>
      )}

      <Nav />
      <main id="top">
        {isHome ? (
          <>
            <Film reduced={reduced} active={ready} />
            <Proof />
            <Manifesto />
            <Ecosystem />
            <Inside />
            <Flow />
            <PlatformBenefits />
            <Pricing />
            <Close />
          </>
        ) : route === "about" ? (
          <AboutPage />
        ) : (
          <LegalPage kind={route} />
        )}
      </main>
      <Footer />
    </>
  );
}
