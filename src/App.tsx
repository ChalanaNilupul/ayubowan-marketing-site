import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Nav from "./components/Nav";
import Film from "./components/Film";
import Ecosystem from "./components/Ecosystem";
import Inside from "./components/Inside";
import {
  Manifesto,
  Flow,
  PlatformBenefits,
  Pricing,
  Close,
  Footer,
} from "./components/Sections";

gsap.registerPlugin(ScrollTrigger);

const PRELOAD = ["/frames/still-0.2.jpg", "/frames/still-31.5.jpg"];

export default function App() {
  const [reduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [ready, setReady] = useState(reduced);
  const [loaded, setLoaded] = useState(reduced ? 1 : 0);
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    if (reduced) return;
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
  }, [reduced]);

  useEffect(() => {
    document.documentElement.classList.toggle("preloading", !ready);
    if (!ready) return;
    requestAnimationFrame(() => ScrollTrigger.refresh());
    const t = window.setTimeout(() => setShowPreloader(false), 1100);
    return () => window.clearTimeout(t);
  }, [ready]);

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
    lenis.on("scroll", onScroll);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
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
      {showPreloader && (
        <div className="preloader" data-done={ready} aria-hidden={ready}>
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
        <Film reduced={reduced} active={ready} />
        <Manifesto />
        <Ecosystem />
        <Inside />
        <Flow />
        <PlatformBenefits />
        <Pricing />
        <Close />
      </main>
      <Footer />
    </>
  );
}
