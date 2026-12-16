/* Interactive simulator page */
(function () {
    'use strict';
    const S = window.Sim;
    const { D, AREA_LABELS, esc, formatEffect, effectChips, evidenceList } = S;
    const s = D.settings;
    let selection = S.defaultSelection();
    const expanded = new Set();

    const pct = (score) => (s.max_score === s.min_score ? 0 : Math.round(((score - s.min_score) / (s.max_score - s.min_score)) * 100));
    const resetIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"/></svg>';

    document.getElementById('app').innerHTML =
        '<div class="container page">' +
        '<div class="sim-head"><div><h1 class="h1" style="color:var(--gray-900)">Ethics Simulator</h1>' +
        '<p class="small muted">Every indicator starts at ' + s.base_score + '. Change the decisions and the points of each chosen option are added immediately.</p></div>' +
        '<button type="button" id="reset" class="btn btn-small">' + resetIcon + ' Reset to defaults</button></div>' +
        '<div class="presets" id="presets"><span class="small" style="font-weight:600">Preset choices:</span>' +
        D.indicators.map((i) => '<button type="button" class="btn btn-small" data-preset="' + esc(i.key) + '">Best for ' + esc(i.name) + '</button>').join('') + '</div>' +
        '<div class="sim-layout"><div class="decisions" id="decisions"></div>' +
        '<aside><div class="sticky"><div class="card"><h2 class="h3 mb-1">Consequence dashboard</h2>' +
        '<p class="xs mb-3" style="color:var(--gray-500)">Scores range from ' + s.min_score + ' to ' + s.max_score +
        ' (hypothetical). Option effects are in points and are added to the base score. Select an indicator to see its calculation.</p>' +
        '<ul class="dash-list" id="dashboard"></ul>' +
        '<p class="dash-note">' + S.WARNING_ICON + '<span>' + esc(s.hypothetical_notice) + '</span></p></div></div></aside></div>' +
        '<section class="mt-8" style="margin-top:2.5rem"><h2 class="h2 mb-1">Ethical explanation of your choices</h2>' +
        '<p class="small muted mb-4">Each choice helps some stakeholders and costs others. These notes explain the trade-off behind the numbers.</p>' +
        '<div id="warning"></div><div class="grid md-2" id="explanations"></div>' +
        '<h3 class="h3 mt-8 mb-2">Interactions triggered by your combination</h3>' +
        '<div class="stack" id="interactions"></div></section></div>';

    function groupedVariables() {
        const defs = D.groups || [];
        const groups = defs.map((g) => ({ title: g.title, note: g.note, vars: D.variables.filter((v) => v.group === g.id) }));
        const known = new Set(defs.map((g) => g.id));
        const rest = D.variables.filter((v) => !known.has(v.group));
        if (rest.length) groups.push({ title: 'Other decisions', note: '', vars: rest });
        return groups.filter((g) => g.vars.length);
    }
    function renderVariable(v) {
        return '<fieldset><legend class="sr-only">' + esc(v.name) + '</legend>' +
            '<h3 class="h3">' + esc(v.name) + '</h3><p class="xs mb-3" style="color:var(--gray-500)">' + esc(v.description) + '</p>' +
            '<div class="options ' + (v.options.length > 2 ? 'three' : 'two') + '">' +
            v.options.map((o) =>
                '<label class="option' + (selection[v.id] === o.id ? ' selected' : '') + '"' + (o.description ? ' data-tip="' + esc(o.description) + '"' : '') + '>' +
                '<input class="sr-only" type="radio" name="' + esc(v.id) + '" value="' + esc(o.id) + '"' + (selection[v.id] === o.id ? ' checked' : '') + '>' +
                '<span class="label">' + esc(o.label) + '</span>' + (o.description ? '<span class="sr-only">' + esc(o.description) + '</span>' : '') + '</label>').join('') +
            '</div></fieldset>';
    }
    const collapsed = new Set();
    function renderDecisions() {
        document.getElementById('decisions').innerHTML = groupedVariables().map((g) =>
            '<details class="decision-group" data-group="' + esc(g.title) + '"' + (collapsed.has(g.title) ? '' : ' open') + '>' +
            '<summary class="decision-group-title"><span class="h2">' + esc(g.title) + '</span>' +
            '<span class="decision-group-count">' + g.vars.length + (g.vars.length === 1 ? ' decision' : ' decisions') + '</span></summary>' +
            (g.note ? '<p class="small muted mb-3">' + esc(g.note) + '</p>' : '') +
            '<div class="decisions-inner">' + g.vars.map(renderVariable).join('') + '</div></details>').join('');
    }
    document.getElementById('decisions').addEventListener('toggle', (e) => {
        const d = e.target;
        if (!d.classList || !d.classList.contains('decision-group')) return;
        if (d.open) collapsed.delete(d.dataset.group); else collapsed.add(d.dataset.group);
    }, true);
    let prevScores = null;
    function signed(n) { return n > 0 ? '+' + n : n < 0 ? '\u2212' + Math.abs(n) : '0'; }
    function prevHtml(key, score, net) {
        if (!prevScores) return '';
        const before = prevScores.scores[key], beforeNet = prevScores.points[key];
        const dScore = score - before, dNet = net - beforeNet;
        const cls = dScore > 0 ? 'pos-text' : dScore < 0 ? 'neg-text' : 'muted';
        const icon = dScore > 0 ? '\u25B2' : dScore < 0 ? '\u25BC' : '\u2013';
        return '<span class="prev-score xs tabular ' + cls + '" style="font-weight:500;margin-left:auto;margin-right:.5rem" ' +
            'title="Previous: ' + signed(beforeNet) + ' net points, score ' + before + '%">' +
            icon + ' ' + signed(dScore) + '% (' + signed(dNet) + ' raw)</span>';
    }
    function renderResults() {
        const result = S.calculate(selection);

        document.getElementById('dashboard').innerHTML = D.indicators.map((i) => {
            const score = result.scores[i.key];
            const open = expanded.has(i.key);
            let detail = '';
            if (open) {
                const rows = result.breakdown[i.key].map((c) =>
                    '<p class="row"><span class="' + (c.kind === 'interaction' ? 'interaction-src' : '') + '" style="color:' + (c.kind === 'interaction' ? '' : 'var(--gray-700)') + '">' +
                    (c.kind === 'interaction' ? esc(c.code || 'Interaction') + ': ' : '') + esc(c.source) + '</span>' +
                    '<span class="tabular ' + (c.value > 0 ? 'pos-text' : 'neg-text') + '" style="font-weight:500">' + formatEffect(c.value) + '</span></p>').join('');
                detail = '<div class="breakdown"><p class="muted">' + esc(i.interpretation) + '</p>' +
                    '<p style="font-weight:500;padding-top:.25rem">Start ' + s.base_score + '</p>' + rows +
                    (result.breakdown[i.key].length ? '<p class="row"><span style="color:var(--gray-700)">Net ' + formatEffect(result.points[i.key]) + ' points</span>' +
                        '<span class="tabular" style="font-weight:500">' + formatEffect(result.points[i.key]) + '</span></p>' : '<p style="color:var(--gray-500)">No decision changes this indicator.</p>') +
                    '<p class="row total"><span>Score (net ' + formatEffect(result.points[i.key]) + ' of ' + formatEffect(result.bounds[i.key].worst) + ' to ' + formatEffect(result.bounds[i.key].best) + ' possible)</span><span class="tabular">' + score + '</span></p></div>';
            }
            return '<li><button type="button" class="dash-item" data-key="' + esc(i.key) + '" aria-expanded="' + open + '">' +
                '<span class="dash-row"><span style="font-weight:500">' + esc(i.name) + '</span>' + prevHtml(i.key, score, result.points[i.key]) + '<span class="tabular" style="font-weight:600">' + score + '</span></span>' +
                '<span class="bar" style="display:block"><div class="' + S.scoreBand(score) + '" style="width:' + pct(score) + '%"></div></span>' +
                '<span class="area-tag">' + esc(AREA_LABELS[i.area] || i.area) + '</span></button>' + detail + '</li>';
        }).join('');

        const low = D.indicators.filter((i) => S.scoreBand(result.scores[i.key]) === 'low');
        document.getElementById('warning').innerHTML = low.length
            ? '<div class="warning"><strong>Warning:</strong> ' + low.map((i) => esc(i.name)).join(', ') + ' ' + (low.length > 1 ? 'are' : 'is') + ' in the low range. See the interactions and trade-offs below.</div>'
            : '';

        document.getElementById('explanations').innerHTML = D.variables.map((v) => {
            const o = v.options.find((x) => x.id === selection[v.id]);
            if (!o) return '';
            return '<div class="card flat small"><p class="eyebrow-dark">' + esc(v.name) + '</p>' +
                '<p style="font-weight:600">' + esc(o.label) + '</p>' +
                '<p class="mt-1" style="color:var(--gray-700)">' + esc(o.tradeoff) + '</p>' +
                (o.gains ? '<p class="xs mt-1"><strong class="pos-text">Gains:</strong> ' + esc(o.gains) + '</p>' : '') +
                (o.loses ? '<p class="xs"><strong class="neg-text">Loses:</strong> ' + esc(o.loses) + '</p>' : '') +
                '<div class="chips">' + effectChips(o.effects) + '</div>' +
                '<details class="evidence-box"><summary class="xs">Evidence for each score</summary>' + evidenceList(o) + '</details></div>';
        }).join('');

        document.getElementById('interactions').innerHTML = result.activeInteractions.length
            ? result.activeInteractions.map((i) =>
                '<div class="interaction-card"><p class="t">' + (i.code ? esc(i.code) + ': ' : '') + esc(i.name) + '</p>' +
                '<p class="pair">' + esc(S.interactionPair(i).join(' + ')) + '</p>' +
                '<p class="mt-1" style="color:var(--gray-800)">' + S.linkRefs(i.justification) + '</p>' +
                '<div class="chips">' + effectChips(i.effects) + '</div></div>').join('')
            : '<p class="small" style="color:var(--gray-500)">None of the model\'s interactions apply to this combination.</p>';
    }

    document.getElementById('decisions').addEventListener('change', (e) => {
        if (e.target.type !== 'radio') return;
        { const r = S.calculate(selection); prevScores = { scores: r.scores, points: r.points }; }
        selection[e.target.name] = e.target.value;
        e.target.closest('.options').querySelectorAll('.option').forEach((l) =>
            l.classList.toggle('selected', l.contains(e.target)));
        renderResults();
    });
    document.getElementById('dashboard').addEventListener('click', (e) => {
        const btn = e.target.closest('.dash-item');
        if (!btn) return;
        const key = btn.dataset.key;
        if (expanded.has(key)) expanded.delete(key); else expanded.add(key);
        renderResults();
    });
    document.getElementById('reset').addEventListener('click', () => {
        selection = S.defaultSelection();
        prevScores = null;
        renderDecisions();
        renderResults();
    });

    /** Pick one option per decision to maximise an indicator's net points (greedy, then refine for interactions). */
    function bestSelectionFor(key) {
        const sel = {};
        D.variables.forEach((v) => {
            if (!v.options.length) return;
            sel[v.id] = v.options.reduce((a, o) => (((o.effects || {})[key] || 0) > ((a.effects || {})[key] || 0) ? o : a), v.options[0]).id;
        });
        for (let pass = 0; pass < 3; pass++) {
            let changed = false;
            D.variables.forEach((v) => {
                let best = sel[v.id], bestPts = S.calculate(sel).points[key];
                v.options.forEach((o) => {
                    const pts = S.calculate(Object.assign({}, sel, { [v.id]: o.id })).points[key];
                    if (pts > bestPts) { best = o.id; bestPts = pts; }
                });
                if (best !== sel[v.id]) { sel[v.id] = best; changed = true; }
            });
            if (!changed) break;
        }
        return sel;
    }
    document.getElementById('presets').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-preset]');
        if (!btn) return;
        const r = S.calculate(selection);
        prevScores = { scores: r.scores, points: r.points };
        selection = bestSelectionFor(btn.dataset.preset);
        renderDecisions();
        renderResults();
    });

    renderDecisions();
    renderResults();
})();
