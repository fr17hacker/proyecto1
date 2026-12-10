import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../state';
import { balanceEquation } from '../lib/balance';
import { analyzeFormula, parseEquation, compositionOf, formulaToUnicode } from '../lib/formula';
import { describeSpecies, stateLabel } from '../lib/nomenclature';
import { elementName, getElement } from '../lib/elements';
import { recognizeEquation } from '../lib/ocr';
import type { OcrResult } from '../lib/ocr';
import { addHistoryEntry } from '../lib/db';
import { REACTION_EXAMPLES } from '../lib/reactions';
import { EquationLine, Formula, Notice, SpeciesCard } from '../components/ui';

type OcrState =
  | { status: 'idle' }
  | { status: 'loading'; message: string }
  | { status: 'done'; result: OcrResult }
  | { status: 'error'; message: string };

export default function Reactions() {
  const { sharedEquation, clearSharedEquation, notify, navigate, shareEquation } = useApp();
  const [input, setInput] = useState('CH4 + O2 -> CO2 + H2O');
  const [validated, setValidated] = useState(true);
  const [ocr, setOcr] = useState<OcrState>({ status: 'idle' });
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (sharedEquation) {
      setInput(sharedEquation);
      setValidated(true);
      clearSharedEquation();
    }
  }, [sharedEquation, clearSharedEquation]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const analysis = useMemo(() => {
    const trimmed = input.trim();
    if (!trimmed) return null;
    const parsed = parseEquation(trimmed);
    if (!parsed.ok) return { ok: false as const, error: parsed.error ?? 'Équation illisible.' };
    const balance = balanceEquation(parsed);
    const species = [...balance.reactants, ...balance.products];
    const elementSymbols = Array.from(
      new Set(species.flatMap((item) => Object.keys(item.counts))),
    );
    return { ok: true as const, parsed, balance, species, elementSymbols };
  }, [input]);

  async function handleFile(file: File) {
    if (!['image/png', 'image/jpeg'].includes(file.type)) {
      notify('Formats acceptés : PNG, JPG et JPEG.', 'error');
      return;
    }
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(file));
    setValidated(false);
    setOcr({ status: 'loading', message: 'Lecture de l’image et reconnaissance des caractères…' });
    try {
      const result = await recognizeEquation(file);
      if (!result.ok) {
        setOcr({ status: 'error', message: result.error ?? 'Reconnaissance impossible.' });
        return;
      }
      setOcr({ status: 'done', result });
      setInput(result.text);
      setValidated(false);
      notify('Équation reconnue : vérifiez-la avant de valider.', 'info');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'La reconnaissance a échoué.';
      setOcr({
        status: 'error',
        message: `${message} Le moteur de reconnaissance nécessite une connexion Internet au premier usage. Vous pouvez saisir l’équation manuellement.`,
      });
    }
  }

  async function validateEquation() {
    if (!input.trim()) {
      notify('Saisissez ou importez une équation avant de valider.', 'error');
      return;
    }
    const parsed = parseEquation(input);
    if (!parsed.ok) {
      notify(parsed.error ?? 'Équation illisible.', 'error');
      return;
    }
    setValidated(true);
    if (analysis && analysis.ok) {
      await addHistoryEntry({
        kind: 'reaction',
        title: formulaToUnicode(analysis.balance.equation || input),
        detail: `${analysis.species.length} substances analysées`,
        createdAt: Date.now(),
      });
    }
    notify('Équation validée : analyse mise à jour.', 'ok');
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-head">
          <h2>Saisie de l’équation</h2>
          <span className="badge">Deux méthodes</span>
        </div>

        <div className="grid cols-2">
          <div>
            <label className="field">
              <span>Saisie manuelle</span>
              <textarea
                className="textarea"
                rows={3}
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  setValidated(false);
                }}
                placeholder="Ex. : 2 H2 + O2 -> 2 H2O"
                spellCheck={false}
              />
            </label>
            <div className="chips" style={{ marginTop: 10 }}>
              <button type="button" className="btn btn-primary" onClick={validateEquation}>
                Valider l’équation
              </button>
              <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
                Importer une photo
              </button>
              <button type="button" className="btn" onClick={() => navigate('equilibrage')}>
                Équilibrage détaillé
              </button>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void handleFile(file);
                event.target.value = '';
              }}
            />
          </div>

          <div>
            <span className="field-label">Importation d’une photographie</span>
            <div
              className="dropzone"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                const file = event.dataTransfer.files?.[0];
                if (file) void handleFile(file);
              }}
            >
              {preview ? (
                <img src={preview} alt="Aperçu de l’équation importée" />
              ) : (
                <p>
                  Glissez une image PNG, JPG ou JPEG contenant une équation, ou utilisez le bouton
                  « Importer une photo ».
                </p>
              )}
            </div>
            {ocr.status === 'loading' ? (
              <Notice kind="info">
                <span className="spinner" aria-hidden="true" /> {ocr.message}
              </Notice>
            ) : null}
            {ocr.status === 'error' ? (
              <Notice kind="danger" title="Reconnaissance impossible :">
                {ocr.message}
              </Notice>
            ) : null}
            {ocr.status === 'done' ? (
              <Notice kind="warn" title="Vérification obligatoire :">
                Texte reconnu avec une confiance de {Math.round(ocr.result.confidence)} %. Les
                formules et indices peuvent être mal interprétés : corrigez le texte ci-dessus
                puis cliquez sur « Valider l’équation ».
                {ocr.result.warnings.length > 0 ? (
                  <ul>
                    {ocr.result.warnings.map((warning) => (
                      <li key={warning}>{warning}</li>
                    ))}
                  </ul>
                ) : null}
              </Notice>
            ) : null}
          </div>
        </div>

        <div className="chips" style={{ marginTop: 14 }}>
          {REACTION_EXAMPLES.map((example) => (
            <button
              type="button"
              className="chip"
              key={example.id}
              title={example.description}
              onClick={() => {
                setInput(example.equation);
                setValidated(true);
              }}
            >
              {example.title}
            </button>
          ))}
        </div>
      </div>

      {!validated ? (
        <Notice kind="info">
          L’équation n’est pas encore validée : les résultats ci-dessous sont une prévisualisation
          calculée à partir du texte actuel.
        </Notice>
      ) : null}

      {analysis && !analysis.ok ? (
        <Notice kind="danger" title="Analyse impossible :">
          {analysis.error}
        </Notice>
      ) : null}

      {analysis && analysis.ok ? (
        <>
          <div className="card">
            <div className="card-head">
              <h2>Réaction analysée</h2>
              <span className={`badge ${analysis.balance.ok ? 'ok' : 'danger'}`}>
                {analysis.balance.ok ? 'Équilibrée' : 'Non équilibrable en l’état'}
              </span>
            </div>
            <EquationLine value={analysis.balance.ok ? analysis.balance.equation : input} />
            {!analysis.balance.ok ? (
              <Notice kind="danger" title="Attention :">
                {analysis.balance.message}
              </Notice>
            ) : null}

            <div className="grid cols-2" style={{ marginTop: 12 }}>
              <div>
                <h3 className="mini-title">Réactifs</h3>
                <div className="species-grid">
                  {analysis.parsed.reactants.map((species) => (
                    <SpeciesCard
                      key={`r-${species.formula}`}
                      formula={species.formula}
                      coefficient={
                        analysis.balance.reactants.find((item) => item.formula === species.formula)
                          ?.coefficient ?? species.coefficient
                      }
                      molarMass={species.molarMass}
                      atoms={Object.values(species.counts).reduce((a, b) => a + b, 0)}
                    />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mini-title">Produits</h3>
                <div className="species-grid">
                  {analysis.parsed.products.map((species) => (
                    <SpeciesCard
                      key={`p-${species.formula}`}
                      formula={species.formula}
                      coefficient={
                        analysis.balance.products.find((item) => item.formula === species.formula)
                          ?.coefficient ?? species.coefficient
                      }
                      molarMass={species.molarMass}
                      atoms={Object.values(species.counts).reduce((a, b) => a + b, 0)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-head">
              <h2>Éléments présents</h2>
              <span className="badge">{analysis.elementSymbols.length} éléments</span>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Élément</th>
                    <th>Symbole</th>
                    <th>Numéro atomique</th>
                    <th>Masse atomique</th>
                  </tr>
                </thead>
                <tbody>
                  {analysis.elementSymbols.map((symbol) => {
                    const element = getElement(symbol);
                    return (
                      <tr key={symbol}>
                        <td>{elementName(symbol)}</td>
                        <td>{symbol}</td>
                        <td>{element?.z ?? '—'}</td>
                        <td>{element ? `${element.mass.toString().replace('.', ',')} u` : '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {analysis.balance.ok ? (
            <div className="card">
              <div className="card-head">
                <h2>Conservation de la matière</h2>
              </div>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Élément</th>
                      <th>Réactifs</th>
                      <th>Produits</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analysis.balance.atomRows.map((row) => (
                      <tr key={row.symbol}>
                        <td>{row.name}</td>
                        <td>{row.left}</td>
                        <td>{row.right}</td>
                        <td>{row.balanced ? 'Conservé' : 'Déséquilibré'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          <div className="card">
            <div className="card-head">
              <h2>Composition détaillée</h2>
            </div>
            <div className="grid cols-2">
              {analysis.species.map((species) => {
                const info = describeSpecies(species.formula, species.counts);
                const rows = compositionOf(species.counts);
                return (
                  <div className="card inner" key={`${species.formula}-${species.raw}`}>
                    <div className="card-head">
                      <h3>
                        <Formula value={species.formula} />
                      </h3>
                      <span className="badge primary">
                        {species.molarMass.toFixed(2).replace('.', ',')} g/mol
                      </span>
                    </div>
                    <p className="foot-note">
                      {info.name}
                      {info.common ? ` — nom usuel : ${info.common}` : ''} · état :{' '}
                      {stateLabel(info.state)}
                    </p>
                    <div className="table-wrap">
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Élément</th>
                            <th>Atomes</th>
                            <th>Masse (g/mol)</th>
                            <th>% massique</th>
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map((row) => (
                            <tr key={row.symbol}>
                              <td>{row.name}</td>
                              <td>{row.count}</td>
                              <td>{row.mass.toFixed(2).replace('.', ',')}</td>
                              <td>{row.percent.toFixed(1).replace('.', ',')}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card">
            <div className="card-head">
              <h2>Continuer l’étude</h2>
            </div>
            <div className="chips">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => shareEquation(analysis.balance.equation || input, 'visualisation')}
              >
                Visualiser les molécules
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => shareEquation(analysis.balance.equation || input, 'calculateur')}
              >
                Calculer les quantités
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => shareEquation(analysis.balance.equation || input, 'equilibrage')}
              >
                Voir la méthode d’équilibrage
              </button>
            </div>
            <p className="foot-note">
              Les noms sont issus d’un dictionnaire de référence complété par des règles de
              nomenclature ; les masses molaires proviennent des masses atomiques standard.
            </p>
          </div>
        </>
      ) : null}
    </div>
  );
}
