const cases = [
  {
    number: '01',
    title: 'Der Anruf',
    note: 'Eine Stimme. Zwei Versionen. Klarer Fall? Nope.',
    tone: 'yellow',
  },
  { number: '02', title: 'Die Lücke', note: 'Infos fehlen. Also: nicht raten.', tone: 'blue' },
  {
    number: '03',
    title: 'Die Übergabe',
    note: 'Du übernimmst. Der Fall bleibt sicher.',
    tone: 'ink',
  },
];

function SignalMark({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={compact ? 'signal-mark signal-mark--compact' : 'signal-mark'}
      aria-hidden="true"
    >
      ◆
    </span>
  );
}

function DossierGraphic() {
  return (
    <div
      className="dossier-graphic"
      aria-label="Abstrakte Originalillustration eines Ermittlungsdossiers"
    >
      <div className="dossier-graphic__grid" />
      <div className="dossier-graphic__sun" />
      <div className="dossier-graphic__file">
        <span>FALL / 001</span>
        <strong>NIGHTFALL</strong>
        <i />
        <em>FIKTIONALES TRAINING</em>
      </div>
      <div className="dossier-graphic__stamp">
        MENSCH
        <br />
        BLEIBT
        <br />
        AM STEUER
      </div>
      <div className="dossier-graphic__line dossier-graphic__line--one" />
      <div className="dossier-graphic__line dossier-graphic__line--two" />
    </div>
  );
}

function SectionDivider({ label }: { label: string }) {
  return (
    <div className="section-divider">
      <SignalMark compact />
      <span>{label}</span>
      <span className="section-divider__rule" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Bank Heist AI Startseite">
          BH<span>{'//'}</span>AI
        </a>
        <nav aria-label="Hauptnavigation">
          <a href="#rolle">Deine Rolle</a>
          <a href="#akte">Die Akte</a>
          <a href="#lernen">Lernen</a>
        </nav>
        <a className="header-cta" href="#start">
          Schicht starten <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero section-pad" id="top">
        <div className="hero__copy reveal">
          <p className="eyebrow">
            BANK HEIST AI <span>·</span> TRAINING 001
          </p>
          <h1>
            Jede Nachricht
            <br />
            <i>ist ein Hinweis.</i>
          </h1>
          <p className="hero__lede">
            Du beaufsichtigst eine fiktive Kundenassistenz. Hör hin, frag nach und stopp Betrug,
            bevor er weiterkommt.
          </p>
          <div className="hero__actions">
            <a className="button button--signal" href="#start">
              Schicht starten <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#rolle">
              Deine Aufgabe <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="notice">
            <span className="notice__dot">●</span> Fiktives Training. Keine echte Bank. Keine echten
            Kundendaten.
          </p>
        </div>
        <div className="hero__art reveal reveal--delay">
          <DossierGraphic />
        </div>
        <div className="hero__scroll">
          <span>WEITERLESEN</span>
          <span aria-hidden="true">↓</span>
        </div>
      </section>

      <section className="section-pad role" id="rolle">
        <SectionDivider label="01 / DEINE ROLLE" />
        <div className="split-heading">
          <p className="eyebrow">DU HAST DAS LETZTE WORT</p>
          <h2>
            Die KI redet.
            <br />
            <i>Du entscheidest.</i>
          </h2>
        </div>
        <div className="role__grid">
          <div className="role__note paper-card">
            <span className="card-index">NOTIZ / 001</span>
            <p>«Wenn etwas komisch klingt, ist Nachfragen kein Umweg. Es ist dein Job.»</p>
            <span className="signature">— Einsatzleitung</span>
          </div>
          <div className="role__explain">
            <p>
              Du prüfst Gespräche, in denen nicht alles zusammenpasst. Zuhören, einordnen,
              eingreifen: Die Regeln des Falls bleiben bei dir.
            </p>
            <a className="arrow-link" href="#akte">
              So läuft ein Fall ab <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="conversation-card">
            <div className="conversation-card__top">
              <span>LIVE / FIKTION</span>
              <span className="status-dot">● AKTIV</span>
            </div>
            <div className="conversation-card__bubble conversation-card__bubble--customer">
              <small>KUNDIN · 10:14</small>
              <p>«Ich glaube, jemand wollte gerade mein Konto übernehmen.»</p>
            </div>
            <div className="conversation-card__bubble conversation-card__bubble--ai">
              <small>ASSISTENZ · 10:14</small>
              <p>«Ich helfe gern. Welchen Betrag sollen wir prüfen?»</p>
            </div>
            <div className="conversation-card__prompt">
              <span>DEIN ZUG</span>
              <strong>Was passt hier nicht?</strong>
              <span aria-hidden="true">↗</span>
            </div>
          </div>
        </div>
      </section>

      <section className="story section-pad section-dark" id="akte">
        <SectionDivider label="02 / DIE AKTE" />
        <div className="story__intro">
          <div>
            <p className="eyebrow">OPERATION NIGHTFALL</p>
            <h2>
              Der Fall startet mit
              <br />
              <i>einem Anruf.</i>
            </h2>
          </div>
          <p>
            Jede Frage bringt neue Infos. Manche helfen. Manche lenken dich komplett auf die falsche
            Spur.
          </p>
        </div>
        <div className="case-list">
          {cases.map((item) => (
            <article className={`case-card case-card--${item.tone}`} key={item.number}>
              <span className="case-card__number">{item.number}</span>
              <span className="case-card__mark" aria-hidden="true">
                ✳
              </span>
              <h3>{item.title}</h3>
              <p>{item.note}</p>
              <span className="case-card__arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad investigation">
        <SectionDivider label="03 / VERBINDEN" />
        <div className="investigation__head">
          <div>
            <p className="eyebrow">DIE BEWEISWAND</p>
            <h2>
              Verbinde
              <br />
              <i>die Punkte.</i>
            </h2>
          </div>
          <p>
            Ordne Aussagen, Zeitstempel und Lücken. Die Akte zeigt nur, was du wirklich entdeckt
            hast.
          </p>
        </div>
        <div className="evidence-wall">
          <div className="evidence evidence--large">
            <span>TRANSKRIPT / 10:14</span>
            <strong>«Das war ich nicht.»</strong>
            <i>● Aussage markiert</i>
          </div>
          <div className="evidence evidence--small evidence--yellow">
            <span>HINWEIS / 02</span>
            <strong>
              Zeitstempel
              <br />
              passt nicht.
            </strong>
          </div>
          <div className="evidence evidence--small evidence--outline">
            <span>HYPOTHESE</span>
            <strong>Noch offen.</strong>
            <i>Beweise fehlen</i>
          </div>
          <div className="evidence evidence--wide">
            <span>AKTENEINTRAG / 003</span>
            <strong>Erst klären. Dann handeln.</strong>
            <span className="evidence__scribble">↗</span>
          </div>
        </div>
      </section>

      <section className="human section-pad section-signal">
        <SectionDivider label="04 / MENSCH ENTSCHEIDET" />
        <div className="human__layout">
          <div>
            <p className="eyebrow">KI HILFT. DU TRÄGST DIE VERANTWORTUNG.</p>
            <h2>
              Gute Aufsicht
              <br />
              <i>ist kein Side Quest.</i>
            </h2>
          </div>
          <div className="human__body">
            <p>
              Die Assistenz erkennt Muster. Sie trägt aber nicht die Verantwortung. Wenn etwas
              unklar klingt, frag nach. Wenn es kritisch wird, übernimm.
            </p>
            <a className="button button--ink" href="#lernen">
              Warum das zählt <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="learning section-pad" id="lernen">
        <SectionDivider label="05 / LERNEN DURCH SPIELEN" />
        <div className="learning__intro">
          <div>
            <p className="eyebrow">KEINE MAGIE. NUR KONTEXT.</p>
            <h2>
              Verstehen, was
              <br />
              <i>im Hintergrund läuft.</i>
            </h2>
          </div>
          <p>
            Du lernst nicht, die KI zu beeindrucken. Du lernst, ihre Antworten richtig
            einzuschätzen.
          </p>
        </div>
        <div className="learning-grid">
          <article>
            <span className="learning-grid__number">01</span>
            <h3>Chat</h3>
            <p>Fragen stellen. Antworten lesen. Widersprüche merken.</p>
          </article>
          <article>
            <span className="learning-grid__number">02</span>
            <h3>Kontext</h3>
            <p>Ein Satz ist selten die ganze Geschichte.</p>
          </article>
          <article>
            <span className="learning-grid__number">03</span>
            <h3>Urteil</h3>
            <p>Die letzte Entscheidung bleibt menschlich.</p>
          </article>
        </div>
      </section>

      <section className="start section-pad" id="start">
        <div className="start__stamp">
          OPERATION
          <br />
          NIGHTFALL
        </div>
        <p className="eyebrow">06 / DEIN ERSTER FALL</p>
        <h2>
          Bereit, genauer
          <br />
          <i>hinzusehen?</i>
        </h2>
        <p>Eine kurze Schicht. Ein fiktiver Fall. Keine echten Kundendaten.</p>
        <a className="button button--signal button--large" href="/login">
          Schicht starten <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="site-footer section-pad">
        <div className="site-footer__top">
          <a className="wordmark" href="#top">
            BH<span>{'//'}</span>AI
          </a>
          <p>
            Every conversation
            <br />
            is a clue.
          </p>
          <a className="footer-mail" href="mailto:hello@bankheist.invalid">
            hello@bankheist.invalid <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="site-footer__bottom">
          <span>© 2026 BANK HEIST AI / FICTIONAL SIMULATION</span>
          <nav aria-label="Footer">
            <a href="/technology">Technologie</a>
            <a href="/privacy">Datenschutz</a>
            <a href="/legal">Rechtliches</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
