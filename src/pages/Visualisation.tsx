import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../state';
import { parseEquation } from '../lib/formula';
import { balanceEquation } from '../lib/balance';
import { REACTION_EXAMPLES } from '../lib/reactions';
import { atomColor } from '../lib/elements';
import { Molecule2D } from '../components/Molecule2D';
import Molecule3D from '../components/Molecule3D';
import { EquationLine, Formula, Notice } from '../components/ui';

interface AnimationAtom {
  id: string;
  element: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

export default function Visualisation() {
  const { sharedEquation, clearSharedEquation } = useApp();
  const [equation, setEquation] = useState('CH4 + 2 O2 -> CO2 + 2 H2O');
  const [selectedFormula, setSelectedFormula] = useState<string | null>(null);
  const [view, setView] = useState<'2d' | '3d' | 'les-deux'>('les-deux');
  const [animating, setAnimating] = useState(false);
  const [progress, setProgress] = useState(0);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    if (sharedEquation) {
      setEquation(sharedEquation);
      clearSharedEquation();
    }
  }, [sharedEquation, clearSharedEquation]);

  const balance = useMemo(() => {
    const parsed = parseEquation(equation);
    if (!parsed.ok) return { ok: false as const, error: parsed.error ?? 'Équation illisible.' };
    return balanceEquation(parsed);
  }, [equation]);

  const species = balance.ok ? [...balance.reactants, ...balance.products] : [];
  const activeFormula = selectedFormula ?? species[0]?.formula ?? 'H2O';

  useEffect(() => {
    if (!species.some((item) => item.formula === selectedFormula)) {
      setSelectedFormula(species[0]?.formula ?? null);
    }
  }, [species, selectedFormula]);

  const animationAtoms = useMemo<AnimationAtom[]>(() => {
    if (!balance.ok) return [];
    const atoms: AnimationAtom[] = [];
    const left = balance.reactants.flatMap((item, speciesIndex) =>
      Array.from({ length: Math.min(item.coefficient, 3) }).flatMap((_, repeat) =>
        Object.entries(item.counts).flatMap(([element, count]) =>
          Array.from({ length: Math.min(count, 6) }).map((__, atomIndex) => ({
            element,
            key: `r-${speciesIndex}-${repeat}-${element}-${atomIndex}`,
            x: 0,
            y: speciesIndex * 40 + repeat * 18 + atomIndex * 6,
          })),
        ),
      ),
    );
    const right = balance.products.flatMap((item, speciesIndex) =>
      Array.from({ length: Math.min(item.coefficient, 3) }).flatMap((_, repeat) =>
        Object.entries(item.counts).flatMap(([element, count]) =>
          Array.from({ length: Math.min(count, 6) }).map((__, atomIndex) => ({
            element,
            key: `p-${speciesIndex}-${repeat}-${element}-${atomIndex}`,
            x: 0,
            y: speciesIndex * 40 + repeat * 18 + atomIndex * 6,
          })),
        ),
      ),
    );
    const total = Math.min(left.length, right.length, 40);
    for (let i = 0; i < total; i += 1) {
      atoms.push({
        id: left[i].key,
        element: left[i].element,
        fromX: 60 + (i % 5) * 26,
        fromY: 40 + Math.floor(i / 5) * 30,
        toX: 300 + (i % 5) * 26,
        toY: 40 + Math.floor(i / 5) * 30,
      });
    }
    return atoms;
  }, [balance]);

  useEffect(() => {
    if (!animating) {
      if (frame.current) cancelAnimationFrame(frame.current);
      return;
    }
    const start = performance.now();
    const duration = 2600;
    const step = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      setProgress(ratio);
      if (ratio < 1) {
        frame.current = requestAnimationFrame(step);
      } else {
        setAnimating(false);
      }
    };
    frame.current = requestAnimationFrame(step);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [animating]);

  const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;

  return (
    <div className="page">
      <div className="card">
        <div className="card-head">
          <h2>Visualisation moléculaire</h2>
          <span className="badge">2D et 3D</span>
        </div>
        <label className="field">
          <span>Équation étudiée</span>
          <input
            className="input equation"
            value={equation}
            onChange={(event) => setEquation(event.target.value)}
            spellCheck={false}
          />
        </label>
        <div className="chips" style={{ marginTop: 10 }}>
          {REACTION_EXAMPLES.slice(0, 6).map((example) => (
            <button
              key={example.id}
              type="button"
              className="chip"
              onClick={() => setEquation(example.equation)}
            >
              {example.title}
            </button>
          ))}
        </div>
        {balance.ok ? (
          <p className="foot-note">
            Équation équilibrée : <Formula value={balance.equation} />
          </p>
        ) : (
          <Notice kind="danger" title="Équation invalide :">
            {balance.error}
          </Notice>
        )}
      </div>

      {species.length > 0 ? (
        <div className="card">
          <div className="card-head">
            <h3>Substances de la réaction</h3>
            <div className="chips">
              <button
                type="button"
                className={`chip ${view === '2d' ? 'active' : ''}`}
                onClick={() => setView('2d')}
              >
                2D
              </button>
              <button
                type="button"
                className={`chip ${view === '3d' ? 'active' : ''}`}
                onClick={() => setView('3d')}
              >
                3D
              </button>
              <button
                type="button"
                className={`chip ${view === 'les-deux' ? 'active' : ''}`}
                onClick={() => setView('les-deux')}
              >
                Les deux
              </button>
            </div>
          </div>
          <div className="chips">
            {species.map((item) => (
              <button
                key={item.formula}
                type="button"
                className={`chip ${activeFormula === item.formula ? 'active' : ''}`}
                onClick={() => setSelectedFormula(item.formula)}
              >
                {item.formula}
              </button>
            ))}
          </div>

          <div className={`grid ${view === 'les-deux' ? 'cols-2' : ''}`} style={{ marginTop: 12 }}>
            {view !== '3d' ? (
              <div className="card inner">
                <div className="card-head">
                  <h4>
                    Modèle 2D — <Formula value={activeFormula} />
                  </h4>
                </div>
                <Molecule2D formula={activeFormula} size={340} />
              </div>
            ) : null}
            {view !== '2d' ? (
              <div className="card inner">
                <div className="card-head">
                  <h4>
                    Modèle 3D — <Formula value={activeFormula} />
                  </h4>
                </div>
                <Molecule3D formula={activeFormula} height={340} />
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {balance.ok ? (
        <>
          <div className="card">
            <div className="card-head">
              <h2>Animation de réorganisation</h2>
              <button
                type="button"
                className="btn btn-primary small"
                onClick={() => {
                  setProgress(0);
                  setAnimating(true);
                }}
                disabled={animationAtoms.length === 0}
              >
                Lancer l’animation
              </button>
            </div>
            <EquationLine value={balance.equation} />
            <svg
              className="reorg"
              viewBox="0 0 640 200"
              role="img"
              aria-label="Animation de réorganisation des atomes"
            >
              <text x="60" y="20" className="reorg-label">
                Réactifs
              </text>
              <text x="300" y="20" className="reorg-label">
                Produits
              </text>
              <line x1="250" y1="10" x2="250" y2="190" className="reorg-sep" />
              {animationAtoms.map((atom) => {
                const x = atom.fromX + (atom.toX - atom.fromX) * eased;
                const y = atom.fromY + (atom.toY - atom.fromY) * eased;
                return (
                  <g key={atom.id}>
                    <circle cx={x} cy={y} r={11} fill={atomColor(atom.element)} opacity={0.92} />
                    <text x={x} y={y + 3} className="reorg-atom" textAnchor="middle">
                      {atom.element}
                    </text>
                  </g>
                );
              })}
            </svg>
            <p className="foot-note">
              Cette animation est pédagogique : elle illustre la conservation des atomes et leur
              réorganisation, mais ne simule pas la dynamique physique réelle (cinétique,
              mécanismes, énergie).
            </p>
          </div>

          <div className="card">
            <div className="card-head">
              <h2>Légende des éléments</h2>
            </div>
            <div className="chips">
              {Array.from(new Set(species.flatMap((item) => Object.keys(item.counts)))).map(
                (symbol) => (
                  <span className="legend" key={symbol}>
                    <i style={{ background: atomColor(symbol) }} />
                    {symbol}
                  </span>
                ),
              )}
            </div>
            <p className="foot-note">
              Les couleurs suivent la convention CPK (carbone gris, oxygène rouge, hydrogène blanc,
              azote bleu, etc.), utilisée par la plupart des logiciels de modélisation.
            </p>
          </div>
        </>
      ) : null}
    </div>
  );
}
