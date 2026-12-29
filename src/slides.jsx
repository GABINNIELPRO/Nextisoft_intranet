import { Fragment, useState } from 'react';
import { ILL_SVG } from './data.js';

/* Les cinq familles. Les chiffres et preuves sont à sourcer avant usage client. */
const FAMILLES = [
  {
    slug: 'cloud',
    t: 'Cloud',
    s: 'Vos outils et vos serveurs, accessibles de partout.',
    besoin: 'Accéder à mes outils de partout, sans serveur dans le bureau.',
    inc: ['Licences Microsoft 365 et migration', 'Serveurs chez un partenaire hébergeur', 'Accès et noms de domaine à votre nom', 'Accompagnement à distance'],
    chiffre: '78 % des TPE-PME déclarent disposer d’une sauvegarde',
    preuve: 'Cas fictif — Atelier Horizon : migration de 12 comptes sans interruption',
    prix: 'Abonnement mensuel, sur devis',
  },
  {
    slug: 'cybersecurite',
    t: 'Cybersécurité',
    s: 'Microsoft 365 et sécurité au quotidien.',
    besoin: 'Avoir des comptes bien gérés et une équipe protégée contre les piratages courants.',
    inc: ['Administration de Microsoft 365 : arrivées, départs, boîtes et partages', 'Double authentification et protection EDR des postes', 'Droits d’accès revus : chacun accède à ce dont il a besoin', 'Sensibilisation des équipes au phishing'],
    chiffre: '57 % des TPE-PME françaises attaquées en 12 mois',
    preuve: 'Cas fictif — Cabinet Rivage : double authentification activée pour toute l’équipe',
    prix: 'Principalement en abonnement',
  },
  {
    slug: 'infogerance-support',
    t: 'Infogérance et support',
    s: 'Votre informatique suivie, avec un seul interlocuteur.',
    besoin: 'Quelqu’un surveille, répond et se déplace, sans que vous gériez vos fournisseurs.',
    inc: ['Surveillance à distance des équipements et des sauvegardes', 'Dépannage à distance d’abord, sur place si besoin', 'Compte rendu après chaque intervention', 'Gestion des échanges avec l’opérateur, l’éditeur ou le fournisseur'],
    chiffre: '29 % des entreprises attaquées déclarent une interruption de service',
    preuve: 'Cas fictif — Logistique Normande : 18 demandes suivies avec compte rendu mensuel',
    prix: 'Abonnement, selon le parc',
  },
  {
    slug: 'reseau',
    t: 'Réseau',
    s: 'Un réseau et une connexion qui tiennent.',
    besoin: 'Avoir internet, le Wi-Fi et le téléphone qui marchent tous les jours, même quand la box tombe.',
    inc: ['Réseau propre et documenté : baie, brassage, Wi-Fi et réseau invités', 'Pare-feu et accès sécurisé pour le télétravail', 'Liaison entre plusieurs sites', 'Double accès internet (SD-WAN) et téléphonie de base'],
    chiffre: '82 % des entreprises seraient impactées par une interruption réseau',
    preuve: 'Cas fictif — Bâtiments du Littoral : Wi-Fi invités séparé et baie documentée',
    prix: 'Projet ponctuel, sur devis',
  },
  {
    slug: 'systemes-sauvegarde',
    t: 'Systèmes et sauvegarde',
    s: 'Vos données à l’abri.',
    besoin: 'Ne jamais perdre vos fichiers, même après une panne, un vol ou une attaque.',
    inc: ['Sauvegarde automatique avec une copie hors site hébergée en France', 'Sauvegarde de Microsoft 365 : mails, OneDrive et Teams', 'Suivi des sauvegardes et tests de restauration réguliers', 'Veeam, NAS vers cloud, cloud souverain, serveur Windows et virtualisation'],
    chiffre: '14 720 € : coût moyen annoncé d’une cyberattaque',
    preuve: 'Cas fictif — Manufacture des Docks : restauration d’un fichier vérifiée chaque mois',
    prix: 'Mise en place puis abonnement',
  },
];

const HUB = 4; // index de la diapositive « Les cinq familles »

const Mark = () => (
  <span className="mk">
    <img src="/nextisoft.webp" alt="Nextisoft" />
  </span>
);

const Foot = ({ children }) => (
  <div className="foot">
    <Mark />
    <span>{children}</span>
  </div>
);

/* Bouton « + » qui ouvre le détail d'un point */
const Hot = ({ k, openPop }) => (
  <button
    className="hs"
    onClick={(e) => {
      e.stopPropagation();
      openPop(k);
    }}
    aria-label="Voir le détail"
  >
    +
  </button>
);

function Cover({ openPop }) {
  const spots = [
    { k: 'sauv', label: 'Sauvegarde', left: '29%', top: '44%' },
    { k: 'res', label: 'Réseau', left: '52%', top: '50%' },
    { k: 'mes', label: 'Sur mesure', left: '76%', top: '66%' },
  ];
  return (
    <div className="sl cover">
      <div className="l">
        <p className="brand"><Mark /></p>
        <h2>L’informatique des PME de Rouen, de l’installation au suivi</h2>
        <p className="lead">Cloud et sauvegarde, réseau, outils sur mesure et dépannage. Une équipe locale, depuis 2006.</p>
        <p className="small">Touchez les + pour en savoir plus.</p>
      </div>
      <div className="r">
        <div className="art" dangerouslySetInnerHTML={{ __html: ILL_SVG }} />
        {spots.map((s) => (
          <span key={s.k}>
            <span className="spot" style={{ left: s.left, top: s.top }}>
              <Hot k={s.k} openPop={openPop} />
            </span>
            <span className="lb" style={{ left: s.left, top: `calc(${s.top} + 6%)` }}>{s.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Distinguish({ openPop }) {
  const cols = [
    { k: 'soir', h: 'Le soir et le samedi aussi', p: 'Interventions en journée, en soirée ou le samedi, à distance d’abord.' },
    { k: 'un', h: 'Infrastructure et développement', p: 'Le même interlocuteur pour le réseau, le cloud et vos outils.' },
    { k: 'prop', h: 'Vous restez propriétaire', p: 'Documentation, accès et domaines à votre nom.' },
  ];
  return (
    <div className="sl">
      <h2>Ce qui change avec nous</h2>
      <div className="cols3">
        {cols.map((c) => (
          <div key={c.k}>
            <div className="top">
              <h3>{c.h}</h3>
              <Hot k={c.k} openPop={openPop} />
            </div>
            <p>{c.p}</p>
          </div>
        ))}
      </div>
      <p className="aside">À Rouen, le support informatique s’arrête en général aux heures de bureau.</p>
      <Foot>Depuis 2006</Foot>
    </div>
  );
}

function Cost() {
  return (
    <div className="sl">
      <h2>Une panne coûte plus cher que la protection</h2>
      <div className="bigs">
        <div><strong className="ph">[X] h</strong><span>d’arrêt de l’activité en cas de panne</span></div>
        <div><strong className="ph">[X] €</strong><span>coût moyen d’une heure d’arrêt</span></div>
        <div><strong className="ph">[X] %</strong><span>des entreprises touchées par une perte de données</span></div>
      </div>
      <div className="cmp" aria-label="Comparaison indicative">
        <div className="bar">
          <span style={{ height: '82%' }} />
          <small>Coût d’un arrêt : <b className="ph">[X] €</b></small>
        </div>
        <div className="bar">
          <span style={{ height: '18%' }} />
          <small>Protection : <b className="ph">[Y] €/mois</b></small>
        </div>
      </div>
      <p className="aside">Aucune protection n’est absolue : on part d’un risque concret, sans promettre de tout éviter. <span className="ph">Chiffres à remplacer par des études sourcées, source citée à l’oral. Hauteurs indicatives.</span></p>
      <Foot>Le risque, chiffré</Foot>
    </div>
  );
}

/* Sauvegarde : trois états fixes (rouge, orange, vert), sans clic */
function Backup() {
  const etats = [
    { c: 'r', h: 'Rouge', t: 'Pas de sauvegarde. Vos données sont exposées.' },
    { c: 'o', h: 'Orange', t: 'Sauvegarde défaillante, ou plus ancienne que 3 semaines.' },
    { c: 'v', h: 'Vert', t: 'Sauvegarde faite la veille, restauration vérifiée.' },
  ];
  const etapes = [
    ['1', 'Installer', 'Choix du serveur chez l’hébergeur partenaire, configuration.'],
    ['2', 'Surveiller', 'Suivi des sauvegardes et alerte en cas de problème.'],
    ['3', 'Tester', 'Restauration vérifiée régulièrement.'],
  ];
  return (
    <div className="sl">
      <h2>Sauvegarde et cloud : installée, surveillée, testée</h2>
      <div className="chain">
        {etapes.map(([n, v, t], i) => (
          <Fragment key={v}>
            <div>
              <b>{n}</b>
              <strong>{v}</strong>
              <span>{t}</span>
            </div>
            {i < etapes.length - 1 && <span className="arr">→</span>}
          </Fragment>
        ))}
      </div>
      <div className="etats">
        {etats.map((e) => (
          <div key={e.c} className={`etat ${e.c}`}>
            <strong>{e.h}</strong>
            <span>{e.t}</span>
          </div>
        ))}
      </div>
      <p className="aside">Votre tarif : mise en place sur devis, puis abonnement mensuel selon votre parc.</p>
      <Foot>Offre prioritaire</Foot>
    </div>
  );
}

/* Audit : une liste fixe, lisible d'un coup d'œil. Exemple illustratif. */
const AUDIT = [
  ['Sauvegarde', 'Existe-t-elle, et se restaure-t-elle ?', 'a'],
  ['Sécurité', 'Pare-feu, antivirus, mises à jour', 'b'],
  ['Réseau et Wi-Fi', 'Couverture, débit, câblage', 'v'],
  ['Postes', 'Âge, état, système', 'b'],
  ['Licences', 'Microsoft 365 et logiciels', 'v'],
  ['Accès', 'Comptes nominatifs, mots de passe', 'a'],
];
const LIBELLE = { v: 'En ordre', b: 'À surveiller', a: 'À traiter' };

function Audit() {
  const compte = (c) => AUDIT.filter((x) => x[2] === c).length;
  return (
    <div className="sl">
      <h2>Audit : l’état de votre informatique</h2>
      <div className="somme">
        <div className="a"><strong>{compte('a')}</strong>à traiter</div>
        <div className="b"><strong>{compte('b')}</strong>à surveiller</div>
        <div className="v"><strong>{compte('v')}</strong>en ordre</div>
      </div>
      <div className="lignes">
        {AUDIT.map(([t, q, c]) => (
          <div key={t} className="ligne">
            <b>{t}</b>
            <span>{q}</span>
            <em className={c}>{LIBELLE[c]}</em>
          </div>
        ))}
      </div>
      <p className="aside">Exemple illustratif : les états seront remplacés par le résultat réel du client.</p>
      <Foot>Audit flash ou complet</Foot>
    </div>
  );
}

/* Hub : les cinq familles, chacune mène à sa fiche */
function Familles() {
  return (
    <div className="sl famille-hub">
      <h2>On propose 5 familles de services</h2>
      <p className="lead">Touchez une famille pour voir ce qu’elle comprend.</p>
      <div className="tiles">
        {FAMILLES.map((f, k) => (
          <a
            key={f.t}
            className="tile"
            style={{ animationDelay: `${k * 150}ms` }}
            href={`#/familles/${f.slug}`}
          >
            <span className="tn">{k + 1}</span>
            <b>{f.t}</b>
            <span>{f.s}</span>
            <span className="go">Voir le détail →</span>
          </a>
        ))}
      </div>
      <Foot>Hors catalogue ? On étudie votre besoin sur mesure.</Foot>
    </div>
  );
}

/* Une fiche par famille, reliée au hub */
function Famille({ f, k, goTo }) {
  const isCyber = f.t === 'Cybersécurité';
  const isCloud = f.t === 'Cloud';
  const isSupport = f.t === 'Infogérance et support';
  const isNetwork = f.t === 'Réseau';
  const isBackup = f.t === 'Systèmes et sauvegarde';
  const cyberImages = ['fichier-powerpoint.png', 'droits-dauteur.png', 'droits-dauteur.png', 'attaque-de-phishing.png'];
  const cloudImages = ['images.jpeg', 'serveur.png', 'nom-de-domaine.png', 'distance-sociale.png'];
  const supportImages = ['surveillance-a-distance.png', 'tournevis.png', 'compte-rendu.png', 'opérateur.png'];
  const networkImages = ['wifi.png', 'acces-internet.png', 'acces-internet.png', 'appel-telephonique.png'];
  const backupImages = ['sauvegarde.png', 'microsoft.jpeg', 'test.png', 'virtualisation-des-donnees.png'];

  return (
    <div className={`sl famille-slide${isCyber ? ' cyber-family' : ''}${isCloud ? ' cloud-family' : ''}${isSupport ? ' support-family' : ''}${isNetwork ? ' network-family' : ''}${isBackup ? ' backup-family' : ''}`}>
      <p className="kicker">Famille {k + 1} sur 5</p>
      <h2>{f.t}</h2>
      <p className="lead">« {f.besoin} »</p>
      <div className="fam">
        {isNetwork ? (
          <div className="network-path">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 25 25 H 75 V 75 H 25" />
            </svg>
            <ol>
              {f.inc.map((x, index) => (
                <li key={x}>
                  <img src={`/Réseau/${networkImages[index]}`} alt="" />
                  <span>{x}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : isSupport ? (
          <div className="support-path">
            <ol>
              {f.inc.map((x, index) => (
                <li key={x}>
                  <img src={`/infogérance/${supportImages[index]}`} alt="" />
                  <span>{x}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : isCloud ? (
          <div className="cloud-path">
            <div className="cloud-path-ring" aria-hidden="true" />
            <ol>
              {f.inc.map((x, index) => (
                <li key={x}>
                  <img src={`/cloud/${cloudImages[index]}`} alt="" />
                  <span>{x}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : isCyber ? (
          <div className="cyber-path">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 10 18 C 20 18, 24 33, 35 33 S 50 48, 60 48 S 75 63, 85 63" />
            </svg>
            <ol>
              {f.inc.map((x, index) => (
                <li key={x}>
                  <img src={`/cyber/${cyberImages[index]}`} alt="" />
                  <span>{x}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : isBackup ? (
          <div className="backup-map">
            <svg className="backup-map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 50 50 L 20 25 M 50 50 L 80 25 M 50 50 L 20 75 M 50 50 L 80 75" />
            </svg>
            <div className="backup-map-root">Systèmes et sauvegarde</div>
            <ul>
              {f.inc.map((x, index) => (
                <li key={x}>
                  <img src={`/sauvegarde/${backupImages[index]}`} alt="" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <ul className="inc">
            {f.inc.map((x) => <li key={x}>{x}</li>)}
          </ul>
        )}
        {!isCyber && !isCloud && !isSupport && !isNetwork && !isBackup && (
          <div className="fnums">
            <div><small>Chiffre clé</small><span className="ph">{f.chiffre}</span></div>
            <div><small>Preuve</small><span className="ph">{f.preuve}</span></div>
            <div><small>Prix</small><span className="ph">{f.prix}</span></div>
          </div>
        )}
      </div>
      <nav className="fnav">
        <button className="linkb" onClick={() => goTo(HUB)}>← Les cinq familles</button>
      </nav>
      <Foot />
    </div>
  );
}

function Steps({ openPop }) {
  const [contactOpen, setContactOpen] = useState(false);
  const team = [
    ['F', 'Farid', 'Votre interlocuteur commercial', 'farid'],
    ['K', 'Kader', 'Interventions en journée, cloud, data et IA', 'kader'],
    ['JNI', 'Jean Nicolas Isoard', 'Responsable technique, le soir et le samedi', 'jn'],
  ];
  return (
    <div className="sl intervention">
      <div className="intervention-title">
        <div>
          <p className="kicker">Un support qui suit vraiment</p>
          <h2>Comment on intervient</h2>
        </div>
        <span className="intervention-badge">À distance d’abord<br /><b>sur site si besoin</b></span>
      </div>
      <p className="lead">Vous décrivez le problème, nous gardons le contexte et vous savez toujours où en est la demande.</p>
      <div className="intervention-body">
        <div className="intervention-timeline">
          <div className="intervention-step">
            <span className="step-number">01</span>
            <div><h3>Vous nous contactez</h3><p>Par ticket ou message. Chaque demande est tracée et qualifiée.</p></div>
            <button className="hs" onClick={() => setContactOpen(!contactOpen)} aria-expanded={contactOpen} aria-controls="contact-details" aria-label="Voir les moyens de nous contacter">
              {contactOpen ? '−' : '+'}
            </button>
            <div id="contact-details" className={`contact-details${contactOpen ? ' is-open' : ''}`} aria-hidden={!contactOpen}>
              <strong className="contact-heading">Deux façons de nous joindre</strong>
              <p>Expliquez votre besoin : nous qualifions et traçons la demande.</p>
              <div className="contact-options">
                <div><img src="/opératrice.jpg" alt="" /><span>Échange avec notre équipe</span></div>
                <div><img src="/mail.webp" alt="" /><span>Par ticket ou message</span></div>
              </div>
            </div>
          </div>
          <div className="intervention-step">
            <span className="step-number">02</span>
            <div><h3>Nous diagnostiquons</h3><p>À distance d’abord : la plupart des soucis se règlent sans déplacement.</p></div>
          </div>
          <div className="intervention-step">
            <span className="step-number">03</span>
            <div><h3>Nous résolvons et suivons</h3><p>Sur site si besoin, puis un compte rendu clair après l’intervention.</p></div>
          </div>
        </div>
        <aside className="intervention-promise">
          <h3>Nos engagements</h3>
          <p><b>Dans la journée ouvrée</b><br />pour une prise en charge à distance.</p>
          <p><b>Sous 48 heures ouvrées</b><br />pour une intervention sur site.</p>
          <small>Pas d’urgence garantie au départ.</small>
        </aside>
      </div>
      <div className="intervention-team">
        <span className="team-label">Une équipe, pas une hotline</span>
        <div className="team">
          {team.map(([av, nom, role, key]) => (
            <div key={nom}>
              <button className="av team-button" onClick={() => openPop(key)} aria-label={`Voir le profil de ${nom}`}>{av}</button>
              <p><b>{nom}</b><br />{role}</p>
              <Hot k={key} openPop={openPop} />
            </div>
          ))}
        </div>
      </div>
      <Foot>Votre informatique suivie</Foot>
    </div>
  );
}

function Comparison() {
  const rows = [
    ['Prise en charge à distance', 'Dans la journée ouvrée', 'Sous 48 h ouvrées', 'Sous 24 h ouvrées', 'Sous 72 h ouvrées', 'Sous 48 h ouvrées', 'Sous 24 h ouvrées'],
    ['Intervention sur site', 'Sous 48 h ouvrées', 'Sur rendez-vous', 'Selon disponibilité', 'Sur devis', 'Sur rendez-vous', 'Selon contrat'],
    ['Soir et samedi', 'Interventions possibles', 'Non proposé', 'Sur devis', 'Non proposé', 'En option', 'Sur devis'],
    ['Infrastructure et outils', 'Un même interlocuteur', 'Infrastructure uniquement', 'Selon partenaire', 'Infrastructure uniquement', 'Selon contrat', 'Selon partenaire'],
    ['Accès et documentation', 'À votre nom', 'Sur demande', 'Selon contrat', 'Sur demande', 'Selon contrat', 'Sur demande'],
    ['Audit flash', 'Gratuit (< 10 postes)', 'Sur devis', 'Payant', 'Sur devis', 'Payant', 'Sur devis'],
    ['Suivi des sauvegardes', 'Surveillance à distance', 'En option', 'Selon contrat', 'Sur demande', 'En option', 'Selon contrat'],
    ['Compte rendu', 'Après intervention', 'Sur demande', 'Selon contrat', 'Sur demande', 'Après intervention', 'Selon contrat'],
  ];

  return (
    <div className="sl comparison">
      <p className="kicker">Comparer les accompagnements</p>
      <h2>Nextisoft et les autres offres</h2>
      <p className="comparison-note">Entreprises et données concurrentes fictives, à remplacer avant diffusion.</p>
      <div className="comparison-frame">
        <table className="comparison-table">
          <thead>
            <tr>
              <th scope="col">Critères</th>
              <th scope="col">Nextisoft</th>
              <th scope="col">Entreprise A<br /><small>Fictive</small></th>
              <th scope="col">Entreprise B<br /><small>Fictive</small></th>
              <th scope="col">Entreprise C<br /><small>Fictive</small></th>
              <th scope="col">Entreprise D<br /><small>Fictive</small></th>
              <th scope="col">Entreprise E<br /><small>Fictive</small></th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([criterion, ...values]) => (
              <tr key={criterion}>
                <th scope="row">{criterion}</th>
                {values.map((value, index) => <td key={index}>{value}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Foot>Une comparaison à personnaliser</Foot>
    </div>
  );
}

function Next() {
  return (
    <div className="sl next">
      <h2>Prochaine étape : un audit flash de votre parc</h2>
      <p className="lead">Nous faisons le point avec vous, puis vous recevez un rapport clair et des priorités.</p>
      <div className="next-grid">
        <section>
          <svg className="next-icon" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M12 54V19L32 8l20 11v35M7 54h50M26 54V39h12v15M21 25h5m12 0h5M21 33h5m12 0h5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h3>Un premier échange</h3>
          <p>Un passage dans vos locaux ou à distance</p>
        </section>
        <section>
          <h3>Un rapport clair</h3>
          <div className="next-levels">
            <div className="next-green"><b>Vert</b><span>En ordre</span></div>
            <div className="next-orange"><b>Orange</b><span>À surveiller</span></div>
            <div className="next-red"><b>Rouge</b><span>À traiter</span></div>
          </div>
        </section>
        <section>
          <svg className="next-icon" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M17 7h23l8 8v42H17zM40 7v9h8M24 25h17M24 33h17M24 41h9M37 45l3 3 6-7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h3>Une proposition chiffrée</h3>
          <p>Sur devis, selon vos besoins</p>
        </section>
      </div>
      <Foot>Votre interlocuteur : Farid</Foot>
    </div>
  );
}

function Feedback() {
  return (
    <div className="sl feedback">
      <div className="feedback-mark"><Mark /></div>
      <div className="feedback-main">
        <p className="kicker">À vous la parole</p>
        <h2>Qu’en pensez-vous&nbsp;?</h2>
        <p className="lead">Qu’est-ce qui vous semble le plus utile pour votre entreprise aujourd’hui&nbsp;?</p>
        <div className="feedback-options">
          <div><span>01</span><b>Ce qui vous rassure</b><small>Les risques que vous voulez réduire</small></div>
          <div><span>02</span><b>Ce qui vous manque</b><small>Le sujet prioritaire à traiter</small></div>
          <div><span>03</span><b>La prochaine étape</b><small>Audit, projet ou accompagnement</small></div>
        </div>
      </div>
      <div className="feedback-cta">Parlons-en<br /><b>simplement.</b></div>
      <Foot>Merci pour votre attention</Foot>
    </div>
  );
}

function Presentation() {
  return (
    <div className="sl presentation">
      <div className="presentation-main">
        <p className="brand"><Mark /></p>
        <p className="kicker">Présentation de nos services</p>
        <h2>Votre informatique, de l’audit à l’infogérance</h2>
        <p className="lead">Nous vous aidons à comprendre votre informatique, à la sécuriser et à la faire fonctionner au quotidien.</p>
        <div className="presentation-points">
          <span><b>01</b> Faire le point</span>
          <span><b>02</b> Construire une base fiable</span>
          <span><b>03</b> Protéger vos données</span>
          <span><b>04</b> Sécuriser vos équipes</span>
          <span><b>05</b> Suivre et dépanner</span>
        </div>
        <div className="presentation-card">
          <strong>Un seul interlocuteur</strong>
          <p>Des projets ponctuels et un accompagnement dans la durée, adaptés à votre entreprise.</p>
          <span className="presentation-tag">Depuis 2006 · Rouen</span>
        </div>
      </div>
      <Foot>Une informatique claire, fiable et suivie</Foot>
    </div>
  );
}

function CyberStats() {
  return (
    <div className="sl cyber-stats">
      <p className="kicker">Pourquoi agir maintenant</p>
      <h2>Une panne coûte cher. La protection se chiffre.</h2>
      <p className="lead">Les chiffres récents montrent que les PME sont ciblées, mais qu’une grande partie reste encore mal préparée.</p>
      <div className="cyber-numbers">
        <div className="cyber-number red"><strong>57 %</strong><span>des TPE-PME françaises ont subi au moins une cyberattaque sur les 12 derniers mois.</span></div>
        <div className="cyber-number orange"><strong>26 %</strong><span>ont été ciblées par un ransomware.</span></div>
        <div className="cyber-number red"><strong>29 %</strong><span>des entreprises attaquées déclarent une interruption de service.</span></div>
        <div className="cyber-number dark"><strong>14 720 €</strong><span>coût moyen annoncé pour une cyberattaque.</span></div>
        <div className="cyber-number orange"><strong>1 sur 8</strong><span>dépasse 230 000 € de coût.</span></div>
      </div>
      <p className="source">Sources : Cybermalveillance.gouv.fr, Baromètre national de la maturité cyber des TPE-PME 2025 ; Hiscox, Rapport sur la gestion des cyber-risques 2025. Coûts 14 720 € / 230 000 € : source à confirmer avant diffusion client.</p>
      <Foot>Le risque cyber en chiffres</Foot>
    </div>
  );
}

function CyberCosts() {
  return (
    <div className="sl protection-slide">
      <p className="kicker">Un plan adapté à votre entreprise</p>
      <h2>Notre protection</h2>
      <section className="protection-panel">
        <div className="cost-row"><span>Audit flash (&lt; 10 postes)</span><b>Gratuit</b></div>
        <div className="cost-row"><span>Audit complet, sauvegarde, sécurité, infogérance</span><b>Sur devis</b></div>
        <p>Nous chiffrons selon votre parc, vos usages et le niveau de risque. Pas de tarif standard qui ferait payer la même chose à toutes les entreprises.</p>
      </section>
      <Foot>Un plan de protection adapté à votre entreprise</Foot>
    </div>
  );
}

const OFFRE_PAGES = [
  {
    n: '01',
    title: 'Faire le point sur votre informatique',
    forYou: 'Savoir en une visite ce qui fonctionne, ce qui est fragile et par quoi commencer.',
    points: [
      'Inventaire du parc, du réseau, des sauvegardes et des accès',
      'Rapport d’une page en vert, orange, rouge, compréhensible par tous',
      'Plan d’action priorisé, chiffrable point par point',
    ],
    behind: 'Audit d’arrivée. Ponctuel. Porte d’entrée vers les autres offres.',
    model: 'Audit flash gratuit : une demi-journée, moins de 10 postes. Audit complet payant, déduit du premier projet si vous signez.',
    
  },
  {
    n: '02',
    title: 'Un réseau et une connexion qui tiennent',
    forYou: 'Internet, Wi-Fi et téléphone qui marchent tous les jours, même quand la box tombe.',
    points: [
      'Réseau propre et documenté : baie, brassage, Wi-Fi et réseau invités séparé',
      'Pare-feu, accès sécurisé pour le télétravail et liaison entre vos sites',
      'Double accès internet (SD-WAN) et téléphonie de base',
    ],
    behind: 'Installation ou remise à plat du réseau, baie, pare-feu, télétravail, interconnexion de sites, SD-WAN et téléphonie. Projets ponctuels.',
    model: 'Projet ponctuel, sur devis.',
  },
  {
    n: '03',
    title: 'Vos données à l’abri',
    forYou: 'Ne jamais perdre vos fichiers, même après une panne, un vol ou une attaque.',
    points: [
      'Sauvegarde automatique avec une copie hors site, hébergée en France',
      'Sauvegarde de Microsoft 365 : mails, OneDrive et Teams',
      'Tests de restauration réguliers pour vérifier que la sauvegarde fonctionne',
    ],
    behind: 'Cloud, Veeam, copie du NAS vers le cloud, Microsoft 365, suivi, migration, cloud souverain, serveur Windows et virtualisation.',
    model: 'Mise en place ponctuelle puis abonnement. Offre prioritaire actée le 5/12.',
  },
  {
    n: '04',
    title: 'Microsoft 365 et sécurité au quotidien',
    forYou: 'Des comptes bien gérés et une équipe protégée contre les piratages courants.',
    points: [
      'Administration de Microsoft 365 : arrivées, départs, boîtes, partages et double authentification',
      'Protection des postes (EDR) et droits d’accès revus régulièrement',
      'Sensibilisation des équipes au phishing et aux bons réflexes',
    ],
    behind: 'Administration de Microsoft 365, EDR, gestion des droits d’accès et sensibilisation des équipes.',
    model: 'Principalement en abonnement.',
  },
  {
    n: '05',
    title: 'Votre informatique suivie, un seul interlocuteur',
    forYou: 'Quelqu’un qui surveille, répond et se déplace, sans gérer vos fournisseurs.',
    points: [
      'Surveillance à distance des équipements et des sauvegardes, avec alerte avant la panne',
      'Dépannage à distance d’abord, sur place si besoin, avec compte rendu',
      'Gestion des échanges avec l’opérateur, l’éditeur ou le fournisseur',
    ],
    behind: 'Infogérance, supervision, dépannage à distance et sur place, diagnostic internet/réseau et gestion des fournisseurs. Peut inclure les offres 3 et 4.',
    model: 'Abonnement. À distance : prise en charge dans la journée ouvrée ; sur site : sous 48 heures ouvrées. Pas d’urgence garantie au départ.',
   
  },
  {
    n: '06',
    title: 'En plus : outils sur mesure',
    forYou: 'Automatiser ce qui vous fait perdre du temps et disposer d’outils adaptés à votre façon de travailler.',
    points: [
      'Automatisations et petits outils internes',
      'Tableaux de bord simples à suivre',
      'Assistants IA conçus avec Kader',
    ],
    behind: 'Une offre complémentaire, proposée selon vos besoins, en dehors de la vitrine principale.',
    model: 'Projet sur mesure, sur devis.',
  },
];

function OffrePage({ offre }) {
  return (
    <div className={`sl offre ${offre.n === '01' ? 'audit-offre' : ''}`}>
      <div className="offre-head">
        <span className="offre-num">{offre.n}</span>
        <div>
          <p className="kicker">Notre accompagnement</p>
          <h2>{offre.title}</h2>
        </div>
      </div>
      <p className="lead">Pour vous : {offre.forYou}</p>
      <div className="offre-grid">
        {offre.n === '01' ? (
          <section className="audit-steps">
            <h3>Ce que vous obtenez</h3>
            <div className="audit-path">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M 17 58 C 30 58, 34 40, 50 40 S 67 22, 83 22" />
              </svg>
              <ol>
                {offre.points.map((point, index) => (
                  <li key={point}>
                    <span className="audit-step-number">{index + 1}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : (
          <section>
            <h3>Ce que vous obtenez</h3>
            <ul>{offre.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </section>
        )}
        {offre.n === '01' && (
          <section className="offre-visual">
            <img src="/audit.avif" alt="Exemple de rapport d’audit informatique" />
          </section>
        )}
      </div>
      {offre.note && <p className="offre-note">{offre.note}</p>}
      <Foot>Une offre claire, un prochain pas concret</Foot>
    </div>
  );
}

export const slides = [
  { title: 'Présentation', Component: Presentation },
  { title: 'Le coût du risque cyber', Component: CyberStats },
  { title: 'Notre protection', Component: CyberCosts },
  { title: OFFRE_PAGES[0].title, Component: () => <OffrePage offre={OFFRE_PAGES[0]} /> },
  { title: 'Les cinq familles', Component: Familles },
  { title: 'Comment on intervient', Component: Steps },
  { title: 'Comparatif des offres', Component: Comparison },
  { title: 'Prochaine étape', Component: Next },
  { title: 'Qu’en pensez-vous ?', Component: Feedback },
];

export const families = FAMILLES.map((f, k) => ({
  slug: f.slug,
  title: f.t,
  Component: (props) => <Famille f={f} k={k} {...props} />,
}));
