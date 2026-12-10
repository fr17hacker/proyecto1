/**
 * Reconnaissance d'équations chimiques sur image.
 *
 * Le moteur OCR (Tesseract, licence Apache 2.0) est chargé à la demande depuis un CDN :
 * la reconnaissance d'image est donc la seule fonctionnalité qui nécessite une connexion
 * Internet au premier usage. Le reste de l'application (équilibrage, calculs, tableau
 * périodique, cours, exercices) fonctionne entièrement hors ligne.
 *
 * Principe de sécurité pédagogique :
 *  - le texte reconnu n'est JAMAIS utilisé directement pour les calculs ;
 *  - il est présenté à l'élève pour validation et correction ;
 *  - un score de confiance est affiché et les caractères douteux sont signalés ;
 *  - la saisie manuelle reste toujours disponible.
 */

export interface OcrResult {
  ok: boolean;
  text: string;
  rawText: string;
  confidence: number;
  warnings: string[];
  error?: string;
  engine: string;
}

const TESSERACT_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';

declare global {
  interface Window {
    Tesseract?: {
      recognize: (
        image: string | HTMLCanvasElement,
        lang: string,
        options?: Record<string, unknown>,
      ) => Promise<{ data: { text: string; confidence: number } }>;
    };
  }
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Échec du chargement')));
      if (window.Tesseract) resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Impossible de charger le moteur de reconnaissance'));
    document.head.appendChild(script);
  });
}

/** Prétraitement : niveaux de gris, contraste, seuillage — améliore nettement les formules. */
export async function preprocessImage(file: File): Promise<HTMLCanvasElement> {
  const bitmap = await createImageBitmap(file);
  const maxWidth = 1400;
  const ratio = Math.min(1, maxWidth / bitmap.width);
  const width = Math.round(bitmap.width * ratio);
  const height = Math.round(bitmap.height * ratio);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas indisponible');
  ctx.drawImage(bitmap, 0, 0, width, height);

  const image = ctx.getImageData(0, 0, width, height);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const contrasted = Math.min(255, Math.max(0, (gray - 128) * 1.45 + 128));
    const binary = contrasted > 150 ? 255 : 0;
    data[i] = binary;
    data[i + 1] = binary;
    data[i + 2] = binary;
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

/**
 * Corrige les erreurs classiques de l'OCR sur les formules chimiques.
 * Les corrections sont conservatrices et listées à l'élève.
 */
export function normalizeOcrText(raw: string): { text: string; warnings: string[] } {
  const warnings: string[] = [];
  let text = raw.replace(/\r/g, '').trim();

  // Flèches de réaction.
  const beforeArrows = text;
  text = text.replace(/[-–—=~]{1,3}>|⟶|⇒|»|➔|➜|➝/g, '→');
  if (beforeArrows !== text) warnings.push('Les flèches de réaction ont été normalisées en « → ».');

  // Confusions fréquentes : le zéro est lu à la place de la lettre O dans les formules.
  const zeroFix = text.replace(/([A-Za-z])0(?=[A-Z0-9+→\s]|$)/g, '$1O').replace(/(\d)0(?=[A-Z(])/g, '$1O');
  if (zeroFix !== text) warnings.push('Des « 0 » (zéro) ont été remplacés par des « O » (oxygène) : à vérifier.');

  // Espaces parasites à l'intérieur des formules : « H 2 O » → « H2O ».
  const spaceFix = zeroFix.replace(/([A-Za-z])\s+(\d)/g, '$1$2').replace(/(\d)\s+([A-Z][a-z]?)/g, '$1 $2');
  if (spaceFix !== zeroFix) warnings.push('Des espaces à l’intérieur des formules ont été supprimés.');

  // Indices Unicode et exposants.
  const subFix = spaceFix
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (c) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c).toString())
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c).toString());

  // Minuscules isolées : « h2o » → « H2O ».
  const caseFix = subFix.replace(/(^|[+\s→])([a-z])(?=[a-z0-9]*)/g, (_m, prefix: string, letter: string) => `${prefix}${letter.toUpperCase()}`);

  // Nettoyage final.
  const cleaned = caseFix
    .replace(/[|_~`’‘]/g, '')
    .replace(/\s*\+\s*/g, ' + ')
    .replace(/\s*→\s*/g, ' → ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return { text: cleaned, warnings };
}

export async function recognizeEquation(file: File): Promise<OcrResult> {
  const warnings: string[] = [];
  try {
    if (!/^image\/(png|jpeg|jpg)$/i.test(file.type)) {
      return {
        ok: false,
        text: '',
        rawText: '',
        confidence: 0,
        warnings,
        error: 'Format non pris en charge. Utilisez une image PNG, JPG ou JPEG.',
        engine: 'tesseract.js',
      };
    }
    const canvas = await preprocessImage(file);
    await loadScript(TESSERACT_URL);
    if (!window.Tesseract) {
      throw new Error('Moteur de reconnaissance indisponible');
    }
    const result = await window.Tesseract.recognize(canvas, 'fra+eng', {
      tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789()[]+-=→·. ',
    });
    const raw = result.data.text ?? '';
    const { text, warnings: normalizeWarnings } = normalizeOcrText(raw);
    const confidence = Math.round(result.data.confidence ?? 0);
    warnings.push(...normalizeWarnings);

    if (confidence < 70) {
      warnings.push(
        `Confiance de reconnaissance faible (${confidence} %) : corrigez l’équation avant de l’analyser.`,
      );
    }
    if (!/[A-Za-z]/.test(text)) {
      warnings.push('Aucune formule chimique n’a été détectée dans le texte reconnu.');
    }
    warnings.push(
      'Le texte reconnu doit être vérifié : les indices, les charges et les coefficients sont souvent mal lus.',
    );

    return { ok: text.length > 0, text, rawText: raw, confidence, warnings, engine: 'tesseract.js (OCR local après téléchargement)' };
  } catch (error) {
    return {
      ok: false,
      text: '',
      rawText: '',
      confidence: 0,
      warnings,
      error:
        error instanceof Error
          ? `La reconnaissance d’image n’a pas pu démarrer (${error.message}). Vérifiez votre connexion Internet, puis saisissez l’équation manuellement : tous les calculs restent disponibles hors ligne.`
          : 'La reconnaissance d’image a échoué. Saisissez l’équation manuellement.',
      engine: 'tesseract.js',
    };
  }
}

export function isOcrAvailable(): boolean {
  return typeof window !== 'undefined' && typeof createImageBitmap === 'function';
}
