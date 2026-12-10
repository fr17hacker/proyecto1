import { describe, it, expect } from 'vitest';
import { analyzeSpec, analyzeName } from './organic';

describe('nomenclature organique déterministe', () => {
  it('nomme les alcanes linéaires', () => {
    const report = analyzeSpec({ chain: 4, substituents: [] });
    expect(report.ok).toBe(true);
    expect(report.name).toBe('butane');
    expect(report.formula).toBe('C4H10');
  });

  it('nomme une ramification méthyle', () => {
    const report = analyzeSpec({ chain: 5, substituents: [{ position: 2, kind: 'methyle' }] });
    expect(report.name).toBe('2-méthylpentane');
    expect(report.formula).toBe('C6H14');
    expect(report.mainChain?.length).toBe(5);
  });

  it('nomme deux ramifications sur le même carbone', () => {
    const report = analyzeSpec({
      chain: 3,
      substituents: [
        { position: 2, kind: 'methyle' },
        { position: 2, kind: 'methyle' },
      ],
    });
    expect(report.name).toBe('2,2-diméthylpropane');
  });

  it('respecte l’ordre alphabétique des préfixes', () => {
    const report = analyzeSpec({
      chain: 6,
      substituents: [
        { position: 2, kind: 'methyle' },
        { position: 3, kind: 'ethyle' },
      ],
    });
    expect(report.name).toBe('3-éthyl-2-méthylhexane');
    expect(report.formula).toBe('C9H20');
  });

  it('nomme plusieurs ramifications identiques avec di-', () => {
    const report = analyzeSpec({
      chain: 5,
      substituents: [
        { position: 2, kind: 'methyle' },
        { position: 3, kind: 'methyle' },
      ],
    });
    expect(report.name).toBe('2,3-diméthylpentane');
  });

  it('choisit la chaîne la plus longue quand une ramification l’allonge', () => {
    const report = analyzeSpec({
      chain: 6,
      substituents: [
        { position: 2, kind: 'isopropyle' },
        { position: 4, kind: 'methyle' },
      ],
    });
    expect(report.ok).toBe(true);
    expect(report.mainChain?.length).toBe(7);
    expect(report.name).toBe('2,3,5-triméthylheptane');
  });

  it('gère l’alcool comme groupe principal', () => {
    const report = analyzeSpec({ chain: 4, substituents: [], principal: 'ol', olPosition: 2 });
    expect(report.name).toBe('butan-2-ol');
    expect(report.groups).toContain('Alcool');
  });

  it('gère les halogénoalcanes', () => {
    const report = analyzeSpec({
      chain: 3,
      substituents: [
        { position: 2, kind: 'bromo' },
        { position: 2, kind: 'methyle' },
      ],
    });
    expect(report.name).toBe('2-bromo-2-méthylpropane');
    expect(report.groups).toContain('Halogénoalcane');
  });

  it('analyse un nom IUPAC et renvoie la formule moléculaire', () => {
    expect(analyzeName('3-éthyl-2-méthylhexane').formula).toBe('C9H20');
    expect(analyzeName('2,2-diméthylpropane').formula).toBe('C5H12');
    expect(analyzeName('propan-2-ol').formula).toBe('C3H7O');
    expect(analyzeName('2-bromo-2-méthylpropane').formula).toBe('C4H9Br');
  });

  it('le nom généré se relit en formule identique (aller-retour)', () => {
    const specs = [
      { chain: 5, substituents: [{ position: 2, kind: 'methyle' as const }] },
      { chain: 6, substituents: [{ position: 3, kind: 'ethyle' as const }] },
    ];
    for (const spec of specs) {
      const forward = analyzeSpec(spec);
      const backward = analyzeName(forward.name ?? '');
      expect(backward.ok).toBe(true);
      expect(backward.formula).toBe(forward.formula);
    }
  });

  it('refuse une structure impossible sans inventer de résultat', () => {
    const report = analyzeSpec({ chain: 3, substituents: [{ position: 9, kind: 'methyle' }] });
    expect(report.ok).toBe(false);
    expect(report.name).toBeUndefined();
    expect(report.message).toBeTruthy();
  });
});
