/**
 * French dictionary — source of truth for all translatable UI copy.
 */
export const dictionary = {
  meta: {
    title: "SpeakUp Camp — Camp de langue en ligne pour enfants au Maroc | Juillet 2026",
    description:
      "Camp intensif de français et d'anglais 100% en ligne pour enfants de 8 à 16 ans au Maroc. 12 sessions live en juillet 2026, petits groupes, atelier IA et certificat. Tarif early bird.",
    keywords: [
      "camp anglais été Maroc",
      "cours français en ligne enfants Casablanca",
      "stage langue juillet en ligne Maroc",
      "camp de langue enfants Maroc",
      "apprendre anglais enfant Rabat",
    ],
    ogAlt: "SpeakUp Camp — camp de langue en ligne pour enfants, juillet 2026",
  },
  site: {
    brand: "SpeakUp Camp",
    tagline: "Camp intensif de langue — Juillet 2026",
    trackFr: "Camp Prends la Parole",
    trackEn: "SpeakUp Camp",
    trackSubtitle: "Camp Prends la Parole · SpeakUp Camp",
    timezoneLabel: "Maroc · GMT+1",
    limitedSeats: "places limitées",
  },
  nav: {
    programme: "Programme",
    coach: "La coach",
    reviews: "Avis",
    pricing: "Tarif",
    faq: "FAQ",
    reserve: "Je réserve",
  },
  hero: {
    badge: "places limitées",
    title: "Votre enfant prend la parole. Pour de vrai. En 1 mois.",
    subtitleBefore: "Un camp intensif de langue, 100% en ligne, pour les enfants de",
    ageRange: "8 à 16 ans",
    subtitleAfter:
      ". En un mois, votre enfant casse la barrière de la communication, s'exprime avec aisance en français ou en anglais, et repart avec un vrai projet créé grâce à l'intelligence artificielle.",
    ctaPrimary: "Je réserve ma place maintenant",
    ctaSecondary: "Découvrir le programme",
    earlyBirdLine: "Tarif early bird : {price} {currency} jusqu'au {deadline} · Premier cours {firstSession}",
  },
  countdown: {
    label: "Offre de lancement",
    until: "jusqu'au {deadline}",
    seatsLeft: "Il reste {total} places ({fr} en français · {en} en anglais)",
    days: "jours",
    hours: "h",
    minutes: "min",
    seconds: "sec",
    expired: "Offre early bird terminée — places encore disponibles",
    loading: "Chargement…",
  },
  stats: [
    { value: "10", label: "enfants max par groupe" },
    { value: "12", label: "sessions live en juillet" },
    { value: "100%", label: "en ligne, de partout" },
    { value: "8–16", label: "ans, tous niveaux" },
  ],
  problem: {
    eyebrow: "Le problème",
    title: "L'été qui passe… et les langues qui s'oublient",
    subtitle:
      "Chaque année, c'est la même chose. Juillet arrive, l'école s'arrête, et en septembre votre enfant a tout oublié. Ou pire : il hésite encore, rougit, refuse de parler.",
    items: [
      {
        icon: "😶",
        title: "La peur de parler",
        desc: "Les cours ne suffisent pas à briser le blocage. L'enfant connaît la règle mais ne parle pas.",
      },
      {
        icon: "🔄",
        title: "L'été efface tout",
        desc: "Sans pratique régulière, les acquis fondent vite. L'année suivante repart à zéro.",
      },
      {
        icon: "😴",
        title: "Les méthodes ennuyeuses",
        desc: "Les cours classiques n'engagent pas. Les enfants décrochent au bout de 10 minutes.",
      },
      {
        icon: "🤖",
        title: "L'IA arrive, ils ne sont pas prêts",
        desc: "La langue et la technologie vont ensemble aujourd'hui. Ne pas les préparer, c'est les laisser derrière.",
      },
    ],
  },
  solution: {
    eyebrow: "La solution",
    title: "Un camp d'été qui change vraiment les choses",
    subtitle:
      "Pas un énième cours en ligne. Une méthode vivante, par l'action, pensée pour faire parler votre enfant dès la première session.",
    points: [
      "Sessions live interactives et dynamiques, pas de vidéos préenregistrées",
      "Méthode par l'action : on parle, on crée, on joue dans la langue",
      "Groupe de 10 enfants max pour un suivi vraiment personnalisé",
      "Une semaine entière dédiée à la création avec l'IA",
      "Rapport de progression envoyé aux parents chaque semaine",
      "Certificat de réussite SpeakUp Camp remis à la fin du mois",
    ],
    cta: "Je réserve la place de mon enfant",
  },
  tracks: {
    eyebrow: "Choisir la langue",
    title: "Deux camps, une seule mission : faire parler votre enfant",
    subtitle:
      "Vous choisissez la langue. Le programme, la méthode et l'encadrement sont identiques.",
    seatsLeft: "{count} places restantes",
    book: "Réserver →",
    whatsappIntro: "Je souhaite inscrire mon enfant au {trackName} ({lang}). Y a-t-il encore des places ?",
    items: [
      {
        flag: "🇫🇷",
        name: "Camp Prends la Parole",
        langKey: "fr" as const,
        langLabel: "français",
        desc: "Pour les enfants qui apprennent le français ou veulent gagner en fluidité, en confiance et en aisance dans la langue de Molière.",
      },
      {
        flag: "🇬🇧",
        name: "SpeakUp Camp",
        langKey: "en" as const,
        langLabel: "anglais",
        desc: "Pour les enfants qui veulent parler anglais avec aisance, sans hésitation, et comprendre le monde moderne qui parle cette langue.",
      },
    ],
  },
  forWho: {
    eyebrow: "Pour qui ?",
    title: "Ce camp est fait pour votre enfant",
    subtitle:
      "Pas besoin d'un niveau avancé. Conçu pour les 8 à 16 ans. Si votre enfant se reconnaît dans l'un de ces profils, il est exactement au bon endroit.",
    items: [
      {
        icon: "🌱",
        title: "Il débute dans la langue",
        desc: "Peu ou pas d'expérience en français ou en anglais ? C'est exactement le point de départ idéal.",
      },
      {
        icon: "🤐",
        title: "Il comprend mais ne parle pas",
        desc: "Il connaît des mots, il suit en classe, mais au moment de parler il bloque. La peur de l'erreur le retient.",
      },
      {
        icon: "🚀",
        title: "Il veut des résultats rapides",
        desc: "Votre enfant veut progresser vite et sentir la différence en un mois. Il est prêt à s'investir.",
      },
      {
        icon: "✨",
        title: "Il est curieux et créatif",
        desc: "Il aime créer, découvrir, expérimenter. Le module IA et le projet final vont l'emballer.",
      },
    ],
  },
  program: {
    eyebrow: "Le programme",
    title: "4 semaines. 1 transformation.",
    subtitle:
      "Chaque semaine a un objectif clair. On avance ensemble, étape par étape, jusqu'à la grande présentation finale en juillet.",
    items: [
      {
        week: "Semaine 1",
        icon: "🔓",
        title: "Déverrouiller",
        desc: "Briser la peur de parler : vocabulaire essentiel, jeux de rôle, confiance de base. On entre dans la langue sans stress.",
      },
      {
        week: "Semaine 2",
        icon: "🏗️",
        title: "Construire",
        desc: "Grammaire vivante à travers des histoires, des débats simples, des mini-défis. La structure qui soutient la parole.",
      },
      {
        week: "Semaine 3",
        icon: "🤖",
        title: "Créer avec l'IA",
        desc: "Chaque enfant crée son propre projet interactif dans la langue avec des outils IA. Double apprentissage : langue et technologie.",
      },
      {
        week: "Semaine 4",
        icon: "🏆",
        title: "Performer",
        desc: "Présentation finale, simulation de vraie conversation, remise du certificat. L'enfant prouve sa transformation.",
      },
    ],
  },
  included: {
    eyebrow: "Ce qui est inclus",
    title: "Tout ce que votre enfant reçoit",
    badgeIncluded: "Inclus",
    badgeBonus: "Bonus exclusif",
    items: [
      {
        icon: "🎥",
        title: "12 sessions live interactives",
        desc: "Lundi, mercredi, vendredi, 9h30 à 11h00 (heure du Maroc, GMT+1). Sur Google Meet, en direct.",
      },
      {
        icon: "📊",
        title: "Rapport parental hebdomadaire",
        desc: "Chaque semaine, vous recevez un compte-rendu détaillé des progrès de votre enfant.",
      },
      {
        icon: "💬",
        title: "Groupe privé parents WhatsApp",
        desc: "Ressources, conseils et soutien continu entre les sessions.",
      },
      {
        icon: "🎓",
        title: "Certificat personnalisé",
        desc: "À la fin du mois, chaque enfant reçoit un certificat de réussite SpeakUp Camp avec son nom.",
      },
      {
        icon: "🔁",
        title: "Replays des sessions",
        desc: "Si votre enfant rate une session, le replay est disponible pour ne rien manquer.",
      },
      {
        icon: "🤖",
        title: "Atelier IA inclus",
        desc: "Une semaine entière à créer avec l'intelligence artificielle. Un skill rare que peu d'enfants ont aujourd'hui.",
        badge: "bonus" as const,
      },
    ],
  },
  coach: {
    eyebrow: "Votre coach",
    name: "Fadwa Naboulssi",
    role: "Experte en communication · prof de français & anglais · coach · spécialiste IA",
    credentials: [
      "🎓 Master Business",
      "🌍 Bilingue FR/EN",
      "🤖 AI Educator",
      "🎤 Coach communication",
      "📱 Marketing digital",
      "✍️ Branding",
    ],
    bio: "Je ne suis pas une prof classique. Mon parcours s'est construit dans le monde de l'entreprise, au Maroc et à l'international, en coaching, communication, marketing et soft skills. Parce que je crois profondément à l'enfance et au potentiel de chaque enfant, j'ai voulu mettre tout ça à leur service. J'apprends à vos enfants quelque chose que l'école ne donne pas : le courage de s'exprimer dans le monde tel qu'il est aujourd'hui.",
    videoPlaceholder: "Vidéo de présentation « Rencontrez Fadwa » — à venir",
    photoAlt: "Photo de Fadwa Naboulssi",
  },
  testimonials: {
    eyebrow: "Ils en parlent",
    title: "Ce que disent les parents",
    verified: "Avis vérifié",
    credentialLabel: "Recommandation professionnelle",
    items: [
      {
        name: "Nadia R.",
        role: "Maman de Yasmine",
        childAge: "11 ans",
        city: "Casablanca",
        track: "🇬🇧 Anglais",
        quote:
          "En 3 semaines, ma fille a commencé à regarder des dessins animés en anglais volontairement. Elle ne voulait même plus s'arrêter. Fadwa a une façon d'enseigner qui donne vraiment envie.",
      },
      {
        name: "Karim T.",
        role: "Papa d'Adam",
        childAge: "13 ans",
        city: "Rabat",
        track: "🇫🇷 Français",
        quote:
          "Mon fils était très timide à l'oral. Après un mois, il a présenté un projet entier en français devant toute sa famille. On n'en revenait pas. Fadwa ne laisse aucun enfant derrière.",
      },
    ],
    credential: {
      name: "Fatima L.",
      role: "Collègue éducatrice",
      city: "Agadir",
      quote:
        "Une énergie rare, une pédagogie moderne, et une capacité à expliquer les choses clairement et avec enthousiasme. Professionnelle et humaine à la fois.",
    },
  },
  guarantee: {
    headline: "Zéro risque pour vous",
    promise:
      "Si à la fin du mois vous n'observez pas de progrès visibles et mesurables chez votre enfant à l'oral, nous vous offrons un deuxième mois complet, gratuitement.",
    condition:
      "Seule condition, simple et juste : que votre enfant ait participé aux sessions du camp. C'est notre engagement, parce que nous croyons en notre méthode.",
  },
  pricing: {
    eyebrow: "Tarif",
    title: "Rejoignez l'aventure",
    launchBadge: "Prix de lancement · early bird",
    validUntil: "Valable jusqu'au {deadline} · ensuite {regular} {currency}",
    anchor:
      "💡 Soit bien moins qu'un mois de cours particuliers ({anchor}) — pour 12 sessions live encadrées.",
    rows: [
      {
        icon: "🏦",
        text: "Paiement par virement bancaire (CIH, Attijariwafa Bank, BMCE…) ou CashPlus.",
      },
      {
        icon: "🔁",
        text: "Paiement en 2 fois possible : {installment} (acompte + solde), sur demande.",
      },
      { icon: "🧾", text: "Facture / reçu remis sur simple demande." },
      {
        icon: "💬",
        text: "Confirmation rapide par WhatsApp. Premier cours : {firstSession}.",
      },
      {
        icon: "↩️",
        text: "Annulation et remboursement intégral possibles jusqu'à {cancellationDeadline}.",
      },
    ],
    cta: "Je m'inscris maintenant",
    footnote:
      "Max 10 enfants par groupe · places limitées · langue au choix (français ou anglais) · {timezone}",
  },
  leadForm: {
    title: "Réservez en 30 secondes",
    subtitle:
      "Remplissez ces quelques infos : on prépare votre message WhatsApp et on vous confirme la disponibilité.",
    childName: "Prénom de l'enfant",
    childNamePlaceholder: "Yasmine",
    age: "Âge (8–16 ans)",
    agePlaceholder: "11",
    city: "Ville",
    cityPlaceholder: "Casablanca",
    preferredLang: "Langue souhaitée",
    langFr: "🇫🇷 Français",
    langEn: "🇬🇧 Anglais",
    submit: "Continuer sur WhatsApp",
    privacyNote:
      "Aucune donnée n'est stockée ici — le message s'ouvre directement dans votre WhatsApp.",
  },
  faq: {
    eyebrow: "Questions fréquentes",
    title: "On répond à tout",
    items: [
      {
        q: "Quel niveau faut-il pour s'inscrire ?",
        a: "Tous les niveaux sont acceptés, débutant inclus. Le camp s'adapte au groupe. L'objectif n'est pas un niveau académique, c'est la confiance à l'oral.",
      },
      {
        q: "Pour quel âge est le camp ?",
        a: "Le camp est conçu pour les enfants de 8 à 16 ans. Les outils et activités, y compris l'atelier IA, sont adaptés à cette tranche d'âge. Aucune compétence technique requise.",
      },
      {
        q: "Quels sont les horaires et le fuseau horaire ?",
        a: "Les sessions ont lieu lundi, mercredi et vendredi, de 9h30 à 11h00, heure du Maroc (GMT+1). Elles tombent pendant les vacances scolaires marocaines de juillet.",
      },
      {
        q: "De quoi mon enfant a-t-il besoin pour participer ?",
        a: "Une connexion internet stable, un ordinateur ou une tablette, et un micro/casque. Les sessions se font sur Google Meet.",
      },
      {
        q: "Mon enfant peut-il faire les deux langues ?",
        a: "Oui, si des places sont disponibles dans les deux cohortes. Contactez-nous sur WhatsApp pour vérifier la disponibilité.",
      },
      {
        q: "Nous vivons à l'étranger (MRE), pouvons-nous participer ?",
        a: "Bien sûr. Le camp est 100% en ligne et ouvert aux familles marocaines partout dans le monde. Vérifiez simplement la compatibilité des horaires (GMT+1) avec votre fuseau.",
      },
      {
        q: "Que se passe-t-il si mon enfant rate une session ?",
        a: "Un replay de chaque session est disponible. Votre enfant peut le regarder à son rythme et rattraper avant la session suivante.",
      },
      {
        q: "Comment payer, et puis-je avoir une facture ?",
        a: "Paiement par virement bancaire (CIH, Attijariwafa Bank, BMCE…) ou CashPlus. Un paiement en 2 fois (2 × 500 DH) est possible sur demande. Une facture/un reçu vous est remis sur simple demande. La confirmation se fait par WhatsApp.",
      },
      {
        q: "Quelle est la politique d'annulation ?",
        a: "Vous pouvez annuler et être intégralement remboursé jusqu'au 2 juillet (avant la première session). Après le début du camp, c'est notre garantie de progrès qui s'applique.",
      },
      {
        q: "Comment fonctionne la garantie ?",
        a: "Si à la fin du mois vous ne constatez pas de progrès visibles chez votre enfant à l'oral, nous vous offrons un deuxième mois complet gratuitement. Seule condition : que votre enfant ait participé aux sessions du camp.",
      },
    ],
  },
  finalCta: {
    title: "Votre enfant mérite cet été",
    subtitle:
      "{seats} places restantes. Tout {month}. Une transformation qui dure toute la vie. Ne laissez pas passer cette chance.",
    ctaPrimary: "Réserver une place maintenant",
    ctaSecondary: "Poser une question",
    footnote: "Une question ? WhatsApp direct ({phone}), réponse en moins de 24h.",
  },
  footer: {
    rights: "Tous droits réservés.",
    privacy: "Politique de confidentialité & consentement parental",
    whatsapp: "WhatsApp",
  },
  floating: {
    ariaLabel: "Nous contacter sur WhatsApp",
    stickyCta: "Je réserve ma place",
    until: "jusqu'au {deadline}",
  },
  cta: {
    default: "Je réserve ma place",
  },
  dates: {
    earlyBirdLabel: "25 juin",
    firstSession: "mercredi 2 juillet",
    cancellationDeadline: "le 2 juillet",
    month: "juillet 2026",
  },
  whatsapp: {
    register:
      "Bonjour {brand} ! Je souhaite inscrire mon enfant au camp de {month}. Pouvez-vous me donner les détails et confirmer la disponibilité ?",
    question: "Bonjour {brand} ! J'ai une question concernant le camp de langue.",
    leadIntro: "Je souhaite inscrire mon enfant au camp :",
    leadName: "Prénom",
    leadAge: "Âge",
    leadCity: "Ville",
    leadLang: "Langue souhaitée",
    leadConfirm: "Merci de me confirmer la disponibilité et les prochaines étapes.",
    langFr: "Français (Camp Prends la Parole)",
    langEn: "Anglais (SpeakUp Camp)",
    langUndefined: "à définir",
    greeting: "Bonjour {brand} !",
  },
  privacy: {
    metaTitle: "Confidentialité & consentement parental — {brand}",
    metaDescription:
      "Politique de confidentialité, sécurité des enfants et consentement parental pour le camp de langue en ligne SpeakUp Camp.",
    back: "← Retour à l'accueil",
    title: "Politique de confidentialité & consentement parental",
    updated: "Dernière mise à jour : juin 2026.",
    intro:
      "{brand} — camp de langue en ligne pour enfants (8–16 ans).",
    sections: [
      {
        title: "Qui sommes-nous",
        body: "{brand} propose un camp intensif de langue 100% en ligne, animé par Fadwa Naboulssi. Les sessions se déroulent en direct sur Google Meet. Pour toute question relative à vos données, contactez-nous sur WhatsApp ou au {phone}.",
      },
      {
        title: "Données que nous collectons",
        body: "Lors de l'inscription, nous recueillons uniquement les informations nécessaires : prénom de l'enfant, âge, ville, langue choisie, et les coordonnées du parent (numéro WhatsApp). Aucune donnée de paiement n'est stockée sur ce site : les paiements se font par virement bancaire ou CashPlus, hors plateforme.",
      },
      {
        title: "Consentement parental",
        body: "La participation d'un enfant mineur requiert le consentement explicite d'un parent ou tuteur légal. En inscrivant votre enfant, vous confirmez être son représentant légal et autoriser sa participation aux sessions live et l'utilisation des outils pédagogiques (Google Meet, outils d'IA adaptés aux enfants).",
      },
      {
        title: "Sessions live, replays et enregistrements",
        body: "Les sessions peuvent être enregistrées afin de fournir les replays aux familles inscrites. Ces enregistrements sont réservés à un usage pédagogique interne au groupe et ne sont pas diffusés publiquement sans votre accord écrit préalable.",
      },
      {
        title: "Groupe WhatsApp parents",
        body: "Un groupe WhatsApp privé est réservé aux parents pour le partage de ressources et le suivi. Les enfants n'y figurent pas et aucun numéro personnel d'enfant n'y est exposé. Le respect mutuel et la confidentialité des échanges y sont la règle.",
      },
      {
        title: "Outils tiers",
        body: "Nous utilisons Google Meet (visioconférence), WhatsApp (communication) et des outils d'IA éducatifs sélectionnés pour leur adéquation avec un jeune public. Chacun de ces services dispose de sa propre politique de confidentialité.",
      },
      {
        title: "Vos droits",
        body: "Vous pouvez à tout moment demander l'accès, la rectification ou la suppression des données concernant votre enfant en nous contactant sur WhatsApp ou au {phone}.",
      },
    ],
    disclaimer:
      "Ce document est fourni à titre informatif et sera adapté à la réglementation applicable (notamment la loi marocaine 09-08 relative à la protection des données personnelles).",
  },
} ;

export type Dictionary = typeof dictionary;
