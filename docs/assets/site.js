{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const moving = !!window.gsap && !calm;

// Menu mobile
const burger = $('.burger'), menu = $('#menu');
const toggle = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => toggle(!menu.classList.contains('open'));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { toggle(false); burger.focus(); } });

// Racine k-t-b : le mot change quand on choisit un sens
$$('.root').forEach(box => {
  const word = $('.word', box), buttons = $$('button', box);
  const show = b => {
    $('[lang=ar]', word).innerHTML = b.dataset.ar;
    $('.sense b', word).textContent = b.dataset.fr;
    $('.sense span', word).textContent = b.dataset.tr;
  };
  buttons.forEach(b => b.onclick = () => {
    buttons.forEach(o => o.setAttribute('aria-pressed', o === b));
    if (!moving) return show(b);
    gsap.killTweensOf(word);
    gsap.timeline().to(word, { autoAlpha: 0, y: -18, duration: .18, ease: 'power2.in' }).call(show, [b])
      .fromTo(word, { y: 26, scale: .92 }, { autoAlpha: 1, y: 0, scale: 1, duration: .55, ease: 'back.out(2)' });
  });
});

// Formulaires : ils préparent un message WhatsApp ou e-mail que le visiteur envoie lui-même
$$('form').forEach(form => {
  const status = $('.status', form), key = 'brouillon-' + document.body.dataset.page;
  const say = (t, bad) => { status.textContent = t; status.classList.toggle('bad', !!bad); };
  try { new Map(JSON.parse(sessionStorage.getItem(key) || '[]')).forEach((v, k) => { if (form.elements[k]) form.elements[k].value = v; }); } catch {}
  form.oninput = e => {
    $$(`[name="${e.target.name}"]`, form).forEach(i => i.removeAttribute('aria-invalid'));
    try { sessionStorage.setItem(key, JSON.stringify([...new FormData(form)])); } catch {}
  };
  form.onsubmit = e => {
    e.preventDefault();
    const bad = $$('input,textarea', form).filter(i => { const ko = !i.validity.valid; ko ? i.setAttribute('aria-invalid', true) : i.removeAttribute('aria-invalid'); return ko; });
    if (bad.length) {
      const name = i => (i.type === 'radio' ? $('span', i.closest('.choice')) : i.labels[0]).firstChild.textContent;
      say('À compléter ou corriger : ' + [...new Set(bad.map(name))].join(', ') + '.', true);
      return bad[0].focus();
    }
    const text = form.dataset.kind + '\n' + [...new FormData(form)].filter(([, v]) => v.trim()).map(([k, v]) => {
      const el = form.elements[k], l = el.length && !el.tagName ? $(`#${k}-l`) : el.labels[0];
      return `${l.firstChild.textContent} : ${v}`;
    }).join('\n');
    const { wa, mail } = document.body.dataset;
    if (wa) { say('WhatsApp s’ouvre avec votre message : il ne reste qu’à l’envoyer.'); location.href = `https://wa.me/${wa}?text=${encodeURIComponent(text)}`; }
    else if (mail) { say(`Votre messagerie s’ouvre avec le message : il ne reste qu’à l’envoyer. Adresse : ${mail}`); location.href = `mailto:${mail}?subject=${encodeURIComponent(form.dataset.kind)}&body=${encodeURIComponent(text)}`; }
    else say('Rien n’a été envoyé : l’envoi en ligne n’est pas encore ouvert. Vos réponses restent dans cet onglet.', true);
  };
});

if (moving) {
  gsap.registerPlugin(ScrollTrigger);

  // Accueil : la branche pousse, les feuilles s'ouvrent, les fruits mûrissent
  if ($('.scene')) {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.ln>span', { yPercent: 110, duration: 1, stagger: .14 })
      .from('.hero .lead,.acts', { autoAlpha: 0, y: 20, duration: .7, stagger: .12 }, .5)
      .fromTo('.scene .draw', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, stagger: .15, ease: 'power2.inOut' }, 0)
      .from('.sun', { attr: { cy: 640 }, duration: 2, ease: 'power2.out' }, .1)
      .from('.book', { autoAlpha: 0, y: 30, duration: .8 }, .7)
      .from('.leaf', { scale: 0, rotation: -50, svgOrigin: '0 0', duration: .8, stagger: .07, ease: 'back.out(1.8)' }, .9)
      .from('.bloom', { scale: 0, rotation: -120, svgOrigin: '0 0', duration: .7, stagger: .12, ease: 'back.out(2)' }, 1.5)
      .from('.fruit', { scale: 0, svgOrigin: '0 0', duration: 1.3, stagger: .22, ease: 'elastic.out(1,.6)' }, 1.4)
      .add(() => {
        const wind = $$('.fruit').map((f, i) => gsap.fromTo(f, { rotation: 0 }, { keyframes: { rotation: [0, 2.6, 0, -2.6, 0] }, svgOrigin: '0 0', duration: 6 + i * 1.3, ease: 'sine.inOut', repeat: -1 }));
        ScrollTrigger.create({ trigger: '.hero', onToggle: s => wind.forEach(w => w.paused(!s.isActive)) });
      });
    gsap.to('.bough', { y: -40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  } else {
    if ($('.twig')) gsap.timeline()
      .fromTo('.twig .draw', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' })
      .from('.leaf', { scale: 0, rotation: -50, svgOrigin: '0 0', duration: .7, stagger: .07, ease: 'back.out(1.8)' }, .4)
      .from('.bloom', { scale: 0, rotation: -120, svgOrigin: '0 0', duration: .7, stagger: .12, ease: 'back.out(2)' }, .8)
      .from('.fruit', { scale: 0, svgOrigin: '0 0', duration: 1.2, stagger: .18, ease: 'elastic.out(1,.6)' }, .7);
    gsap.from('.head .in>*', { autoAlpha: 0, y: 24, duration: .8, stagger: .12, ease: 'power3.out' });
  }

  // Vagues : deux nappes glissent à des vitesses différentes
  $$('.waves').forEach(w => gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: w.parentNode, start: 'top top', end: 'bottom top', scrub: .6 } })
    .to($('svg', w), { xPercent: -30 }, 0).to($('.w1', w), { x: 220 }, 0));

  // Rosace : les étoiles tournent en sens contraire
  $$('.rosette').forEach(r => gsap.timeline({ defaults: { ease: 'none', svgOrigin: '0 0' }, scrollTrigger: { trigger: r, start: 'top bottom', end: 'bottom top', scrub: .8 } })
    .fromTo($$('.r1', r), { rotation: -45 }, { rotation: 45 }, 0).fromTo($$('.r2', r), { rotation: 45 }, { rotation: -45 }, 0));

  // Hadith : la traduction s'éclaire mot à mot
  $$('.lit').forEach(p => {
    p.innerHTML = p.textContent.split(/ /).map(w => `<span>${w}</span>`).join(' ');
    gsap.from($$('span', p), { opacity: .4, stagger: .1, ease: 'none', scrollTrigger: { trigger: p, start: 'top 82%', end: 'bottom 48%', scrub: .5 } });
  });

  // Étapes : la tige pousse avec le défilement
  $$('.path').forEach(p => gsap.from($('.rail i', p), { scaleY: 0, ease: 'none', scrollTrigger: { trigger: p, start: 'top 75%', end: 'bottom 60%', scrub: .5 } }));

  $$('[data-rise]').forEach(el => gsap.from(el, { autoAlpha: 0, y: 36, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
}
