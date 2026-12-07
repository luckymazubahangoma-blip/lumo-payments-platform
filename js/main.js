(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    };
    const openMenu = () => {
      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "Close navigation");
      navigation.classList.add("is-open");
    };

    menuButton.addEventListener("click", () => {
      if (menuButton.getAttribute("aria-expanded") === "true") closeMenu();
      else openMenu();
    });
    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("click", (event) => {
      if (menuButton.getAttribute("aria-expanded") === "true" &&
          !navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButton.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";
  const hasScrollTrigger = hasGSAP && typeof window.ScrollTrigger !== "undefined";

  if (!reduceMotion && hasGSAP && hasScrollTrigger) {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    // Keep touch scrolling native. Smooth the wheel/trackpad experience on desktop.
    if (typeof window.Lenis !== "undefined" &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const lenis = new window.Lenis({
        autoRaf: true,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
        lerp: 0.085
      });
      lenis.on("scroll", ScrollTrigger.update);
      window.lumoLenis = lenis;
    }

    // Hero copy arrives in a calm, deliberate sequence.
    const heroCopy = document.querySelector(".hero-copy");
    if (heroCopy) {
      const heroItems = heroCopy.querySelectorAll(".eyebrow, h1, .hero-description, .hero-actions, .hero-note");
      gsap.fromTo(heroItems,
        { y: 28, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", clearProps: "transform" }
      );
    }

    // Bring the payment stack and floating status chips to life.
    const heroArt = document.querySelector(".hero-art");
    if (heroArt) {
      const cards = heroArt.querySelectorAll(".payment-card");
      const chips = heroArt.querySelectorAll(".float-chip");
      gsap.fromTo(cards,
        { y: 42, x: 18, rotate: 3, autoAlpha: 0 },
        { y: 0, x: 0, rotate: 0, autoAlpha: 1, duration: 1.25, stagger: 0.14, ease: "power3.out", delay: 0.25 }
      );
      gsap.fromTo(chips,
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.18, ease: "power2.out", delay: 0.8 }
      );
      gsap.to(".orbit-one", { rotate: 360, duration: 48, ease: "none", repeat: -1 });
      gsap.to(".orbit-two", { rotate: -360, duration: 62, ease: "none", repeat: -1 });
    }

    // Section reveals are triggered by scroll and reverse naturally when scrolling back.
    gsap.utils.toArray(".reveal").forEach((element) => {
      if (element.closest(".hero-copy")) return;
      gsap.fromTo(element,
        { y: 34, autoAlpha: 0 },
        {
          y: 0, autoAlpha: 1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true }
        }
      );
    });

    // Payment cards enter in a connected stagger rather than all at once.
    gsap.fromTo(".method-card",
      { y: 46, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.13, ease: "power3.out",
        scrollTrigger: { trigger: ".payment-grid", start: "top 82%", once: true }
      }
    );

    // Small, restrained depth movement in the hero artwork as it scrolls away.
    if (heroArt) {
      gsap.to(".payment-stack", {
        y: -34, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.7 }
      });
    }

    window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  } else {
    document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
  }
})();
