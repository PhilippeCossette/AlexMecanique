import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  CarFront,
  CircleGauge,
  ClipboardCheck,
  Disc3,
  Flame,
  Handshake,
  MessageCircle,
  ShieldCheck,
  Thermometer,
  Wrench,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  TOUT LE CONTENU DU SITE EST ICI.                                   */
/*  Change un texte, un service ou un avis ici : les sections suivent. */
/*  Les lignes marquées « À CONFIRMER » doivent être validées avec Alex.*/
/* ------------------------------------------------------------------ */

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Photo de la tuile, ex. '/images/freins.jpg'. Vide = décor par défaut. */
  image?: string;
  highlight?: boolean;
};

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type Review = {
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
};

export type DayHours = {
  /** 0 = dimanche, 1 = lundi, ... 6 = samedi (comme Date.getDay()) */
  day: number;
  label: string;
  /** null = fermé. Format 24 h "HH:MM". */
  open: string | null;
  close: string | null;
};

export const site = {
  name: "Alex Mécanique",
  partner: "Radiateurs M.R",

  /**
   * À CONFIRMER AVANT LA MISE EN LIGNE : adresse complète du site, sans « / » à la fin.
   * Ex. "https://alexmecanique.ca". Sert au lien canonique, au sitemap, aux aperçus
   * de partage (Facebook, iMessage…) et aux données pour Google et les IA.
   */
  url: "",

  seo: {
    title: "Alex Mécanique | Garage et radiateurs à Trois-Rivières",
    description:
      "Garage de mécanique générale et spécialiste en radiateurs à Trois-Rivières. Entretien, réparation, soudure spécialisée. 4,9 ★ sur Google.",
    /** Image d'aperçu quand on partage le lien (idéalement 1200 × 630). */
    ogImage: "/images/og.jpg",
  },

  contact: {
    phone: "(819) 378-2031",
    phoneHref: "tel:+18193782031",
    // À CONFIRMER : courriel d'Alex
    email: "",
    address: {
      street: "465, rue Bertrand",
      city: "Trois-Rivières",
      province: "QC",
      postalCode: "G8T 5Y4",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Alex+M%C3%A9canique+465+Rue+Bertrand+Trois-Rivi%C3%A8res",
    mapsEmbed:
      "https://www.google.com/maps?q=Alex+M%C3%A9canique,+465+Rue+Bertrand,+Trois-Rivi%C3%A8res,+QC&output=embed",
    // À CONFIRMER : lien de la page Facebook
    facebook: "https://www.facebook.com/",
  },

  /**
   * Photos : dépose les fichiers dans /public/images puis mets le chemin ici,
   * ex. hero: '/images/hero.jpg'. Vide = décor automatique.
   */
  images: {
    hero: "/images/hero-web.webp",
    radiator: "",
    shop: "",
    about: "",
  },

  google: {
    rating: 4.9,
    reviewCount: 67,
  },

  nav: [
    { label: "Services", href: "#services" },
    { label: "Pourquoi nous", href: "#pourquoi" },
    { label: "Avis", href: "#avis" },
    { label: "À propos", href: "#a-propos" },
    { label: "Contact", href: "#heures" },
  ],

  headerCta: "Prendre rendez-vous",

  hero: {
    titleLine1: "Mécanique honnête,",
    titleAccent: "prix justes.",
    subtitle:
      "Entretien, réparation et radiateurs, faits avec soin. On vous explique tout avant de toucher à votre véhicule.",
    primaryCta: "Appeler",
    secondaryCta: "Nos services",
    badge: {
      title: "Nouveau service !",
      checks: ["Réparation", "Entretien", "Soudure spécialisée"],
    },
  },

  quickForm: {
    title: "Demande de rendez-vous",
    submit: "Envoyer la demande",
    success: "Merci ! On vous rappelle dans les plus brefs délais.",
    error: "Oups, l'envoi n'a pas fonctionné. Appelez-nous directement.",
    vehiclePlaceholder: "Véhicule (ex. Civic 2015)",
    serviceOptions: [
      "Entretien",
      "Radiateur",
      "Soudure",
      "Freins",
      "Diagnostic",
      "Autre",
    ],
  },

  services: {
    eyebrow: "Nos services",
    title: "Tout pour garder votre véhicule sur la route",
    subtitle:
      "Toutes marques, autos et camions légers. Si vous n'êtes pas certain, appelez-nous.",
    /*
     * Photos des cartes (libres de droits) :
     *  radiateurs : Pexels 33074473 (svetlana-photographer) · freins : Pexels 30470930
     *  entretien : Unsplash gW34cv-Ojjs (Dextar Studio) · soudure : Unsplash 9XGnTrc8oGQ (Reilly Cook)
     *  diagnostic : Unsplash sEu9cAn7QLA (Mehmet Talha Onuk) · suspension : Unsplash xCL5K4pro7I (Erik Mclean)
     * À remplacer par de vraies photos du garage quand possible.
     */
    items: [
      {
        icon: Thermometer,
        title: "Radiateurs",
        image: "/images/services/radiateurs.jpg",
        description:
          "Réparation, nettoyage et remplacement. Notre spécialité avec Radiateurs M.R.",
        highlight: true,
      },
      {
        icon: Wrench,
        title: "Entretien",
        image: "/images/services/entretien.jpg",
        description:
          "Changement d'huile, filtres, inspection complète selon le carnet du fabricant.",
      },
      {
        icon: Flame,
        title: "Soudure",
        image: "/images/services/soudure.jpg",
        description:
          "Soudure spécialisée pour radiateurs, échappements et pièces métalliques.",
        highlight: true,
      },
      // À CONFIRMER avec Alex : les services ci-dessous
      {
        icon: Disc3,
        title: "Freins",
        image: "/images/services/freins.jpg",
        description:
          "Plaquettes, disques, étriers et liquide de frein. On vérifie avant de remplacer.",
      },
      {
        icon: CircleGauge,
        title: "Diagnostic",
        image: "/images/services/diagnostic.jpg",
        description:
          "Témoin allumé ? On trouve la cause et on vous explique les options.",
      },
      {
        icon: CarFront,
        title: "Suspension",
        image: "/images/services/suspension.jpg",
        description:
          "Amortisseurs, rotules, bras de suspension pour une conduite sécuritaire.",
      },
    ] satisfies Service[],
  },

  /** « Pourquoi nous choisir » : chiffres tirés de google + services ci-dessus. */
  whyChoose: {
    title: "Pourquoi nous choisir",
    statement: "Sur la rue Bertrand, on garde les véhicules de Trois-Rivières sur la route,",
    statementMuted: "de l’entretien de base à la réparation de radiateurs, sous un même toit.",
    pitch:
      "Mécanique générale et radiateurs au même endroit. On vous explique le travail avant de commencer, avec une soumission claire et sans surprise.",
    perks: [
      { icon: CarFront, label: "Autos et camions légers" },
      { icon: ClipboardCheck, label: "Soumission avant travaux" },
      { icon: Flame, label: "Soudure spécialisée" },
    ],
    radiator: {
      title: "Radiateurs M.R",
      tags: ["Réparation", "Entretien", "Soudure"],
      image: "/images/services/radiateurs.jpg",
    },
    reviews: {
      text: "Des clients qui reviennent, et qui le disent sur Google.",
      images: ["/images/services/freins.jpg", "/images/services/diagnostic.jpg", "/images/services/soudure.jpg"],
    },
  },


  process: {
    eyebrow: "Comment ça fonctionne",
    title: "Simple, du début à la fin",
    steps: [
      {
        icon: CalendarCheck,
        title: "Prenez rendez-vous",
        description: "Par téléphone ou avec le formulaire.",
      },
      {
        icon: CarFront,
        title: "Apportez votre véhicule",
        description: "Au 465, rue Bertrand, du lundi au jeudi.",
      },
      {
        icon: Wrench,
        title: "On s’en occupe",
        description: "On vous explique tout avant et après.",
      },
    ] satisfies Step[],
  },

  whyUs: {
    items: [
      {
        icon: ShieldCheck,
        title: "Honnêteté",
        description:
          "Ce qui doit être fait maintenant, et ce qui peut attendre.",
      },
      {
        icon: MessageCircle,
        title: "On vous explique",
        description: "Chaque réparation expliquée clairement.",
      },
      {
        icon: Handshake,
        title: "Prix justes",
        description: "Une soumission avant de commencer.",
      },
    ] satisfies Feature[],
  },

  reviews: {
    eyebrow: "Avis Google",
    title: "On aime ce qu'on fait,",
    titleMuted: "nos clients aussi.",
    // Avis Google réels (texte original). Nom = prénom + initiale, comme sur Google.
    // Les avis coupés par Google (« … Plus ») sont gardés jusqu'à la dernière phrase visible.
    // ⚠ Les étoiles n'étaient pas dans le copier-coller : mises à 5, à vérifier sur Google.
    // 2 rangées qui défilent en sens inverse (avis pairs en haut, impairs en bas).
    items: [
      { author: "Jul B.", rating: 5, text: "Ça paraît qu’Alex aime son travail. Il répond à toutes nos questions et se montre extrêmement serviable. En tant qu’ancien client de Réjean, Alex semble partager une éthique de travail similaire, avec le même souci d’offrir un excellent service." },
      { author: "Shany B.", rating: 5, text: "Un service vraiment exceptionnel ! Quelqu'un attentionné, honnête et très professionnel. On se sent en confiance et le travail est fait avec soin. Je recommande sans hésiter !" },
      { author: "Robin M.", rating: 5, text: "Alex est sans aucun doute un des plus efficaces et honnête mécanicien que j'ai eu la chance de rencontrer. Pas de zone grise. Super accommodant. Meilleur rapport qualité prix à Trois-Rivières." },
      { author: "Karolane B.", rating: 5, text: "Équipe très professionelle et à l'écoute de la clientèle. On se sent en confiance. Les jobs sont faits dans les temps, l'équipe est très efficace. Je recommende à 100 % 👌" },
      { author: "Martin B.", rating: 5, text: "Diligent, efficace et transparent - ne sont-ce pas 3 qualités recherchées d'un bon garagiste? ;-) Service sympathique et courtois, et bons prix." },
      { author: "Marie Louise G.", rating: 5, text: "Rapide, accomodant, extra honnête. Vraiment difficile de trouver plus honnête comme mécano. C'était ma première et pas ma dernière fois à cet endroit pour la mécanique de mes véhicules. Je recommande!" },
      { author: "Daniel G.", rating: 5, text: "Fais réparer l’auto de ma fille à distance, m’ont tenu informé, et le tout rapidement. Efficace !! Je les aies adoptées!!" },
      { author: "Patrick D.", rating: 5, text: "Je fais affaire avec eux depuis plusieurs années pour mon véhicule et celui de ma conjointe et j’ai toujours eu l’heure juste sur le problème et le coût des réparations. Le travail fait sur les véhicules est toujours très bien fait." },
      { author: "Maxime G.", rating: 5, text: "Première fois à ce garage pis très impressionné! Belle équipe fiable, sympathique et efficace" },
      { author: "Evan F.", rating: 5, text: "Vraiment satisfait de leur avoir confié ma voiture. Du travail très sérieux pour vraiment complètement la réparer, il a prit le temps de bien m’expliquer ce qui n’allait pas…" },
      { author: "Julie G.", rating: 5, text: "Garage Alex Mécanique, professionnel, compétent, à l'écoute du client, ne change pas des pièces pour rien, dit les vrais affaires, honnête." },
      { author: "Pier-Luc D.", rating: 5, text: "Très bon service.. une équipe de feu .. honnête et performant avec de vrai résultat 👌 j'espère être client longtemps !" },
      { author: "Jessica V.", rating: 5, text: "Service courtois, honnête, efficace et à bon prix. Une nouvelle cliente très satisfaite. Merci beaucoup!" },
      { author: "Vincent L.", rating: 5, text: "J'ai adoré le service que j'ai eu! Service rapide, honnête et efficace! C'est certain que je vais revenir!" },
      { author: "William B.", rating: 5, text: "Un garagiste qui se demarque du lot, Service 10/10" },
      { author: "Hélène B.", rating: 5, text: "Toujours un bon service. Alex est très courtois. Je suis satisfaite du service." },
      { author: "M.D.M L.", rating: 5, text: "Alex et meilleur mecano que jai connu travaille rapide et bien" },
      { author: "Saâd E.", rating: 5, text: "Très bon service, très courtois et facile ils font du bon travail." },
    ] satisfies Review[],
    cta: "Voir tous les avis sur Google",
  },

  about: {
    title: "Du travail bien fait, ça se voit",
    // À CONFIRMER : histoire exacte (reprise du garage de Réjean, année, fusion avec Radiateurs M.R)
    paragraphs: [
      "Alex a repris le garage de la rue Bertrand en gardant ce qui faisait sa réputation : du travail bien fait, des prix honnêtes et du temps pour répondre aux questions des clients.",
      "Aujourd'hui, Alex Mécanique s'associe à Radiateurs M.R pour offrir, sous un même toit, la mécanique générale et la réparation de radiateurs.",
    ],
  },

  hours: {
    eyebrow: "Heures et adresse",
    title: "Venez nous voir",
    note: "Fermé le vendredi et la fin de semaine. Appelez pour prendre rendez-vous.",
    days: [
      { day: 1, label: "Lundi", open: "08:00", close: "18:00" },
      { day: 2, label: "Mardi", open: "08:00", close: "18:00" },
      { day: 3, label: "Mercredi", open: "08:00", close: "18:00" },
      { day: 4, label: "Jeudi", open: "08:00", close: "18:00" },
      { day: 5, label: "Vendredi", open: null, close: null },
      { day: 6, label: "Samedi", open: null, close: null },
      { day: 0, label: "Dimanche", open: null, close: null },
    ] satisfies DayHours[],
  },

  ctaBand: {
    title: "Prêts quand",
    titleAccent: "vous l’êtes",
    subtitle: "Prenez rendez-vous en ligne en quelques secondes, ou appelez-nous directement.",
    cta: "Prendre rendez-vous",
  },

  footer: {
    tagline: "Mécanique générale et radiateurs à Trois-Rivières.",
  },
};

export type Site = typeof site;
