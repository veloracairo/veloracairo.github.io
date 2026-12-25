// Scroll motion, one system: things arrive along the lean of the V, and progress always follows the finger.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
const $ = q => document.querySelector(q), $$ = q => gsap.utils.toArray(q), dir = document.dir === 'rtl' ? -1 : 1, wide = innerWidth >= 700;
export function scroll(onHero) {
  // Opening: the object comes apart into the pieces the owner receives.
  const track = $('.track'), st = { p: 0 };
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: track, start: 'top top', end: 'bottom bottom', scrub: .5 } })
    .to(st, { p: 1, duration: 1, onUpdate: () => onHero(st.p) }, 0)
    .to('.hero .first', { autoAlpha: 0, yPercent: -12, duration: .28 }, .04).fromTo('.hero .then', { autoAlpha: 0, yPercent: 16 }, { autoAlpha: 1, yPercent: 0, duration: .3 }, .36);
  // Egyptian Abayas: the screens lie flat like paper on a table, then stand up to face you.
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.aba', start: 'top 85%', end: wide ? 'center 45%' : '70% 60%', scrub: .6 } })
    .fromTo('.scrn', { rotateX: 52, rotateZ: -13 * dir, rotateY: 12 * dir, yPercent: 16, scale: .92 }, { rotateX: 0, rotateZ: 0, rotateY: 0, yPercent: 0, scale: 1 }, 0).fromTo('.hand', { rotateX: 48, rotateZ: 15 * dir, yPercent: 70, z: 190 }, { rotateX: 0, rotateZ: 0, yPercent: 0, z: 60 }, 0);
  // Demo pictures drift inside their blades.
  $$('.blades img').forEach(i => gsap.fromTo(i, { yPercent: wide ? -5 : -3, scale: 1.14 }, { yPercent: wide ? 5 : 3, scale: 1.14, ease: 'none', scrollTrigger: { trigger: i.closest('li'), start: 'top bottom', end: 'bottom top', scrub: true } }));
  // Steps: a lit edge runs down the page and each step lights as it is reached.
  gsap.fromTo('.lit i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.steps ol', start: 'top 70%', end: 'bottom 62%', scrub: .4 } });
  $$('.steps li').forEach(l => ScrollTrigger.create({ trigger: l, start: 'top 68%', onEnter: () => l.classList.add('on'), onLeaveBack: () => l.classList.remove('on') }));
  // Closing: the two halves meet.
  gsap.fromTo('.vglow', { rotateY: -58 * dir, rotateX: 18 }, { rotateY: 14 * dir, rotateX: -4, ease: 'none', scrollTrigger: { trigger: '.end', start: 'top bottom', end: 'bottom bottom', scrub: .6 } });
  document.fonts?.ready.then(() => ScrollTrigger.refresh()); addEventListener('load', () => ScrollTrigger.refresh());
}
