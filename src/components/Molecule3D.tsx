import { useEffect, useMemo, useRef, useState } from 'react';
import { buildMolecule } from '../lib/molecules';
import { atomColor, getElement } from '../lib/elements';

const RADII: Record<string, number> = {
  H: 0.31,
  C: 0.76,
  N: 0.71,
  O: 0.66,
  F: 0.57,
  Cl: 1.02,
  Br: 1.2,
  I: 1.39,
  S: 1.05,
  P: 1.07,
  B: 0.84,
  Si: 1.11,
  Na: 1.66,
  K: 2.03,
  Ca: 1.76,
  Mg: 1.41,
  Li: 1.28,
  Al: 1.21,
  Fe: 1.32,
  Cu: 1.32,
  Zn: 1.22,
  Mn: 1.39,
  Ni: 1.24,
  Ag: 1.45,
  Pb: 1.46,
  Hg: 1.32,
};

interface Molecule3DProps {
  formula: string;
  height?: number;
}

interface Point3D {
  id: number;
  element: string;
  x: number;
  y: number;
  z: number;
}

/**
 * Visualisation 3D par projection perspective sur canvas 2D.
 *
 * La géométrie provient de `buildMolecule` : VSEPR pour les petites molécules,
 * disposition approximative sinon (indiquée dans la légende). Aucune donnée n'est inventée
 * silencieusement : la mention « géométrie approximative » est affichée le cas échéant.
 */
export default function Molecule3D({ formula, height = 320 }: Molecule3DProps) {
  const model = useMemo(() => buildMolecule(formula), [formula]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [rotX, setRotX] = useState(-0.35);
  const [rotY, setRotY] = useState(0.6);
  const [zoom, setZoom] = useState(1);
  const [selected, setSelected] = useState<number | null>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);

  const points = useMemo<Point3D[]>(() => {
    if (!model) return [];
    return model.atoms.map((atom) => ({ id: atom.id, element: atom.element, x: atom.x, y: atom.y, z: atom.z }));
  }, [model]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !model) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 360;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const cx = points.reduce((sum, point) => sum + point.x, 0) / Math.max(points.length, 1);
    const cy = points.reduce((sum, point) => sum + point.y, 0) / Math.max(points.length, 1);
    const cz = points.reduce((sum, point) => sum + point.z, 0) / Math.max(points.length, 1);

    const spread = Math.max(
      1,
      ...points.map((point) => Math.abs(point.x - cx) + Math.abs(point.y - cy) + Math.abs(point.z - cz)),
    );
    const scale = (Math.min(width, height) / (spread * 2.6)) * zoom;
    const perspective = Math.min(width, height) * 1.9;

    const projected = points.map((point) => {
      const x = point.x - cx;
      const y = point.y - cy;
      const z = point.z - cz;
      const x1 = x * Math.cos(rotY) + z * Math.sin(rotY);
      const z1 = -x * Math.sin(rotY) + z * Math.cos(rotY);
      const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
      const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);
      const factor = perspective / (perspective + z2 * scale);
      return {
        id: point.id,
        element: point.element,
        sx: width / 2 + x1 * scale * factor,
        sy: height / 2 + y2 * scale * factor,
        depth: z2,
        factor,
      };
    });

    const byId = new Map(projected.map((point) => [point.id, point]));

    // Liaisons : trait plein, double ou triple selon l'ordre.
    for (const bond of model.bonds) {
      const a = byId.get(bond.a);
      const b = byId.get(bond.b);
      if (!a || !b) continue;
      const depth = (a.depth + b.depth) / 2;
      ctx.strokeStyle = depth > 0 ? 'rgba(148,163,184,0.55)' : 'rgba(226,232,240,0.9)';
      const width = Math.max(1.5, 3.2 * ((a.factor + b.factor) / 2));
      const dx = b.sx - a.sx;
      const dy = b.sy - a.sy;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const offsets = bond.order === 3 ? [-5, 0, 5] : bond.order === 2 ? [-3.5, 3.5] : [0];
      for (const offset of offsets) {
        ctx.lineWidth = bond.order === 1 ? width : width * 0.55;
        ctx.beginPath();
        ctx.moveTo(a.sx + nx * offset, a.sy + ny * offset);
        ctx.lineTo(b.sx + nx * offset, b.sy + ny * offset);
        ctx.stroke();
      }
    }

    // Atomes : tri par profondeur (peintre) pour un rendu cohérent.
    const ordered = [...projected].sort((a, b) => b.depth - a.depth);
    for (const point of ordered) {
      const radius = (RADII[point.element] ?? 0.9) * 26 * zoom * point.factor;
      const gradient = ctx.createRadialGradient(
        point.sx - radius * 0.35,
        point.sy - radius * 0.35,
        radius * 0.2,
        point.sx,
        point.sy,
        radius,
      );
      const color = atomColor(point.element);
      gradient.addColorStop(0, '#ffffff');
      gradient.addColorStop(0.35, color);
      gradient.addColorStop(1, color);
      ctx.beginPath();
      ctx.fillStyle = gradient;
      ctx.arc(point.sx, point.sy, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = point.id === selected ? 3 : 1.2;
      ctx.strokeStyle = point.id === selected ? '#0f766e' : 'rgba(15,23,42,0.35)';
      ctx.stroke();
      ctx.fillStyle = '#0b1418';
      ctx.font = `${Math.max(9, radius * 0.9)}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(point.element, point.sx, point.sy);
    }
  }, [points, model, rotX, rotY, zoom, height, selected]);

  function handlePointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    drag.current = { x: event.clientX, y: event.clientY };
    (event.target as HTMLCanvasElement).setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    drag.current = { x: event.clientX, y: event.clientY };
    setRotY((value) => value + dx * 0.01);
    setRotX((value) => Math.max(-1.5, Math.min(1.5, value + dy * 0.01)));
  }

  function handlePointerUp() {
    drag.current = null;
  }

  function handleWheel(event: React.WheelEvent<HTMLCanvasElement>) {
    event.preventDefault();
    setZoom((value) => Math.max(0.4, Math.min(3, value - event.deltaY * 0.0015)));
  }

  function handleClick(event: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas || !model) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;
    // Reconstruction des positions projetées à partir de l'état courant.
    const width = rect.width;
    const cx = points.reduce((sum, point) => sum + point.x, 0) / Math.max(points.length, 1);
    const cy = points.reduce((sum, point) => sum + point.y, 0) / Math.max(points.length, 1);
    const cz = points.reduce((sum, point) => sum + point.z, 0) / Math.max(points.length, 1);
    const spread = Math.max(
      1,
      ...points.map((point) => Math.abs(point.x - cx) + Math.abs(point.y - cy) + Math.abs(point.z - cz)),
    );
    const scale = (Math.min(width, height) / (spread * 2.6)) * zoom;
    const perspective = Math.min(width, height) * 1.9;
    let best: { id: number; distance: number } | null = null;
    for (const point of points) {
      const x = point.x - cx;
      const y = point.y - cy;
      const z = point.z - cz;
      const x1 = x * Math.cos(rotY) + z * Math.sin(rotY);
      const z1 = -x * Math.sin(rotY) + z * Math.cos(rotY);
      const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
      const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);
      const factor = perspective / (perspective + z2 * scale);
      const sx = width / 2 + x1 * scale * factor;
      const sy = height / 2 + y2 * scale * factor;
      const radius = (RADII[point.element] ?? 0.9) * 26 * zoom * factor;
      const distance = Math.hypot(clickX - sx, clickY - sy);
      if (distance <= radius && (!best || distance < best.distance)) {
        best = { id: point.id, distance };
      }
    }
    setSelected(best ? best.id : null);
  }

  if (!model) {
    return (
      <div className="notice info">
        Aucun modèle 3D n’est disponible pour cette formule. La représentation 2D reste affichée.
      </div>
    );
  }

  const selectedAtom = model.atoms.find((atom) => atom.id === selected);
  const selectedElement = selectedAtom ? getElement(selectedAtom.element) : undefined;

  return (
    <div className="mol3d">
      <canvas
        ref={canvasRef}
        className="mol3d-canvas"
        style={{ width: '100%', height }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onWheel={handleWheel}
        onClick={handleClick}
        role="img"
        aria-label={`Modèle 3D de ${formula}`}
      />
      <div className="chips" style={{ marginTop: 8 }}>
        <button
          type="button"
          className="btn small"
          onClick={() => {
            setRotX(-0.35);
            setRotY(0.6);
            setZoom(1);
          }}
        >
          Réinitialiser la vue
        </button>
        <button type="button" className="btn small" onClick={() => setZoom((v) => Math.min(3, v + 0.2))}>
          Zoom +
        </button>
        <button type="button" className="btn small" onClick={() => setZoom((v) => Math.max(0.4, v - 0.2))}>
          Zoom −
        </button>
      </div>
      <p className="foot-note">
        Faites glisser pour tourner, utilisez la molette pour zoomer, cliquez sur un atome pour
        afficher ses propriétés. Géométrie : {model.geometry}
        {model.approximate ? ' (approximative)' : ''}.
      </p>
      {model.note ? <p className="foot-note">{model.note}</p> : null}
      {selectedAtom ? (
        <div className="card inner">
          <div className="card-head">
            <h4>
              Atome sélectionné : {selectedAtom.element}
              {selectedAtom.id}
            </h4>
            <button type="button" className="btn small" onClick={() => setSelected(null)}>
              Désélectionner
            </button>
          </div>
          <dl className="atom-props">
            <dt>Élément</dt>
            <dd>{selectedElement?.name ?? selectedAtom.element}</dd>
            <dt>Numéro atomique</dt>
            <dd>{selectedElement?.z ?? '—'}</dd>
            <dt>Masse atomique</dt>
            <dd>{selectedElement ? `${selectedElement.mass.toString().replace('.', ',')} u` : '—'}</dd>
            <dt>Position (Å)</dt>
            <dd>
              x = {selectedAtom.x.toFixed(2)}, y = {selectedAtom.y.toFixed(2)}, z ={' '}
              {selectedAtom.z.toFixed(2)}
            </dd>
          </dl>
        </div>
      ) : null}
    </div>
  );
}
