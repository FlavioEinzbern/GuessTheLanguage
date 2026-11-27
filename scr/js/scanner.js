/**
 * ============================================================================
 * WIKIPEDIA API FETCHER, PARAGRAPH PURITY SCANNER & PREFETCH QUEUE
 * ============================================================================
 */

const CJK_LANG_CODES = new Set(['zh', 'yue', 'ja']);

/**
 * Checks if a paragraph contains any forbidden brackets (), {}, or []
 * including full-width brackets. Standard CJK quotation/title marks
 * (「」, 『』, 《》) are allowed so Japanese and Chinese prose isn't over-rejected.
 */
function hasForbiddenBrackets(text) {
  return /[(){}\[\]（）｛｝［］【】〔〕〈〉]/.test(text);
}

/**
 * Strictly non-orthographic IPA symbols and math/technical characters that never
 * appear in normal prose for our supported Wikipedia editions.
 */
const STRICT_IPA_AND_TECH_REGEX = /[ˈˌːɛɪʊɔɑɒʌɜɝʃʒʧʤɲʎɾɽɸɣʁʕʔ°±×÷=<>≤≥≈≠∑∏√∞∫§¶†‡•‰′″]/;

/**
 * Characters that appear in IPA transcriptions in other languages, but are
 * legitimate everyday alphabet letters in specific scripts or languages.
 */
const CONTEXTUAL_IPA_CHECKS = [
  { regex: /[βθχ]/, allowed: (langObj) => langObj.script === 'Greek' },
  { regex: /ə/, allowed: (langObj) => langObj.code === 'az' },
  { regex: /ð/, allowed: (langObj) => langObj.code === 'is' },
  { regex: /æ/, allowed: (langObj) => langObj.code === 'is' || langObj.code === 'da' || langObj.code === 'no' },
  { regex: /ħ/, allowed: (langObj) => langObj.code === 'mt' },
  { regex: /ŋ/, allowed: (langObj) => langObj.code === 'se' }
];

/**
 * Rejects paragraphs that have too many numbers or characters/scripts
 * not commonly used in the selected language.
 * - Counts Unicode combining marks (`\p{M}`) alongside letters (`\p{L}`)
 *   so Indic & Southeast Asian abugidas (Hindi, Bengali, Thai, Khmer, Burmese, etc.)
 *   are not falsely penalized by vowel signs and tone marks.
 * - Uses code-point length and scaled CJK minimums (~110 chars for zh/yue/ja).
 */
function passesLanguagePurityAndNumberCheck(text, langObj, options = {}) {
  const isCjk = CJK_LANG_CODES.has(langObj.code);
  const codePoints = Array.from(text);
  const sample = codePoints.length > 600 ? codePoints.slice(0, 600).join('') : text;

  const nonSpaceChars = sample.replace(/\s+/g, '');
  const nonSpaceLen = Array.from(nonSpaceChars).length;
  const minNonSpace = isCjk ? 95 : 150;
  if (nonSpaceLen < minNonSpace) return false;

  // 1. Reject paragraphs with excessive digits (> 4% of non-space characters or > 4 number groups)
  const digitMatches = sample.match(/\p{N}/gu) || [];
  if (digitMatches.length / nonSpaceLen > 0.04) return false;

  const numberGroups = sample.match(/\p{N}+/gu) || [];
  if (numberGroups.length > 4) return false;

  // 2. Reject phonetic IPA blocks, math symbols, coordinates, or unusual technical characters
  //    while allowing letters that belong to the target language's native alphabet.
  if (STRICT_IPA_AND_TECH_REGEX.test(sample)) {
    return false;
  }
  for (const check of CONTEXTUAL_IPA_CHECKS) {
    if (!check.allowed(langObj) && check.regex.test(sample)) {
      return false;
    }
  }

  // 3. Ensure text is predominantly letters + combining marks (abugida-safe)
  const allLetters = sample.match(/\p{L}/gu) || [];
  const allLettersAndMarks = sample.match(/[\p{L}\p{M}]/gu) || [];
  const minLetterUnits = isCjk ? 85 : 130;
  if (allLetters.length === 0 || allLettersAndMarks.length < minLetterUnits) return false;
  if (allLettersAndMarks.length / nonSpaceLen < 0.82) return false;

  // 4. Native Script Purity Check:
  // At least 94% of all base letters in the paragraph must belong to the language's native script.
  const expectedRegex = SCRIPT_CHAR_REGEX[langObj.script];
  if (expectedRegex) {
    let nativeScriptCount = 0;
    for (const ch of allLetters) {
      if (expectedRegex.test(ch)) nativeScriptCount++;
    }
    if (nativeScriptCount / allLetters.length < 0.94) return false;
  }

  // 5. Japanese Kana Check:
  // Standard mode requires a natural Kana ratio (>= 15%); Hard Mode Kanji-dense lookup
  // relaxes this floor (>= 2%) to allow authentic encyclopedic Kanji-heavy paragraphs.
  if (langObj.code === 'ja') {
    const kanaMatches = sample.match(/[\p{Script=Hiragana}\p{Script=Katakana}]/gu) || [];
    const minKanaRatio = options.allowLowKana ? 0.02 : 0.15;
    if (kanaMatches.length / allLetters.length < minKanaRatio) return false;
  }

  return true;
}

/**
 * Splits a raw Wikipedia plain-text extract into clean paragraphs that pass all rules.
 */
function extractCleanParagraphs(rawExtract, langObj, options = {}) {
  if (!rawExtract || typeof rawExtract !== 'string') return [];

  const minCharLen = CJK_LANG_CODES.has(langObj.code) ? 110 : 200;
  const lines = rawExtract
    .split(/\r?\n+/)
    .map(line => line.trim())
    .filter(Boolean);

  const valid = [];
  for (const p of lines) {
    if (Array.from(p).length < minCharLen) continue;
    if (/^=+.*=+$/.test(p)) continue;
    if (hasForbiddenBrackets(p)) continue;
    if (/https?:\/\/|www\.|ISBN\s*\d/i.test(p)) continue;
    if (!passesLanguagePurityAndNumberCheck(p, langObj, options)) continue;

    valid.push(p);
  }
  return valid;
}

/**
 * Hard Mode Japanese Helper:
 * Searches for an authentic, unedited Kanji-dense paragraph (>= 50% Han characters)
 * from the Wikipedia article instead of synthesizing artificial noun lists.
 */
function findAuthenticKanjiDenseJapaneseParagraph(rawExtract, langObj) {
  if (!rawExtract || !langObj || langObj.code !== 'ja') return null;

  const candidates = extractCleanParagraphs(rawExtract, langObj, { allowLowKana: true });
  let bestParagraph = null;
  let bestKanjiRatio = 0;

  for (const p of candidates) {
    const allLetters = p.match(/\p{L}/gu) || [];
    if (allLetters.length === 0) continue;
    const kanjiMatches = p.match(/\p{Script=Han}/gu) || [];
    const kanjiRatio = kanjiMatches.length / allLetters.length;
    if (kanjiRatio >= 0.5 && kanjiRatio > bestKanjiRatio) {
      bestKanjiRatio = kanjiRatio;
      bestParagraph = p;
    }
  }

  return bestParagraph;
}

/**
 * Queries a batch of random Wikipedia article intros on `{wikiSubdomain}.wikipedia.org`
 * in a single HTTP request (cutting API calls by 4x-8x vs single-page fetches).
 */
async function fetchRandomWikiPagesBatch(wikiSubdomain, limit = 8) {
  const safeLimit = Math.max(1, Math.min(limit, 10));
  const endpoint =
    `https://${wikiSubdomain}.wikipedia.org/w/api.php` +
    `?action=query&format=json&origin=*` +
    `&generator=random&grnnamespace=0&grnlimit=${safeLimit}` +
    `&prop=extracts|info&inprop=url&explaintext=1&exsectionformat=plain&exintro=1&exlimit=${safeLimit}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6500);

  try {
    const res = await fetch(endpoint, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return [];
    const data = await res.json();
    if (!data || !data.query || !data.query.pages) return [];
    return Object.values(data.query.pages);
  } catch (err) {
    clearTimeout(timer);
    return [];
  }
}

/**
 * Queries a single full random Wikipedia article extract on `{wikiSubdomain}.wikipedia.org`.
 * Used as a fallback when batched intro paragraphs are too short or contain brackets.
 */
async function fetchSingleRandomWikiPage(wikiSubdomain) {
  const endpoint =
    `https://${wikiSubdomain}.wikipedia.org/w/api.php` +
    `?action=query&format=json&origin=*` +
    `&generator=random&grnnamespace=0&grnlimit=1` +
    `&prop=extracts|info&inprop=url&explaintext=1&exsectionformat=plain`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6500);

  try {
    const res = await fetch(endpoint, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || !data.query || !data.query.pages) return null;
    const pages = Object.values(data.query.pages);
    return pages.length > 0 ? pages[0] : null;
  } catch (err) {
    clearTimeout(timer);
    return null;
  }
}

/**
 * Returns the candidate pool of languages that haven't been used yet when in 10 Tries Mode
 * (including both already-played rounds and rounds sitting in the prefetch queue).
 */
function getEligibleTargetLanguages() {
  const pool = getActiveLanguagePool();
  if (state.config.mode !== 'ten_tries') {
    return pool;
  }

  const usedCodes = new Set();
  if (Array.isArray(state.history)) {
    state.history.forEach(item => {
      if (item && item.targetLang) usedCodes.add(item.targetLang.code);
    });
  }
  if (state.currentQuestion && state.currentQuestion.targetLang) {
    usedCodes.add(state.currentQuestion.targetLang.code);
  }
  if (Array.isArray(state.prefetchQueue)) {
    state.prefetchQueue.forEach(item => {
      if (item && item.targetLang) usedCodes.add(item.targetLang.code);
    });
  }

  const unvisited = pool.filter(l => !usedCodes.has(l.code));
  return unvisited.length > 0 ? unvisited : pool;
}

/**
 * Removes duplicate target languages from the prefetch queue (e.g., when switching
 * from Endless Mode into 10 Tries Mode) and triggers replenishment if needed.
 */
function deduplicatePrefetchQueue() {
  if (!Array.isArray(state.prefetchQueue) || state.prefetchQueue.length <= 1) {
    updatePrefetchBadgesUI();
    return;
  }

  const seen = new Set();
  if (Array.isArray(state.history)) {
    state.history.forEach(item => {
      if (item && item.targetLang) seen.add(item.targetLang.code);
    });
  }
  if (state.currentQuestion && state.currentQuestion.targetLang) {
    seen.add(state.currentQuestion.targetLang.code);
  }

  const uniqueQueue = [];
  for (const item of state.prefetchQueue) {
    if (!item || !item.targetLang) continue;
    if (!seen.has(item.targetLang.code)) {
      seen.add(item.targetLang.code);
      uniqueQueue.push(item);
    }
  }

  state.prefetchQueue = uniqueQueue;
  updatePrefetchBadgesUI();
  ensurePrefetchQueue();
}

/**
 * Helper: Extracts the first valid round from a list of Wikipedia page objects.
 */
function tryExtractRoundFromPages(pages, targetLang, subdomain) {
  if (!Array.isArray(pages)) return null;
  for (const page of pages) {
    if (!page || !page.extract || !page.title) continue;

    const hardParagraph = targetLang.code === 'ja'
      ? findAuthenticKanjiDenseJapaneseParagraph(page.extract, targetLang)
      : null;

    const cleanParagraphs = extractCleanParagraphs(page.extract, targetLang);
    if (cleanParagraphs.length > 0) {
      const chosenParagraph = cleanParagraphs[Math.floor(Math.random() * Math.min(cleanParagraphs.length, 3))];
      const articleUrl = page.fullurl || `https://${subdomain}.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`;
      const optionsByDifficulty = buildAllDifficultyOptions(targetLang);

      return {
        targetLang,
        articleTitle: page.title,
        articleUrl,
        paragraph: chosenParagraph,
        hardParagraph,
        optionsByDifficulty,
        options: optionsByDifficulty[state.config.difficulty]
      };
    }
  }
  return null;
}

/**
 * Generates a complete valid round from a live Wikipedia article.
 * Pre-computes answer options for all 3 difficulties (`easy`, `medium`, `hard`)
 * so changing difficulty never resets preloaded articles.
 */
async function generateValidArticleRound() {
  const maxAttempts = 12;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const eligiblePool = getEligibleTargetLanguages();
    const targetLang = eligiblePool[Math.floor(Math.random() * eligiblePool.length)];
    const subdomain = targetLang.wikiSubdomain || targetLang.code;

    // Fetch up to 8 random intro extracts in 1 single API call; if none pass,
    // fall back to 1 full-article extract (handles short-lead wikis & Kanji-dense Japanese).
    let pages = await fetchRandomWikiPagesBatch(subdomain, 8);
    let matchedRound = tryExtractRoundFromPages(pages, targetLang, subdomain);
    if (matchedRound) return matchedRound;

    const fullPage = await fetchSingleRandomWikiPage(subdomain);
    if (fullPage) {
      matchedRound = tryExtractRoundFromPages([fullPage], targetLang, subdomain);
      if (matchedRound) return matchedRound;
    }
  }

  // Fallback articles if offline or rate-limited (covers every custom category)
  const fallbackSamples = [
    {
      code: 'es',
      title: 'Literatura hispanoamericana',
      url: 'https://es.wikipedia.org/wiki/Literatura_hispanoamericana',
      text: 'La literatura hispanoamericana abarca todas aquellas obras literarias escritas en lengua española por autores nacidos en los diversos países que conforman la región de América Latina desde el periodo colonial hasta la actualidad contemporánea.'
    },
    {
      code: 'de',
      title: 'Philosophie der Neuzeit',
      url: 'https://de.wikipedia.org/wiki/Philosophie_der_Neuzeit',
      text: 'Die Philosophie der Neuzeit bezeichnet eine vielschichtige Epoche des europäischen Denkens, in der wissenschaftliche Methodik, vernunftgeleitete Erkenntnistheorie und politische Selbstbestimmung in den Mittelpunkt rückten.'
    },
    {
      code: 'fr',
      title: 'Architecture gothique',
      url: 'https://fr.wikipedia.org/wiki/Architecture_gothique',
      text: 'L’architecture gothique est un style architectural qui s’est développé en Europe occidentale à partir du milieu du Moyen Âge, caractérisé par l’utilisation de la voûte sur croisée d’ogives et de l’arc-boutant.'
    },
    {
      code: 'pt',
      title: 'Ecossistema marinho',
      url: 'https://pt.wikipedia.org/wiki/Ecossistema_marinho',
      text: 'Os ecossistemas marinhos estão entre os maiores ecossistemas aquáticos do planeta Terra e distinguem-se pela presença de águas com elevada concentração de sais dissolvidos, abrigando enorme biodiversidade costeira e oceânica.'
    },
    {
      code: 'it',
      title: 'Rinascimento italiano',
      url: 'https://it.wikipedia.org/wiki/Rinascimento_italiano',
      text: 'Il Rinascimento italiano rappresentò un periodo di straordinaria fioritura artistica, letteraria, filosofica e scientifica che ebbe origine nella penisola italiana per poi diffondersi gradualmente nel resto del continente europeo.'
    },
    {
      code: 'nl',
      title: 'Waterbeheer in Nederland',
      url: 'https://nl.wikipedia.org/wiki/Waterbeheer_in_Nederland',
      text: 'Het waterbeheer in Nederland vormt al eeuwenlang een essentieel onderdeel van de ruimtelijke ordening en veiligheid, waarbij dijken, duinen, gemalen en waterkeringen het laaggelegen land beschermen tegen overstromingen.'
    },
    {
      code: 'pl',
      title: 'Geografia Europy',
      url: 'https://pl.wikipedia.org/wiki/Geografia_Europy',
      text: 'Geografia Europy obejmuje niezwykle zróżnicowane ukształtowanie powierzchni, od rozległych nizin środkowoeuropejskich oraz wschodnich równin po wysokie łańcuchy górskie na południu i północy kontynentu.'
    },
    {
      code: 'sv',
      title: 'Skandinavisk historia',
      url: 'https://sv.wikipedia.org/wiki/Skandinavisk_historia',
      text: 'Skandinaviens historia präglas av nära kulturella, språkliga och ekonomiska förbindelser mellan de nordiska folken samt en lång tradition av sjöfart, handel och samhällsutveckling kring Östersjön och Nordsjön.'
    },
    {
      code: 'tr',
      title: 'Anadolu uygarlıkları',
      url: 'https://tr.wikipedia.org/wiki/Anadolu_uygarl%C4%B1klar%C4%B1',
      text: 'Anadolu yarımadası, tarih boyunca Asya ile Avrupa kıtaları arasında doğal bir köprü görevi üstlenmiş ve birbirinden farklı pek çok kadim uygarlığın kültürel, ticari ve mimari mirasına ev sahipliği yapmıştır.'
    },
    {
      code: 'id',
      title: 'Kepulauan Nusantara',
      url: 'https://id.wikipedia.org/wiki/Nusantara',
      text: 'Kepulauan Nusantara merupakan wilayah maritim tropis yang terdiri atas ribuan pulau besar maupun kecil yang membentang di sepanjang garis khatulistiwa serta memiliki keanekaragaman hayati dan budaya yang sangat kaya.'
    },
    {
      code: 'sw',
      title: 'Historia ya Afrika Mashariki',
      url: 'https://sw.wikipedia.org/wiki/Afrika_Mashariki',
      text: 'Afrika Mashariki ina historia ndefu ya biashara ya baharini, ujenzi wa miji ya pwani na maingiliano ya kitamaduni kati ya jamii mbalimbali za bara na wafanyabiashara waliovuka Bahari ya Hindi kwa karne nyingi.'
    },
    {
      code: 'af',
      title: 'Geografie van Suid-Afrika',
      url: 'https://af.wikipedia.org/wiki/Suid-Afrika',
      text: 'Die geografie van Suid-Afrika word gekenmerk deur wye binnelandse plato’s, uitgestrekte kuslyne langs twee oseane en uiteenlopende klimaatstreke wat van droë halfwoestyne tot vrugbare subtropiese valleie strek.'
    },
    {
      code: 'yo',
      title: 'Àṣà Yorùbá',
      url: 'https://yo.wikipedia.org/wiki/Yor%C3%B9b%C3%A1',
      text: 'Àwọn ará Yorùbá ní ìtàn àtijọ́ tó jinlẹ̀ nípa ìṣèjọba ìlú, iṣẹ́ ọnà, orin ìbílẹ̀, òwe àti ìwé lítíréṣọ̀ ẹnu tí wọ́n fi ń kọ́ àwọn ìran tuntun ní ìwà ọmọlúàbí, ìfọwọ́sowọ́pọ̀ àti ìmọ̀ tó péye nípa ayé àyíká wọn ní Ìwọ̀ Oòrùn Áfíríkà.'
    },
    {
      code: 'qu',
      title: 'Tawantinsuyu',
      url: 'https://qu.wikipedia.org/wiki/Tawantinsuyu',
      text: 'Tawantinsuyuqa ñawpa pachapi Uralan Awya Yalapi hatun qhapaq suyu karqan, Qusqu llaqtamanta kamachisqa, achka runakunap llamkayninwan hatun ñankunata, chakrakunata, qullqakunata, rumi wasikunatapas allinta hatarichispa.'
    },
    {
      code: 'gn',
      title: 'Ñe’ẽ guaraní',
      url: 'https://gn.wikipedia.org/wiki/Ava%C3%B1e%27%E1%BA%BD',
      text: 'Avañe’ẽ niko peteĩ ñe’ẽ tuichaitereíva Ñemby Amérikape, heta tavaygua oipurúva ára ha ára oñomongeta hag̃ua, omombe’u hag̃ua hembiasa, iñembo’e, imba’ekuaa ha hembiapo arandupy rehegua opaichagua tavaháre ko yvy ape ári.'
    },
    {
      code: 'mi',
      title: 'Te Reo Māori',
      url: 'https://mi.wikipedia.org/wiki/Reo_M%C4%81ori',
      text: 'Ko te reo Māori te reo taketake o Aotearoa, he wāhanga nui nō te whānau reo Porinīhia, ā, ka mau tonu i roto i ngā kōrero tuku iho, ngā waiata, ngā whakataukī, ngā karakia me te mātauranga o ngā iwi katoa o te motu.'
    }
  ];

  const eligibleCodes = new Set(getEligibleTargetLanguages().map(l => l.code));
  const filteredFallbacks = fallbackSamples.filter(f => eligibleCodes.has(f.code));
  const pickList = filteredFallbacks.length > 0 ? filteredFallbacks : fallbackSamples;
  const fb = pickList[Math.floor(Math.random() * pickList.length)];
  const langObj = WIKI_LANGUAGES.find(l => l.code === fb.code) || WIKI_LANGUAGES[0];
  const optionsByDifficulty = buildAllDifficultyOptions(langObj);

  return {
    targetLang: langObj,
    articleTitle: fb.title,
    articleUrl: fb.url,
    paragraph: fb.text,
    hardParagraph: null,
    optionsByDifficulty,
    options: optionsByDifficulty[state.config.difficulty]
  };
}

/**
 * Updates the UI badges showing a status light for preloaded rounds in the background queue.
 */
function updatePrefetchBadgesUI() {
  const dict = t();
  const count = state.prefetchQueue.length;
  const setupDot = document.getElementById('setupPrefetchDot');
  const gameDot = document.getElementById('gamePrefetchDot');
  const setupBadge = document.getElementById('setupPrefetchBadge');
  const gameBadge = document.getElementById('gamePrefetchBadge');
  const setupText = document.getElementById('setupPrefetchText');
  const gameText = document.getElementById('gamePrefetchText');

  if (count > 0) {
    const readyLabel = dict.prefetchReady(count, state.prefetchTargetSize);
    if (setupDot) setupDot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]';
    if (gameDot) gameDot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]';
    if (setupBadge) setupBadge.title = readyLabel;
    if (gameBadge) gameBadge.title = readyLabel;
    if (setupText) setupText.textContent = readyLabel;
    if (gameText) gameText.textContent = readyLabel;
  } else {
    if (setupDot) setupDot.className = 'w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse';
    if (gameDot) gameDot.className = 'w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse';
    if (setupBadge) setupBadge.title = dict.prefetchWarming;
    if (gameBadge) gameBadge.title = dict.prefetchWarming;
    if (setupText) setupText.textContent = dict.prefetchWarming;
    if (gameText) gameText.textContent = dict.prefetchWarming;
  }
}

/**
 * Continuously replenishes the background prefetch queue up to `prefetchTargetSize`.
 * Safely restarts if `state.prefetchEpoch` changed while a request was in flight,
 * and pauses automatically whenever the user is not in Text Mode.
 */
async function ensurePrefetchQueue() {
  updatePrefetchBadgesUI();
  if (state.appMode !== 'text' || state.status === 'hub') return;
  if (state.prefetchInFlight) return;
  state.prefetchInFlight = true;
  const startEpoch = state.prefetchEpoch;

  try {
    while (
      state.prefetchQueue.length < state.prefetchTargetSize &&
      startEpoch === state.prefetchEpoch &&
      state.appMode === 'text' &&
      state.status !== 'hub'
    ) {
      const item = await generateValidArticleRound();
      if (startEpoch !== state.prefetchEpoch || state.appMode !== 'text' || state.status === 'hub') break;
      if (item) {
        if (state.config.mode === 'ten_tries') {
          const code = item.targetLang.code;
          const inQueue = state.prefetchQueue.some(q => q && q.targetLang && q.targetLang.code === code);
          const inHistory = Array.isArray(state.history) && state.history.some(h => h && h.targetLang && h.targetLang.code === code);
          const isCurrent = Boolean(state.currentQuestion && state.currentQuestion.targetLang && state.currentQuestion.targetLang.code === code);
          if ((inQueue || inHistory || isCurrent) && getEligibleTargetLanguages().length > 1) {
            continue;
          }
        }
        state.prefetchQueue.push(item);
        updatePrefetchBadgesUI();
      }
    }
  } finally {
    state.prefetchInFlight = false;
    updatePrefetchBadgesUI();
    if (
      startEpoch !== state.prefetchEpoch &&
      state.appMode === 'text' &&
      state.status !== 'hub' &&
      state.prefetchQueue.length < state.prefetchTargetSize
    ) {
      ensurePrefetchQueue();
    }
  }
}
