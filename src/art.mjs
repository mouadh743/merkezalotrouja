// Illustrations SVG dessinées pour le site.
const FRUIT = 'M0 0C34-5 66 18 72 64C78 110 54 150 25 172C14 181 8 194 0 200C-8 194-14 181-25 172C-54 150-78 110-72 64C-66 18-34-5 0 0Z';
const LEAF = 'M0 0C22-36 82-46 134-6C92 26 32 30 0 0Z';
const leaf = (x, y, r, s, c = '#4f7a3a') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g class="leaf"><path d="${LEAF}" fill="${c}"/><path d="M0 0C32 30 92 26 134-6Q64-16 0 0Z" fill="#000" opacity=".2"/><path d="M4 0Q64-16 126-6" fill="none" stroke="#b9cf7d" stroke-width="2" opacity=".7"/></g></g>`;
const fruit = (x, y, s, id) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="fruit">
<clipPath id="${id}"><path d="${FRUIT}"/></clipPath><path d="${FRUIT}" fill="url(#zest)"/>
<g clip-path="url(#${id})"><path d="M40-10C66 60 50 140-14 204L90 210V-10Z" fill="#b9801c" opacity=".5"/>
<path d="M-46 38C-58 70-52 106-36 130" fill="none" stroke="#fff6b8" stroke-width="9" stroke-linecap="round" opacity=".75"/>
<g fill="none" stroke="#a8741a" stroke-width="2.4" stroke-linecap="round" opacity=".55"><path d="M-14 34q6-6 12 0M14 62q6-6 12 0M-22 78q6-6 12 0M4 100q6-6 12 0M-18 122q6-6 12 0M22 126q6-6 12 0M0 148q5-5 10 0M34 92q5-5 10 0"/></g></g>
<path d="M-16 5Q-7-9 0-9T16 5Q7 1 0 7Q-7 1-16 5Z" fill="#4f7a3a"/></g></g>`;
const blossom = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="bloom">${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a})" d="M0 0C-15-12-13-36 0-42C13-36 15-12 0 0Z" fill="#fffdf2" stroke="#d9dcc0" stroke-width="1.5"/>`).join('')}<circle r="7" fill="#f2cf3b"/></g></g>`;
const ARCH = 'M50 640V285C50 170 190 120 300 16C410 120 550 170 550 285V640Z';

export const hero = `<svg class="scene" viewBox="0 0 600 660" role="img" aria-label="Une branche de cédratier chargée de fruits, dans une fenêtre en arc, au-dessus d'un livre ouvert">
<defs><linearGradient id="zest" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe45c"/><stop offset="1" stop-color="#e2ac25"/></linearGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1d3a2f"/><stop offset=".62" stop-color="#7d8a4a"/><stop offset="1" stop-color="#e9c768"/></linearGradient>
<pattern id="star" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M30 4L37 23L56 30L37 37L30 56L23 37L4 30L23 23ZM0 0L23 23M60 0L37 23M0 60L23 37M60 60L37 37" fill="none" stroke="#e8c96b" stroke-width="1.6"/></pattern>
<clipPath id="arch"><path d="${ARCH}"/></clipPath></defs>
<g clip-path="url(#arch)"><rect width="600" height="660" fill="url(#sky)"/><circle class="sun" cx="300" cy="455" r="128" fill="#fbe9a6" opacity=".85"/>
<path d="M0 505Q120 440 250 492T600 470V660H0Z" fill="#7a8240"/><path d="M0 550Q160 500 320 545T600 530V660H0Z" fill="#4d5f30"/>
<path d="${ARCH}M96 640H504V300C504 205 390 160 300 78C210 160 96 205 96 300Z" fill="#141a12" fill-rule="evenodd"/><path d="${ARCH}M96 640H504V300C504 205 390 160 300 78C210 160 96 205 96 300Z" fill="url(#star)" fill-rule="evenodd" opacity=".55"/></g>
<path class="draw" pathLength="1" d="${ARCH}" fill="none" stroke="#d9b14f" stroke-width="5"/>
<path class="draw" pathLength="1" d="M96 640V300C96 205 210 160 300 78C390 160 504 205 504 300V640" fill="none" stroke="#d9b14f" stroke-width="2.5"/>
<g class="book"><path d="M130 640L300 652L470 640L456 556Q380 536 300 566Q220 536 144 556Z" fill="#7a4a18"/><path d="M148 628L160 550Q236 530 300 562V640Q230 612 148 628Z" fill="#fffbea"/><path d="M452 628L440 550Q364 530 300 562V640Q370 612 452 628Z" fill="#efe6c4"/>
<g stroke="#8a7b45" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"><path d="M178 562Q236 550 284 572M174 578Q234 566 284 588M171 594Q232 582 284 604M422 562Q364 550 316 572M426 578Q366 566 316 588M429 594Q368 582 316 604"/></g></g>
<rect x="24" y="636" width="552" height="24" rx="4" fill="#c79a3a"/><rect x="24" y="650" width="552" height="10" fill="#8f6a20"/>
<g class="bough">${leaf(150, 176, 200, .8, '#3d6430')}${leaf(330, 172, -50, .9, '#3d6430')}
<path class="draw" pathLength="1" d="M8 220C110 150 210 150 330 178S500 200 592 130" fill="none" stroke="#5b4322" stroke-width="11" stroke-linecap="round"/>
<path class="draw" pathLength="1" d="M250 163C290 130 330 118 372 122" fill="none" stroke="#5b4322" stroke-width="6" stroke-linecap="round"/>
${leaf(110, 172, -58, .85)}${leaf(200, 158, 128, .9)}${leaf(372, 122, -12, .85)}${leaf(290, 170, 62, .8, '#64913f')}${leaf(450, 190, 76, .95, '#64913f')}${leaf(505, 178, -40, .8)}
${fruit(222, 164, 1.36, 'f1')}${fruit(396, 190, 1.05, 'f2')}${blossom(96, 186, .8)}${blossom(330, 122, .62)}${blossom(528, 170, .7)}</g></svg>`;

export const mark = `<svg viewBox="-80 -62 160 268" aria-hidden="true"><path d="${FRUIT}" fill="#f2cf3b"/><path d="M40-2C66 60 50 140 0 200C8 194 14 181 25 172C54 150 78 110 72 64C68 30 56 8 40-2Z" fill="#c78f22"/><path transform="translate(0 0) rotate(-28) scale(.62)" d="${LEAF}" fill="#7ba24a"/></svg>`;

const sq = (r, a) => `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" transform="rotate(${a})"/>`;
export const rosette = `<svg class="rosette" viewBox="-200 -200 400 400" role="img" aria-label="Rosace ornementale, comme celles qui marquent les versets">
<circle r="194" fill="#24402f"/><g class="r1" fill="#d9b14f">${sq(130, 0)}${sq(130, 45)}</g><g class="r2" fill="#173024">${sq(116, 0)}${sq(116, 45)}</g>
<g class="r2" fill="none" stroke="#f2cf3b" stroke-width="2.5">${Array.from({ length: 16 }, (_, i) => `<ellipse rx="24" ry="58" cy="-62" transform="rotate(${i * 22.5})"/>`).join('')}</g>
<g class="r1" fill="none" stroke="#d9b14f" stroke-width="3">${sq(134, 22.5)}${sq(134, 67.5)}</g><circle r="56" fill="#f2cf3b"/><text y="21" text-anchor="middle" font-family="Amiri,serif" font-weight="700" font-size="50" fill="#173024" direction="rtl" lang="ar">اقرأ</text></svg>`;

export const waves = `<div class="waves" aria-hidden="true"><svg viewBox="0 0 2400 160" preserveAspectRatio="none"><path class="w1" d="M0 90C150 20 300 20 480 80S820 150 1000 80S1350 10 1560 74S1900 140 2080 80S2300 40 2400 70V160H0Z" fill="#d9b14f"/><path class="w2" d="M0 100C200 160 330 60 540 72S900 150 1120 104S1480 40 1700 96S2100 150 2400 84V160H0Z" fill="#fff"/></svg></div>`;

export const twig = `<svg class="twig" viewBox="0 0 560 330" aria-hidden="true"><defs><linearGradient id="zest" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe45c"/><stop offset="1" stop-color="#e2ac25"/></linearGradient></defs>
${leaf(180, 74, 150, .9, '#3d6430')}<path class="draw" pathLength="1" d="M580-10C470 70 330 40 210 72S90 70 40 96" fill="none" stroke="#5b4322" stroke-width="10" stroke-linecap="round"/>
${leaf(100, 78, 120, .8)}${leaf(260, 60, -120, .7)}${leaf(420, 48, 70, 1.05, '#64913f')}${leaf(330, 56, 105, .8, '#64913f')}${fruit(214, 70, 1.05, 't1')}${fruit(376, 52, 1.25, 't2')}${blossom(52, 94, .8)}${blossom(300, 56, .7)}</svg>`;
