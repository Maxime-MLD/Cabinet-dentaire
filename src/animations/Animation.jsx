import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/*
  Animations centralisées du site — style « Apple » : sobre, lent, fluide.
  - Mouvements doux (0.8s–1.2s), easing "power3.out" / "power2.out".
  - Reveal discret au scroll : opacity 0→1 + légère translation (≤ 40px).
  - Déclenchement à "top 80%", joué une seule fois.
  - Stagger doux (0.12s–0.15s) sur les groupes (cartes, services…).
  - L'état caché est posé par GSAP (gsap.set) — jamais en CSS/HTML :
    si le JS ne s'exécute pas, tout reste visible.
  - prefers-reduced-motion respecté : aucune animation, état final affiché.
*/
export default function Animation() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Réduction des animations : on ne pose aucun état caché, tout reste visible.
    if (prefersReduced) return;

    const EASE = 'power3.out';
    const DUR = 1;

    // N'anime que les éléments réellement visibles (évite les variantes desktop/mobile cachées).
    const visible = (selector) =>
      gsap.utils.toArray(selector).filter((el) => el.offsetParent !== null);

    const ctx = gsap.context(() => {
      /*
        Reveal au scroll robuste :
        - gsap.set pose l'état caché au montage.
        - onEnter joue l'animation à l'entrée dans le viewport.
        - onRefresh joue immédiatement si la section est déjà passée au chargement
          (rechargement à mi-page, deep-link #section) → jamais rien de bloqué caché.
      */
    const reveal = (el, fromVars) => {
        gsap.set(el, fromVars);
        let played = false;
        const play = () => {
          if (played) return;
          played = true;
          gsap.to(el, { opacity: 1, x: 0, y: 0, duration: DUR, ease: EASE });
        };
        ScrollTrigger.create({
          trigger: el,
          start: 'top 80%',
          onEnter: play,
          onRefresh: (self) => {
            if (self.progress > 0) play();
          },
        });
      };

      const revealStagger = (group, fromVars) => {
        const items = gsap.utils.toArray(group.children);
        if (!items.length) return;
        gsap.set(items, fromVars);
        let played = false;
        const play = () => {
          if (played) return;
          played = true;
          gsap.to(items, { opacity: 1, y: 0, duration: DUR, ease: EASE, stagger: 0.13 });
        };
        ScrollTrigger.create({
          trigger: group,
          start: 'top 80%',
          onEnter: play,
          onRefresh: (self) => {
            if (self.progress > 0) play();
          },
        });
      };

      // ════════════════════════════════════════
      // === HERO === (au chargement, cascade douce)
      // set + to (déterministe) : l'état caché est posé au montage, puis révélé.
      // ════════════════════════════════════════
      // Watermark "Cabinet D2L" : fondu seul, très doux.
      const heroWatermark = visible('[data-anim="hero-watermark"]');
      gsap.set(heroWatermark, { opacity: 0 });
      gsap.to(heroWatermark, { opacity: 1, duration: 1.2, ease: 'power2.out' });

      // Visuel (dent) : fondu + très légère montée.
      const heroVisual = visible('[data-anim="hero-visual"]');
      gsap.set(heroVisual, { opacity: 0, y: 24 });
      gsap.to(heroVisual, { opacity: 1, y: 0, duration: 1.2, ease: EASE, delay: 0.1 });

      // Contenu (navbar, accroche, note, CTA, patients) : cascade douce.
      const heroItems = visible('[data-anim="hero-item"]');
      gsap.set(heroItems, { opacity: 0, y: 24 });
      gsap.to(heroItems, {
        opacity: 1,
        y: 0,
        duration: DUR,
        ease: EASE,
        delay: 0.15,
        stagger: 0.12,
      });

      // Parallax TRÈS léger sur la dent (à peine perceptible).
      visible('[data-parallax]').forEach((el) => {
        gsap.to(el, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // ════════════════════════════════════════
      // === REVEAL GÉNÉRIQUE === (toutes sections)
      // Fondu + légère montée / glissement latéral à l'entrée dans le viewport.
      // ════════════════════════════════════════
      gsap.utils.toArray('[data-anim="reveal"]').forEach((el) => reveal(el, { opacity: 0, y: 32 }));
      gsap.utils.toArray('[data-anim="reveal-left"]').forEach((el) => reveal(el, { opacity: 0, x: -32 }));
      gsap.utils.toArray('[data-anim="reveal-right"]').forEach((el) => reveal(el, { opacity: 0, x: 32 }));

      // ════════════════════════════════════════
      // === STAGGER === (grilles : services, articles, avis, à propos, footer…)
      // Apparition décalée et douce des enfants directs du groupe.
      // ════════════════════════════════════════
      gsap.utils.toArray('[data-anim="stagger"]').forEach((group) => revealStagger(group, { opacity: 0, y: 32 }));

      // Recalcule les positions une fois polices/images chargées.
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return null;
}
