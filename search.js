// Buscador de texto completo de procedimientos: 100% client-side, sin backend ni IA.
// Carga procedures_fulltext.json (texto real extraído de los 147 PDF) solo cuando
// el usuario abre la sección de consulta, y busca por palabras clave normalizadas
// (sin tildes, sin mayúsculas) devolviendo los fragmentos reales más relevantes.

let _corpusPromise = null;
function loadProceduresCorpus(){
  if(!_corpusPromise){
    _corpusPromise = fetch('procedures_fulltext.json')
      .then(r => { if(!r.ok) throw new Error('fetch failed'); return r.json(); });
  }
  return _corpusPromise;
}

const ACCENT_MAP = {
  'á':'a','é':'e','í':'i','ó':'o','ú':'u','à':'a','è':'e','ì':'i','ò':'o','ù':'u',
  'ä':'a','ë':'e','ï':'i','ö':'o','ü':'u','ñ':'n',
  'Á':'a','É':'e','Í':'i','Ó':'o','Ú':'u','Ñ':'n','Ü':'u'
};
function normalizeChar(ch){
  const mapped = ACCENT_MAP[ch];
  if(mapped) return mapped;
  return ch.toLowerCase();
}
function normalizeText(s){
  let out = '';
  for(const ch of s) out += normalizeChar(ch);
  return out;
}

const SEARCH_STOPWORDS = new Set(['que','de','la','el','en','a','es','un','una','unos','unas','por','para','si','no',
  'con','del','los','las','se','su','sus','al','lo','como','mas','o','y','u','e','esta','este','esa','ese','estos','estas',
  'hay','ha','han','debe','deben','puede','pueden','tiene','tienen','sobre','cual','cuales','cuando','donde','porque',
  'yo','vos','tu','le','les','nos','me','mi','sin','ser','soy','son']);

function extractKeywords(query){
  const norm = normalizeText(query);
  const rawTokens = norm.match(/[a-z0-9]+(?:[.,][0-9]+)?/g) || [];
  const seen = new Set();
  const keywords = [];
  rawTokens.forEach(t => {
    if(t.length < 2) return;
    const hasDigit = /[0-9]/.test(t);
    if(SEARCH_STOPWORDS.has(t) && !hasDigit) return;
    if(!seen.has(t)){ seen.add(t); keywords.push(t); }
    if(/[.,]/.test(t)){
      const alt = t.includes('.') ? t.replace('.', ',') : t.replace(',', '.');
      if(!seen.has(alt)){ seen.add(alt); keywords.push(alt); }
    }
  });
  return { keywords, phrase: norm.trim() };
}

function countOccurrences(text, token){
  if(!token) return 0;
  let count = 0, pos = 0;
  while(true){
    const idx = text.indexOf(token, pos);
    if(idx === -1) break;
    count++;
    pos = idx + token.length;
  }
  return count;
}

function splitParagraphs(text){
  return text.split(/\n\s*\n/)
    .map(p => p.replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, ' ').trim())
    .filter(p => p.length > 0);
}

function scoreText(normText, keywords, phrase){
  let score = 0;
  keywords.forEach(k => { score += countOccurrences(normText, k) * (/[0-9]/.test(k) ? 4 : 1); });
  if(phrase.length > 3 && normText.includes(phrase)) score += 25;
  return score;
}

function searchProcedures(corpus, query, opts){
  opts = opts || {};
  const maxResults = opts.maxResults || 6;
  const maxFragmentsPerResult = opts.maxFragmentsPerResult || 2;
  const { keywords, phrase } = extractKeywords(query);
  if(keywords.length === 0) return [];

  const results = [];
  for(const id in corpus){
    const proc = corpus[id];
    const normFull = normalizeText(proc.text);
    const fullScore = scoreText(normFull, keywords, phrase);
    if(fullScore === 0) continue;

    const paras = splitParagraphs(proc.text);
    const scored = paras.map(p => ({ text: p, score: scoreText(normalizeText(p), keywords, phrase) }))
      .filter(p => p.score > 0)
      .sort((a, b) => b.score - a.score);

    if(scored.length === 0) continue;

    results.push({
      id,
      name: proc.name,
      score: fullScore,
      fragments: scored.slice(0, maxFragmentsPerResult).map(p => p.text)
    });
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, maxResults);
}

function trimToContext(text, query, maxLen){
  maxLen = maxLen || 500;
  if(text.length <= maxLen) return text;
  const { keywords } = extractKeywords(query);
  const normText = normalizeText(text);
  let firstIdx = -1;
  keywords.forEach(k => {
    const idx = normText.indexOf(k);
    if(idx !== -1 && (firstIdx === -1 || idx < firstIdx)) firstIdx = idx;
  });
  if(firstIdx === -1) firstIdx = 0;
  let start = Math.max(0, firstIdx - Math.floor(maxLen / 2));
  let end = Math.min(text.length, start + maxLen);
  start = Math.max(0, end - maxLen);
  const prefix = start > 0 ? '… ' : '';
  const suffix = end < text.length ? ' …' : '';
  return prefix + text.slice(start, end) + suffix;
}

function escapeXmlSearch(s){
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function highlightFragment(text, query){
  const { keywords, phrase } = extractKeywords(query);
  const normText = normalizeText(text);
  let ranges = [];
  keywords.forEach(k => {
    if(k.length < 2) return;
    let pos = 0;
    while(true){
      const idx = normText.indexOf(k, pos);
      if(idx === -1) break;
      ranges.push([idx, idx + k.length]);
      pos = idx + k.length;
    }
  });
  if(phrase.length > 3){
    let pos = 0;
    while(true){
      const idx = normText.indexOf(phrase, pos);
      if(idx === -1) break;
      ranges.push([idx, idx + phrase.length]);
      pos = idx + phrase.length;
    }
  }
  if(ranges.length === 0) return escapeXmlSearch(text);
  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [];
  ranges.forEach(r => {
    if(merged.length && r[0] <= merged[merged.length - 1][1]){
      merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], r[1]);
    } else {
      merged.push(r.slice());
    }
  });
  let out = '';
  let cursor = 0;
  merged.forEach(([s, e]) => {
    out += escapeXmlSearch(text.slice(cursor, s));
    out += '<mark>' + escapeXmlSearch(text.slice(s, e)) + '</mark>';
    cursor = e;
  });
  out += escapeXmlSearch(text.slice(cursor));
  return out;
}

/* =========================================================================
   Vista previa de un procedimiento (texto completo, legible) + búsqueda de
   palabras clave DENTRO de ese procedimiento (como un Ctrl+F de PDF).
   El texto de procedures_fulltext.json viene extraído tal cual del PDF
   original, que repite en cada página un bloque de encabezado ("SISTEMA DE
   GESTIÓN INTEGRADO DE... Página N de M") y, al principio, una tabla de
   historial de revisiones: esto es lo que hacía que la vista previa se
   viera como "párrafos sueltos". cleanProcedureText() lo saca.
   ========================================================================= */
function cleanProcedureText(raw){
  let t = raw;
  // El encabezado de página se repite siempre con el mismo patrón: el
  // nombre del sistema de gestión, seguido (más o menos cerca) de
  // "Página N de M". Lo saca dondequiera que aparezca, pero sin tocar una
  // mención normal de esas palabras dentro del texto (esas no tienen un
  // "Página N de M" cerca).
  t = t.replace(/SISTEMA DE GESTI[ÓO]N INTEGRADO DE[\s\S]{0,900}?P[áa]gina\s*\d+\s*de\s*\d+/gi, '');
  // Tabla de "ESTADO DEL DOCUMENTO" (historial de revisiones), al principio.
  t = t.replace(/ESTADO DEL DOCUMENTO[\s\S]{0,8000}?COPIA NO CONTROLADA/gi, '');
  t = t.replace(/En caso de carecer este documento del sello rojo[^\n]*COPIA NO CONTROLADA/gi, '');
  t = t.replace(/\x0c/g, '\n'); // salto de página del PDF
  t = t.replace(/[ \t]{2,}/g, ' '); // separación de columnas del PDF
  t = t.replace(/\n[ \t]+/g, '\n');
  t = t.replace(/\n{3,}/g, '\n\n');
  return t.trim();
}

// Separa el texto ya limpio en bloques: títulos numerados ("1. OBJETIVO",
// "5.1 General"), listas con viñetas y párrafos normales, para que se lea
// como un documento de verdad y no como texto corrido sin estructura.
function parseProcedureBlocks(cleanText){
  const lines = cleanText.split('\n');
  const blocks = [];
  let paraBuf = [];
  let bulletBuf = [];
  function flushPara(){
    if(paraBuf.length){
      blocks.push({ type: 'p', text: paraBuf.join(' ').replace(/\s+/g, ' ').trim() });
      paraBuf = [];
    }
  }
  function flushBullets(){
    if(bulletBuf.length){
      blocks.push({ type: 'ul', items: bulletBuf.slice() });
      bulletBuf = [];
    }
  }
  const headingRe = /^(\d+(?:\.\d+){0,2}\.?)\s+(.{1,50})$/;
  const bulletRe = /^[•\-‣❑▪·]\s*(.+)$/;
  lines.forEach(rawLine => {
    const line = rawLine.trim();
    if(!line){ flushPara(); flushBullets(); return; }
    const bm = line.match(bulletRe);
    if(bm){
      flushPara();
      bulletBuf.push(bm[1].trim());
      return;
    }
    const hm = line.match(headingRe);
    if(hm){
      const rest = hm[2].trim();
      const wordCount = rest.split(/\s+/).length;
      if(wordCount <= 6 && /^[A-ZÁÉÍÓÚÑ0-9]/.test(rest)){
        flushPara();
        flushBullets();
        blocks.push({ type: 'h', number: hm[1], text: rest });
        return;
      }
    }
    flushBullets();
    paraBuf.push(line);
  });
  flushPara();
  flushBullets();
  return blocks;
}

// Arma el HTML final de los bloques. Si query no está vacío, resalta (con
// <mark>) cada aparición de esas palabras, en TODO el documento, sin sacar
// ningún párrafo (al revés de antes): el texto completo se ve siempre.
function renderProcedureBlocksHTML(blocks, query){
  return blocks.map(b => {
    if(b.type === 'h') return `<h4 class="proc-heading">${highlightFragment(b.number + ' ' + b.text, query)}</h4>`;
    if(b.type === 'ul') return '<ul class="proc-list">' + b.items.map(i => `<li>${highlightFragment(i, query)}</li>`).join('') + '</ul>';
    return `<p class="proc-p">${highlightFragment(b.text, query)}</p>`;
  }).join('');
}
