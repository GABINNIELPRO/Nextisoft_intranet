import { useEffect, useState } from 'react';
import { families, slides } from './slides.jsx';
import { POPS, PROFILES, AUDITS, DETAILS } from './data.js';

export default function App() {
  const [i, setI] = useState(() => window.location.hash.startsWith('#/familles/') ? slides.findIndex((s) => s.title === 'Les cinq familles') : 0);
  const [hash, setHash] = useState(() => window.location.hash);
  const [pop, setPop] = useState(null);
  const [somOpen, setSomOpen] = useState(false);
  const n = slides.length;
  const family = families.find((f) => hash === `#/familles/${f.slug}`);

  const go = (k) => {
    setPop(null);
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
      setHash('');
    }
    setI(Math.max(0, Math.min(n - 1, k)));
  };
  const togglePop = (k) => setPop((p) => (p === k ? null : k));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [i, hash, pop]);

  useEffect(() => {
    const onHashChange = () => {
      const nextHash = window.location.hash;
      setHash(nextHash);
      setPop(null);
      setSomOpen(false);
      if (families.some((f) => nextHash === `#/familles/${f.slug}`)) {
        setI(slides.findIndex((s) => s.title === 'Les cinq familles'));
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setPop(null);
        setSomOpen(false);
      }
      if (e.target.matches('input, textarea, select')) return;
      if (!family && e.key === 'ArrowRight') go(i + 1);
      if (!family && e.key === 'ArrowLeft') go(i - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const Current = family ? family.Component : slides[i].Component;
  const [kind, slug, point] = pop ? pop.split(':') : [];
  const detail = kind === 'det' ? DETAILS[slug][point] : null;

  return (
    <div className="deck">
      <header className="dbar">
        <b className="app-brand"><span className="app-title">Présentation client</span> <img src="/nextisoft.webp" alt="Nextisoft" /></b>
        <span className="count">{family ? 'Fiche famille' : `${i + 1} / ${n}`}</span>
        <button className="btn" onClick={() => setSomOpen(!somOpen)} aria-expanded={somOpen}>Sommaire</button>
        <button className="btn" onClick={() => go(0)}>Début</button>
      </header>

      {somOpen && (
        <nav className="som" aria-label="Sommaire">
          {slides.map((s, k) => (
            <button key={s.title} aria-current={!family && k === i} onClick={() => { go(k); setSomOpen(false); }}>
              {k + 1}. {s.title}
            </button>
          ))}
        </nav>
      )}

      <main className="stage">
        <div className="frame" data-decoration={(family ? families.indexOf(family) : i) % 3} onClick={() => setPop(null)}>
          <Current openPop={togglePop} goTo={go} />
          {pop && (
            detail ? (
              <div key={pop} className="pop-page audit-page detail-page" role="dialog" aria-label={detail.t} onClick={(e) => e.stopPropagation()}>
                <button className="pop-page-close" onClick={() => setPop(null)} aria-label="Fermer">×</button>
                <p className="kicker">{families.find((f) => f.slug === slug).title}</p>
                <h2>{detail.t}</h2>
                <p className="pop-page-lead">{detail.lead}</p>
                <div className="audit-cols">
                  <section>
                    <h3>Ce que nous faisons</h3>
                    <ul>{detail.faire.map((x) => <li key={x}>{x}</li>)}</ul>
                  </section>
                  <section>
                    <h3>Ce que ça vous apporte</h3>
                    <ul>{detail.apport.map((x) => <li key={x}>{x}</li>)}</ul>
                  </section>
                </div>
                <nav className="audit-nav" aria-label="Autres points de cette famille">
                  {DETAILS[slug].map((d, k) => (
                    <button key={d.t} className={String(k) === point ? 'is-current' : undefined} onClick={() => setPop(`det:${slug}:${k}`)} aria-current={String(k) === point}>{d.t}</button>
                  ))}
                </nav>
                <span className="pop-page-hint">Cliquez sur × ou appuyez sur Échap pour revenir à la présentation.</span>
              </div>
            ) : AUDITS[pop] ? (
              <div key={pop} className="pop-page audit-page" role="dialog" aria-label={AUDITS[pop].t} onClick={(e) => e.stopPropagation()}>
                <button className="pop-page-close" onClick={() => setPop(null)} aria-label="Fermer">×</button>
                <p className="kicker">Notre accompagnement</p>
                <h2>{AUDITS[pop].t}</h2>
                <p className="pop-page-lead">{AUDITS[pop].lead}</p>
                <div className="audit-facts">
                  {AUDITS[pop].facts.map(([big, small, link, tone]) => {
                    const Tag = link ? 'button' : 'div';
                    return (
                      <Tag key={small} className={`${link ? 'audit-fact-link ' : ''}${tone ? `tone-${tone}` : ''}`} onClick={link ? () => setPop(link) : undefined}>
                        <strong>{big}{link ? ' +' : ''}</strong><span>{small}</span>
                      </Tag>
                    );
                  })}
                </div>
                <div className="audit-cols">
                  <section>
                    <h3>{AUDITS[pop].scopeTitle || 'Ce que nous regardons'}</h3>
                    <ul>{AUDITS[pop].scope.map((x) => <li key={x}>{x}</li>)}</ul>
                  </section>
                  <section>
                    <h3>{AUDITS[pop].deliverTitle || 'Ce que vous recevez'}</h3>
                    <ul>{AUDITS[pop].deliver.map((x) => <li key={x}>{x}</li>)}</ul>
                  </section>
                </div>
                {AUDITS[pop].back && <button className="back" onClick={() => setPop(AUDITS[pop].back)}>← Retour à l’audit flash</button>}
                {!AUDITS[pop].back && (
                  <nav className="audit-nav" aria-label="Autres audits">
                    {['audit-flash', 'audit-complet', 'audit-securite', 'audit-pentest'].map((k) => (
                      <button key={k} className={k === pop ? 'is-current' : undefined} onClick={() => setPop(k)} aria-current={k === pop}>{AUDITS[k].t}</button>
                    ))}
                  </nav>
                )}
                <span className="pop-page-hint">Cliquez sur × ou appuyez sur Échap pour revenir à la présentation.</span>
              </div>
            ) : ['farid', 'kader', 'jn'].includes(pop) ? (
              <div key={pop} className="pop-page profile-page" role="dialog" aria-label={POPS[pop].t} onClick={(e) => e.stopPropagation()}>
                <button className="pop-page-close" onClick={() => setPop(null)} aria-label="Fermer">×</button>
                <p className="kicker">Comment on intervient</p>
                <h2>{POPS[pop].t}</h2>
                <div className="pop-page-person">
                  <div className="pop-page-person-copy">
                    <span className="profile-role">{PROFILES[pop].role}</span>
                    <p className="pop-page-lead">{pop === 'farid'
                      ? 'Votre premier contact chez nous. Farid comprend votre besoin, clarifie les priorités et vous accompagne vers la bonne solution.'
                      : pop === 'kader'
                        ? 'Ingénieur cloud, Gabin Niel intervient sur le cloud, la data, les outils et les assistants IA, avec une approche concrète et pédagogique.'
                        : 'Ingénieur réseau et responsable technique, Jean Nicolas Isoard intervient sur les projets et les situations qui demandent un suivi dédié.'}</p>
                    <ul className="profile-points">{PROFILES[pop].points.map((x) => <li key={x}>{x}</li>)}</ul>
                    <div className="profile-tags">{PROFILES[pop].tags.map((x) => <span key={x}>{x}</span>)}</div>
                  </div>
                  <div className="pop-page-photo">
                    <img
                      src={pop === 'farid' ? '/farid.jpeg' : pop === 'kader' ? '/gabin.png' : '/jn.png'}
                      alt={`Portrait de ${POPS[pop].t}`}
                    />
                  </div>
                </div>
                <span className="pop-page-hint">Cliquez sur × ou appuyez sur Échap pour revenir à la présentation.</span>
              </div>
            ) : (
              <div className="pop" role="dialog" onClick={(e) => e.stopPropagation()}>
                <button className="px" onClick={() => setPop(null)} aria-label="Fermer">×</button>
                <h4>{POPS[pop].t}</h4>
                {POPS[pop].b && <p>{POPS[pop].b}</p>}
                {POPS[pop].l && <ul>{POPS[pop].l.map((x) => <li key={x}>{x}</li>)}</ul>}
              </div>
            )
          )}
        </div>
      </main>

      {!family && <footer className="dfoot">
        <button className="nv" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Diapositive précédente">‹</button>
        <div className="dots">
          {slides.map((s, k) => (
            <button key={s.title} onClick={() => go(k)} aria-label={s.title} aria-current={k === i} />
          ))}
        </div>
        <button className="nv" onClick={() => go(i + 1)} disabled={i === n - 1} aria-label="Diapositive suivante">›</button>
      </footer>}
    </div>
  );
}
