// Tout ce qui change souvent se règle ici. Ensuite : node build.mjs
export default {
  nom: 'Merkez Al Otrouja',
  // Numéro WhatsApp au format international, chiffres seulement. Ex. : '33600000000'
  whatsapp: '',
  email: '',
  // Lien complet de la chaîne. Ex. : 'https://t.me/votrechaine'
  telegram: '',

  formules: ['Particulier', 'Binôme', 'Groupe'],
  // Le tarif n'est pas affiché : il se fixe avec l'administration (pages de cours et page Tarifs).

  // Enseignantes affichées sur chaque page de cours. Liste vide = section masquée.
  enseignantes: {
    arabe: ['Hanan Mhira', 'Ibtisam Mhira'],
    coran: ['Hanan Mhira', 'Ibtisam Mhira'],
    mutun: ['Hanan Mhira', 'Ibtisam Mhira'],
  },

  // Obligatoire en France avant la mise en ligne (page Mentions légales)
  legal: { editeur: '', adresse: '', directeur: '', hebergeur: '' },
};
