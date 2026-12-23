// Tout ce qui change souvent se règle ici. Ensuite : node build.mjs
export default {
  nom: 'Merkez Al Otrouja',
  // Numéro WhatsApp au format international, chiffres seulement. Ex. : '33600000000'
  whatsapp: '',
  email: '',
  // Lien complet de la chaîne. Ex. : 'https://t.me/votrechaine'
  telegram: '',

  // Passez à true quand les montants ci-dessous sont les vôtres :
  // la mention « Tarifs donnés à titre d'exemple » disparaît alors du site.
  tarifsConfirmes: false,
  formules: ['Particulier', 'Binôme', 'Groupe'],
  // [heures par mois, heures par semaine, particulier, binôme, groupe] en euros
  tarifs: {
    arabe: [[4, 1, 24, 15, 12], [8, 2, 48, 30, 24], [12, 3, 72, 45, 36], [16, 4, 96, 60, 48]],
    coran: [[4, 1, 20, 14, 10], [8, 2, 40, 28, 20], [12, 3, 60, 42, 30], [16, 4, 80, 56, 40]],
  },

  // Obligatoire en France avant la mise en ligne (page Mentions légales)
  legal: { editeur: '', adresse: '', directeur: '', hebergeur: '' },
};
