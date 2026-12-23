# Merkez Al Otrouja

Site vitrine de l'institut (arabe et Coran en ligne). HTML statique, animations GSAP, aucune dépendance à installer.

- `site.config.mjs` : WhatsApp, e-mail, Telegram, tarifs, mentions légales
- `build.mjs` : textes et structure des pages
- `src/assets/` : styles, animations (`site.js`), polices, GSAP
- `docs/` : le site généré, à héberger tel quel (ne pas modifier à la main)

Après chaque modification (Node 18 ou plus récent) :

```bash
node build.mjs
```

Pour GitHub Pages : Settings → Pages → Deploy from a branch → dossier `/docs`.

Pour Netlify : `netlify.toml` indique déjà le dossier à publier (`docs`) et la commande de build. En glisser-déposer, déposez le dossier `docs/` (pas tout le projet).
