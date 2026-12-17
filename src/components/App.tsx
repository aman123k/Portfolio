"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Components
import { LightBg } from "./LightBg";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { Skills } from "./Skills";
import { Experience } from "./Experience";
import { Projects } from "./Projects";
import { Contact } from "./Contact";
import { Footer } from "./Footer";

// Dark-mode canvas background is only needed when dark theme is active
const SpaceBg = dynamic(() => import("./SpaceBg").then((m) => m.SpaceBg), {
  ssr: false,
});

type Theme = "light" | "dark";
const THEME_EVENT = "themechange";

const getTheme = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";

const subscribeTheme = (cb: () => void) => {
  window.addEventListener(THEME_EVENT, cb);
  return () => window.removeEventListener(THEME_EVENT, cb);
};

const setTheme = (theme: Theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(THEME_EVENT));
};

function App() {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  // Theme lives on <html data-theme>; the inline script in layout.tsx sets it
  // before paint, and this store keeps React in sync without hydration mismatches.
  const theme = useSyncExternalStore(
    subscribeTheme,
    getTheme,
    () => "light" as const,
  );

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  useEffect(() => {
    // 1. Initialize Lenis Smooth Scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // 2. Custom Cursor Follower using GSAP
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.1,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousemove", moveCursor);

    // 3. Hover effects for links and buttons to expand cursor
    const handleMouseEnter = () => {
      if (cursorRef.current) {
        cursorRef.current.classList.add("hovered");
      }
    };

    const handleMouseLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.classList.remove("hovered");
      }
    };

    const interactiveElements = document.querySelectorAll(
      "a, button, input, textarea",
    );
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    // 4. Magnetic Hover Effect inspired by Lusion.co
    const magneticElements = document.querySelectorAll(".magnetic");
    const handleMagneticMove = (e: Event) => {
      const mouseEvent = e as MouseEvent;
      const el = mouseEvent.currentTarget as HTMLElement;
      const rect = el.getBoundingClientRect();
      const x = mouseEvent.clientX - rect.left - rect.width / 2;
      const y = mouseEvent.clientY - rect.top - rect.height / 2;

      gsap.to(el, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMagneticLeave = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });
    };

    magneticElements.forEach((el) => {
      el.addEventListener("mousemove", handleMagneticMove);
      el.addEventListener("mouseleave", handleMagneticLeave);
    });

    // Recalculate ScrollTrigger parameters on load and dynamic render
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", handleLoad);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1000);

    // Clean up
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("load", handleLoad);
      clearTimeout(refreshTimer);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
      magneticElements.forEach((el) => {
        el.removeEventListener("mousemove", handleMagneticMove);
        el.removeEventListener("mouseleave", handleMagneticLeave);
      });
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Custom Cursor Dot */}
      <div ref={cursorRef} className="custom-cursor" />

      {/* Deep Space Background – Dark Mode only */}
      {theme === "dark" && <SpaceBg />}

      {/* Light Mode Sun Background */}
      {theme === "light" && <LightBg />}

      {/* Sticky Header Navbar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Layout Content */}
      <main style={{ position: "relative", zIndex: 10 }}>
        {/* Sections */}
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export default App;
