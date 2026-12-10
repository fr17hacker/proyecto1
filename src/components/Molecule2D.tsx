import { useMemo, useState } from 'react';
import { buildMolecule, project2D } from '../lib/molecules';
import { atomColor, getElement } from '../lib/elements';

interface Molecule2DProps {
  formula: string;
  size?: number;
  caption?: boolean;
}

/**
 * Schéma moléculaire 2D en SVG : atomes colorés selon la convention CPK,
 * liaisons simples/doubles/triples, sélection d'un atome pour afficher ses propriétés.
 */
export function Molecule2D({ formula, size = 300, caption = true }: Molecule2DProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const model = useMemo(() => buildMolecule(formula), [formula]);
  const projected = useMemo(() => (model ? project2D(model, size) : null), [model, size]);

  if (!model || !projected) {
    return (
      <div className="notice warn">
        Représentation indisponible pour la formule <strong>{formula}</strong>.
      </div>
    );
  }

  const atomById = new Map(projected.atoms.map((atom) => [atom.id, atom]));
  const selectedAtom = selected === null ? null : atomById.get(selected) ?? null;
  const selectedElement = selectedAtom ? getElement(selectedAtom.element) : undefined;
  const atomRadius = Math.max(7, size * 0.035);

  return (
    <div className="mol-stage">
      <svg
        viewBox={`0 0 ${projected.width} ${projected.height}`}
        role="img"
        aria-label={`Schéma 2D de la molécule ${formula}`}
      >
        {projected.bonds.map((bond) => {
          const a = atomById.get(bond.a);
          const b = atomById.get(bond.b);
          if (!a || !b) return null;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const length = Math.hypot(dx, dy) || 1;
          const nx = (-dy / length) * 3;
          const ny = (dx / length) * 3;
          const offsets = bond.order === 1 ? [0] : bond.order === 2 ? [-1, 1] : [-1, 0, 1];
          return (
            <g key={`${bond.a}-${bond.b}`} stroke="var(--bond, #8b98a8)" strokeWidth={2.2} strokeLinecap="round">
              {offsets.map((offset) => (
                <line
                  key={offset}
                  x1={a.x + nx * offset}
                  y1={a.y + ny * offset}
                  x2={b.x + nx * offset}
                  y2={b.y + ny * offset}
                />
              ))}
            </g>
          );
        })}
        {projected.atoms.map((atom) => (
          <g key={atom.id}>
            <circle
              cx={atom.x}
              cy={atom.y}
              r={atomRadius}
              fill={atomColor(atom.element)}
              stroke={selected === atom.id ? 'var(--primary)' : 'rgba(15,23,32,0.28)'}
              strokeWidth={selected === atom.id ? 3 : 1.4}
              opacity={0.92}
              onClick={() => setSelected(selected === atom.id ? null : atom.id)}
              style={{ cursor: 'pointer' }}
            >
              <title>{`${getElement(atom.element)?.name ?? atom.element} (${atom.element})`}</title>
            </circle>
            <text
              x={atom.x}
              y={atom.y + 3.5}
              textAnchor="middle"
              fontSize={Math.max(8, size * 0.038)}
              fontWeight={700}
              fill={atom.element === 'H' ? '#1f2933' : '#ffffff'}
              pointerEvents="none"
            >
              {atom.element}
            </text>
          </g>
        ))}
      </svg>

      <div className="mol-badge">{model.geometry}</div>

      {selectedElement ? (
        <div className="atom-tooltip">
          <strong>
            {selectedElement.name} ({selectedElement.symbol})
          </strong>
          <span>Numéro atomique : {selectedElement.z}</span>
          <span>Masse atomique : {selectedElement.mass.toString().replace('.', ',')} u</span>
          <span>Famille : {selectedElement.familyLabel}</span>
          <span>Configuration : {selectedElement.electronConfigShort}</span>
        </div>
      ) : (
        <p className="foot-note">Cliquez sur un atome pour afficher ses propriétés.</p>
      )}

      {caption ? (
        <p className="foot-note">
          {model.approximate
            ? 'Géométrie estimée par un modèle de valence simplifié : représentation pédagogique, pas une structure cristallographique.'
            : 'Géométrie de référence issue de données expérimentales (angles et longueurs de liaison).'}
        </p>
      ) : null}
    </div>
  );
}
