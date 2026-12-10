if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const drift = [
      ['.cut-mast-right', 12, -30, -10],
      ['.cut-story-leaf', 34, -42, 18],
      ['.cut-chart-leaf', 14, -24, 12],
      ['.cut-school-leaf', 14, -24, 12],
      ['.cut-team-wing', -10, 20, -16],
      ['.cut-team-leaf', 14, -24, 12],
      ['.cut-story-wing', -22, 38, -22],
      ['.cut-question', -30, -44, 24],
      ['.cut-action-seed', 18, 30, -15],
      ['.cut-action-leaf', -18, -36, 12]
    ];
    for (const [selector, x, y, angle] of drift) {
      for (const motif of document.querySelectorAll(selector)) {
        gsap.fromTo(motif,
          { xPercent: -x / 2, yPercent: -y / 2, rotation: -angle / 2 },
          { xPercent: x / 2, yPercent: y / 2, rotation: angle / 2, ease: 'none',
            scrollTrigger: { trigger: motif.parentElement, start: 'top bottom', end: 'bottom top', scrub: .35 } }
        );
      }
    }
    for (const spray of document.querySelectorAll('.corner-spray')) {
      gsap.fromTo(spray, {rotation: -14}, {rotation: 12, ease: 'none',
        scrollTrigger: {trigger: spray.closest('figure, .chart-commissions, .team-paper'), start: 'top bottom', end: 'bottom top', scrub: .35}
      });
    }
    for (const [i, card] of document.querySelectorAll('.moment, .question').entries()) {
      gsap.from(card, {y: 22 + (i % 3) * 7, rotation: i % 2 ? 1.5 : -1.5, ease: 'power1.out',
        scrollTrigger: {trigger: card, start: 'top 96%', end: 'top 54%', scrub: .3}
      });
    }
  });
}
