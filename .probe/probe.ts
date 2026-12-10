import { analyzeSpec, analyzeName } from '../src/lib/organic';
const specs: any[] = [
  { chain: 4, substituents: [] },
  { chain: 5, substituents: [{ position: 2, kind: 'methyle' }] },
  { chain: 3, substituents: [{ position: 2, kind: 'methyle' }, { position: 2, kind: 'methyle' }] },
  { chain: 6, substituents: [{ position: 2, kind: 'methyle' }, { position: 3, kind: 'ethyle' }] },
  { chain: 5, substituents: [{ position: 2, kind: 'methyle' }, { position: 3, kind: 'methyle' }] },
  { chain: 4, substituents: [], principal: 'ol', olPosition: 2 },
  { chain: 6, substituents: [{ position: 2, kind: 'isopropyle' }, { position: 4, kind: 'methyle' }] },
  { chain: 3, substituents: [{ position: 2, kind: 'bromo' }, { position: 2, kind: 'methyle' }] },
  { chain: 5, substituents: [{ position: 3, kind: 'methyle' }], principal: 'ol', olPosition: 2 },
];
for (const s of specs) {
  const r = analyzeSpec(s);
  console.log(JSON.stringify(s), '=>', r.ok, '|', r.name, '|', r.formula, '|', r.groups.join(','), '| chain', r.mainChain?.length);
}
for (const n of ['3-éthyl-2-méthylhexane', '2,2-diméthylpropane', 'propan-2-ol', 'hexane', '2-bromo-2-méthylpropane']) {
  const r = analyzeName(n);
  console.log('NAME', n, '=>', r.ok, '|', r.name, '|', r.formula, '|', r.groups.join(','), '|', r.message || '');
}
