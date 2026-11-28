import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

declare global { interface Window { __motionReady?: boolean } }

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce && root.classList.contains('js-motion')) {
  window.__motionReady = true;
  gsap.registerPlugin(ScrollTrigger);
  const ease = 'expo.out';

  // Gentle inertial scrolling for fine pointers only; touch keeps native scrolling.
  if (window.matchMedia('(pointer: fine)').matches) {
    const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.95 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Hero: one slow, authored entrance.
  const heroItems = gsap.utils.toArray<HTMLElement>('[data-hero] [data-reveal]');
  if (heroItems.length) {
    gsap.to(heroItems, { opacity: 1, y: 0, duration: 1.4, ease, stagger: 0.14, delay: 0.15 });
  }
  const heroImg = document.querySelector<HTMLElement>('[data-hero-img]');
  if (heroImg) gsap.fromTo(heroImg, { scale: 1.08 }, { scale: 1, duration: 2.6, ease: 'power2.out' });

  // Everything else reveals once as it enters.
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.closest('[data-hero]')) return;
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1.1, ease,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Images open upward through their frame.
  gsap.utils.toArray<HTMLElement>('[data-reveal-mask]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    tl.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease });
    if (img) tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.8, ease }, 0);
  });

  // The toran thread draws itself once.
  gsap.utils.toArray<SVGSVGElement>('[data-toran]').forEach((svg) => {
    const path = svg.querySelector('path');
    const beads = svg.querySelectorAll('circle');
    if (!path) return;
    gsap.set(path, { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set(beads, { opacity: 0, scale: 0.4, transformOrigin: 'center' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 92%', once: true } });
    tl.to(path, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' })
      .to(beads, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)', stagger: 0.1 }, '-=0.5');
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
