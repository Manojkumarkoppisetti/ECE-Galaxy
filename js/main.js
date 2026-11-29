document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      navToggle.classList.toggle('open');
    });
  }

  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.to('.orb', {
      y: '30px',
      x: '15px',
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    gsap.to('.wave-path', {
      strokeDashoffset: -100,
      duration: 5,
      repeat: -1,
      ease: 'linear'
    });

    gsap.from('.hero-content > *', {
      opacity: 0,
      y: 30,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out'
    });

    const statCards = document.querySelectorAll('.stat-card');
    if (statCards.length > 0) {
      gsap.from(statCards, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.stats-grid',
          start: 'top 85%'
        }
      });
    }

    const counters = document.querySelectorAll('.stat-number');
    counters.forEach((counter) => {
      const targetVal = parseFloat(counter.getAttribute('data-target') || counter.innerText);
      if (!isNaN(targetVal)) {
        let obj = { val: 0 };
        gsap.to(obj, {
          val: targetVal,
          duration: 2,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: counter,
            start: 'top 90%'
          },
          onUpdate: () => {
            counter.innerText = Math.floor(obj.val) + (counter.getAttribute('data-suffix') || '');
          }
        });
      }
    });

    const moduleCards = document.querySelectorAll('.module-card');
    if (moduleCards.length > 0) {
      gsap.from(moduleCards, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.modules-grid',
          start: 'top 85%'
        }
      });
    }

    const formulaCards = document.querySelectorAll('.formula-card');
    if (formulaCards.length > 0) {
      gsap.from(formulaCards, {
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.formula-spotlight',
          start: 'top 85%'
        }
      });
    }
  }
});
