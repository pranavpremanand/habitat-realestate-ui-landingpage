"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowRight, MapPin, Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const phoneNumber = "+919778011255";
const displayPhoneNumber = "+91 97780 11255";
const whatsappUrl =
  "https://wa.me/919778011255?text=Hi%20Habitat%20Kerala%2C%20I%27m%20looking%20for%20a%20home%20in%20Ernakulam.";

const photos = {
  villa:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
  apartment:
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85",
  interior:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
  kochi:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/High_Court_Water_Metro_Terminal_and_Marine_Drive_Skyline_Kochi_2026-09-06.jpg/960px-High_Court_Water_Metro_Terminal_and_Marine_Drive_Skyline_Kochi_2026-09-06.jpg",
  calicut:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Kozhikode_city.jpg/960px-Kozhikode_city.jpg",
  trivandrum:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Thiruvananthapuram_City_Sky.jpg/960px-Thiruvananthapuram_City_Sky.jpg",
  thrissur:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Vadakkunnathan_Temple_Thrissur_BN3Q3984.jpg/960px-Vadakkunnathan_Temple_Thrissur_BN3Q3984.jpg",
  malappuram:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Downhill_Malappuram_%2C_India.jpg/960px-Downhill_Malappuram_%2C_India.jpg",
};

const locationPhotoCredits = [
  {
    place: "Kochi",
    title: "High Court Water Metro Terminal and Marine Drive Skyline Kochi",
    creator: "Galib Tufan",
    source:
      "https://commons.wikimedia.org/wiki/File:High_Court_Water_Metro_Terminal_and_Marine_Drive_Skyline_Kochi_2026-09-06.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    place: "Calicut",
    title: "Kozhikode city",
    creator: "Bryce Edwards",
    source: "https://commons.wikimedia.org/wiki/File:Kozhikode_city.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    place: "Trivandrum",
    title: "Thiruvananthapuram City Sky",
    creator: "Axe DB",
    source:
      "https://commons.wikimedia.org/wiki/File:Thiruvananthapuram_City_Sky.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {
    place: "Thrissur",
    title: "Vadakkunnathan Temple Thrissur",
    creator: "Devilal",
    source:
      "https://commons.wikimedia.org/wiki/File:Vadakkunnathan_Temple_Thrissur_BN3Q3984.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    place: "Malappuram",
    title: "Downhill Malappuram, India",
    creator: "Prof tpms",
    source:
      "https://commons.wikimedia.org/wiki/File:Downhill_Malappuram_,_India.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
];

const heroSequence = {
  directory: "/hero",
  totalFrames: 300,
  prefix: "ezgif-frame-",
  extension: "jpg",
  initialFrame: 1,
};

const heroFramePath = (index: number) =>
  `${heroSequence.directory}/${heroSequence.prefix}${String(index).padStart(3, "0")}.${heroSequence.extension}`;

export default function CinematicExperience() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [heroProgress, setHeroProgress] = useState(0);
  const [heroLoadError, setHeroLoadError] = useState(false);
  const [loaderTitle, setLoaderTitle] = useState("");
  const heroRef = useRef<HTMLElement>(null);
  const stickyHeroRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const menuOpenRef = useRef(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuDrawerRef = useRef<HTMLDivElement>(null);
  const menuTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const openMenu = useCallback(() => {
    if (menuOpenRef.current) return;
    const drawer = menuDrawerRef.current;
    const button = menuButtonRef.current;
    if (!drawer || !button) return;

    menuOpenRef.current = true;
    setMenuOpen(true);
    lenisRef.current?.stop();
    menuTimelineRef.current?.kill();

    const links = drawer.querySelectorAll("[data-drawer-link]");
    window.requestAnimationFrame(() => {
      if (menuOpenRef.current) {
        drawer
          .querySelector<HTMLAnchorElement>("[data-drawer-link]")
          ?.focus({ preventScroll: true });
      }
    });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(drawer, { clipPath: "circle(160% at 100% 0%)" });
      gsap.set(links, { autoAlpha: 1, y: 0 });
      gsap.set(button, { scale: 1, rotation: 0 });
      return;
    }

    menuTimelineRef.current = gsap
      .timeline()
      .fromTo(
        drawer,
        { clipPath: "circle(0% at 100% 0%)" },
        {
          clipPath: "circle(160% at 100% 0%)",
          duration: 3,
          ease: "elastic.out(1, 0.72)",
        },
      )
      .fromTo(
        links,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          ease: "power3.out",
          stagger: 0.07,
        },
        0.15,
      )
      .fromTo(
        button,
        { scale: 0.78, rotation: -16 },
        { scale: 1, rotation: 0, duration: 0.55, ease: "back.out(2.2)" },
        0,
      );
  }, []);

  const closeMenu = useCallback(() => {
    if (!menuOpenRef.current) return;
    menuOpenRef.current = false;

    lenisRef.current?.start();
    menuTimelineRef.current?.kill();

    const drawer = menuDrawerRef.current;
    const button = menuButtonRef.current;
    if (!drawer || !button) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(drawer, { clipPath: "circle(0% at 100% 0%)" });
      gsap.set(button, { scale: 1, rotation: 0 });
      setMenuOpen(false);
      button.focus({ preventScroll: true });
      return;
    }

    menuTimelineRef.current = gsap
      .timeline()
      .to(drawer, {
        clipPath: "circle(0% at 100% 0%)",
        duration: 0.5,
        ease: "power3.in",
      })
      .to(
        button,
        { scale: 0.82, rotation: 14, duration: 0.18, ease: "power2.in" },
        0,
      )
      .to(
        button,
        { scale: 1, rotation: 0, duration: 0.36, ease: "back.out(2.2)" },
        0.14,
      )
      .call(() => {
        setMenuOpen(false);
        button.focus({ preventScroll: true });
      });
  }, []);

  const toggleMenu = useCallback(() => {
    if (menuOpenRef.current) closeMenu();
    else openMenu();
  }, [closeMenu, openMenu]);

  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    const stickyHero = stickyHeroRef.current;
    const track = trackRef.current;
    if (!canvas || !hero || !stickyHero || !track) return;
    const heroSection = stickyHero;

    let lenis: Lenis | undefined;
    let lenisTicker: ((time: number) => void) | undefined;
    if (!reduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
        touchMultiplier: 1,
        anchors: true,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      lenisTicker = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(lenisTicker);
      gsap.ticker.lagSmoothing(0);
    }

    const onScroll = () =>
      setScrolled(window.scrollY > window.innerHeight * 0.75);
    window.addEventListener("scroll", onScroll, { passive: true });

    const context = canvas.getContext("2d", { alpha: false });
    const loadedFrames = new Map<number, HTMLImageElement>();
    let currentFrame = 0;
    let renderQueued = false;

    const resizeCanvas = () => {
      if (!context) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = heroSection.clientWidth;
      const height = heroSection.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(currentFrame);
    };

    const drawFrame = (frameIndex: number) => {
      if (!context) return;
      currentFrame = frameIndex;
      if (renderQueued) return;
      renderQueued = true;
      requestAnimationFrame(() => {
        renderQueued = false;
        const actualFrame = Math.min(
          heroSequence.totalFrames,
          Math.max(
            heroSequence.initialFrame,
            frameIndex + heroSequence.initialFrame,
          ),
        );
        let image = loadedFrames.get(actualFrame);
        if (!image) {
          for (
            let distance = 1;
            distance < heroSequence.totalFrames;
            distance++
          ) {
            image =
              loadedFrames.get(actualFrame - distance) ||
              loadedFrames.get(actualFrame + distance);
            if (image) break;
          }
        }
        if (!image) return;

        const width = heroSection.clientWidth;
        const height = heroSection.clientHeight;
        const scale = Math.max(
          width / image.naturalWidth,
          height / image.naturalHeight,
        );
        const drawWidth = image.naturalWidth * scale;
        const drawHeight = image.naturalHeight * scale;
        const x = (width - drawWidth) / 2;
        const y = (height - drawHeight) / 2;
        context.fillStyle = "#2d3029";
        context.fillRect(0, 0, width, height);
        context.drawImage(image, x, y, drawWidth, drawHeight);
      });
    };

    const loadFrame = async (frameIndex: number) => {
      const cachedFrame = loadedFrames.get(frameIndex);
      if (cachedFrame) return cachedFrame;
      const image = new window.Image();
      image.decoding = "async";
      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () =>
          reject(new Error(`Failed to load hero frame ${frameIndex}.`));
        image.src = heroFramePath(frameIndex);
      });
      await image.decode();
      if (image.naturalWidth === 0) {
        throw new Error(`Hero frame ${frameIndex} could not be decoded.`);
      }
      loadedFrames.set(frameIndex, image);
      return image;
    };

    const initSequence = async () => {
      await loadFrame(heroSequence.initialFrame);
      if (cancelled) return;
      setHeroProgress(
        Math.round((loadedFrames.size / heroSequence.totalFrames) * 100),
      );
      drawFrame(0);
      resizeCanvas();
      if (reduced) {
        ScrollTrigger.refresh();
        setHeroProgress(100);
        setHeroReady(true);
        return;
      }

      const heroTrigger = ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: () => `+=${window.innerHeight * 3}`,
        scrub: 0.35,
        onUpdate: (self) => {
          const frameIndex = Math.round(
            self.progress * (heroSequence.totalFrames - 1),
          );
          drawFrame(frameIndex);
        },
      });

      const heroTitle = hero.querySelector("[data-hero-title]");
      const heroSupport = hero.querySelector("[data-hero-support]");
      gsap
        .timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: () => `+=${window.innerHeight * 3}`,
            scrub: 0.35,
          },
        })
        .to(heroTitle, { opacity: 0, y: -28, duration: 0.18 }, 0.12)
        .to(heroSupport, { opacity: 0, y: -16, duration: 0.12 }, 0.12)
        .fromTo(
          "[data-message='one']",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.12 },
          0.15,
        )
        .to(
          "[data-message='one']",
          { opacity: 0, y: -20, duration: 0.12 },
          0.38,
        )
        .fromTo(
          "[data-message='two']",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.12 },
          0.4,
        )
        .to(
          "[data-message='two']",
          { opacity: 0, y: -20, duration: 0.12 },
          0.67,
        )
        .fromTo(
          "[data-message='three']",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.12 },
          0.7,
        )
        .to(
          "[data-message='three']",
          { opacity: 0, y: -20, duration: 0.12 },
          0.88,
        )
        .fromTo(
          "[data-message='final']",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.12 },
          0.9,
        );

      void heroTrigger;
      for (let start = 1; start <= heroSequence.totalFrames; start += 12) {
        const batch: Promise<unknown>[] = [];
        for (
          let index = start;
          index < Math.min(start + 12, heroSequence.totalFrames + 1);
          index++
        ) {
          batch.push(loadFrame(index));
        }
        await Promise.all(batch);
        if (cancelled) return;
        setHeroProgress(
          Math.round((loadedFrames.size / heroSequence.totalFrames) * 100),
        );
        if (document.visibilityState === "hidden") {
          await new Promise<void>((resolve) =>
            document.addEventListener("visibilitychange", () => resolve(), {
              once: true,
            }),
          );
        }
      }
      if (cancelled) return;
      ScrollTrigger.refresh();
      setHeroReady(true);
    };

    void initSequence().catch((error: unknown) => {
      if (cancelled) return;
      console.error("Unable to load the hero sequence.", error);
      setHeroLoadError(true);
    });

    const horizontalSection = track.parentElement;
    const getHorizontalMove = () => track.scrollWidth - window.innerWidth;
    let horizontalTrigger: ScrollTrigger | undefined;
    let horizontalAnimation: gsap.core.Tween | undefined;
    if (horizontalSection && window.innerWidth >= 768 && !reduced) {
      horizontalAnimation = gsap.to(track, {
        x: () => -getHorizontalMove(),
        ease: "none",
        duration: 1,
      });
      horizontalTrigger = ScrollTrigger.create({
        trigger: horizontalSection,
        start: "top top",
        end: () => `+=${getHorizontalMove()}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        animation: horizontalAnimation,
        scrub: 0.35,
      });
    }

    if (!reduced) {
      const panels = Array.from(
        track.querySelectorAll<HTMLElement>("[data-horizontal-panel]"),
      );
      panels.forEach((panel, index) => {
        const revealTargets = Array.from(panel.children).filter(
          (child): child is HTMLElement => child instanceof HTMLElement,
        );
        if (revealTargets.length === 0) return;

        const scrollTrigger = horizontalAnimation
          ? index === 0
            ? {
                trigger: horizontalSection ?? panel,
                start: "top 82%",
                toggleActions: "play none none reverse",
              }
            : {
                trigger: panel,
                containerAnimation: horizontalAnimation,
                start: "left 85%",
                end: "left 50%",
                toggleActions: "play none none reverse",
              }
          : {
              trigger: panel,
              start: "top 82%",
              toggleActions: "play none none reverse",
            };

        gsap.fromTo(
          revealTargets,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger,
          },
        );
      });

      const finalCtaReveal = document.querySelector<HTMLElement>(
        "[data-scroll-reveal]",
      );
      if (finalCtaReveal) {
        gsap.fromTo(
          finalCtaReveal,
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: finalCtaReveal,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }
    }

    const onHorizontalAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const eventTarget = event.target;
      if (!(eventTarget instanceof Element)) return;
      const anchor = eventTarget.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target || anchor.hasAttribute("download")) return;

      const anchorUrl = new URL(anchor.href);
      if (
        anchorUrl.origin !== window.location.origin ||
        anchorUrl.pathname !== window.location.pathname ||
        anchorUrl.search !== window.location.search ||
        !anchorUrl.hash
      ) {
        return;
      }

      const target = document.getElementById(anchorUrl.hash.slice(1));
      const trigger = horizontalTrigger;
      if (!target || !track.contains(target) || !trigger || !lenis) return;

      const maxMove = getHorizontalMove();
      if (maxMove <= 0) return;

      const targetX =
        target.getBoundingClientRect().left -
        track.getBoundingClientRect().left;
      const progress = gsap.utils.clamp(0, 1, targetX / maxMove);
      const scrollY = trigger.start + progress * (trigger.end - trigger.start);

      event.preventDefault();
      event.stopPropagation();
      if (window.location.hash !== anchorUrl.hash) {
        window.history.pushState(window.history.state, "", anchorUrl.hash);
      }
      lenis.scrollTo(scrollY);
    };
    document.addEventListener("click", onHorizontalAnchorClick);

    const onLoaded = () => {
      resizeCanvas();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onLoaded);

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onLoaded);
      document.removeEventListener("click", onHorizontalAnchorClick);
      if (horizontalTrigger) horizontalTrigger.kill();
      if (lenis) {
        lenis.off("scroll", ScrollTrigger.update);
        if (lenisTicker) gsap.ticker.remove(lenisTicker);
        lenis.destroy();
      }
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      gsap.killTweensOf(track);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!track || !canHover || reducedMotion) return;

    const cleanups: (() => void)[] = [];
    track
      .querySelectorAll<HTMLElement>("[data-interactive-image]")
      .forEach((card) => {
        const image = card.querySelector<HTMLImageElement>("img");
        if (!image) return;

        const moveX = gsap.quickTo(image, "x", {
          duration: 0.55,
          ease: "power3.out",
        });
        const moveY = gsap.quickTo(image, "y", {
          duration: 0.55,
          ease: "power3.out",
        });
        const rotateX = gsap.quickTo(image, "rotationX", {
          duration: 0.55,
          ease: "power3.out",
        });
        const rotateY = gsap.quickTo(image, "rotationY", {
          duration: 0.55,
          ease: "power3.out",
        });
        const scaleX = gsap.quickTo(image, "scaleX", {
          duration: 0.65,
          ease: "power3.out",
        });
        const scaleY = gsap.quickTo(image, "scaleY", {
          duration: 0.65,
          ease: "power3.out",
        });

        const onPointerEnter = () => {
          card.classList.add("is-hovered");
          scaleX(1.08);
          scaleY(1.08);
        };
        const onPointerMove = (event: PointerEvent) => {
          const bounds = card.getBoundingClientRect();
          if (!bounds.width || !bounds.height) return;

          const x = gsap.utils.clamp(
            0,
            1,
            (event.clientX - bounds.left) / bounds.width,
          );
          const y = gsap.utils.clamp(
            0,
            1,
            (event.clientY - bounds.top) / bounds.height,
          );
          card.style.setProperty("--image-pointer-x", `${x * 100}%`);
          card.style.setProperty("--image-pointer-y", `${y * 100}%`);
          moveX((x - 0.5) * 16);
          moveY((y - 0.5) * 16);
          rotateX((0.5 - y) * 5);
          rotateY((x - 0.5) * 5);
        };
        const onPointerLeave = () => {
          card.classList.remove("is-hovered");
          moveX(0);
          moveY(0);
          rotateX(0);
          rotateY(0);
          scaleX(1);
          scaleY(1);
        };

        card.addEventListener("pointerenter", onPointerEnter);
        card.addEventListener("pointermove", onPointerMove);
        card.addEventListener("pointerleave", onPointerLeave);
        cleanups.push(() => {
          card.removeEventListener("pointerenter", onPointerEnter);
          card.removeEventListener("pointermove", onPointerMove);
          card.removeEventListener("pointerleave", onPointerLeave);
          card.classList.remove("is-hovered");
          card.style.removeProperty("--image-pointer-x");
          card.style.removeProperty("--image-pointer-y");
          gsap.killTweensOf(image);
          gsap.set(image, { clearProps: "transform" });
        });
      });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  useEffect(() => {
    if (heroReady) return;
    const rootOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = rootOverflow;
      document.body.style.overflow = bodyOverflow;
    };
  }, [heroReady]);

  useEffect(() => {
    if (heroReady || heroLoadError) return;

    const title = "A better way home\nstarts here.";
    let characterIndex = 0;
    let timeoutId: number;
    const typeNextCharacter = () => {
      characterIndex += 1;
      setLoaderTitle(title.slice(0, characterIndex));
      if (characterIndex < title.length) {
        timeoutId = window.setTimeout(typeNextCharacter, 42);
      }
    };

    timeoutId = window.setTimeout(typeNextCharacter, 180);
    return () => window.clearTimeout(timeoutId);
  }, [heroReady, heroLoadError]);

  useEffect(() => {
    if (!menuOpen) return;
    const drawer = menuDrawerRef.current;
    if (!drawer) return;

    const rootOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = drawer.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.style.overflow = rootOverflow;
      document.body.style.overflow = bodyOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      {!heroReady && (
        <div
          aria-labelledby="hero-loader-title"
          className="fixed inset-0 z-[100] flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#191B17] px-6 text-[#F7F6F2] md:px-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-[#9A8665]/15 blur-[120px]"
          />
          <div className="relative w-full max-w-[720px]">
            <div className="mt-20 md:mt-28">
              {heroLoadError && (
                <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-white/60">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B49A70]" />
                  Unable to load your experience
                </p>
              )}
              <h1
                id="hero-loader-title"
                aria-label={
                  heroLoadError
                    ? "We’re having trouble loading the home tour."
                    : "Preparing your experience"
                }
                aria-live="off"
                className="mt-6 max-w-[650px] whitespace-pre-line text-[clamp(42px,8vw,82px)] font-medium leading-[0.98] tracking-[-0.05em]"
              >
                {heroLoadError
                  ? "We’re having trouble loading the home tour."
                  : loaderTitle}
                {!heroLoadError && (
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block h-[0.85em] w-[2px] translate-y-[0.06em] animate-pulse bg-[#B49A70]"
                  />
                )}
              </h1>
            </div>
            <div className="mt-16">
              <div
                aria-label="Hero frames loaded"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={heroProgress}
                className="h-[2px] overflow-hidden bg-white/15"
                role="progressbar"
              >
                <div
                  className="h-full bg-[#B49A70] transition-[width] duration-300 ease-out"
                  style={{ width: `${heroProgress}%` }}
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.18em]">
                <span className="text-white/60">
                  {heroLoadError
                    ? "The home tour could not be loaded."
                    : "Loading the home tour"}
                </span>
                {!heroLoadError && <span>{heroProgress}%</span>}
              </div>
              {heroLoadError ? (
                <div className="mt-8">
                  <p className="text-[13px] text-white/65">
                    Check your connection, then try again.
                  </p>
                  <button
                    onClick={() => window.location.reload()}
                    className="button-hover button-hover--on-dark mt-5 border border-white/40 px-5 py-3 text-[10px] uppercase tracking-[0.16em]"
                  >
                    Try again
                  </button>
                </div>
              ) : (
                <p className="sr-only" aria-live="polite">
                  Loading hero frames: {heroProgress}% complete.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
      <main
        aria-hidden={!heroReady}
        inert={!heroReady}
        className={`transition-opacity duration-500 ${
          heroReady ? "opacity-100" : "pointer-events-none opacity-100"
        }`}
      >
        <nav
          className={`fixed inset-x-0 top-0 z-[80] h-[76px] border-b transition-colors duration-300 ${
            menuOpen
              ? "border-transparent bg-transparent text-white"
              : "border-white/20 bg-black/10 text-white"
          }`}
        >
          <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-5 md:px-10">
            <a
              href="#top"
              tabIndex={menuOpen ? -1 : undefined}
              className={`text-[17px] font-semibold tracking-[0.12em] transition-opacity ${
                menuOpen ? "pointer-events-none opacity-0" : ""
              }`}
            >
              HABITAT
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={toggleMenu}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-controls="site-menu"
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              className="button-hover button-hover--icon grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        <div
          ref={menuDrawerRef}
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-title"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          style={{ clipPath: "circle(0% at 100% 0%)" }}
          className={`fixed inset-0 z-[70] overflow-y-auto bg-[#191B17] text-[#F7F6F2] ${
            menuOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="mx-auto flex min-h-full w-full max-w-[1600px] flex-col px-6 py-6 md:px-10 md:py-8">
            <nav
              aria-label="Main navigation"
              className="flex flex-1 items-center py-9"
            >
              <div className="flex w-full max-w-4xl flex-col gap-3">
                {[
                  ["Home", "#top"],
                  ["Properties", "#properties"],
                  ["Apartments", "#living"],
                  ["Villas", "#living"],
                  ["About Us", "#about"],
                  ["Contact", "#contact"],
                ].map(([label, href], index) => (
                  <a
                    key={label}
                    data-drawer-link=""
                    href={href}
                    onClick={closeMenu}
                    className="group flex items-center justify-between border-b border-white/15 py-2 text-[clamp(2rem,7vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.045em] transition-colors hover:text-[#C7B79A]"
                  >
                    <span className="flex items-center gap-5">
                      <span className="w-6 text-right text-[10px] font-normal tracking-[0.12em] text-white/45 md:text-xs">
                        0{index + 1}
                      </span>
                      {label}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-6 w-6 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:h-8 md:w-8"
                    />
                  </a>
                ))}
              </div>
            </nav>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-[10px] uppercase tracking-[0.18em]">
              <span className="text-white/55">A more personal way home.</span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                data-drawer-link=""
                className="button-hover button-hover--on-dark inline-flex items-center gap-3 px-3 py-2"
              >
                Speak with us <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <section
          ref={heroRef}
          id="top"
          className="relative h-[400svh] bg-[#2d3029] text-white"
        >
          <div
            ref={stickyHeroRef}
            className="sticky top-0 h-[110svh] lg:h-[100svh] overflow-hidden"
          >
            <canvas
              ref={canvasRef}
              className="absolute inset-0 h-full w-full"
              role="img"
              aria-label="Cinematic view of a contemporary Kerala residence"
            />
            <div className="absolute inset-0 bg-black/25" />
            <div className="relative z-10 flex h-full max-w-[1600px] flex-col justify-center px-6 md:px-10 lg:px-[7vw]">
              <div data-hero-title>
                <h1 className="max-w-[790px] text-[52px] font-medium leading-[0.98] tracking-[-0.04em] md:text-[78px] lg:text-[96px]">
                  Find a place
                  <br />
                  to truly belong.
                </h1>
              </div>
              <div data-hero-support className="mt-8 max-w-[480px]">
                <p className="text-base leading-7 text-white/90 md:text-[17px]">
                  Local guidance for finding apartments and villas around
                  Vyttila and Ernakulam.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#properties"
                    className="button-hover button-hover--on-dark bg-white px-6 py-4 text-[11px] font-medium uppercase tracking-[0.16em] text-[#22241F]"
                  >
                    Explore Properties
                  </a>
                  <a
                    href="#about"
                    className="button-hover button-hover--on-dark border border-white/60 px-6 py-4 text-[11px] uppercase tracking-[0.16em]"
                  >
                    About Habitat
                  </a>
                </div>
              </div>
              {[
                ["one", "LOCAL KNOWLEDGE. A MORE PERSONAL SEARCH."],
                ["two", "Find a home around Vyttila and Ernakulam."],
                ["three", "Apartments and villas, chosen around your needs."],
                ["final", "Your next chapter starts here."],
              ].map(([key, text]) => (
                <p
                  key={key}
                  data-message={key}
                  className="pointer-events-none absolute left-6 top-[46%] max-w-[700px] -translate-y-1/2 text-[38px] font-medium leading-[1.02] tracking-[-0.03em] opacity-0 md:left-[7vw] md:text-[68px]"
                >
                  {text}
                </p>
              ))}
            </div>
            <div className="absolute bottom-7 right-6 z-10 flex items-center gap-3 md:right-10">
              <span className="text-[9px] uppercase tracking-[0.22em]">
                Scroll to explore
              </span>
              <span className="flex h-10 w-7 justify-center rounded-full border border-white/60">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white animate-bounce" />
              </span>
            </div>
            <span className="absolute bottom-8 left-6 z-10 hidden text-[14px] uppercase tracking-[0.22em] md:left-10 md:block">
              Vyttila, Ernakulam
            </span>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#F7F6F2] md:h-[100svh]">
          <div ref={trackRef} className="md:flex md:h-[100svh] md:w-max">
            <FeaturedProperties />
            <LivingKinds />
            <Locations />
            <WhyChooseUs />
            <AboutAgency />
            <LocalGuidance />
          </div>
        </section>

        <FinalCTA />

        <Footer />
        <div className="fixed right-5 bottom-5 z-40">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with Habitat on WhatsApp"
            title="Chat with Habitat on WhatsApp"
            className="w-fit button-hover button-hover--whatsapp animate-bounce flex items-center gap-3 rounded-full bg-[#25D366] p-3 text-white shadow-lg hover:animate-none sm:right-7 sm:bottom-7"
          >
            <FaWhatsapp aria-hidden="true" size={50} />
          </a>
        </div>
      </main>
    </>
  );
}

function Panel({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      data-horizontal-panel=""
      className={`relative w-full border-r border-[#E4E1D9] bg-[#F7F6F2] md:h-[100svh] md:w-[100vw] md:flex-none ${className}`}
    >
      {children}
    </section>
  );
}

function FeaturedProperties() {
  const homeTypes = [
    {
      title: "Apartments in Ernakulam",
      location: "Vyttila and nearby neighbourhoods",
      type: "A home that fits your routine",
      description:
        "Share your preferred area, budget and move-in plans to start a focused apartment search.",
      image: photos.apartment,
      alt: "Apartment interior illustrating apartment options",
    },
    {
      title: "Villas around Kochi",
      location: "Ernakulam",
      type: "Room for what matters",
      description:
        "Tell us what you need from a home, and let’s talk through villa options in the area.",
      image: photos.villa,
      alt: "Contemporary villa exterior illustrating villa options",
    },
  ];
  return (
    <Panel id="properties">
      <div className="grid h-full px-6 py-24 md:grid-cols-[0.75fr_1.25fr] md:px-10 md:py-28 lg:px-[6vw]">
        <div className="flex flex-col justify-between md:pr-10">
          <div>
            <p className="mb-5 text-[14px] uppercase tracking-[0.24em] text-[#77776F]">
              01 / Find Your Home
            </p>
            <h2 className="max-w-[520px] text-[44px] font-medium leading-[1.02] tracking-[-0.04em] md:text-[58px] lg:text-[68px]">
              A home that feels right for you.
            </h2>
          </div>
          <div className="mt-8 md:mt-0 md:max-w-[380px]">
            <p className="text-base leading-7 text-[#77776F]">
              Based in Vyttila, we help you explore apartments and villas in
              Ernakulam with your priorities in mind.
            </p>
            <a
              href="#contact"
              className="button-hover mt-8 inline-flex items-center gap-3 border-b border-[#22241F] px-3 py-2 text-[11px] uppercase tracking-[0.16em]"
            >
              Talk about your search <ArrowRight size={15} />
            </a>
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:mt-0 md:grid-cols-[1.15fr_0.85fr]">
          {homeTypes.map((homeType, index) => (
            <article
              key={homeType.title}
              className={index === 1 ? "md:mt-12" : ""}
            >
              <div
                data-interactive-image=""
                className="relative h-[42vh] overflow-hidden md:h-[58vh]"
              >
                <Image
                  src={homeType.image}
                  alt={homeType.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="border-b border-[#E4E1D9] py-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[14px] uppercase tracking-[0.16em] text-[#77776F]">
                      {homeType.type}
                    </p>
                    <h3 className="mt-2 text-[22px]">{homeType.title}</h3>
                  </div>
                  <a
                    href="#contact"
                    className="button-hover mt-1 px-2 py-1 text-[14px] uppercase tracking-[0.12em]"
                  >
                    Enquire
                  </a>
                </div>
                <p className="mt-3 text-[14px] text-[#77776F]">
                  {homeType.location} · {homeType.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function LivingKinds() {
  return (
    <Panel id="living" className="grid md:grid-cols-2">
      <article
        data-interactive-image=""
        className="relative min-h-[72svh] overflow-hidden md:min-h-0"
      >
        <Image
          src={photos.villa}
          alt="Contemporary Kerala villa with tropical landscaping"
          fill
          priority
          sizes="50vw"
          className="object-cover brightness-[0.6]"
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 z-10 max-w-[520px] p-7 text-white md:p-[4vw]">
          <p className="text-[14px] uppercase tracking-[0.22em]">
            Villas | Ernakulam
          </p>
          <h2 className="mt-5 text-[42px] font-medium leading-[1] tracking-[-0.03em] md:text-[58px]">
            Space for the way you want to live.
          </h2>
          <p className="mt-5 max-w-[420px] text-base leading-7 text-white/85">
            Share your preferred neighbourhood, budget and must-haves to start
            exploring villa options around Kochi.
          </p>
          <a
            href="#contact"
            className="button-hover button-hover--on-dark mt-7 inline-flex border-b border-white px-3 py-2 text-[11px] uppercase tracking-[0.16em]"
          >
            Ask about villas
          </a>
        </div>
      </article>
      <article
        data-interactive-image=""
        className="relative min-h-[72svh] overflow-hidden md:min-h-0"
      >
        <Image
          src={photos.apartment}
          alt="Premium apartment building"
          fill
          sizes="50vw"
          className="object-cover brightness-[0.6]"
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 z-10 max-w-[520px] p-7 text-white md:p-[4vw]">
          <p className="text-[14px] uppercase tracking-[0.22em]">
            Apartments | Ernakulam
          </p>
          <h2 className="mt-5 text-[42px] font-medium leading-[1] tracking-[-0.03em] md:text-[58px]">
            A home that works with your everyday.
          </h2>
          <p className="mt-5 max-w-[420px] text-base leading-7 text-white/85">
            Tell us what matters most in an apartment and where you would like
            to live. We’ll help you focus your search.
          </p>
          <a
            href="#contact"
            className="button-hover button-hover--on-dark mt-7 inline-flex border-b border-white px-3 py-2 text-[11px] uppercase tracking-[0.16em]"
          >
            Ask about apartments
          </a>
        </div>
      </article>
    </Panel>
  );
}

function Locations() {
  const locations = [
    {
      name: "Kochi",
      image: photos.kochi,
      alt: "Kochi skyline in Kerala",
    },
    {
      name: "Calicut",
      image: photos.calicut,
      alt: "Kozhikode city, also known as Calicut",
    },
    {
      name: "Trivandrum",
      image: photos.trivandrum,
      alt: "Thiruvananthapuram city skyline",
    },
    {
      name: "Thrissur",
      image: photos.thrissur,
      alt: "Vadakkunnathan Temple in Thrissur",
    },
    {
      name: "Malappuram",
      image: photos.malappuram,
      alt: "Downhill town in Malappuram",
    },
  ];
  return (
    <Panel>
      <div className="flex h-full flex-col px-6 py-24 md:px-10 md:py-28 lg:px-[6vw]">
        <div>
          <p className="text-[14px] uppercase tracking-[0.24em] text-[#77776F]">
            03 / Locations
          </p>
          <h2 className="mt-5 text-[44px] font-medium leading-[1] tracking-[-0.04em] md:text-[68px]">
            Start close to home. Explore Kerala.
          </h2>
          <p className="mt-5 max-w-[650px] text-[15px] leading-7 text-[#77776F]">
            Habitat is based in Vyttila, Ernakulam. Tell us which area you have
            in mind and we’ll help you take the next step.
          </p>
        </div>
        <div className="mt-10 grid flex-1 gap-3 md:mt-12 md:grid-cols-5">
          {locations.map(({ name, image, alt }, index) => (
            <article
              key={name}
              data-interactive-image=""
              className="relative min-h-[280px] overflow-hidden md:min-h-0"
            >
              <Image
                src={image}
                alt={alt}
                fill
                sizes="20vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-5 text-white">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.18em]">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 text-[26px]">{name}</h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function WhyChooseUs() {
  const items = [
    "Based in Vyttila, Ernakulam",
    "Neighbourhood-first conversations",
    "Clear guidance without the guesswork",
    "Options shaped around your priorities",
    "A personal point of contact",
  ];
  return (
    <Panel>
      <div className="grid h-full md:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-between px-6 py-24 md:px-10 md:py-28 lg:px-[6vw]">
          <div>
            <p className="text-[14px] uppercase tracking-[0.24em] text-[#77776F]">
              04 / A More Considered Search
            </p>
            <h2 className="mt-6 max-w-[720px] text-[44px] font-medium leading-[1.02] tracking-[-0.04em] md:text-[58px] lg:text-[68px]">
              Local guidance for a decision that matters.
            </h2>
          </div>
          <div className="mt-12 divide-y divide-[#E4E1D9] border-y border-[#E4E1D9] md:mt-10">
            {items.map((item, index) => (
              <div key={item} className="flex items-center gap-5 py-4">
                <span className="text-[14px] text-[#77776F]">0{index + 1}</span>
                <p className="text-base">{item}</p>
              </div>
            ))}
          </div>
        </div>
        <div
          data-interactive-image=""
          className="relative min-h-[55svh] overflow-hidden md:min-h-0"
        >
          <Image
            src={photos.interior}
            alt="Refined interior with natural materials"
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>
      </div>
    </Panel>
  );
}

function AboutAgency() {
  return (
    <Panel id="about">
      <div className="grid h-full md:grid-cols-[0.95fr_1.05fr]">
        <div
          data-interactive-image=""
          className="relative min-h-[55svh] overflow-hidden md:min-h-0"
        >
          <Image
            src={photos.villa}
            alt="Architecture set within tropical greenery"
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-20 md:px-[5vw]">
          <p className="text-[14px] uppercase tracking-[0.24em] text-[#77776F]">
            05 / About the Agency
          </p>
          <h2 className="mt-6 max-w-[650px] text-[44px] font-medium leading-[1.02] tracking-[-0.04em] md:text-[62px]">
            More than finding a property. Finding the right place.
          </h2>
          <p className="mt-7 max-w-[560px] text-[16px] leading-8 text-[#77776F]">
            Habitat is based in Vyttila, Ernakulam. We help people explore
            apartments and villas with a clear conversation about their
            preferred area, budget and everyday needs.
          </p>
          <a
            href="#contact"
            className="button-hover mt-8 flex w-fit items-center gap-3 border-b border-[#22241F] px-3 py-2 text-[11px] uppercase tracking-[0.16em]"
          >
            Talk to Habitat <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </Panel>
  );
}

function LocalGuidance() {
  return (
    <Panel>
      <div className="flex h-full flex-col justify-between px-6 py-24 md:px-10 md:py-28 lg:px-[8vw]">
        <p className="text-[14px] uppercase tracking-[0.24em] text-[#77776F]">
          06 / A Personal Approach
        </p>
        <div>
          <h2 className="max-w-[1100px] text-[48px] font-light leading-[1.04] tracking-[-0.04em] md:text-[74px] lg:text-[86px]">
            Your home search deserves a thoughtful first conversation.
          </h2>
          <p className="mt-6 max-w-[640px] text-[16px] leading-8 text-[#77776F]">
            Tell us where you want to live, what kind of home you need and what
            matters most. We’re here to help you work out the next step.
          </p>
        </div>
        <div className="flex items-end justify-between border-t border-[#E4E1D9] pt-6">
          <div>
            <p className="text-[14px] uppercase tracking-[0.16em]">
              Vyttila · Ernakulam · Kerala
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="button-hover inline-flex items-center gap-3 border-b border-[#22241F] px-3 py-2 text-[11px] uppercase tracking-[0.16em]"
          >
            Start a conversation <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </Panel>
  );
}

function FinalCTA() {
  return (
    <Panel id="contact" className="text-white">
      <Image
        src={photos.apartment}
        alt="Modern premium residential address"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div
        data-scroll-reveal=""
        className="relative z-10 flex h-full flex-col justify-end px-6 py-20 md:px-[7vw] md:py-[8vh]"
      >
        <p className="text-[14px] uppercase tracking-[0.24em]">
          Based in Vyttila, Ernakulam
        </p>
        <h2 className="mt-6 max-w-[850px] text-[52px] font-medium leading-[0.98] tracking-[-0.04em] md:text-[82px]">
          Looking for a home in Ernakulam?
        </h2>
        <p className="mt-7 text-[16px] text-white/85">
          Tell us what you’re looking for. We’ll help you take the next step.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="button-hover button-hover--on-dark bg-white px-7 py-4 text-[11px] uppercase tracking-[0.16em] text-[#22241F]"
          >
            Chat on WhatsApp
          </a>
          <a
            href="#properties"
            className="button-hover button-hover--on-dark border border-white/70 px-7 py-4 text-[11px] uppercase tracking-[0.16em]"
          >
            Explore Properties
          </a>
        </div>
      </div>
    </Panel>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#E4E1D9] bg-[#EFEEE8] px-6 py-14 md:px-10 lg:px-[6vw]">
      <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-[1.4fr_0.6fr_0.6fr_0.8fr]">
        <div>
          <p className="text-[17px] font-semibold tracking-[0.12em]">HABITAT</p>
          <p className="mt-5 max-w-[340px] text-[14px] leading-7 text-[#77776F]">
            Local real-estate guidance for finding apartments and villas in
            Vyttila and Ernakulam.
          </p>
        </div>
        <div>
          <p className="text-[14px] uppercase tracking-[0.18em] text-[#77776F]">
            Explore
          </p>
          <div className="mt-5 flex flex-col gap-3 text-[14px]">
            <a href="#properties">Properties</a>
            <a href="#living">Apartments</a>
            <a href="#living">Villas</a>
          </div>
        </div>
        <div>
          <p className="text-[14px] uppercase tracking-[0.18em] text-[#77776F]">
            Locations
          </p>
          <div className="mt-5 flex flex-col gap-3 text-[14px]">
            <span>Vyttila</span>
            <span>Ernakulam</span>
            <span>Kerala</span>
          </div>
        </div>
        <div>
          <p className="text-[14px] uppercase tracking-[0.18em] text-[#77776F]">
            Contact
          </p>
          <div className="mt-5 flex flex-col gap-3 text-[14px]">
            <span>Vyttila, Ernakulam</span>
            <a href={`tel:${phoneNumber}`} className="w-fit">
              {displayPhoneNumber}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-fit"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-[1600px] items-center justify-between border-t border-[#D9D5CB] pt-6 text-[14px] uppercase tracking-[0.12em] text-[#77776F]">
        <span>© 2026 Habitat</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
