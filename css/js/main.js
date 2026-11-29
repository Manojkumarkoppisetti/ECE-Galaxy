document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Register GSAP ScrollTrigger
  if (typeof gsap !== "undefined") {
    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Staggered Hero Entrance
    gsap.from(".gsap-hero", {
      y: 28,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      clearProps: "transform"
    });

    // Floating Ambient Orbs
    gsap.to(".orb-cyan", {
      x: 35,
      y: 25,
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".orb-blue", {
      x: -35,
      y: -25,
      duration: 7.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Subtle Wave Motion
    gsap.to("#sineWave", {
      x: -14,
      duration: 1.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Scroll-triggered Module Cards
    gsap.from(".gsap-card", {
      scrollTrigger: {
        trigger: ".modules-grid",
        start: "top 82%",
        once: true
      },
      y: 30,
      opacity: 0,
      duration: 0.65,
      stagger: 0.12,
      ease: "power2.out",
      clearProps: "transform"
    });

    // Scroll-triggered Section Headers & Spotlight
    gsap.utils.toArray(".gsap-reveal").forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true
        },
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        clearProps: "transform"
      });
    });

    // Animated Counters
    const statNumbers = document.querySelectorAll(".stat-number[data-target]");
    statNumbers.forEach((stat) => {
      const target = Number(stat.getAttribute("data-target")) || 0;
      const suffix = stat.getAttribute("data-suffix") || "";
      const counter = { val: 0 };

      gsap.to(counter, {
        val: target,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: stat,
          start: "top 88%",
          once: true
        },
        onUpdate: () => {
          stat.textContent = `${Math.round(counter.val)}${suffix}`;
        }
      });
    });
  }
});
