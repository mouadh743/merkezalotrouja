import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import c from './site.config.mjs';
import { hero, mark, rosette, twig, waves } from './src/art.mjs';

const OUT = new URL('./docs/', import.meta.url);
const esc = s => String(s).replace(/[&<>"']/g, m => `&#${m.charCodeAt(0)};`);
const NAV = [['index', 'Accueil'], ['langue-arabe', 'Langue arabe'], ['coran', 'Coran'], ['tarifs', 'Tarifs'], ['qui-sommes-nous', 'Qui sommes-nous ?'], ['contact', 'Contact']];
const wa = c.whatsapp && `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(`As-salamou alaykoum, je souhaite des informations sur ${c.nom}.`)}`;
const cta = (t = 'S’inscrire') => `<a class="btn" href="inscription.html">${t}</a>`;

const page = (id, title, desc, body) => ({ id, html: `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>${title}</title>
<meta name="claude:search" content="${desc} Site vitrine en français d'un institut d'arabe et de Coran en ligne, vert nuit et or, avec des animations au défilement.">
<meta name="description" content="${desc}"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#141a12">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="assets/fonts/el-messiri-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/site.css"></head><body data-page="${id}">
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="top"><div class="in"><a class="logo" href="index.html">${mark}<span>${c.nom}</span></a>
<button class="burger" type="button" aria-expanded="false" aria-controls="menu"><span></span><span></span><b>Menu</b></button>
<nav id="menu" aria-label="Menu principal">${NAV.map(([h, t]) => `<a href="${h}.html"${h === id ? ' aria-current="page"' : ''}>${t}</a>`).join('')}${cta()}</nav></div></header>
<main id="contenu">${body}</main>
<footer><div class="in"><a class="logo big" href="index.html">${mark}<span>${c.nom}</span></a>
<nav aria-label="Programmes"><a href="langue-arabe.html">Langue arabe</a><a href="coran.html">Coran</a><a href="tarifs.html">Tarifs</a><a href="inscription.html">Inscription</a></nav>
<nav aria-label="Institut"><a href="qui-sommes-nous.html">Qui sommes-nous ?</a><a href="contact.html">Contact</a><a href="mentions-legales.html">Mentions légales</a></nav></div></footer>
${wa ? `<a class="wa" href="${wa}">Une question ? WhatsApp</a>` : ''}
<script src="assets/vendor/gsap.min.js"></script><script src="assets/vendor/ScrollTrigger.min.js"></script><script src="assets/site.js"></script></body></html>` });

const top = (h, p, art = '', btn = true) => `<section class="head${art ? ' split' : ''}"><div class="in"><div><h1>${h}</h1><p class="lead">${p}</p>${btn ? cta('S’inscrire aux cours') : ''}</div>${art}</div>${art ? '' : twig}${waves}</section>`;
const ask = `<section class="ask"><div class="in" data-rise><h2>Une question avant de commencer ?</h2><p>Niveau, horaires, choix du cours : écrivez-nous, nous vous répondrons.</p><a class="btn leafy" href="contact.html">Nous contacter</a></div></section>`;

// Racine k-t-b : [mot arabe découpé, lettres de la racine marquées *], sens
const WORDS = [['*كِ *تَ ا *ب', 'livre', 'kitab'], ['*كَ ا *تِ *ب', 'écrivain', 'katib'], ['مَ *كْ *تُ و *ب', 'écrit', 'maktoub'], ['مَ *كْ *تَ *بَ ة', 'bibliothèque', 'maktaba']];
const ar = w => w.split(' ').map(l => l[0] === '*' ? `<i>${l.slice(1)}</i>` : l).join('');
const root = `<div class="root"><p class="cap">Trois lettres, <span lang="ar" dir="rtl">ك ت ب</span>, portent l’idée d’écrire. Choisissez un mot :</p>
<div class="word" aria-live="polite"><p lang="ar" dir="rtl">${ar(WORDS[0][0])}</p><p class="sense"><b>${WORDS[0][1]}</b> <span>${WORDS[0][2]}</span></p></div>
<div class="chips">${WORDS.map((w, i) => `<button type="button" aria-pressed="${!i}" data-ar="${esc(ar(w[0]))}" data-fr="${w[1]}" data-tr="${w[2]}">${w[1]}</button>`).join('')}</div></div>`;

const path = steps => `<ol class="path"><li class="rail" aria-hidden="true"><i></i></li>${steps.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`;
const table = k => `<table><thead><tr><th scope="col">Par mois</th>${c.formules.map(f => `<th scope="col">${f}</th>`).join('')}</tr></thead><tbody>${c.tarifs[k].map(([h, s, ...p]) => `<tr><th scope="row">${h} h<small>${s} h / semaine</small></th>${p.map(x => `<td>${x}&nbsp;€</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const sample = c.tarifsConfirmes ? '' : '<p class="note">Tarifs donnés à titre d’exemple, en attente de confirmation par l’institut.</p>';
const hadith = `<section class="hadith"><div class="in"><p class="ar" lang="ar" dir="rtl">مَثَلُ الْمُؤْمِنِ الَّذِي يَقْرَأُ الْقُرْآنَ كَمَثَلِ الْأُتْرُجَّةِ، رِيحُهَا طَيِّبٌ وَطَعْمُهَا طَيِّبٌ</p>
<blockquote><p class="lit">Le croyant qui récite le Coran est à l’image du cédrat : son parfum est bon et son goût est bon.</p><footer>Hadith rapporté par al-Boukhari et Mouslim</footer></blockquote></div></section>`;
const val = (v, what) => v ? esc(v) : `<em>${what} : à compléter avant la mise en ligne</em>`;

const pages = [
page('index', c.nom, 'Institut de langue arabe et de Coran en ligne, pour francophones.', `
<section class="hero"><div class="in"><div class="say"><h1><span class="ln"><span>Merkez</span></span> <span class="ln"><span>Al Otrouja</span></span></h1>
<p class="lead">Institut de langue arabe et de Coran en ligne</p><div class="acts">${cta('Commencer maintenant')}<a class="ghost" href="#programmes">Voir les programmes</a></div></div>${hero}</div>${waves}</section>
<section class="prog" id="programmes"><div class="in"><h2 data-rise>Nos programmes</h2><p class="intro" data-rise>Deux parcours qui se complètent : comprendre la langue, et bien réciter le Livre.</p>
<div class="two"><article data-rise>${root}<h3>Cours d’arabe</h3><p>De l’alphabet à la lecture de textes : vocabulaire, expression, grammaire et morphologie, dans un ordre qui laisse le temps d’assimiler.</p><a class="more" href="langue-arabe.html">Découvrir le cours d’arabe</a></article>
<article data-rise><div class="plate">${rosette}</div><h3>Cours de Coran</h3><p>Récitation, mémorisation, révision et tajwid, avec un professeur qui écoute et corrige, du débutant à l’élève avancé.</p><a class="more" href="coran.html">Découvrir le cours de Coran</a></article></div></div></section>
${hadith}
<section class="tg"><div class="in" data-rise><h2>Des leçons gratuites sur notre chaîne Telegram</h2>${c.telegram ? `<a class="btn" href="${esc(c.telegram)}">Rejoindre la chaîne</a>` : '<p>La chaîne ouvre bientôt.</p>'}</div></section>
<section class="join"><div class="in cols"><div data-rise><h2>S’inscrire, simplement</h2><p class="intro">Pas de test à préparer : on part de là où vous en êtes.</p>${cta('Remplir le formulaire')}</div>
${path([['Vous remplissez le formulaire', 'Votre niveau, le cours souhaité et vos disponibilités.'], ['Nous échangeons', 'On précise ensemble vos objectifs et l’horaire qui vous convient.'], ['Le cours commence', 'Vous retrouvez votre professeur en ligne, chaque semaine.']])}</div></section>${ask}`),

page('langue-arabe', 'Cours de langue arabe', 'Apprendre l’arabe en ligne, de l’alphabet à la lecture de textes.', `
${top('Apprendre l’arabe pour comprendre', 'Un parcours suivi, en ligne, pour lire, comprendre et vous exprimer.', root)}
<section><div class="in cols"><div data-rise><h2>Un parcours en quatre étapes</h2><p class="intro">Chacun entre à l’étape qui lui correspond et avance à son rythme.</p></div>
${path([['Lire et écrire', 'Les lettres, leurs formes et leurs sons, les voyelles, les premiers mots.'], ['Comprendre et parler', 'Vocabulaire courant, dialogues et phrases simples, à l’oral comme à l’écrit.'], ['Construire la langue', 'La grammaire (nahw) et la morphologie (sarf), avec de nombreux exercices.'], ['Lire les textes', 'Prose, poésie et textes religieux, avec les premières notions de rhétorique.']])}</div></section>
<section class="tint"><div class="in cols"><div data-rise><h2>Trois façons de suivre le cours</h2></div><dl class="ways" data-rise><dt>Particulier</dt><dd>Seul avec le professeur, au rythme le plus souple.</dd><dt>Binôme</dt><dd>À deux, en famille ou entre amis de même niveau.</dd><dt>Groupe</dt><dd>En petit groupe, pour pratiquer l’échange.</dd></dl></div></section>
<section><div class="in" data-rise><h2>Tarifs du cours d’arabe</h2>${table('arabe')}${sample}${cta('S’inscrire en arabe')}</div></section>${ask}`),

page('coran', 'Cours de Coran', 'Récitation, mémorisation et tajwid en ligne avec un professeur.', `
${top('Réciter, mémoriser, réviser', 'Un professeur vous écoute, corrige votre récitation et vous transmet les règles du tajwid.', `<div class="plate bare">${rosette}</div>`)}
<section><div class="in cols"><div data-rise><h2>Un suivi pour chaque niveau</h2><p class="intro">À chaque séance : la révision d’abord, puis la correction, puis les nouveaux versets.</p></div>
${path([['Débutant', 'Révision des passages appris avec l’aide du professeur, nouveaux versets, premières règles de tajwid selon les besoins.'], ['Intermédiaire', 'Correction plus fine, lecture autonome des nouveaux versets, règles de tajwid étudiées progressivement.'], ['Avancé', 'Mémorisation en autonomie et étude approfondie des règles, à partir d’un texte comme Touhfat al-Atfal.']])}</div></section>
${hadith}
<section><div class="in" data-rise><h2>Tarifs du cours de Coran</h2>${table('coran')}${sample}${cta('S’inscrire en Coran')}</div></section>${ask}`),

page('tarifs', 'Formules et tarifs', 'Les formules et tarifs des cours d’arabe et de Coran en ligne.', `
${top('Formules et tarifs', 'Choisissez un nombre d’heures par mois, seul, à deux ou en groupe.', '', false)}
<section><div class="in">${sample}<div class="two prices"><div data-rise><h2>Langue arabe</h2>${table('arabe')}${cta('S’inscrire en arabe')}</div><div data-rise><h2>Coran</h2>${table('coran')}${cta('S’inscrire en Coran')}</div></div></div></section>${ask}`),

page('qui-sommes-nous', 'Qui sommes-nous ?', 'La démarche de l’institut et l’origine de son nom.', `
${top('Qui sommes-nous ?', 'Un institut en ligne consacré à la langue arabe et au Coran, pensé pour les francophones.', '', false)}
<section><div class="in cols"><div data-rise><h2>Pourquoi «&nbsp;Al&nbsp;Otrouja&nbsp;»&nbsp;?</h2></div><div class="prose" data-rise><p>L’otrouja, <span lang="ar" dir="rtl">الأترجة</span>, est le cédrat : un agrume au parfum marqué et au goût agréable. Le Prophète ﷺ lui a comparé le croyant qui récite le Coran.</p><p>Ce nom dit ce que nous cherchons à transmettre : une récitation belle à entendre, et une langue comprise de l’intérieur.</p></div></div></section>${hadith}
<section><div class="in cols"><div data-rise><h2>Notre façon d’enseigner</h2></div><dl class="ways" data-rise><dt>Pas à pas</dt><dd>On n’avance que sur des bases solides.</dd><dt>À l’écoute</dt><dd>Le professeur s’adapte au niveau et au rythme de l’élève.</dd><dt>Avec régularité</dt><dd>Un horaire fixe chaque semaine, et de la révision à chaque séance.</dd></dl></div></section>${ask}`),

page('inscription', 'Inscription aux cours', 'Formulaire d’inscription aux cours d’arabe et de Coran en ligne.', `
${top('Inscription', 'Quelques questions pour préparer votre premier cours.', '', false)}
<section><form class="in form" data-kind="Inscription" novalidate>
<fieldset><legend>Vous</legend><div class="grid">${field('nom', 'Nom et prénom', 'text', 'required autocomplete="name"')}${field('age', 'Âge de l’élève', 'number', 'required min="3" max="110" inputmode="numeric"')}${field('ville', 'Ville et pays', 'text', 'autocomplete="address-level2"')}${field('tel', 'Téléphone (WhatsApp)', 'tel', 'required autocomplete="tel"')}${choice('section', 'Section', ['Homme', 'Femme'])}</div></fieldset>
<fieldset><legend>Le cours</legend><div class="grid">${choice('cours', 'Cours souhaité', ['Arabe', 'Coran', 'Les deux'])}${choice('formule', 'Formule', c.formules)}${select('heures', 'Heures par semaine', ['1 h', '2 h', '3 h', '4 h', 'À définir ensemble'])}${select('niveau', 'Votre niveau', ['Je débute', 'Je lis l’arabe', 'J’ai déjà étudié la langue'])}
<label class="wide" for="dispo">Vos disponibilités<textarea id="dispo" name="dispo" rows="2" placeholder="Ex. : mardi et jeudi, après 18 h"></textarea></label><label class="wide" for="remarques">Remarques<textarea id="remarques" name="remarques" rows="3"></textarea></label></div></fieldset>
<button class="btn" type="submit">Préparer mon inscription</button><p class="status" role="status"></p></form></section>`),

page('contact', 'Nous contacter', 'Écrire à l’institut pour toute question sur les cours.', `
${top('Contact', 'Une question sur les cours, les horaires ou les tarifs ? Écrivez-nous.', '', false)}
<section><div class="in cols"><div data-rise><h2>Nos coordonnées</h2>${wa || c.email ? `<dl class="ways">${wa ? `<dt>WhatsApp</dt><dd><a href="${wa}">+${esc(c.whatsapp)}</a></dd>` : ''}${c.email ? `<dt>E-mail</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd>` : ''}</dl>` : '<p>Elles seront publiées ici très bientôt.</p>'}</div>
<form class="form" data-kind="Message" novalidate><div class="grid">${field('nom', 'Nom', 'text', 'required autocomplete="name"')}${field('objet', 'Objet', 'text')}<label class="wide" for="message">Message<textarea id="message" name="message" rows="6" required></textarea></label></div><button class="btn" type="submit">Préparer le message</button><p class="status" role="status"></p></form></div></section>`),

page('mentions-legales', 'Mentions légales', 'Mentions légales et données personnelles.', `
${top('Mentions légales', 'Éditeur du site, hébergement et données personnelles.', '', false)}
<section><div class="in prose"><h2>Éditeur</h2><p>${val(c.legal.editeur, 'Nom ou raison sociale')}</p><p>${val(c.legal.adresse, 'Adresse')}</p><p>${val(c.legal.directeur, 'Responsable de la publication')}</p><h2>Hébergeur</h2><p>${val(c.legal.hebergeur, 'Nom et adresse de l’hébergeur')}</p>
<h2>Données personnelles</h2><p>Les réponses aux formulaires servent uniquement à préparer un message que vous envoyez vous-même. Le site ne les reçoit pas et ne les enregistre pas sur un serveur ; un brouillon reste dans votre onglet jusqu’à sa fermeture. Le site n’utilise ni cookie publicitaire ni mesure d’audience.</p></div></section>`),
];
function field(id, l, type, x = '') { return `<label for="${id}">${l}<input id="${id}" name="${id}" type="${type}" ${x}></label>`; }
function choice(id, l, o) { return `<div class="choice" role="radiogroup" aria-labelledby="${id}-l"><span id="${id}-l">${l}</span><div>${o.map((v, i) => `<label for="${id}-${i}"><input type="radio" id="${id}-${i}" name="${id}" value="${v}"${i ? '' : ' required'}><span>${v}</span></label>`).join('')}</div></div>`; }
function select(id, l, o) { return `<label for="${id}">${l}<select id="${id}" name="${id}">${o.map(v => `<option>${v}</option>`).join('')}</select></label>`; }

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
cpSync(new URL('./src/assets/', import.meta.url), new URL('assets/', OUT), { recursive: true });
writeFileSync(new URL('assets/favicon.svg', OUT), mark.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'));
writeFileSync(new URL('.nojekyll', OUT), '');
for (const p of pages) writeFileSync(new URL(`${p.id}.html`, OUT), p.html.replace('<body ', `<body data-wa="${esc(c.whatsapp)}" data-mail="${esc(c.email)}" `));
console.log(`${pages.length} pages dans docs/`);
const todo = [!c.whatsapp && 'whatsapp', !c.email && 'email', !c.telegram && 'telegram', !c.tarifsConfirmes && 'tarifs', ...Object.keys(c.legal).map(k => !c.legal[k] && `legal.${k}`)].filter(Boolean);
if (todo.length) console.log(`À compléter dans site.config.mjs : ${todo.join(', ')}`);
