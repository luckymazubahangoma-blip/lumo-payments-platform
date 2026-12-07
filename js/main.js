(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  const mobileMenu = window.matchMedia("(max-width: 720px)");

  if (menuButton && navigation) {
    const positionMobileMenu = () => {
      const rect = menuButton.getBoundingClientRect();
      const width = Math.min(320, window.innerWidth - 32);
      const right = Math.max(16, Math.min(window.innerWidth - rect.right, window.innerWidth - width - 16));
      navigation.style.setProperty("--lumo-menu-top", `${Math.round(rect.bottom + 10)}px`);
      navigation.style.setProperty("--lumo-menu-right", `${Math.round(right)}px`);
    };
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    };
    const openMenu = () => {
      if (mobileMenu.matches) positionMobileMenu();
      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "Close navigation");
      navigation.classList.add("is-open");
    };
    menuButton.addEventListener("click", () => menuButton.getAttribute("aria-expanded") === "true" ? closeMenu() : openMenu());
    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("click", (event) => {
      if (menuButton.getAttribute("aria-expanded") === "true" && !navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    window.addEventListener("keydown", (event) => { if (event.key === "Escape") { closeMenu(); menuButton.focus(); } });
    window.addEventListener("resize", () => { if (!mobileMenu.matches) closeMenu(); else if (menuButton.getAttribute("aria-expanded") === "true") positionMobileMenu(); });
    window.addEventListener("scroll", () => { if (menuButton.getAttribute("aria-expanded") === "true") closeMenu(); }, { passive: true });
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  if (!reduceMotion && hasGSAP) {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    if (typeof window.Lenis !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const lenis = new window.Lenis({ autoRaf:true, smoothWheel:true, syncTouch:false, anchors:true, lerp:.085 });
      lenis.on("scroll", ScrollTrigger.update); window.lumoLenis = lenis;
    }
    const heroCopy = document.querySelector(".hero-copy");
    if (heroCopy) gsap.fromTo(heroCopy.querySelectorAll(".eyebrow,h1,.hero-description,.hero-actions,.hero-note"), {y:28,autoAlpha:0}, {y:0,autoAlpha:1,duration:.9,stagger:.12,ease:"power3.out",clearProps:"transform"});
    const heroArt = document.querySelector(".hero-art");
    if (heroArt) {
      gsap.fromTo(heroArt.querySelectorAll(".payment-card"), {y:42,x:18,rotate:3,autoAlpha:0}, {y:0,x:0,rotate:0,autoAlpha:1,duration:1.25,stagger:.14,ease:"power3.out",delay:.25});
      gsap.fromTo(heroArt.querySelectorAll(".float-chip"), {y:16,autoAlpha:0}, {y:0,autoAlpha:1,duration:.8,stagger:.18,ease:"power2.out",delay:.8});
      gsap.to(".orbit-one",{rotate:360,duration:48,ease:"none",repeat:-1}); gsap.to(".orbit-two",{rotate:-360,duration:62,ease:"none",repeat:-1});
    }
    gsap.utils.toArray(".reveal").forEach((el) => { if (el.closest(".hero-copy")) return; gsap.fromTo(el,{y:34,autoAlpha:0},{y:0,autoAlpha:1,duration:.85,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}}); });
    gsap.fromTo(".method-card",{y:46,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,stagger:.13,ease:"power3.out",scrollTrigger:{trigger:".payment-grid",start:"top 82%",once:true}});
    if (heroArt) gsap.to(".payment-stack",{y:-34,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:.7}});
    window.addEventListener("load",()=>ScrollTrigger.refresh(),{once:true});
  } else document.querySelectorAll(".reveal").forEach((item)=>item.classList.add("is-visible"));
})();
