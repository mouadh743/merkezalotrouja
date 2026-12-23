import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import c from './site.config.mjs';
import { hero, mark, rosette, twig, waves } from './src/art.mjs';

const OUT = new URL('./docs/', import.meta.url);
const esc = s => String(s).replace(/[&<>"']/g, m => `&#${m.charCodeAt(0)};`);
const NAV = [['index', 'Accueil'], ['langue-arabe', 'Langue arabe'], ['coran', 'Coran'], ['mutun-tajwid', 'Mutun et tajwid'], ['tarifs', 'Tarifs'], ['qui-sommes-nous', 'Qui sommes-nous ?'], ['contact', 'Contact']];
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
<nav aria-label="Programmes"><a href="langue-arabe.html">Langue arabe</a><a href="coran.html">Coran</a><a href="mutun-tajwid.html">Mutun et tajwid</a><a href="tarifs.html">Tarifs</a><a href="inscription.html">Inscription</a></nav>
<nav aria-label="Institut"><a href="qui-sommes-nous.html">Qui sommes-nous ?</a><a href="contact.html">Contact</a><a href="mentions-legales.html">Mentions légales</a></nav></div></footer>
${wa ? `<a class="wa" href="${wa}">Une question ? WhatsApp</a>` : ''}
<script src="assets/vendor/gsap.min.js"></script><script src="assets/vendor/ScrollTrigger.min.js"></script><script src="assets/site.js"></script></body></html>` });

const top = (h, p, art = '', btn = true) => `<section class="head${art ? ' split' : ''}"><div class="in"><div><h1>${h}</h1><p class="lead">${p}</p>${btn ? cta('S’inscrire aux cours') : ''}</div>${art}</div>${art ? '' : twig}${waves}</section>`;
const ask = `<section class="ask"><div class="in" data-rise><h2>Une question avant de commencer ?</h2><p>Niveau, horaires, tarif, choix du cours : écrivez-nous, nous vous répondrons.</p><a class="btn leafy" href="contact.html">Nous contacter</a></div></section>`;

// Racine k-t-b : [mot arabe découpé, lettres de la racine marquées *], sens
const WORDS = [['*كِ *تَ ا *ب', 'livre', 'kitab'], ['*كَ ا *تِ *ب', 'écrivain', 'katib'], ['مَ *كْ *تُ و *ب', 'écrit', 'maktoub'], ['مَ *كْ *تَ *بَ ة', 'bibliothèque', 'maktaba']];
const ar = w => w.split(' ').map(l => l[0] === '*' ? `<i>${l.slice(1)}</i>` : l).join('');
const root = `<div class="root"><p class="cap">Trois lettres, <span lang="ar" dir="rtl">ك ت ب</span>, portent l’idée d’écrire. Choisissez un mot :</p>
<div class="word" aria-live="polite"><p lang="ar" dir="rtl">${ar(WORDS[0][0])}</p><p class="sense"><b>${WORDS[0][1]}</b> <span>${WORDS[0][2]}</span></p></div>
<div class="chips">${WORDS.map((w, i) => `<button type="button" aria-pressed="${!i}" data-ar="${esc(ar(w[0]))}" data-fr="${w[1]}" data-tr="${w[2]}">${w[1]}</button>`).join('')}</div></div>`;

// Premiers mots de chaque matn : [texte arabe, bouton, sujet, traduction]
const MUTUN = [['يَقُولُ رَاجِي عَفْوِ رَبٍّ سَامِعِ<br>مُحَمَّدُ بْنُ الْجَزَرِيِّ الشَّافِعِي', 'Al-Jazariyya', 'Tajwid', 'Ainsi dit celui qui espère le pardon d’un Seigneur qui entend, Muhammad ibn al-Jazari, le chafiite.'],
  ['الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ', 'Al-Ajurroumiyya', 'Grammaire', 'La parole est l’énoncé composé, porteur de sens, selon l’usage de la langue.'],
  ['إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ', '40 hadiths', 'Hadith', 'Les actes ne valent que par leurs intentions.']];
const matn = `<div class="root matn"><p class="cap">Les premiers mots de chaque texte. Choisissez :</p>
<div class="word" aria-live="polite"><p lang="ar" dir="rtl">${MUTUN[0][0]}</p><p class="sense"><b>${MUTUN[0][2]}</b> <span>${MUTUN[0][3]}</span></p></div>
<div class="chips">${MUTUN.map((m, i) => `<button type="button" aria-pressed="${!i}" data-ar="${esc(m[0])}" data-fr="${m[2]}" data-tr="${m[3]}">${m[1]}</button>`).join('')}</div></div>`;

const path = steps => `<ol class="path"><li class="rail" aria-hidden="true"><i></i></li>${steps.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`;
const ways = `<dl class="ways" data-rise>${[['Particulier', 'Seul avec le professeur, au rythme le plus souple.'], ['Binôme', 'À deux, en famille ou entre amis de même niveau.'], ['Groupe', 'En petit groupe, pour pratiquer l’échange.'], ['Rythme', 'De 1 à 4 heures par semaine.']].map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl>`;
const offer = what => `<section><div class="in cols"><div data-rise><h2>Formules et tarif</h2><p class="intro">Le tarif ${what} se fixe avec l’administration, selon la formule et le nombre d’heures choisis.</p><a class="btn" href="contact.html">Demander le tarif</a></div>${ways}</div></section>`;
const team = k => c.enseignantes[k]?.length ? `<section><div class="in cols"><div data-rise><h2>Vos enseignantes</h2></div><ul class="team" data-rise>${c.enseignantes[k].map(n => `<li><span aria-hidden="true">${esc(n[0])}</span>${esc(n)}</li>`).join('')}</ul></div></section>` : '';
const hadith = `<section class="hadith"><div class="in"><p class="ar" lang="ar" dir="rtl">مَثَلُ الْمُؤْمِنِ الَّذِي يَقْرَأُ الْقُرْآنَ كَمَثَلِ الْأُتْرُجَّةِ، رِيحُهَا طَيِّبٌ وَطَعْمُهَا طَيِّبٌ</p>
<blockquote><p class="lit">Le croyant qui récite le Coran est à l’image du cédrat : son parfum est bon et son goût est bon.</p><footer>Hadith rapporté par al-Boukhari et Mouslim</footer></blockquote></div></section>`;
const val = (v, what) => v ? esc(v) : `<em>${what} : à compléter avant la mise en ligne</em>`;

const pages = [
page('index', c.nom, 'Institut de langue arabe et de Coran en ligne, pour francophones.', `
<section class="hero"><div class="in"><div class="say"><h1><span class="ln"><span>Merkez</span></span> <span class="ln"><span>Al Otrouja</span></span></h1>
<p class="lead">Institut de langue arabe et de Coran en ligne</p><div class="acts">${cta('Commencer maintenant')}<a class="ghost" href="#programmes">Voir les programmes</a></div></div>${hero}</div>${waves}</section>
<section class="prog" id="programmes"><div class="in"><h2 data-rise>Nos programmes</h2><p class="intro" data-rise>Trois parcours qui se complètent : comprendre la langue, bien réciter le Livre, et apprendre par cœur les textes de référence.</p>
<div class="two three"><article data-rise>${root}<h3>Cours d’arabe</h3><p>De l’alphabet à la lecture de textes : vocabulaire, expression, grammaire et morphologie, dans un ordre qui laisse le temps d’assimiler.</p><a class="more" href="langue-arabe.html">Découvrir le cours d’arabe</a></article>
<article data-rise><div class="plate">${rosette}</div><h3>Cours de Coran</h3><p>Récitation, mémorisation, révision et tajwid, avec un professeur qui écoute et corrige, du débutant à l’élève avancé.</p><a class="more" href="coran.html">Découvrir le cours de Coran</a></article>
<article data-rise>${matn}<h3>Mutun et tajwid</h3><p>Mémoriser les textes de référence, al-Jazariyya, al-Ajurroumiyya et les 40 hadiths d’an-Nawawi, en comprendre le sens et appliquer les règles du tajwid.</p><a class="more" href="mutun-tajwid.html">Découvrir le cours de mutun</a></article></div></div></section>
${hadith}
<section class="tg"><div class="in" data-rise><h2>Des leçons gratuites sur notre chaîne Telegram</h2>${c.telegram ? `<a class="btn" href="${esc(c.telegram)}">Rejoindre la chaîne</a>` : '<p>La chaîne ouvre bientôt.</p>'}</div></section>
<section class="join"><div class="in cols"><div data-rise><h2>S’inscrire, simplement</h2><p class="intro">Pas de test à préparer : on part de là où vous en êtes.</p>${cta('Remplir le formulaire')}</div>
${path([['Vous remplissez le formulaire', 'Votre niveau, le cours souhaité et vos disponibilités.'], ['Nous échangeons', 'On précise ensemble vos objectifs et l’horaire qui vous convient.'], ['Le cours commence', 'Vous retrouvez votre professeur en ligne, chaque semaine.']])}</div></section>${ask}`),

page('langue-arabe', 'Cours de langue arabe', 'Apprendre l’arabe en ligne, de l’alphabet à la lecture de textes.', `
${top('Apprendre l’arabe pour comprendre', 'Un parcours suivi, en ligne, pour lire, comprendre et vous exprimer.', root)}
<section><div class="in cols"><div data-rise><h2>Un parcours en quatre étapes</h2><p class="intro">Chacun entre à l’étape qui lui correspond et avance à son rythme.</p></div>
${path([['Lire et écrire', 'Les lettres, leurs formes et leurs sons, les voyelles, les premiers mots.'], ['Comprendre et parler', 'Vocabulaire courant, dialogues et phrases simples, à l’oral comme à l’écrit.'], ['Construire la langue', 'La grammaire (nahw) et la morphologie (sarf), avec de nombreux exercices.'], ['Lire les textes', 'Prose, poésie et textes religieux, avec les premières notions de rhétorique.']])}</div></section>
${team('arabe')}${offer('du cours d’arabe')}${ask}`),

page('coran', 'Cours de Coran', 'Récitation, mémorisation et tajwid en ligne avec un professeur.', `
${top('Réciter, mémoriser, réviser', 'Un professeur vous écoute, corrige votre récitation et vous transmet les règles du tajwid.', `<div class="plate bare">${rosette}</div>`)}
<section><div class="in cols"><div data-rise><h2>Un suivi pour chaque niveau</h2><p class="intro">À chaque séance : la révision d’abord, puis la correction, puis les nouveaux versets.</p></div>
${path([['Débutant', 'Révision des passages appris avec l’aide du professeur, nouveaux versets, premières règles de tajwid selon les besoins.'], ['Intermédiaire', 'Correction plus fine, lecture autonome des nouveaux versets, règles de tajwid étudiées progressivement.'], ['Avancé', 'Mémorisation en autonomie et étude approfondie des règles, à partir d’un texte comme Touhfat al-Atfal.']])}</div></section>
${hadith}${team('coran')}${offer('du cours de Coran')}${ask}`),

page('mutun-tajwid', 'Mutun et tajwid', 'Mémoriser les mutun (al-Jazariyya, al-Ajurroumiyya, 40 hadiths d’an-Nawawi) et apprendre le tajwid en ligne.', `
${top('Mémoriser les mutun, maîtriser le tajwid', 'Apprendre par cœur les textes de référence, en comprendre le sens et appliquer leurs règles, avec un professeur qui écoute et corrige.', matn)}
<section><div class="in cols"><div data-rise><h2>Trois textes au programme</h2><p class="intro">Chaque texte s’apprend passage par passage : on le récite, on l’explique, puis on le révise à chaque séance.</p></div>
${path([['Al-Jazariyya', 'Le poème d’Ibn al-Jazari sur le tajwid : points d’articulation, attributs des lettres et règles de récitation, appliqués sur le Coran à chaque séance.'], ['Al-Ajurroumiyya', 'Le texte de base de la grammaire arabe, mémorisé, expliqué et mis en pratique sur des phrases.'], ['Les 40 hadiths d’an-Nawawi', 'Quarante hadiths qui réunissent les fondements de la religion, appris avec leur sens et leurs leçons.']])}</div></section>
<section class="tint"><div class="in cols"><div data-rise><h2>Une séance type</h2></div><dl class="ways" data-rise><dt>Réciter</dt><dd>L’élève récite les passages déjà appris ; le professeur corrige la prononciation.</dd><dt>Comprendre</dt><dd>Le professeur explique le passage du jour, mot à mot puis dans son ensemble.</dd><dt>Mémoriser</dt><dd>Un nouveau passage est lu ensemble, à apprendre pour la séance suivante.</dd></dl></div></section>
${team('mutun')}${offer('du cours de mutun')}${ask}`),

page('tarifs', 'Formules et tarifs', 'Les formules des cours d’arabe, de Coran et de mutun en ligne, et comment le tarif est fixé.', `
${top('Formules et tarifs', 'Seul, à deux ou en groupe, de 1 à 4 heures par semaine. Le tarif se fixe avec l’administration.', '', false)}
<section><div class="in cols"><div data-rise><h2>Comment le tarif est fixé</h2><p class="intro">Il dépend du cours, de la formule et du nombre d’heures : nous vous le proposons avant le premier cours.</p><a class="btn" href="contact.html">Demander le tarif</a></div>
${path([['Vous choisissez', 'Le cours (arabe, Coran ou mutun), la formule et le nombre d’heures par semaine.'], ['L’administration vous répond', 'Elle vous propose un tarif adapté à votre choix.'], ['Le cours commence', 'Une fois le tarif convenu, vous retrouvez votre professeur en ligne.']])}</div></section>
<section><div class="in cols"><div data-rise><h2>Les formules</h2>${cta('S’inscrire')}</div>${ways}</div></section>${ask}`),

page('qui-sommes-nous', 'Qui sommes-nous ?', 'La démarche de l’institut et l’origine de son nom.', `
${top('Qui sommes-nous ?', 'Un institut en ligne consacré à la langue arabe et au Coran, pensé pour les francophones.', '', false)}
<section><div class="in cols"><div data-rise><h2>Pourquoi «&nbsp;Al&nbsp;Otrouja&nbsp;»&nbsp;?</h2></div><div class="prose" data-rise><p>L’otrouja, <span lang="ar" dir="rtl">الأترجة</span>, est le cédrat : un agrume au parfum marqué et au goût agréable. Le Prophète ﷺ lui a comparé le croyant qui récite le Coran.</p><p>Ce nom dit ce que nous cherchons à transmettre : une récitation belle à entendre, et une langue comprise de l’intérieur.</p></div></div></section>${hadith}
<section><div class="in cols"><div data-rise><h2>Notre façon d’enseigner</h2></div><dl class="ways" data-rise><dt>Pas à pas</dt><dd>On n’avance que sur des bases solides.</dd><dt>À l’écoute</dt><dd>Le professeur s’adapte au niveau et au rythme de l’élève.</dd><dt>Avec régularité</dt><dd>Un horaire fixe chaque semaine, et de la révision à chaque séance.</dd></dl></div></section>${ask}`),

page('inscription', 'Inscription aux cours', 'Formulaire d’inscription aux cours d’arabe et de Coran en ligne.', `
${top('Inscription', 'Quelques questions pour préparer votre premier cours.', '', false)}
<section><form class="in form" data-kind="Inscription" novalidate>
<fieldset><legend>Vous</legend><div class="grid">${field('nom', 'Nom et prénom', 'text', 'required autocomplete="name"')}${field('age', 'Âge de l’élève', 'number', 'required min="3" max="110" inputmode="numeric"')}${field('ville', 'Ville et pays', 'text', 'autocomplete="address-level2"')}${field('tel', 'Téléphone (WhatsApp)', 'tel', 'required autocomplete="tel"')}${choice('section', 'Section', ['Homme', 'Femme'])}</div></fieldset>
<fieldset><legend>Le cours</legend><div class="grid">${choice('cours', 'Cours souhaité', ['Arabe', 'Coran', 'Mutun et tajwid', 'Plusieurs'])}${choice('formule', 'Formule', c.formules)}${select('heures', 'Heures par semaine', ['1 h', '2 h', '3 h', '4 h', 'À définir ensemble'])}${select('niveau', 'Votre niveau', ['Je débute', 'Je lis l’arabe', 'J’ai déjà étudié la langue'])}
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
const todo = [!c.whatsapp && 'whatsapp', !c.email && 'email', !c.telegram && 'telegram', ...Object.keys(c.legal).map(k => !c.legal[k] && `legal.${k}`)].filter(Boolean);
if (todo.length) console.log(`À compléter dans site.config.mjs : ${todo.join(', ')}`);
