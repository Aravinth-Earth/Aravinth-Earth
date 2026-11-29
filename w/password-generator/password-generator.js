/* Password Generator — engine + UI.
 *
 * Design notes
 * ------------
 * - Randomness comes from crypto.getRandomValues ONLY. randomInt() uses
 *   rejection sampling: `value % max` is biased whenever max does not divide
 *   2^32 exactly, and a biased character pool is a real weakness in a
 *   password generator, not a rounding detail.
 * - Every guarantee ("at least one uppercase") is met by placing one
 *   representative character first and then shuffling the whole result with
 *   a CSPRNG Fisher-Yates. The old approach patched characters in afterwards,
 *   which could overwrite the only character of another class.
 * - Entropy is computed from the CONFIGURATION (pool size x length), not from
 *   the generated string. Shannon entropy of the output sample measures how
 *   varied the string looks, not how large the search space was.
 * - Nothing typed here is stored or sent. The only persisted value is the
 *   generator configuration (key "pwdgen.config"), declared in the site's
 *   privacy manifest.
 */
(function () {
    'use strict';

    /* ======================================================================
       1. Randomness
       ====================================================================== */

    var cryptoObj = window.crypto || window.msCrypto;

    /**
     * Uniform integer in [0, max). Rejection sampling keeps the distribution
     * flat; the rejected tail is at most one bucket wide.
     */
    function randomInt(max) {
        if (!Number.isInteger(max) || max <= 0) {
            throw new Error('randomInt needs a positive integer');
        }
        if (max === 1) return 0;
        var limit = Math.floor(0x100000000 / max) * max;
        var buffer = new Uint32Array(1);
        var value;
        do {
            cryptoObj.getRandomValues(buffer);
            value = buffer[0];
        } while (value >= limit);
        return value % max;
    }

    function pick(chars) {
        return chars.charAt(randomInt(chars.length));
    }

    function shuffle(list) {
        for (var i = list.length - 1; i > 0; i--) {
            var j = randomInt(i + 1);
            var tmp = list[i];
            list[i] = list[j];
            list[j] = tmp;
        }
        return list;
    }

    /* ======================================================================
       2. Character data
       ====================================================================== */

    var UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    var LOWER = 'abcdefghijklmnopqrstuvwxyz';
    var DIGITS = '0123456789';

    function printableAscii() {
        var out = '';
        for (var i = 33; i <= 126; i++) out += String.fromCharCode(i);
        return out;
    }

    var SYMBOL_SETS = {
        basic: '!@#$%^&*',
        extended: '!@#$%^&*()-_=+[]{};:,.<>/?|~`\'"\\',
        ascii: printableAscii()
    };

    /* Look-alike glyphs. "o" and "O" are included only when the user opts in;
       they are the most common cause of mistyped passwords. */
    var AMBIGUOUS = 'Il1O0o';

    var CASE_SCHEMES = ['capitalize', 'lower', 'upper', 'alternate', 'random'];

    var DEFAULTS = {
        mode: 'words',
        length: 20,
        upper: true,
        lower: true,
        number: true,
        symbol: true,
        symbolSet: 'basic',
        customSymbols: '',
        excludeAmbiguous: true,
        excludeChars: '',
        wordCount: 7,
        separatorPreset: 'hyphen',
        customSeparator: '',
        wordCase: 'capitalize',
        appendDigits: 2
    };

    var SEPARATORS = {
        hyphen: '-',
        dot: '.',
        underscore: '_',
        space: ' ',
        comma: ','
    };

    /**
     * Presets are complete configurations, not patches. Applying one resets
     * every option that preset is about, and the chip highlight is an exact
     * comparison -- so it can never claim "Balanced" while an exclusion the
     * user added is still in effect.
     */
    function preset(overrides) {
        return Object.assign({
            mode: 'chars',
            length: 20,
            upper: true,
            lower: true,
            number: true,
            symbol: true,
            symbolSet: 'basic',
            customSymbols: '',
            excludeAmbiguous: true,
            excludeChars: '',
            wordCount: 7,
            separatorPreset: 'hyphen',
            customSeparator: '',
            wordCase: 'capitalize',
            appendDigits: 2
        }, overrides);
    }

    var PRESETS = {
        balanced: preset({ length: 20, symbolSet: 'extended' }),
        maximum: preset({ length: 32, symbolSet: 'ascii', excludeAmbiguous: false }),
        windows: preset({ length: 14, symbolSet: 'basic' }),
        pci: preset({ length: 12, symbolSet: 'basic' }),
        wifi: preset({ length: 20, symbol: false }),
        typeable: preset({ length: 16, upper: false, symbol: false }),
        memorable: preset({ mode: 'words', wordCount: 7, wordCase: 'capitalize', appendDigits: 2 })
    };

    /* ======================================================================
       3. Pure generation
       ====================================================================== */

    function symbolChars(config) {
        if (config.symbolSet === 'custom') {
            return config.customSymbols || '';
        }
        return SYMBOL_SETS[config.symbolSet] || SYMBOL_SETS.basic;
    }

    /**
     * Build the effective pool.
     * Returns { pool, sets, warnings }. `sets` holds only classes that still
     * have at least one usable character after exclusions.
     */
    function buildPool(config) {
        var excluded = {};
        if (config.excludeAmbiguous) {
            for (var a = 0; a < AMBIGUOUS.length; a++) excluded[AMBIGUOUS[a]] = true;
        }
        for (var e = 0; e < config.excludeChars.length; e++) {
            excluded[config.excludeChars[e]] = true;
        }

        var candidates = [];
        if (config.upper) candidates.push({ id: 'upper', chars: UPPER, label: 'uppercase letters' });
        if (config.lower) candidates.push({ id: 'lower', chars: LOWER, label: 'lowercase letters' });
        if (config.number) candidates.push({ id: 'number', chars: DIGITS, label: 'numbers' });
        if (config.symbol) candidates.push({ id: 'symbol', chars: symbolChars(config), label: 'symbols' });

        var sets = [];
        var warnings = [];
        var union = '';
        var seen = {};

        candidates.forEach(function (set) {
            var kept = '';
            for (var i = 0; i < set.chars.length; i++) {
                var ch = set.chars.charAt(i);
                if (excluded[ch]) continue;
                // Custom symbol sets can repeat a character; keep the pool clean.
                if (kept.indexOf(ch) === -1) kept += ch;
            }
            if (!kept) {
                warnings.push('Every ' + set.label + ' character is excluded, so that set was skipped.');
                return;
            }
            sets.push({ id: set.id, chars: kept });
            for (var j = 0; j < kept.length; j++) {
                var c = kept.charAt(j);
                if (!seen[c]) {
                    seen[c] = true;
                    union += c;
                }
            }
        });

        return { pool: union, sets: sets, warnings: warnings };
    }

    function clamp(value, min, max) {
        return Math.min(max, Math.max(min, value));
    }

    function generateChars(config) {
        var built = buildPool(config);
        if (!built.pool) {
            return {
                error: 'Select at least one character set, or clear the exclusion field.',
                warnings: built.warnings
            };
        }

        var length = clamp(Math.round(config.length), 4, 256);
        // A guarantee per class is impossible if the password is shorter than
        // the number of classes. Grow to fit rather than silently drop one.
        if (length < built.sets.length) length = built.sets.length;

        var chars = [];
        built.sets.forEach(function (set) {
            chars.push(pick(set.chars));
        });
        while (chars.length < length) {
            chars.push(pick(built.pool));
        }
        chars.length = length;
        shuffle(chars);

        var bits = length * Math.log2(built.pool.length);

        return {
            value: chars.join(''),
            bits: bits,
            pool: built.pool.length,
            classes: built.sets.length,
            mode: 'chars',
            warnings: built.warnings
        };
    }

    function words() {
        return Array.isArray(window.PWD_WORDS) ? window.PWD_WORDS : [];
    }

    function applyCase(word, scheme) {
        switch (scheme) {
            case 'upper':
                return word.toUpperCase();
            case 'alternate':
                return word.split('').map(function (ch, i) {
                    return i % 2 ? ch.toUpperCase() : ch;
                }).join('');
            case 'random':
                return word.split('').map(function (ch) {
                    return randomInt(2) ? ch.toUpperCase() : ch;
                }).join('');
            case 'capitalize':
                return word.charAt(0).toUpperCase() + word.slice(1);
            default:
                return word;
        }
    }

    function generatePassphrase(config) {
        var list = words();
        if (!list.length) {
            return { error: 'The wordlist could not be loaded. Reload the page and try again.' };
        }

        var count = clamp(Math.round(config.wordCount), 4, 24);
        var digits = clamp(Math.round(config.appendDigits), 0, 4);
        var separator = config.separatorPreset === 'custom'
            ? (config.customSeparator || '-')
            : (SEPARATORS[config.separatorPreset] || '-');
        var scheme = CASE_SCHEMES.indexOf(config.wordCase) !== -1 ? config.wordCase : 'capitalize';

        // Sample without replacement: a repeated word is confusing in a
        // passphrase and costs entropy.
        var indices = [];
        for (var i = 0; i < list.length; i++) indices.push(i);
        var chosen = [];
        for (var n = 0; n < count && indices.length; n++) {
            var at = randomInt(indices.length);
            chosen.push(list[indices[at]]);
            indices.splice(at, 1);
        }

        var phrase = chosen.map(function (word) {
            return applyCase(word, scheme);
        }).join(separator);

        if (digits > 0) {
            var suffix = '';
            for (var d = 0; d < digits; d++) suffix += pick(DIGITS);
            // Join the digits with the same separator as the words, so the
            // phrase reads as one consistent unit: word-word-word-42.
            phrase += separator + suffix;
        }

        // Exact entropy of sampling `count` distinct words from the list,
        // plus the appended digits.
        var bits = 0;
        for (var k = 0; k < chosen.length; k++) {
            bits += Math.log2(list.length - k);
        }
        bits += digits * Math.log2(10);

        return {
            value: phrase,
            bits: bits,
            pool: list.length,
            classes: 1,
            mode: 'words',
            words: chosen.length,
            warnings: []
        };
    }

    function generate(config) {
        return config.mode === 'words' ? generatePassphrase(config) : generateChars(config);
    }

    /* ======================================================================
       4. Presentation helpers
       ====================================================================== */

    var LONGER_THAN_UNIVERSE = 17.64; // log10 of ~4.4e17 seconds (13.8 Gyr)

    function humanDuration(log10Seconds) {
        if (!isFinite(log10Seconds) || log10Seconds < 0) return 'instantly';
        var seconds = Math.pow(10, log10Seconds);
        if (seconds < 1) return 'instantly';
        if (seconds < 60) return plural(Math.round(seconds), 'second');
        if (seconds < 3600) return plural(Math.round(seconds / 60), 'minute');
        if (seconds < 86400) return plural(Math.round(seconds / 3600), 'hour');
        if (seconds < 2592000) return plural(Math.round(seconds / 86400), 'day');
        if (seconds < 31557600) return plural(Math.round(seconds / 2592000), 'month');
        var years = seconds / 31557600;
        if (years < 1000) return plural(Math.round(years), 'year');
        if (years < 1e6) return 'about ' + formatLarge(years / 1000) + ' thousand years';
        if (years < 1e9) return 'about ' + formatLarge(years / 1e6) + ' million years';
        if (log10Seconds <= LONGER_THAN_UNIVERSE) {
            return 'about ' + formatLarge(years / 1e9) + ' billion years';
        }
        // Three identical "longer than the universe" cells tell the reader
        // nothing about how much longer. Scientific notation keeps the three
        // attacker models distinguishable at extreme strengths.
        var exponent = Math.round(log10Seconds - Math.log10(31557600));
        return '≈10' + superscript(exponent) + ' years';
    }

    function superscript(number) {
        var digits = '⁰¹²³⁴⁵⁶⁷⁸⁹';
        return String(number).split('').map(function (ch) {
            return /\d/.test(ch) ? digits.charAt(Number(ch)) : ch;
        }).join('');
    }

    function plural(value, unit) {
        return value + ' ' + unit + (value === 1 ? '' : 's');
    }

    function formatLarge(value) {
        var rounded = value < 10 ? Math.round(value * 10) / 10 : Math.round(value);
        return String(rounded);
    }

    /** Average guesses is 2^(bits-1); divide by the attacker's rate. */
    function crackTime(bits, rate) {
        var log10 = (bits - 1) * Math.LOG10E * Math.LN2 - Math.log10(rate);
        return humanDuration(log10);
    }

    function strengthFor(bits) {
        if (bits < 40) return { tier: 0, label: 'Weak', verdict: 'Too weak for anything you care about.' };
        if (bits < 60) return { tier: 1, label: 'Fair', verdict: 'Fine for a throwaway login, not for anything important.' };
        if (bits < 80) return { tier: 2, label: 'Strong', verdict: 'A solid password for a normal account.' };
        if (bits < 100) return { tier: 3, label: 'Very strong', verdict: 'Comfortably beyond an offline attack.' };
        return { tier: 4, label: 'Excellent', verdict: 'Built to outlast the hardware attacking it.' };
    }

    function charKind(ch) {
        if (UPPER.indexOf(ch) !== -1) return 'upper';
        if (LOWER.indexOf(ch) !== -1) return 'lower';
        if (DIGITS.indexOf(ch) !== -1) return 'number';
        return 'symbol';
    }

    function countClasses(value) {
        var counts = { upper: 0, lower: 0, number: 0, symbol: 0 };
        for (var i = 0; i < value.length; i++) counts[charKind(value.charAt(i))]++;
        return counts;
    }

    /* ======================================================================
       5. DOM state
       ====================================================================== */

    var config = Object.assign({}, DEFAULTS);
    var current = null;
    var copyTimer = null;
    var statusTimer = null;
    var saveTimer = null;
    var linkTimer = null;
    var lastValue = '';
    var renderToken = 0;
    var suppressAnnounce = false;

    var $ = function (id) { return document.getElementById(id); };
    var reducedMotion = window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : { matches: false };

    var els = {};

    function cacheElements() {
        [
            'pwdOutput', 'pwdWarnings', 'strengthText', 'bitsText', 'strengthFill',
            'verdictText', 'crackOnline', 'crackGpu', 'crackFarm', 'regenBtn',
            'copyBtn', 'copyStatus', 'shareBtn', 'shareStatus',
            'modeBadge', 'poolText', 'composition',
            'lengthSlider', 'lengthNum', 'lengthOut', 'clsUpper', 'clsLower',
            'clsNumber', 'clsSymbol', 'symbolSet', 'customSymbolsWrap',
            'customSymbols', 'excludeAmbiguous', 'excludeChars', 'charPanel',
            'wordPanel', 'wordCountSlider', 'wordCountNum', 'wordCountOut',
            'wordSeparator', 'customSeparatorWrap', 'customSeparator', 'wordCase',
            'appendDigits', 'presetRow', 'checkInput', 'checkResult',
            'revealCheck', 'clearCheck', 'generatePanel', 'checkPanel',
            'lengthChips', 'wordChips', 'symbolGroup'
        ].forEach(function (id) {
            els[id] = $(id);
        });
    }

    /* ======================================================================
       6. Config <-> DOM
       ====================================================================== */

    function readControls() {
        config.length = clamp(parseInt(els.lengthNum.value, 10) || config.length, 4, 256);
        config.upper = els.clsUpper.checked;
        config.lower = els.clsLower.checked;
        config.number = els.clsNumber.checked;
        config.symbol = els.clsSymbol.checked;
        config.symbolSet = els.symbolSet.value;
        config.customSymbols = els.customSymbols.value;
        config.excludeAmbiguous = els.excludeAmbiguous.checked;
        config.excludeChars = els.excludeChars.value;
        config.wordCount = clamp(parseInt(els.wordCountNum.value, 10) || config.wordCount, 4, 24);
        config.separatorPreset = els.wordSeparator.value;
        config.customSeparator = els.customSeparator.value;
        config.wordCase = els.wordCase.value;
        config.appendDigits = clamp(parseInt(els.appendDigits.value, 10) || 0, 0, 4);
    }

    function writeControls() {
        els.lengthSlider.value = config.length;
        els.lengthNum.value = config.length;
        els.lengthOut.textContent = config.length;

        els.clsUpper.checked = config.upper;
        els.clsLower.checked = config.lower;
        els.clsNumber.checked = config.number;
        els.clsSymbol.checked = config.symbol;

        els.symbolSet.value = config.symbolSet;
        els.customSymbols.value = config.customSymbols;
        els.excludeAmbiguous.checked = config.excludeAmbiguous;
        els.excludeChars.value = config.excludeChars;

        els.wordCountSlider.value = config.wordCount;
        els.wordCountNum.value = config.wordCount;
        els.wordCountOut.textContent = config.wordCount;
        els.wordSeparator.value = config.separatorPreset;
        els.customSeparator.value = config.customSeparator;
        els.wordCase.value = config.wordCase;
        els.appendDigits.value = String(config.appendDigits);

        syncConditionalUI();
        syncModeButtons();
        syncChips();
    }

    function syncConditionalUI() {
        var customSymbols = config.symbolSet === 'custom';
        els.customSymbolsWrap.hidden = !customSymbols;
        els.symbolSet.disabled = !config.symbol;
        els.symbolGroup.classList.toggle('is-muted', !config.symbol);

        els.customSeparatorWrap.hidden = config.separatorPreset !== 'custom';
        els.charPanel.hidden = config.mode !== 'chars';
        els.wordPanel.hidden = config.mode !== 'words';
    }

    function syncModeButtons() {
        document.querySelectorAll('[data-mode]').forEach(function (btn) {
            var active = btn.dataset.mode === config.mode;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    }

    function syncChips() {
        els.lengthChips.querySelectorAll('[data-len]').forEach(function (btn) {
            btn.classList.toggle('is-active', Number(btn.dataset.len) === config.length);
        });
        els.wordChips.querySelectorAll('[data-words]').forEach(function (btn) {
            btn.classList.toggle('is-active', Number(btn.dataset.words) === config.wordCount);
        });
        els.presetRow.querySelectorAll('[data-preset]').forEach(function (btn) {
            var preset = PRESETS[btn.dataset.preset];
            var matches = preset && Object.keys(preset).every(function (key) {
                return config[key] === preset[key];
            });
            btn.classList.toggle('is-active', !!matches);
        });
    }

    /* ======================================================================
       7. Persistence + permalink
       ====================================================================== */

    function saveConfig() {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(function () {
            try {
                localStorage.setItem('pwdgen.config', encodeConfig());
            } catch (e) {
                /* private mode, quota, or storage disabled -- settings just
                   stop persisting, generation is unaffected */
            }
        }, 200);
    }

    function encodeConfig() {
        var params = new URLSearchParams();
        params.set('m', config.mode);
        params.set('l', String(config.length));
        params.set('c', [config.upper, config.lower, config.number, config.symbol]
            .map(function (on) { return on ? '1' : '0'; }).join(''));
        params.set('ss', config.symbolSet);
        if (config.customSymbols) params.set('sym', config.customSymbols);
        params.set('ea', config.excludeAmbiguous ? '1' : '0');
        if (config.excludeChars) params.set('x', config.excludeChars);
        params.set('w', String(config.wordCount));
        params.set('sep', config.separatorPreset);
        if (config.customSeparator) params.set('cs', config.customSeparator);
        params.set('wc', config.wordCase);
        params.set('d', String(config.appendDigits));
        return params.toString();
    }

    function decodeConfig(raw) {
        var params = new URLSearchParams(raw);
        var out = {};

        var mode = params.get('m');
        if (mode === 'chars' || mode === 'words') out.mode = mode;

        var length = parseInt(params.get('l'), 10);
        if (length >= 4 && length <= 256) out.length = length;

        var classes = params.get('c');
        if (classes && /^[01]{4}$/.test(classes)) {
            out.upper = classes[0] === '1';
            out.lower = classes[1] === '1';
            out.number = classes[2] === '1';
            out.symbol = classes[3] === '1';
        }

        var symbolSet = params.get('ss');
        if (symbolSet && (SYMBOL_SETS[symbolSet] || symbolSet === 'custom')) {
            out.symbolSet = symbolSet;
        }
        if (params.has('sym')) out.customSymbols = params.get('sym');
        if (params.has('ea')) out.excludeAmbiguous = params.get('ea') === '1';
        if (params.has('x')) out.excludeChars = params.get('x');

        var wordCount = parseInt(params.get('w'), 10);
        if (wordCount >= 4 && wordCount <= 24) out.wordCount = wordCount;

        var sep = params.get('sep');
        if (sep && (SEPARATORS[sep] || sep === 'custom')) out.separatorPreset = sep;
        if (params.has('cs')) out.customSeparator = params.get('cs');

        var scheme = params.get('wc');
        if (scheme && CASE_SCHEMES.indexOf(scheme) !== -1) out.wordCase = scheme;

        var digits = parseInt(params.get('d'), 10);
        if (digits >= 0 && digits <= 4) out.appendDigits = digits;

        return out;
    }

    function loadSaved() {
        try {
            var raw = localStorage.getItem('pwdgen.config');
            return raw ? decodeConfig(raw) : {};
        } catch (e) {
            return {};
        }
    }

    function updatePermalink() {
        try {
            history.replaceState(null, '', '#' + encodeConfig());
        } catch (e) {
            /* replaceState can be blocked in sandboxed frames; ignore */
        }
    }

    /* ======================================================================
       8. Rendering
       ====================================================================== */

    function paintPassword(value, mode) {
        // Passphrases get the same per-class colouring as character
        // passwords; only the 4-character grouping is specific to the latter.
        var fragment = document.createDocumentFragment();
        for (var i = 0; i < value.length; i++) {
            var ch = value.charAt(i);
            var span = document.createElement('span');
            span.className = 'pg-ch pg-ch--' + charKind(ch);
            if (mode === 'chars' && (i + 1) % 4 === 0 && i < value.length - 1) {
                span.classList.add('pg-ch--gap');
            }
            span.textContent = ch;
            fragment.appendChild(span);
        }
        els.pwdOutput.replaceChildren(fragment);
    }

    function renderStats(result) {
        if (els.modeBadge) {
            els.modeBadge.textContent = result.mode === 'words' ? 'Passphrase' : 'Characters';
        }

        var strength = strengthFor(result.bits);
        els.strengthText.textContent = strength.label;
        els.bitsText.textContent = Math.round(result.bits) + ' bits';
        els.verdictText.textContent = strength.verdict;
        if (els.poolText) {
            els.poolText.textContent = result.mode === 'words'
                ? result.words + ' words from ' + result.pool.toLocaleString() +
                    (config.appendDigits ? ' · ' + config.appendDigits + ' digits appended' : '')
                : result.value.length + ' characters from a pool of ' + result.pool + ' symbols';
        }
        els.strengthFill.style.width = clamp((strength.tier + 1) * 20, 5, 100) + '%';
        els.strengthFill.dataset.tier = String(strength.tier);

        els.crackOnline.textContent = crackTime(result.bits, 10);
        els.crackGpu.textContent = crackTime(result.bits, 1e10);
        els.crackFarm.textContent = crackTime(result.bits, 1e14);

        if (els.composition) {
            els.composition.hidden = false;
            var counts = countClasses(result.value);
            els.composition.innerHTML = [
                { kind: 'upper', n: counts.upper, label: 'upper' },
                { kind: 'lower', n: counts.lower, label: 'lower' },
                { kind: 'number', n: counts.number, label: 'digit' },
                { kind: 'symbol', n: counts.symbol, label: 'symbol' }
            ].filter(function (part) {
                return part.n > 0;
            }).map(function (part) {
                return '<li><span class="pg-dot pg-dot--' + part.kind + '"></span>' +
                    '<strong>' + part.n + '</strong> ' + part.label +
                    (part.label === 'upper' || part.label === 'lower' || part.n === 1 ? '' : 's') +
                    '</li>';
            }).join('');
        }
    }

    function resetHud(message) {
        els.strengthText.textContent = 'No password';
        els.bitsText.textContent = '—';
        els.verdictText.textContent = message;
        if (els.poolText) els.poolText.textContent = '';
        if (els.composition) {
            els.composition.hidden = true;
            els.composition.innerHTML = '';
        }
        els.strengthFill.style.width = '0%';
        els.strengthFill.dataset.tier = '0';
        els.crackOnline.textContent = '—';
        els.crackGpu.textContent = '—';
        els.crackFarm.textContent = '—';
    }

    function renderResult(result) {
        lastValue = result.value;
        paintPassword(result.value, result.mode);
        renderStats(result);

        var summary;
        if (result.mode === 'words') {
            summary = 'Generated passphrase: ' + result.words + ' words, ' +
                Math.round(result.bits) + ' bits of entropy.';
        } else {
            var counts = countClasses(result.value);
            summary = 'Generated password: ' + result.value.length + ' characters (' +
                counts.upper + ' uppercase, ' + counts.lower + ' lowercase, ' +
                counts.number + ' digits, ' + counts.symbol + ' symbols), ' +
                Math.round(result.bits) + ' bits of entropy.';
        }
        els.pwdOutput.setAttribute('aria-label', summary);
        if (!suppressAnnounce) {
            announce('New password ready. ' + summary);
        }
    }

    function renderWarnings(list) {
        els.pwdWarnings.textContent = list && list.length ? list.join(' ') : '';
    }

    var announceTimer = null;
    function announce(message) {
        // A separate, visually hidden live region: the visible status is for
        // copy feedback, and re-announcing a 100-character password is noise.
        var region = $('srStatus');
        if (!region) return;
        clearTimeout(announceTimer);
        announceTimer = setTimeout(function () {
            region.textContent = message;
        }, 60);
    }

    function scrambleTo(result, animate) {
        // The value is committed before the animation runs, so a Copy click
        // during the 240 ms reel copies the password that is about to settle,
        // not the previous one.
        lastValue = result.value;
        renderStats(result);
        var token = ++renderToken;

        var value = result.value;
        if (!animate || reducedMotion.matches || value.length > 64 || result.mode === 'words') {
            renderResult(result);
            return;
        }

        var pool = buildPool(config).pool || value;
        var start = performance.now();
        var duration = 240;

        function frame(now) {
            // A newer generation supersedes this one; let it paint.
            if (token !== renderToken) return;
            var t = Math.min(1, (now - start) / duration);
            var settled = Math.floor(t * value.length);
            var frameValue = '';
            for (var i = 0; i < value.length; i++) {
                frameValue += i < settled ? value.charAt(i) : pick(pool);
            }
            paintPassword(frameValue, 'chars');
            if (t < 1) {
                requestAnimationFrame(frame);
            } else {
                renderResult(result);
            }
        }
        requestAnimationFrame(frame);
    }

    /* ======================================================================
       9. Update pipeline
       ====================================================================== */

    function update(options) {
        var opts = options || {};
        suppressAnnounce = !!opts.quiet;
        syncChips();
        var result = generate(config);

        if (result.error) {
            renderToken++;
            renderWarnings([result.error]);
            resetHud(result.error);
            els.pwdOutput.textContent = '—';
            els.pwdOutput.setAttribute('aria-label', result.error);
            lastValue = '';
            els.copyBtn.disabled = true;
            return;
        }

        els.copyBtn.disabled = false;
        renderWarnings(result.warnings || []);
        scrambleTo(result, opts.animate !== false);
        saveConfig();
        updatePermalink();
    }

    /* ======================================================================
       10. Copy
       ====================================================================== */

    var copyLabel = 'Copy';
    var copyIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
    var copiedIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>';

    function setCopyState(done) {
        els.copyBtn.classList.toggle('is-copied', done);
        els.copyBtn.innerHTML = (done ? copiedIcon : copyIcon) + (done ? 'Copied' : copyLabel);
    }

    function copyNow() {
        if (!lastValue) return Promise.resolve(false);

        var write = navigator.clipboard && window.isSecureContext !== false
            ? navigator.clipboard.writeText(lastValue)
            : Promise.reject(new Error('clipboard unavailable'));

        return write.then(function () {
            return true;
        }).catch(function () {
            // Fallback for non-secure contexts and older browsers.
            var area = document.createElement('textarea');
            area.value = lastValue;
            area.setAttribute('readonly', '');
            area.className = 'pg-offscreen';
            document.body.appendChild(area);
            area.select();
            var ok = false;
            try {
                ok = document.execCommand('copy');
            } catch (e) {
                ok = false;
            }
            area.remove();
            return ok;
        }).then(function (ok) {
            if (ok) {
                setCopyState(true);
                clearTimeout(copyTimer);
                copyTimer = setTimeout(function () { setCopyState(false); }, 1600);
                clearTimeout(statusTimer);
                els.copyStatus.textContent = 'Copied to clipboard.';
                els.copyStatus.classList.remove('is-error');
                statusTimer = setTimeout(function () {
                    els.copyStatus.textContent = '';
                }, 4000);
            } else {
                els.copyStatus.textContent = 'Copy failed. Select the password and press Ctrl+C (⌘C on Mac).';
                els.copyStatus.classList.add('is-error');
            }
            return ok;
        });
    }

    /* ======================================================================
       11. Password checker (local, heuristic, no network)
       ====================================================================== */

    var COMMON_PASSWORDS = (
        'password password1 password123 123456 12345678 123456789 1234567890 ' +
        'qwerty qwerty123 abc123 letmein welcome admin login iloveyou monkey ' +
        'dragon master sunshine princess football baseball superman batman ' +
        'trustno1 passw0rd p@ssw0rd changeme whatever shadow michael jennifer ' +
        'secret summer winter spring autumn january freedom hello 111111 000000'
    ).split(' ');

    var KEYBOARD_RUNS = [
        'qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1234567890', '0987654321',
        'poiuytrewq', 'lkjhgfdsa', 'mnbvcxz'
    ];

    function foldLeet(text) {
        return text.toLowerCase()
            .replace(/[4@]/g, 'a')
            .replace(/3/g, 'e')
            .replace(/[1!|]/g, 'i')
            .replace(/0/g, 'o')
            .replace(/[5$]/g, 's')
            .replace(/7/g, 't')
            .replace(/\+/g, 't');
    }

    function hasRun(text, step, minLength) {
        var run = 1;
        for (var i = 1; i < text.length; i++) {
            var delta = text.charCodeAt(i) - text.charCodeAt(i - 1);
            if (delta === step) {
                run++;
                if (run >= minLength) return true;
            } else {
                run = 1;
            }
        }
        return false;
    }

    function hasRepeat(text, minLength) {
        var run = 1;
        for (var i = 1; i < text.length; i++) {
            run = text.charAt(i) === text.charAt(i - 1) ? run + 1 : 1;
            if (run >= minLength) return true;
        }
        return false;
    }

    function findCommonWord(lower) {
        if (!lower) return null;
        var list = words();
        var lookup = findCommonWord.lookup;
        if (!lookup || lookup.size !== list.length) {
            lookup = findCommonWord.lookup = new Set(list);
        }
        var tokens = lower.split(/[^a-z]+/).filter(function (token) {
            return token.length >= 4;
        });
        for (var i = 0; i < tokens.length; i++) {
            if (lookup.has(tokens[i]) || COMMON_PASSWORDS.indexOf(tokens[i]) !== -1) {
                return tokens[i];
            }
        }
        if (lookup.has(lower) || COMMON_PASSWORDS.indexOf(lower) !== -1) return lower;
        return null;
    }

    function analyze(password) {
        var length = password.length;
        var counts = countClasses(password);
        var classCount = Object.keys(counts).filter(function (key) {
            return counts[key] > 0;
        }).length;
        var pool = (counts.upper ? 26 : 0) + (counts.lower ? 26 : 0) +
            (counts.number ? 10 : 0) + (counts.symbol ? 33 : 0);
        var bits = length * Math.log2(Math.max(pool, 1));
        var unique = new Set(password.split('')).size;
        var ratio = length ? unique / length : 0;

        var score = Math.min(38, length * 2.1) +
            Math.min(20, classCount * 5) +
            ratio * 12 +
            Math.min(30, bits * 0.3);

        var lower = password.toLowerCase();
        var folded = foldLeet(password);
        var reasons = [];
        var suggestions = [];

        if (COMMON_PASSWORDS.indexOf(lower) !== -1) {
            score -= 55;
            reasons.push('This is one of the most commonly used passwords in the world.');
            suggestions.push('Never use a password from a top-100 list — it is tried first.');
        }

        var common = findCommonWord(lower) || findCommonWord(folded);
        if (common && COMMON_PASSWORDS.indexOf(lower) === -1) {
            // A dictionary word inside a long passphrase is expected and not
            // very damaging; inside a short password it is.
            var wordPenalty = length >= 24 ? 6 : 18;
            score -= wordPenalty;
            reasons.push('Contains the dictionary word “' + common + '”.');
            suggestions.push(length >= 24
                ? 'Not a problem at this length — the phrase as a whole is what matters.'
                : 'Break dictionary words up, or switch to a multi-word passphrase.');
        }

        if (length && length < 8) {
            score -= 14;
            reasons.push('Only ' + length + ' characters long.');
            suggestions.push('Use at least 12 characters — length buys the most strength.');
        } else if (length < 12) {
            reasons.push('On the short side at ' + length + ' characters.');
            suggestions.push('Add a few more characters; every one widens the search space.');
        }

        if (classCount <= 1 && length > 0) {
            score -= 8;
            reasons.push('Uses only one kind of character.');
            suggestions.push('Mix letters, digits and symbols if the site allows it.');
        }

        if (hasRepeat(lower, 3)) {
            score -= 12;
            reasons.push('Repeats the same character three or more times.');
            suggestions.push('Avoid runs like “aaa” or “111”.');
        }

        if (hasRun(lower, 1, 3) || hasRun(lower, -1, 3)) {
            score -= 10;
            reasons.push('Contains a sequence such as “abc” or “321”.');
            suggestions.push('Avoid alphabet or number runs — cracking tools try them first.');
        }

        var keyboardHit = KEYBOARD_RUNS.some(function (run) {
            return lower.indexOf(run.slice(0, 4)) !== -1 ||
                lower.indexOf(run.slice(0, 4).split('').reverse().join('')) !== -1;
        });
        if (keyboardHit) {
            score -= 10;
            reasons.push('Follows a keyboard pattern.');
            suggestions.push('Keyboard walks are in every cracking dictionary.');
        }

        if (/(19|20)\d{2}/.test(password)) {
            score -= 8;
            reasons.push('Contains something that looks like a year.');
            suggestions.push('Avoid birthdays and years — they are among the first guesses.');
        }

        if (/^\d+$/.test(password) && length > 0) {
            score -= 12;
            reasons.push('Made only of digits.');
            suggestions.push('Digits-only passwords are brute-forced quickly.');
        }

        if (/^[a-z]+$/.test(password) && length > 0) {
            score -= 6;
            reasons.push('Made only of lowercase letters.');
            suggestions.push('Add capitals, digits or symbols.');
        }

        if (length === 0) {
            reasons.length = 0;
            suggestions.length = 0;
        }

        score = Math.round(clamp(score, 0, 100));

        var verdict;
        if (!length) verdict = null;
        else if (score < 20) verdict = { label: 'Very weak', tier: 0 };
        else if (score < 40) verdict = { label: 'Weak', tier: 1 };
        else if (score < 62) verdict = { label: 'Fair', tier: 2 };
        else if (score < 82) verdict = { label: 'Strong', tier: 3 };
        else verdict = { label: 'Very strong', tier: 4 };

        if (verdict && verdict.tier >= 3 && suggestions.length === 0) {
            suggestions.push('Solid. For anything you must memorise, a passphrase is easier and just as strong.');
        }

        return {
            length: length,
            score: score,
            verdict: verdict,
            bits: bits,
            reasons: reasons,
            suggestions: suggestions
        };
    }

    function renderCheck() {
        var value = els.checkInput.value;
        var result = analyze(value);

        if (!result.verdict) {
            els.checkResult.innerHTML =
                '<p class="pg-muted">Type a password to see a local, heuristic assessment. ' +
                'Nothing is stored, logged or sent.</p>';
            return;
        }

        var bits = Math.round(result.bits);
        var reasons = result.reasons.map(function (text) {
            return '<li>' + escapeHtml(text) + '</li>';
        }).join('');
        var suggestions = result.suggestions.map(function (text) {
            return '<li>' + escapeHtml(text) + '</li>';
        }).join('');

        var html = '' +
            '<div class="pg-score-head">' +
            '<span class="pg-score-label pg-score-label--' + result.verdict.tier + '">' +
            escapeHtml(result.verdict.label) + '</span>' +
            '<span class="pg-score-bits">' + bits + ' bits · ' + result.score + '/100</span>' +
            '</div>' +
            '<div class="pg-meter-track pg-meter-track--check">' +
            '<span class="pg-meter-fill pg-meter-fill--' + result.verdict.tier + '" style="width:' +
            Math.max(4, result.score) + '%"></span></div>';

        if (reasons) {
            html += '<h3 class="pg-list-title">What weakens it</h3><ul class="pg-list">' + reasons + '</ul>';
        }
        if (suggestions) {
            html += '<h3 class="pg-list-title">What would help</h3><ul class="pg-list">' + suggestions + '</ul>';
        }
        if (!reasons.length && !suggestions.length) {
            html += '<p class="pg-muted">No obvious weaknesses found by this heuristic.</p>';
        }

        html += '<p class="pg-crack-inline">Offline GPU estimate: <strong>' +
            crackTime(result.bits, 1e10) + '</strong> — a rough ceiling, not a guarantee.</p>';

        els.checkResult.innerHTML = html;

        // Announce only the verdict; the full list would be read out on every
        // keystroke, which makes the checker unusable with a screen reader.
        if (currentView === 'check') {
            announce('Strength: ' + result.verdict.label + ', ' + result.score + ' out of 100.');
        }
    }

    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    /* ======================================================================
       12. View switching
       ====================================================================== */

    var currentView = 'generate';

    function setView(view) {
        var check = view === 'check';
        currentView = check ? 'check' : 'generate';
        els.generatePanel.hidden = check;
        els.checkPanel.hidden = !check;

        document.querySelectorAll('[data-view]').forEach(function (btn) {
            var active = btn.dataset.view === view;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });

        if (check) {
            els.checkInput.focus();
        } else {
            // Never leave a typed password sitting in the field once the user
            // leaves the checker.
            els.checkInput.value = '';
            els.checkInput.type = 'password';
            els.revealCheck.textContent = 'Show';
            els.revealCheck.setAttribute('aria-pressed', 'false');
            renderCheck();
        }
    }

    function setMode(mode) {
        config.mode = mode === 'words' ? 'words' : 'chars';
        syncModeButtons();
        syncConditionalUI();
        update({ animate: true });
    }

    /* ======================================================================
       13. Events
       ====================================================================== */

    function bindEvents() {
        els.regenBtn.addEventListener('click', function () {
            update({ animate: true });
            if (navigator.vibrate) navigator.vibrate(8);
        });

        els.copyBtn.addEventListener('click', copyNow);

        els.pwdOutput.addEventListener('click', copyNow);
        els.pwdOutput.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                copyNow();
            }
        });

        els.lengthSlider.addEventListener('input', function () {
            els.lengthNum.value = els.lengthSlider.value;
            config.length = Number(els.lengthSlider.value);
            update({ animate: false, quiet: true });
        });

        els.lengthNum.addEventListener('input', function () {
            var value = parseInt(els.lengthNum.value, 10);
            if (!isFinite(value)) return;
            config.length = clamp(value, 4, 256);
            els.lengthSlider.value = Math.min(256, config.length);
            els.lengthOut.textContent = config.length;
            update({ animate: false, quiet: true });
        });

        els.lengthNum.addEventListener('blur', function () {
            config.length = clamp(parseInt(els.lengthNum.value, 10) || 20, 4, 256);
            els.lengthNum.value = config.length;
            els.lengthSlider.value = Math.min(256, config.length);
            els.lengthOut.textContent = config.length;
            update({ animate: false });
        });

        els.lengthChips.addEventListener('click', function (event) {
            var btn = event.target.closest('[data-len]');
            if (!btn) return;
            config.length = Number(btn.dataset.len);
            writeControls();
            update({ animate: true });
        });

        els.wordChips.addEventListener('click', function (event) {
            var btn = event.target.closest('[data-words]');
            if (!btn) return;
            config.wordCount = Number(btn.dataset.words);
            writeControls();
            update({ animate: true });
        });

        ['clsUpper', 'clsLower', 'clsNumber', 'clsSymbol', 'excludeAmbiguous']
            .forEach(function (id) {
                els[id].addEventListener('change', function () {
                    readControls();
                    syncConditionalUI();
                    update({ animate: true });
                });
            });

        ['symbolSet', 'wordSeparator', 'wordCase', 'appendDigits']
            .forEach(function (id) {
                els[id].addEventListener('change', function () {
                    readControls();
                    syncConditionalUI();
                    update({ animate: true });
                });
            });

        ['customSymbols', 'excludeChars', 'customSeparator'].forEach(function (id) {
            els[id].addEventListener('input', function () {
                readControls();
                update({ animate: false, quiet: true });
            });
        });

        els.wordCountSlider.addEventListener('input', function () {
            els.wordCountNum.value = els.wordCountSlider.value;
            config.wordCount = Number(els.wordCountSlider.value);
            update({ animate: false, quiet: true });
        });

        els.wordCountNum.addEventListener('input', function () {
            var value = parseInt(els.wordCountNum.value, 10);
            if (!isFinite(value)) return;
            config.wordCount = clamp(value, 4, 24);
            els.wordCountSlider.value = config.wordCount;
            els.wordCountOut.textContent = config.wordCount;
            update({ animate: false, quiet: true });
        });

        els.wordCountNum.addEventListener('blur', function () {
            config.wordCount = clamp(parseInt(els.wordCountNum.value, 10) || 7, 4, 24);
            els.wordCountNum.value = config.wordCount;
            els.wordCountSlider.value = config.wordCount;
            els.wordCountOut.textContent = config.wordCount;
            update({ animate: false });
        });

        document.querySelectorAll('[data-mode]').forEach(function (btn) {
            btn.addEventListener('click', function () { setMode(btn.dataset.mode); });
        });

        document.querySelectorAll('[data-view]').forEach(function (btn) {
            btn.addEventListener('click', function () { setView(btn.dataset.view); });
        });

        els.presetRow.addEventListener('click', function (event) {
            var btn = event.target.closest('[data-preset]');
            if (!btn) return;
            var preset = PRESETS[btn.dataset.preset];
            if (!preset) return;
            Object.assign(config, preset);
            writeControls();
            update({ animate: true });
        });

        els.shareBtn.addEventListener('click', function () {
            updatePermalink();
            var url = window.location.href;
            var done = function (ok) {
                els.shareStatus.textContent = ok
                    ? 'Settings link copied. It contains your options, never the password.'
                    : 'Copy failed — the address bar now holds the link.';
                clearTimeout(linkTimer);
                linkTimer = setTimeout(function () { els.shareStatus.textContent = ''; }, 5000);
            };
            if (navigator.clipboard && window.isSecureContext !== false) {
                navigator.clipboard.writeText(url).then(function () { done(true); },
                    function () { done(false); });
            } else {
                done(false);
            }
        });

        els.checkInput.addEventListener('input', renderCheck);

        els.revealCheck.addEventListener('click', function () {
            var showing = els.checkInput.type === 'text';
            els.checkInput.type = showing ? 'password' : 'text';
            els.revealCheck.textContent = showing ? 'Show' : 'Hide';
            els.revealCheck.setAttribute('aria-pressed', String(!showing));
            els.checkInput.focus();
        });

        els.clearCheck.addEventListener('click', function () {
            els.checkInput.value = '';
            renderCheck();
            els.checkInput.focus();
        });

        document.addEventListener('keydown', function (event) {
            var tag = (event.target.tagName || '').toLowerCase();
            if (tag === 'input' || tag === 'textarea' || tag === 'select' ||
                event.target.isContentEditable || event.metaKey || event.ctrlKey ||
                event.altKey) {
                return;
            }
            var key = event.key.toLowerCase();
            if (key === 'g') {
                event.preventDefault();
                update({ animate: true });
            } else if (key === 'c') {
                event.preventDefault();
                copyNow();
            }
        });
    }

    /* ======================================================================
       14. Init
       ====================================================================== */

    function init() {
        if (!cryptoObj || !cryptoObj.getRandomValues) {
            var output = document.getElementById('pwdOutput');
            if (output) {
                output.textContent = 'This browser does not expose a secure random source, so a password cannot be generated safely here.';
            }
            return;
        }

        cacheElements();

        // The previous version kept a per-tool light/dark preference. The
        // page now follows the site theme, so that key is dead weight.
        try {
            localStorage.removeItem('pwdgen.theme');
        } catch (e) {
            /* storage unavailable -- nothing to clean up */
        }

        var fromHash = {};
        if (window.location.hash.length > 1) {
            fromHash = decodeConfig(window.location.hash.slice(1));
        }

        config = Object.assign({}, DEFAULTS, loadSaved(), fromHash);

        writeControls();
        bindEvents();
        setView('generate');
        renderCheck();
        update({ animate: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
