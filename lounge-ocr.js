// Local OCR only: Tesseract worker processes the image on the member's device.
// No image is sent to an OCR service. Pinned assets are downloaded from jsDelivr.
const ASSET = 'https://cdn.jsdelivr.net/npm/';
const VERSION = '6.0.1';
const SRI = 'sha384-r1ru3tcf6FhnCFR4B7pIFG+BhFF9LlFtz/P1y4pblWn3AGs9y3lBx5SKLNf4+rED';
const MAX_TEXT = 5000;
let scriptPromise;
function withTimeout(p, ms) {
  let timer;
  return Promise.race([p, new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Slip reading timed out')), ms);
  })]).finally(() => clearTimeout(timer));
}
async function loadEngine() {
  if (globalThis.Tesseract?.createWorker) return globalThis.Tesseract;
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = ASSET + 'tesseract.js@' + VERSION + '/dist/tesseract.min.js';
      script.integrity = SRI;
      script.crossOrigin = 'anonymous';
      script.referrerPolicy = 'no-referrer';
      script.onload = () => resolve(globalThis.Tesseract);
      script.onerror = () => { script.remove(); reject(new Error('OCR engine unavailable')); };
      document.head.append(script);
    }).catch(err => { scriptPromise = undefined; throw err; });
  }
  return withTimeout(scriptPromise, 30000);
}
// Keep likely racing text only, excluding common account details and app navigation.
// This is minimisation, not a guarantee that arbitrary personal text is removed.
export function filterSlip(text, confidence) {
  const score = Math.round(Number(confidence));
  if (!Number.isFinite(score) || score < 45 || score > 100) return null;
  const lines = String(text || '').replace(/\r/g, '').split('\n')
    .map(s => s.trim())
    .filter(s => s && !/\b(account|balance|deposit|withdraw|payment|credit card|debit card|customer|member id|username|password|email|phone number|address|bet id|receipt no|switch account|profile)\b/i.test(s))
    .filter(s => !/\S+@\S+\.\S+|\b(?:\d[ -]?){10,}\b/.test(s))
    .filter(s => !/^(home|racing|sports|feed|bet|more|live|share|see more|switch|cash out|post to feed)(\s*[›»>])?$/i.test(s));
  const anchors = [/\b(?:race\s*\d+|r\d{1,2}\b)/i, /\b(?:win|place|each way|quinella|trifecta|first four|quaddie|multi|top\s*[2345])\b/i, /\b(?:stake|odds|potential returns?|total bet|payout|dividend)\b/i, /@\s*\$?\d+\.\d{1,2}\b/];
  const joined = lines.join('\n');
  if (anchors.filter(re => re.test(joined)).length < 2) return null;
  // Use racing context, including the selection immediately adjacent to a bet line.
  const keep = new Set();
  lines.forEach((line, i) => {
    if (anchors.some(re => re.test(line))) {
      for (let j = Math.max(0, i - 2); j <= Math.min(lines.length - 1, i + 2); j++) keep.add(j);
    }
  });
  const extracted_text = lines.filter((_, i) => keep.has(i)).join('\n').slice(0, MAX_TEXT);
  return extracted_text.length >= 10 ? {extracted_text, confidence: score} : null;
}
export async function createSlipReader() {
  const engine = await loadEngine();
  let expired = false;
  const pending = engine.createWorker('eng', 1, {
    workerPath: ASSET + 'tesseract.js@' + VERSION + '/dist/worker.min.js',
    corePath: ASSET + 'tesseract.js-core@6.0.0',
    langPath: ASSET + '@tesseract.js-data/eng@1.0.0/4.0.0_best_int',
    cacheMethod: 'none',
    errorHandler: () => {}
  });
  pending.then(w => { if (expired) w.terminate().catch(()=>{}); }, () => {});
  let worker;
  try { worker = await withTimeout(pending, 90000); }
  catch (err) { expired = true; throw err; }
  let closed = false;
  return {
    async read(blob) {
      if (closed) throw new Error('OCR reader closed');
      // Limit memory use on phones while keeping screenshot text readable.
      const bitmap = await createImageBitmap(blob);
      let canvas;
      try {
        const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
        canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        const result = await withTimeout(worker.recognize(canvas), 60000);
        const first = filterSlip(result.data.text, result.data.confidence);
        if (first && first.confidence >= 75) return first;
        await worker.setParameters({tessedit_pageseg_mode: '6'});
        try {
          const retry = await withTimeout(worker.recognize(canvas), 60000);
          const second = filterSlip(retry.data.text, retry.data.confidence);
          return !first ? second : !second ? first : second.extracted_text.length > first.extracted_text.length ? second : first;
        } finally { await worker.setParameters({tessedit_pageseg_mode: '3'}); }
      } finally {
        bitmap.close();
        if (canvas) { canvas.width = 1; canvas.height = 1; }
      }
    },
    async close() {
      if (!closed) { closed = true; await worker.terminate(); }
    }
  };
}
