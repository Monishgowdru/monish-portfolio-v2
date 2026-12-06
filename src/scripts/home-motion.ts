import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function animateHome() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const hero = document.querySelector<HTMLElement>('.home-hero');
    if (hero && scrollY < 40) {
      const entrance = gsap.timeline({ defaults: { ease: 'power4.out', clearProps: 'transform,opacity' } });
      entrance.from(hero.querySelectorAll('.hero-mask > *'), { yPercent: 104, opacity: .6, duration: .82, stagger: .12 }, 0);
      entrance.from(hero.querySelectorAll('[data-entrance]:not(.hero-mask > *)'), { y: 18, opacity: .4, duration: .55, stagger: .13 }, .14);
      const stage = hero.querySelector('.sculpture');
      if (stage) {
        gsap.to(stage, {
          y: 45, ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .45 },
        });
      }
    }

    const sections = document.querySelectorAll('.section');
    for (const section of sections) {
      const items = [...section.querySelectorAll<HTMLElement>('[data-reveal]')];
      const waiting = items.filter(element => element.getBoundingClientRect().top >= innerHeight * .9);
      if (!waiting.length) continue;
      ScrollTrigger.batch(waiting, {
        start: 'top 94%', once: true, interval: .12,
        onEnter: batch => gsap.from(batch, { y: 24, opacity: .55, duration: .54, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity' }),
      });
    }

    const steps = document.querySelector('.revision-steps');
    if (steps) {
      gsap.fromTo(steps, { '--process-progress': 0 }, {
        '--process-progress': 1, ease: 'none',
        scrollTrigger: { trigger: steps, start: 'top 93%', end: 'top 57%', scrub: .35 },
      });
    }
  });
  window.addEventListener('pagehide', event => { if (!event.persisted) media.revert(); });
}
