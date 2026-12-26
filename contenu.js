// =====================================================================
//  CONTENU DU PORTFOLIO – c'est le SEUL fichier à modifier.
//  Le plus simple : ouvre  editeur.html , remplis le formulaire, télécharge
//  le nouveau contenu.js et remplace celui-ci.
//  Les rubriques vides n'apparaissent pas sur le site en ligne.
// =====================================================================
window.CONTENU = {
  "profil": {
    "prenom": "Aimé Christ",
    "nom": "GAURET",
    "titre": "Développeur web en alternance · BTS SIO option SLAM",
    "phrases": ["Développeur web front-end", "Étudiant BTS SIO SLAM", "En route vers le full-stack", "À la recherche d'une alternance"],
    "accroche": "Étudiant en BTS SIO option SLAM à Strasbourg. Je conçois des interfaces web en HTML et CSS et j'apprends le back-end, d'abord le SQL, maintenant le PHP. Je cherche une entreprise pour coder sur de vrais projets et progresser vers le full-stack.",
    "disponible": true,
    "ville": "Strasbourg",
    "email": "christaimegauret444@gmail.com",
    "linkedin": "https://www.linkedin.com/in/christ-aim%C3%A9-g-9b1012439",
    "github": "https://github.com/christaimegauret444",
    "photo": "img/photo.jpg",
    "cv": "docs/CV-Aime-Christ-GAURET.pdf"
  },

  "chiffres": [
    { "valeur": "3", "texte": "projets de BTS réalisés" },
    { "valeur": "22", "texte": "mois d'assistance informatique client" },
    { "valeur": "11", "texte": "applications web installées et sécurisées" },
    { "valeur": "3", "texte": "langues : français, anglais, allemand" }
  ],

  "apprends": ["PHP", "JavaScript", "Git et GitHub"],

  // Journal : événements, conférences, rencontres, immersions, salons…
  // type : conference, rencontre, immersion, salon, atelier, evenement
  "journal": [],

  // Projets – cadre : ecole, entreprise, perso – type : site, logiciel, infrastructure
  "projets": [
    {
      "titre": "Site vitrine WordPress", "date": "2026-12", "cadre": "ecole", "type": "site",
      "resume": "Site public d'un cabinet d'expertise comptable fictif, sur un serveur Linux dédié : 5 rubriques, actualités, version mobile et formulaire de contact avec consentement.",
      "points": ["Thème enfant d'Astra, mentions légales et confidentialité (RGPD)", "Mesure d'audience sans cookie (Matomo), référencement (Yoast SEO)", "Comptes aux droits limités, sauvegarde quotidienne, restauration testée"],
      "tags": ["WordPress", "CSS", "PHP", "MariaDB", "Debian", "RGPD"],
      "image": "img/projet3-site-wordpress.png", "adresse": "www.experty.local", "lien": "", "code": ""
    },
    {
      "titre": "Extranet clients sous Linux", "date": "2026-12", "cadre": "ecole", "type": "infrastructure",
      "resume": "Espace réservé aux clients du cabinet, sur un serveur Debian administré à distance en SSH.",
      "points": ["4 applications : tâches, fichiers, messagerie, demandes d'assistance", "Une base de données et un compte SQL dédiés par application", "Pare-feu, protection contre les attaques par mot de passe, sauvegarde par script Bash"],
      "tags": ["Debian", "Apache", "SQL", "SSH", "Bash"],
      "image": "img/projet2-extranet.png", "adresse": "portail.experty.local", "lien": "", "code": ""
    },
    {
      "titre": "Intranet d'entreprise", "date": "2026-12", "cadre": "ecole", "type": "infrastructure",
      "resume": "Intranet d'un cabinet de 13 personnes sur un serveur Windows, avec un portail d'accueil en HTML/CSS.",
      "points": ["5 applications web : wiki, galerie photos, veille, forum, fichiers", "Faille de sécurité démontrée sur une copie, puis corrigée", "Sauvegarde automatique chaque soir, restauration testée"],
      "tags": ["HTML/CSS", "PHP", "MariaDB", "Apache", "Windows"],
      "image": "img/projet1-intranet.png", "adresse": "portail.experty.local", "lien": "", "code": ""
    }
  ],

  // Parcours – type : formation, emploi, stage, immersion, benevolat
  "parcours": [
    { "debut": "2026", "fin": "en cours", "type": "formation", "titre": "BTS SIO option SLAM", "lieu": "IRIS MediaSchool, Strasbourg", "resume": "Trois projets : intranet, extranet et site WordPress." },
    { "debut": "2023", "fin": "2025", "type": "emploi", "titre": "Gérant adjoint · Cybercafé", "lieu": "Abidjan", "resume": "22 mois. Assistance informatique aux clients (fichiers, démarches en ligne, saisie) et gestion de l'activité quotidienne." },
    { "debut": "2024", "fin": "", "type": "formation", "titre": "Baccalauréat scientifique", "lieu": "Collège Vénézua", "resume": "" },
    { "debut": "2021", "fin": "", "type": "formation", "titre": "BEPC", "lieu": "Cours Secondaire Méthodiste, Cocody", "resume": "" },
    { "debut": "", "fin": "en cours", "type": "benevolat", "titre": "Servant d'autel", "lieu": "Ma paroisse", "resume": "Sens du service, ponctualité et travail en équipe." }
  ],

  // Compétences – niveau de 1 à 5 ; "apprend": true = en cours d'apprentissage (affiché en or)
  "competences": [
    { "nom": "HTML et CSS", "categorie": "Développement", "niveau": 4, "apprend": false, "preuve": "Portails des projets intranet et extranet, ce portfolio." },
    { "nom": "SQL (MariaDB / MySQL)", "categorie": "Développement", "niveau": 3, "apprend": false, "preuve": "Bases et comptes dédiés pour 11 applications web." },
    { "nom": "PHP", "categorie": "Développement", "niveau": 2, "apprend": true, "preuve": "Thème enfant WordPress, applications PHP installées et configurées." },
    { "nom": "JavaScript", "categorie": "Développement", "niveau": 2, "apprend": true, "preuve": "Interactions de ce portfolio." },
    { "nom": "WordPress", "categorie": "Développement", "niveau": 3, "apprend": false, "preuve": "Site vitrine complet : thème, extensions, RGPD, sauvegarde." },
    { "nom": "Git et GitHub", "categorie": "Outils", "niveau": 2, "apprend": true, "preuve": "Mise en ligne de ce portfolio." },
    { "nom": "Linux (Debian) et SSH", "categorie": "Systèmes", "niveau": 3, "apprend": false, "preuve": "Serveurs de l'extranet et du site WordPress." },
    { "nom": "Windows et Apache", "categorie": "Systèmes", "niveau": 3, "apprend": false, "preuve": "Serveur de l'intranet, hôtes virtuels, pare-feu." },
    { "nom": "Bureautique (Word, Excel, PowerPoint)", "categorie": "Outils", "niveau": 5, "apprend": false, "preuve": "Rapports de projet de 18 à 30 pages." }
  ],

  // Réussites
  "resultats": [],          // { "date": "2027-06", "titre": "Épreuve E4", "note": "16/20", "detail": "" }
  "certifications": [],     // { "date": "2027-03", "titre": "PIX", "organisme": "Pix", "lien": "" }
  "prix": [],               // { "date": "2027-05", "titre": "1er prix hackathon", "organisme": "", "detail": "" }

  // Ce que tu peux apporter / proposer
  "services": [
    { "titre": "Création de site vitrine", "resume": "Un site WordPress clair, adapté au téléphone, avec mentions légales et formulaire de contact." },
    { "titre": "Assistance informatique", "resume": "Aide sur les fichiers, les démarches en ligne et les petits soucis du quotidien : 22 mois d'expérience au contact des clients." },
    { "titre": "Initiation à la bureautique", "resume": "Prise en main de Word, Excel et PowerPoint, à votre rythme." }
  ],

  // Veille technologique (demandée en BTS SIO)
  "veille": [],             // { "date": "2027-01", "titre": "…", "source": "…", "lien": "https://…", "resume": "…" }

  // Lettres de recommandation – mets le PDF seulement avec l'accord de la personne
  "recommandations": [],    // { "nom": "…", "role": "…", "entreprise": "…", "citation": "…", "pdf": "docs/…pdf" }

  // Documents à télécharger
  "documents": [
    { "titre": "CV · alternance développeur web", "fichier": "docs/CV-Aime-Christ-GAURET.pdf" }
  ],

  "langues": ["Français courant (C2)", "Anglais intermédiaire (B1)", "Allemand (A2)"],
  "interets": ["Sport", "Lectures scientifiques", "Veille informatique"]
};
