/* Contenu de la présentation. Les crochets sont à remplacer par des données sourcées avant usage client. */

export const OFFERS = [
  { id: 'audit', n: 1, t: 'Audit réseau et informatique', s: 'Flash ou complet, avec un rapport en feux vert, orange, rouge.',
    inc: ['Inventaire des postes, serveurs et licences', 'Contrôle de la sauvegarde, du firewall, du Wi-Fi et des accès', 'Rapport clair en feux vert, orange, rouge', 'Plan d’actions par priorité'] },
  { id: 'projets', n: 2, t: 'Projets ponctuels', s: 'Réseau, Wi-Fi, firewall, connectivité, déménagement, téléphonie IP.',
    inc: ['Réseau et Wi-Fi', 'Firewall et connectivité', 'Déménagement de bureaux', 'Téléphonie IP'] },
  { id: 'mesure', n: 3, t: 'Outils sur mesure', s: 'Site vitrine, automatisations, intranet, application métier.',
    inc: ['Site vitrine', 'Automatisation des tâches répétitives', 'Intranet', 'Application métier'] },
  { id: 'depannage', n: 4, t: 'Dépannage planifié', s: 'À distance d’abord, sur site si besoin.',
    inc: ['Diagnostic à distance en premier', 'Sur site si besoin : en journée, le soir ou le samedi', 'Compte rendu écrit après chaque intervention'] },
  { id: 'cloud', n: 5, t: 'Sauvegarde, cloud et Microsoft 365', s: 'Licences, migration, sauvegarde, abonnement mensuel.', prio: true,
    inc: ['Licences Microsoft 365 et migration', 'Serveurs chez un partenaire hébergeur', 'Sauvegarde, surveillance, tests de restauration', 'VPN et portail d’accès'] },
];

export const NEEDS = [
  ['cloud', 'J’ai peur de perdre mes données'],
  ['audit', 'Je ne sais pas où en est mon informatique'],
  ['projets', 'Mon réseau rame, ou je déménage'],
  ['mesure', 'Je perds du temps en ressaisie et sur Excel'],
  ['depannage', 'J’ai besoin d’aide quand ça casse'],
];

export const PREUVES = {
  audit: { pour: 'Savoir où en est son informatique', chiffre: '[part des PME sans audit récent : à sourcer]', preuve: '[référence client à ajouter]' },
  projets: { pour: 'Un réseau lent ou un déménagement à organiser', chiffre: '[coût d’une coupure réseau : à sourcer]', preuve: '[référence client à ajouter]' },
  mesure: { pour: 'Trop de ressaisie et de tableaux Excel', chiffre: '[temps perdu par semaine : à mesurer chez le client]', preuve: '[référence client à ajouter]' },
  depannage: { pour: 'Une aide rapide quand ça casse', chiffre: '[délai moyen d’intervention : à mesurer]', preuve: '[référence client à ajouter]' },
  cloud: { pour: 'Ne pas perdre ses données', chiffre: '[coût d’une perte de données : étude à citer]', preuve: '[référence client à ajouter]' },
};

/* Détail des points de chaque fiche famille : même ordre que `inc` dans slides.jsx */
export const DETAILS = {
  cloud: [
    {
      t: 'Microsoft 365 et migration',
      lead: 'Messagerie, fichiers et outils de travail réunis, sans rien perdre au passage.',
      faire: ['Choix des licences adaptées à chaque utilisateur', 'Création des comptes et des boîtes mail', 'Migration des mails, agendas et fichiers', 'Installation sur les postes et les téléphones'],
      apport: ['Vos outils accessibles de partout', 'Des licences ajustées : vous payez ce que vous utilisez', 'Une équipe accompagnée à la prise en main'],
    },
    {
      t: 'Serveurs chez un hébergeur français',
      lead: 'Plus de serveur dans le bureau : nous l’installons chez OVHcloud, une entreprise française du cloud basée à Roubaix.',
      faire: ['Dimensionnement du serveur selon vos besoins', 'Choix d’un centre de données situé en France', 'Installation, sécurisation et migration', 'Surveillance et mises à jour'],
      apport: ['Un hébergeur français pour vos données', 'Plus de panne liée au local : coupure, chaleur, vol', 'Une capacité qui évolue avec votre entreprise'],
    },
    {
      t: 'Accès et nom de domaine à votre nom',
      lead: 'Votre adresse sur internet vous appartient, et les échanges avec votre site sont protégés.',
      faire: ['Enregistrement du nom de domaine au nom de votre entreprise', 'Mise en place d’un certificat TLS : le cadenas du navigateur', 'Réglage de la messagerie contre l’usurpation (SPF, DKIM, DMARC)', 'Suivi des renouvellements et remise des accès'],
      apport: ['Vous êtes propriétaire de votre nom de domaine', 'Des échanges chiffrés avec vos visiteurs', 'Vous restez libre de changer de prestataire'],
    },
    {
      t: 'Accompagnement à distance',
      lead: 'Une question ou un blocage : nous prenons la main à distance, avec votre accord.',
      faire: ['Prise en main à distance sur le poste concerné', 'Aide sur la messagerie, les fichiers et les accès', 'Ajout ou retrait d’utilisateurs', 'Explications simples à vos équipes'],
      apport: ['Prise en charge dans la journée ouvrée', 'Pas d’attente d’un déplacement', 'Un interlocuteur qui connaît votre installation'],
    },
  ],
  cybersecurite: [
    {
      t: 'Administration de Microsoft 365',
      lead: 'Chaque compte est créé, réglé et fermé au bon moment.',
      faire: ['Arrivées : compte, boîte mail et partages prêts le premier jour', 'Départs : accès coupés et données conservées', 'Gestion des boîtes partagées, groupes et équipes Teams', 'Suivi des licences'],
      apport: ['Aucun ancien compte laissé ouvert', 'Des nouveaux arrivants vite opérationnels', 'Pas de licence payée pour rien'],
    },
    {
      t: 'Double authentification et EDR',
      lead: 'Un mot de passe volé ne suffit plus, et les comportements suspects sont repérés sur les postes.',
      faire: ['Activation de la double authentification pour chaque compte', 'Aide à l’installation sur les téléphones', 'Déploiement d’une protection EDR sur les postes', 'Suivi des alertes'],
      apport: ['Des comptes bien plus difficiles à pirater', 'Une attaque détectée tôt sur un poste', 'Le poste touché peut être isolé du réseau'],
    },
    {
      t: 'Droits d’accès revus',
      lead: 'Chacun accède à ce dont il a besoin, et seulement à cela.',
      faire: ['Inventaire des accès existants', 'Définition des droits par rôle', 'Comptes d’administration séparés des comptes courants', 'Revue régulière avec vous'],
      apport: ['Les données sensibles réservées aux bonnes personnes', 'Moins de dégâts si un compte est compromis', 'Des accès clairs et documentés'],
    },
    {
      t: 'Sensibilisation au phishing',
      lead: 'Vos équipes sont la première protection : nous leur montrons à quoi ressemble un piège.',
      faire: ['Atelier court avec des exemples concrets', 'Les signes qui doivent alerter', 'La conduite à tenir après un clic', 'Des rappels dans la durée'],
      apport: ['Moins de clics sur les faux messages', 'Des signalements plus rapides', 'Des réflexes utiles aussi en dehors du bureau'],
    },
  ],
  'infogerance-support': [
    {
      t: 'Surveillance à distance',
      lead: 'Nous voyons les problèmes venir, souvent avant qu’ils vous arrêtent.',
      faire: ['Suivi des postes, serveurs et équipements réseau', 'Contrôle quotidien des sauvegardes', 'Alertes : disque plein, équipement hors ligne, échec', 'Application des mises à jour'],
      apport: ['Moins de pannes subies', 'Un parc tenu à jour', 'Une vision claire de l’état de votre informatique'],
    },
    {
      t: 'Dépannage à distance puis sur place',
      lead: 'La plupart des soucis se règlent sans déplacement. Sinon, nous venons.',
      faire: ['Prise de la demande par ticket ou message', 'Diagnostic à distance, avec votre accord', 'Correction immédiate quand c’est possible', 'Intervention sur site si besoin'],
      apport: ['À distance : prise en charge dans la journée ouvrée', 'Sur site : sous 48 heures ouvrées', 'Moins de temps perdu pour vos équipes'],
    },
    {
      t: 'Compte rendu après intervention',
      lead: 'Vous savez ce qui s’est passé, ce qui a été fait et ce qu’il reste à faire.',
      faire: ['Description du problème et de sa cause', 'Liste des actions réalisées', 'Points à surveiller ou à prévoir', 'Historique conservé'],
      apport: ['Aucune intervention « boîte noire »', 'Des pannes récurrentes vite repérées', 'Une documentation qui reste à vous'],
    },
    {
      t: 'Gestion de vos fournisseurs',
      lead: 'Opérateur, éditeur, fournisseur : nous parlons leur langage à votre place.',
      faire: ['Ouverture et suivi des tickets chez le fournisseur', 'Diagnostic pour savoir qui doit agir', 'Relances jusqu’à la résolution', 'Aide au choix lors d’un renouvellement'],
      apport: ['Un seul interlocuteur pour vous', 'Moins d’heures passées au téléphone', 'Plus de renvoi de responsabilité'],
    },
  ],
  reseau: [
    {
      t: 'Réseau propre et documenté',
      lead: 'Un réseau rangé et compris se dépanne vite et tient dans le temps.',
      faire: ['Remise au propre de la baie et du brassage', 'Étiquetage des câbles et des prises', 'Wi-Fi couvrant vos locaux', 'Réseau invités séparé et plan du réseau remis'],
      apport: ['Une connexion stable', 'Vos visiteurs n’accèdent pas à vos données', 'Un dépannage beaucoup plus rapide'],
    },
    {
      t: 'Pare-feu et télétravail sécurisé',
      lead: 'Le pare-feu filtre ce qui entre et sort, le VPN protège les accès à distance.',
      faire: ['Installation et réglage du pare-feu', 'Mise en place d’un VPN chiffré', 'Accès nominatifs avec double authentification', 'Mises à jour et suivi des règles'],
      apport: ['Télétravailler comme au bureau', 'Des connexions chiffrées', 'Moins de portes ouvertes aux attaques'],
    },
    {
      t: 'Liaison entre plusieurs sites',
      lead: 'Vos agences travaillent ensemble comme si elles étaient sous le même toit.',
      faire: ['Liaison chiffrée entre les sites', 'Partage des fichiers et des applications', 'Adressage et règles cohérents', 'Surveillance de la liaison'],
      apport: ['Les mêmes outils sur chaque site', 'Des échanges protégés', 'Un seul réseau à gérer'],
    },
    {
      t: 'Double accès internet et téléphonie',
      lead: 'Si une connexion tombe, la deuxième prend le relais : c’est le principe du SD-WAN.',
      faire: ['Choix d’un second accès, par exemple 4G/5G', 'Bascule automatique entre les deux', 'Priorité aux usages importants', 'Mise en place de la téléphonie sur IP'],
      apport: ['Internet maintenu quand la box tombe', 'Des appels qui continuent', 'Un téléphone qui suit vos équipes'],
    },
  ],
  'systemes-sauvegarde': [
    {
      t: 'Sauvegarde automatique hors site',
      lead: 'Une copie de vos données part chaque jour hors de vos locaux, en France, par exemple chez OVHcloud.',
      faire: ['Choix des données à protéger', 'Planification automatique, sans action de votre part', 'Copie hors site chiffrée', 'Conservation de plusieurs versions'],
      apport: ['Vos données survivent à un vol ou un incendie', 'Retour possible à une version saine après une attaque', 'Des données hébergées en France'],
    },
    {
      t: 'Sauvegarde de Microsoft 365',
      lead: 'Microsoft fait tourner le service, mais ne conserve pas indéfiniment ce que vous supprimez.',
      faire: ['Sauvegarde des boîtes mail', 'Sauvegarde de OneDrive et SharePoint', 'Sauvegarde des fichiers et discussions Teams', 'Restauration à la demande'],
      apport: ['Un mail ou un fichier effacé se récupère', 'Les données d’un salarié parti sont conservées', 'Une copie indépendante de Microsoft'],
    },
    {
      t: 'Suivi et tests de restauration',
      lead: 'Une sauvegarde ne vaut que si on sait la restaurer.',
      faire: ['Contrôle du résultat de chaque sauvegarde', 'Correction des échecs', 'Restaurations d’essai régulières', 'Compte rendu de l’état des sauvegardes'],
      apport: ['Pas de mauvaise surprise le jour de la panne', 'Un délai de reprise connu', 'La preuve que vos données sont récupérables'],
    },
    {
      t: 'Veeam, NAS, serveurs et virtualisation',
      lead: 'Les bons outils selon votre taille, sans jargon.',
      faire: ['Veeam pour sauvegarder serveurs et machines virtuelles', 'Copie de votre NAS (boîtier de stockage) vers le cloud', 'Installation et suivi de serveurs Windows', 'Virtualisation : plusieurs serveurs sur une seule machine'],
      apport: ['Moins de matériel à entretenir', 'Un serveur redémarré plus vite après une panne', 'Une solution de cloud souverain possible'],
    },
  ],
};

export const POPS = {
  sauv: { t: 'Sauvegarde et cloud', b: 'Vos serveurs chez un hébergeur partenaire. Nous les installons, les surveillons et testons la restauration de vos données.' },
  res: { t: 'Réseau et Wi-Fi', b: 'Wi-Fi, firewall, connectivité, téléphonie IP, déménagement : on s’en charge de bout en bout.' },
  mes: { t: 'Outils sur mesure', b: 'Site vitrine, automatisations, intranet ou application métier, conçus pour votre façon de travailler.' },
  soir: { t: 'Le soir et le samedi aussi', b: 'Gabin Niel intervient en journée, Jean Nicolas Isoard le soir et le samedi. Vos équipes ne sont pas dérangées pendant les heures de travail.' },
  un: { t: 'Une seule équipe', b: 'Peu d’acteurs locaux font à la fois l’infrastructure et le développement. Chez nous, le même interlocuteur suit le réseau, le cloud et vos outils.' },
  prop: { t: 'Vous restez propriétaire', l: ['Documentation remise à la fin du projet', 'Accès et noms de domaine à votre nom', 'Accès nominatifs, jamais partagés', 'Connexions tracées par un bastion'] },
  p1: { t: 'Mise en place', b: 'Choix du serveur chez le partenaire hébergeur, installation et configuration.' },
  p2: { t: 'Sauvegarde', b: 'Sauvegarde automatique de vos données, sur un site distinct de vos locaux.' },
  p3: { t: 'Surveillance', b: 'Nous suivons l’état des sauvegardes et des serveurs, et réagissons en cas d’alerte.' },
  p4: { t: 'Test de restauration', b: 'Une sauvegarde ne vaut que si on sait la restaurer : nous le vérifions régulièrement.' },
  p5: { t: 'VPN', b: 'Vos équipes accèdent aux fichiers de l’entreprise depuis l’extérieur, en sécurité.' },
  p6: { t: 'Portail d’accès', b: 'Un point d’entrée unique pour retrouver vos accès et vos documents.' },
  farid: { t: 'Farid' },
  kader: { t: 'Gabin Niel' },
  jn: { t: 'Jean Nicolas Isoard' },
};

export const AUDITS = {
  'audit-flash': {
    t: 'Audit flash',
    lead: 'Un premier état des lieux rapide, pour savoir ce qui fonctionne, ce qui est fragile et par quoi commencer.',
    facts: [['Demi-journée', 'sur place ou à distance'], ['Gratuit', 'pour moins de 10 postes'], ['1 page', 'de rapport en vert, orange, rouge', 'rapport']],
    scope: ['Inventaire des postes, du réseau et des accès', 'Contrôle des sauvegardes', 'Premier regard sur la sécurité : protection des postes, comptes et Microsoft 365'],
    deliver: ['Un rapport d’une page, compréhensible par tous', 'Les points à traiter en priorité', 'Un échange pour décider de la suite'],
  },
  'audit-complet': {
    t: 'Audit complet',
    lead: 'Un diagnostic approfondi de votre informatique, avec un plan d’action priorisé et chiffrable point par point.',
    facts: [['1 à 2 jours', 'd’analyse sur place avec vous'], ['Sur devis', 'déduit du premier projet si vous signez'], ['Plan', 'd’action priorisé et chiffré']],
    scope: ['Inventaire détaillé du parc, des serveurs, des licences et du réseau', 'Sauvegardes, pare-feu, Wi-Fi et accès', 'Sécurité, Microsoft 365 et infogérance existante'],
    deliver: ['Un rapport détaillé en vert, orange, rouge', 'Un plan d’action par priorité, chiffrable point par point', 'Une proposition adaptée à votre entreprise'],
  },
  'audit-securite': {
    t: 'Audit de sécurité sans intrusion',
    lead: 'Nous testons la sécurité de votre système dans un cadre écrit et strict : uniquement les cibles, les dates et les heures convenues.',
    facts: [['Convention', 'signée par les deux parties, avec fiche d’autorisation'], ['Sur devis', 'même chemin que l’audit complet'], ['Contrôle', 'audit de suivi proposé après les corrections']],
    scopeTitle: 'Le cadre',
    scope: ['Cibles, adresse d’où partent les tests, dates et heures écrites', 'Accord de l’hébergeur si l’hébergement est mutualisé', 'Sauvegarde vérifiée avant de commencer, aucun test hors cadre', 'Une personne à joindre chez vous pendant les tests'],
    deliverTitle: 'Ce que vous recevez',
    deliver: ['La gravité de chaque faille, avec une preuve', 'Un plan d’action priorisé', 'Faille critique : nous arrêtons, n’exploitons rien et vous prévenons par téléphone le jour même'],
  },
  'audit-pentest': {
    t: 'Pentest',
    lead: 'Un test d’intrusion réalisé par un partenaire spécialisé. Nous cadrons le besoin et restons à vos côtés du début à la restitution.',
    facts: [['Partenaire', 'spécialiste du test d’intrusion'], ['Confidentialité', 'accord signé avant toute transmission d’informations'], ['Restitution', 'avec nous, et corrections proposées']],
    scopeTitle: 'Notre rôle',
    scope: ['Comprendre votre besoin et vérifier qu’un audit de sécurité ne suffit pas', 'Faire signer l’accord de confidentialité', 'Mettre en relation avec le partenaire', 'Relire le périmètre et la fiche d’autorisation'],
    deliverTitle: 'Ce que vous recevez',
    deliver: ['Le rapport du partenaire, expliqué avec nous', 'Notre présence à la restitution', 'Les corrections à apporter, proposées et suivies'],
  },
  rapport: {
    t: 'Votre rapport en vert, orange, rouge',
    lead: 'Une page, lisible par tous : chaque point de votre informatique reçoit une couleur, et chaque couleur dit quoi faire.',
    back: 'audit-flash',
    facts: [
      ['Vert', 'En ordre : rien à faire, nous continuons de surveiller', null, 'v'],
      ['Orange', 'À surveiller : fonctionne, mais fragile ou vieillissant', null, 'o'],
      ['Rouge', 'À traiter : risque réel de panne, de perte ou d’attaque', null, 'r'],
    ],
    scope: ['Postes, serveurs et licences', 'Sauvegardes et tests de restauration', 'Pare-feu, réseau, Wi-Fi et accès'],
    deliver: ['Les rouges d’abord, chiffrés point par point', 'Les oranges planifiés dans le temps', 'Les verts conservés et suivis'],
    scopeTitle: 'Chaque point audité',
    deliverTitle: 'Comment nous priorisons',
  },
};

export const PROFILES = {
  farid: {
    role: 'Interlocuteur commercial',
    tags: ['Analyse du besoin', 'Priorités', 'Choix de l’offre', 'Suivi client'],
    points: ['Premier contact et cadrage de votre demande', 'Une offre claire, adaptée à votre taille d’entreprise', 'Un suivi régulier après la mise en place'],
  },
  kader: {
    role: 'Ingénieur cloud',
    tags: ['Cloud', 'Data', 'Microsoft 365', 'Assistants IA'],
    points: ['Mise en place et exploitation de vos outils cloud', 'Assistants IA, chatbots et agents souverains', 'Explications simples, adaptées à vos équipes'],
  },
  jn: {
    role: 'Ingénieur réseau et responsable technique',
    tags: ['Réseau et Wi-Fi', 'Pare-feu', 'Infrastructure', 'Projets'],
    points: ['Conception et remise à plat de votre réseau', 'Interventions sans gêner vos équipes', 'Suivi dédié des projets et des situations sensibles'],
  },
};

const screenRows = [0, 1, 2, 3, 4, 5]
  .map((i) => `<rect x="76" y="${70 + i * 34}" width="82" height="25" rx="3" fill="#2f2f2c"/><rect x="82" y="${79 + i * 34}" width="40" height="4" rx="2" fill="#555550"/><circle cx="148" cy="${82 + i * 34}" r="3.5" fill="${i === 2 ? '#ffe600' : '#5bd36b'}"/>`)
  .join('');

export const ILL_SVG = `<svg viewBox="0 0 400 300" aria-hidden="true">
<ellipse cx="200" cy="282" rx="185" ry="10" fill="#0000001f"/>
<path d="M246 66 C236 40 268 22 290 38 C302 14 346 18 350 48 C378 48 386 84 360 92 L254 92 C232 92 228 70 246 66Z" fill="#fff"/>
<path d="M254 92 L360 92 C372 89 378 82 378 74 C370 86 356 86 340 86 L262 86 C252 86 248 82 246 76 C240 84 244 92 254 92Z" fill="#c4c4bf"/>
<path d="M300 60 v18 M292 70 l8 8 l8 -8" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M150 70 C190 40 230 60 246 72" stroke="#111" stroke-width="2.5" stroke-dasharray="6 6" fill="none"/>
<rect x="52" y="52" width="118" height="228" rx="7" fill="#1d1d1b"/>
<rect x="52" y="52" width="14" height="228" rx="4" fill="#0b0b0a"/>
<rect x="52" y="52" width="118" height="5" rx="2" fill="#4a4a46"/>
${screenRows}
<path d="M226 150 h142 a8 8 0 0 1 8 8 v92 h-158 v-92 a8 8 0 0 1 8 -8Z" fill="#1d1d1b"/>
<rect x="230" y="158" width="138" height="86" rx="3" fill="#f6f6f2"/>
<rect x="230" y="158" width="138" height="14" fill="#111"/><rect x="236" y="163" width="6" height="5" fill="#ffe600"/>
<rect x="240" y="182" width="56" height="7" rx="2" fill="#111"/><rect x="240" y="196" width="80" height="5" rx="2" fill="#c4c4bf"/><rect x="240" y="206" width="70" height="5" rx="2" fill="#c4c4bf"/>
<rect x="330" y="182" width="28" height="50" rx="3" fill="#ffe600"/><rect x="240" y="218" width="40" height="16" rx="3" fill="#111"/>
<path d="M200 250 h196 l-10 18 h-176Z" fill="#3a3a37"/><path d="M200 250 h196 l-2 4 h-192Z" fill="#6b6b66"/>
<path d="M196 132 a26 26 0 0 1 36 0 M204 140 a14 14 0 0 1 20 0" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="214" cy="148" r="3.5" fill="#111"/>
</svg>`;
