/* "How it works" page: model transparency and infographic */
(function () {
    'use strict';
    const { D, AREA_LABELS, esc, formatEffect, effectChips, evidenceList } = window.Sim;
    const s = D.settings;

    const optionCount = D.variables.reduce((n, v) => n + v.options.length, 0);
    const AREA_STYLE = {
        equity: { dot: '#f43f5e', bg: '#fff1f2', fg: '#be123c' },
        governance: { dot: '#6366f1', bg: '#eef2ff', fg: '#4338ca' },
        sustainability: { dot: '#10b981', bg: '#ecfdf5', fg: '#047857' },
        privacy: { dot: '#8b5cf6', bg: '#f5f3ff', fg: '#6d28d9' },
        security: { dot: '#0ea5e9', bg: '#f0f9ff', fg: '#0369a1' },
        efficiency: { dot: '#f59e0b', bg: '#fffbeb', fg: '#b45309' },
    };
    const DEFAULT_STYLE = { dot: '#9ca3af', bg: '#f3f4f6', fg: '#374151' };
    const valueClass = (v) => (v > 0 ? 'pos-text' : v < 0 ? 'neg-text' : '');
    const bandScore = (p) => Math.round(s.min_score + (s.max_score - s.min_score) * p);
    const scalePct = (score) => (s.max_score === s.min_score ? 0 : Math.min(100, Math.max(0, ((score - s.min_score) / (s.max_score - s.min_score)) * 100)));

    // Areas in order of first appearance
    const areaMap = new Map();
    D.indicators.forEach((i) => areaMap.set(i.area, (areaMap.get(i.area) || []).concat(i)));
    const areas = Array.from(areaMap, ([area, indicators]) => ({ area, indicators, label: AREA_LABELS[area] || area, style: AREA_STYLE[area] || DEFAULT_STYLE }));

    const steps = [
        ['You choose', 'Pick one option for each of ' + D.variables.length + ' decisions (' + optionCount + ' options in total).', '#2563eb'],
        ['Start at the base', 'Every indicator begins at ' + s.base_score + '.', '#4f46e5'],
        ['Add option points', 'Each chosen option adds or subtracts points on the indicators it touches. The points are summed per indicator.', '#7c3aed'],
        ['Add interactions', 'If the options of a known interaction are all chosen together (' + D.interactions.length + ' rules, mostly on two options), an extra effect is added.', '#c026d3'],
        ['Normalize', 'The net points are scaled to each indicator\'s own best and worst possible total, so ' + s.base_score + ' means no net effect, ' + s.max_score + ' is the best possible and ' + s.min_score + ' the worst.', '#e11d48'],
        ['Read the scores', D.indicators.length + ' indicators across ' + areas.length + ' areas show the trade-offs.', '#059669'],
    ];

    function workedExample() {
        const inter = D.interactions[0];
        if (!inter) return '';
        const all = D.variables.reduce((acc, v) => acc.concat(v.options), []);
        const a = all.find((o) => o.id === inter.option_a_id);
        const b = all.find((o) => o.id === inter.option_b_id);
        const key = Object.keys(inter.effects)[0];
        if (!a || !b || !key) return '';
        const ea = (a.effects || {})[key] || 0;
        const eb = (b.effects || {})[key] || 0;
        const ei = inter.effects[key];
        const net = ea + eb + ei;
        const bd = window.Sim.calculate({}).bounds[key];
        const raw = net > 0 ? s.base_score + (s.max_score - s.base_score) * net / bd.best : net < 0 ? s.base_score - (s.base_score - s.min_score) * net / bd.worst : s.base_score;
        const final = Math.min(s.max_score, Math.max(s.min_score, Math.round(raw)));
        const row = (cls, label, val, vcls) => '<div class="ex-row ' + cls + '"><dt>' + label + '</dt><dd class="tabular ' + (vcls || '') + '">' + val + '</dd></div>';
        return '<div class="panel"><h3 class="h3 small">Worked example: ' + esc(window.Sim.indicatorName(key)) + '</h3>' +
            '<p class="xs mb-3" style="color:var(--gray-500)">Choosing “' + esc(a.label) + '” together with “' + esc(b.label) + '”.</p><dl>' +
            row('', 'Base score', s.base_score) +
            row('', esc(a.label), formatEffect(ea), valueClass(ea)) +
            row('', esc(b.label), formatEffect(eb), valueClass(eb)) +
            row('purple', 'Interaction bonus or penalty', formatEffect(ei), valueClass(ei)) +
            row('', 'Net points', formatEffect(net), valueClass(net)) +
            row('', 'Possible range of net points', formatEffect(bd.worst) + ' to ' + formatEffect(bd.best)) +
            row('blue', 'Normalized (before rounding)', raw.toFixed(1)) +
            row('green', 'Final score (' + s.min_score + '–' + s.max_score + ')', final) + '</dl></div>';
    }

    const chev = '<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>';

    function areaList() {
        return '<ul class="accordion">' + areas.map((a) =>
            '<li data-area="' + esc(a.area) + '"><button type="button" class="acc-btn" aria-expanded="false" aria-controls="area-' + esc(a.area) + '">' +
            '<span class="badge" style="background:' + a.style.bg + ';color:' + a.style.fg + '">' + a.indicators.length + '</span>' +
            '<span class="t"><b>' + esc(a.label) + '</b><small>' + a.indicators.map((i) => esc(i.name)).join(' · ') + '</small></span>' + chev + '</button>' +
            '<div class="acc-panel" id="area-' + esc(a.area) + '" hidden>' + a.indicators.map((i) =>
                '<div><p class="small" style="font-weight:500;display:flex;align-items:center;gap:.5rem"><span style="width:.5rem;height:.5rem;border-radius:50%;background:' + a.style.dot + '"></span>' + esc(i.name) + '</p>' +
                (i.description ? '<p class="xs muted mt-1">' + esc(i.description) + '</p>' : '') +
                (i.interpretation ? '<p class="xs mt-1" style="color:var(--gray-500)"><span style="font-weight:500">How to read it:</span> ' + esc(i.interpretation) + '</p>' : '') + '</div>').join('') +
            '</div></li>').join('') + '</ul>';
    }

    function infographic() {
        return '<section class="info" aria-labelledby="infographic-title"><h2 class="h2" id="infographic-title">How the simulator works at a glance</h2>' +
            '<p class="small muted mt-1 max-3xl">From your choices to the final scores, in six steps. The numbers shown come from the live model below.</p>' +
            '<ol class="flow">' + steps.map((st, n) =>
                '<li><div class="step"><div class="step-head"><span class="num" style="background:' + st[2] + '">' + (n + 1) + '</span><span class="k">Step ' + (n + 1) + '</span></div>' +
                '<h3>' + esc(st[0]) + '</h3><p>' + esc(st[1]) + '</p></div></li>').join('') + '</ol>' +
            '<div class="info-grid">' + workedExample() +
            '<div class="panel"><div class="panel-head"><div><h3 class="h3 small">What gets measured</h3>' +
            '<p class="xs" style="color:var(--gray-500)">' + D.indicators.length + ' indicators in ' + areas.length + ' areas. No single option wins on every indicator.</p></div>' +
            '<button type="button" id="toggle-all" class="btn btn-small" style="padding:.25rem .5rem;font-size:.75rem;flex:none">Expand all</button></div>' +
            areaList() +
            '<div style="margin-top:1.25rem"><p class="xs" style="font-weight:500;color:var(--gray-700)">How scores are read</p>' +
            '<div class="scale"><div class="scale-bar" role="img" aria-label="Score scale from ' + s.min_score + ' (lowest) to ' + s.max_score + ' (highest). Every indicator starts at ' + s.base_score + '."><span></span><span></span><span></span></div>' +
            '<div class="marker" style="left:' + scalePct(s.base_score) + '%"><i></i><b>Start ' + s.base_score + '</b></div>' +
            '<div class="scale-ends"><span>' + s.min_score + ' lowest</span><span>' + s.max_score + ' highest</span></div></div>' +
            '<ul class="bands"><li class="b-low"><b>Low</b><br>under ' + bandScore(0.4) + '</li>' +
            '<li class="b-med"><b>Medium</b><br>' + bandScore(0.4) + '–' + (bandScore(0.7) - 1) + '</li>' +
            '<li class="b-high"><b>High</b><br>' + bandScore(0.7) + ' and above</li></ul></div></div></div></section>';
    }

    // Per-rule note on how points were set (the scale is the group's own judgement, not a measurement).
    function maxEffect(effects) { return Math.max.apply(null, [0].concat(Object.keys(effects || {}).map((k) => Math.abs(effects[k])))); }
    function weightNote(d) {
        const m = Math.max.apply(null, d.v.options.map((o) => maxEffect(o.effects)));
        return 'Set by group judgement. Points reflect how strong the evidence above is, compared with the other options in this decision (its largest single effect is ' + m + ' points). Hypothetical value.';
    }
    const cellVal = (effects, key) => (effects && effects[key]) || 0;
    const sumOf = (a) => a.reduce((n, x) => n + x, 0);
    const valCls = (v) => (v > 0 ? 'pos-text' : v < 0 ? 'neg-text' : 'zero-text');
    // Each option's six indicator points are added into one total with equal weight.
    const scored = D.variables.map((v) => {
        const options = v.options.map((o, n) => {
            const scores = D.indicators.map((i) => cellVal(o.effects, i.key));
            return { o, id: String.fromCharCode(65 + n), scores, total: sumOf(scores) };
        });
        const max = Math.max.apply(null, options.map((x) => x.total));
        options.forEach((x) => { x.best = x.total === max; });
        return { v, options, bestOption: options.find((x) => x.best) };
    });
    const pkgTotals = D.indicators.map((_, i) => sumOf(scored.map((d) => d.bestOption.scores[i])));
    const pkgTotal = sumOf(pkgTotals);
    function decisionTables() {
        return scored.map((d) =>
            '<div class="mb-6"><h3 class="h3">' + esc(d.v.name) + '</h3><div class="table-wrap"><table><thead><tr><th>Option</th>' +
            D.indicators.map((i) => '<th>' + esc(i.name) + '</th>').join('') + '<th>Total</th></tr></thead><tbody>' +
            d.options.map((x) => {
                const o = x.o;
                return '<tr class="top"' + (x.best ? ' style="background:var(--green-100)"' : '') + '><td style="font-weight:500">' + esc(x.id + '. ' + o.label) + (x.best ? ' <strong>(best)</strong>' : '') + '</td>' +
                    x.scores.map((val) => '<td class="tabular ' + valCls(val) + '"' + (val ? ' style="font-weight:500"' : '') + '>' + (val ? formatEffect(val) : '—') + '</td>').join('') +
                    '<td class="tabular ' + valCls(x.total) + '" style="font-weight:700">' + formatEffect(x.total) + '</td></tr>' +
                    '<tr><td class="why" colspan="' + (D.indicators.length + 2) + '"><strong>Evidence:</strong>' + evidenceList(o) +
                    (o.tradeoff ? '<strong>Trade-off:</strong> ' + esc(o.tradeoff) : '') + (o.gains ? '<br><strong>Gains:</strong> ' + esc(o.gains) : '') + (o.loses ? '<br><strong>Loses:</strong> ' + esc(o.loses) : '') +
                    '<br><strong>How the weight was set:</strong> ' + weightNote(d) + '</td></tr>';
            }).join('') +
            '</tbody></table></div></div>').join('');
    }
    function packageSection() {
        return '<section><h2 class="h2 mb-2">Best options by total score</h2>' +
            '<p class="small muted mb-3">Each option\'s six indicator points are added into one total with equal weight. The highest total in each decision is marked as best. Choosing the best option in every decision gives a package total of <strong>' + formatEffect(pkgTotal) + '</strong>. Equal weighting is an assumption; a different weighting can change which option is best.</p>' +
            '<div class="table-wrap"><table><thead><tr><th>Decision</th><th>Best option</th><th>Total</th></tr></thead><tbody>' +
            scored.map((d) => '<tr><td style="font-weight:500">' + esc(d.v.name) + '</td><td>' + esc(d.bestOption.id + '. ' + d.bestOption.o.label) + '</td><td class="tabular ' + valCls(d.bestOption.total) + '">' + formatEffect(d.bestOption.total) + '</td></tr>').join('') +
            '<tr><td colspan="2" style="font-weight:700">Package total (' + scored.length + ' decisions)</td><td class="tabular" style="font-weight:700">' + formatEffect(pkgTotal) + '</td></tr></tbody></table></div>' +
            '<p class="small muted mt-3">Package total per indicator:</p>' +
            '<div class="chips">' + D.indicators.map((i, n) => '<span class="chip ' + (pkgTotals[n] >= 0 ? 'pos' : 'neg') + '">' + esc(i.name) + ' ' + formatEffect(pkgTotals[n]) + '</span>').join('') + '</div></section>';
    }
    function interactionCards() {
        return D.interactions.map((i, n) =>
            '<article class="interaction-card white"><h3 class="t">' + (i.code ? esc(i.code) : 'Interaction ' + (n + 1)) + ': ' + esc(i.name) + '</h3>' +
            '<p class="pair">' + esc(window.Sim.interactionPair(i).join(' + ')) + '</p>' +
            '<div class="chips">' + effectChips(i.effects) + '</div>' +
            '<dl class="mt-3" style="display:grid;gap:.25rem;color:var(--gray-700)">' +
            '<div><dt style="display:inline;font-weight:500">Justification: </dt><dd style="display:inline">' + window.Sim.linkRefs(i.justification) + '</dd></div>' +
            (i.assumption ? '<div><dt style="display:inline;font-weight:500">Assumption: </dt><dd style="display:inline">' + esc(i.assumption) + '</dd></div>' : '') +
            (i.concepts ? '<div><dt style="display:inline;font-weight:500">Concepts applied: </dt><dd style="display:inline">' + esc(i.concepts.join(', ')) + '</dd></div>' : '') +
            (i.limitation ? '<div><dt style="display:inline;font-weight:500">Limitation: </dt><dd style="display:inline">' + esc(i.limitation) + '</dd></div>' : '') +
            '<div><dt style="display:inline;font-weight:500">How the weight was set: </dt><dd style="display:inline">Set by group judgement. The extra points (largest: ' + maxEffect(i.effects) + ') are sized to be smaller than or similar to the single-option effects they modify, so the interaction adjusts the result without overriding it. Hypothetical value.</dd></div>' +
            '</dl></article>').join('');
    }

    document.getElementById('app').innerHTML =
        '<div class="container page stack-10">' +
        '<header><h1 class="h1">Model transparency</h1><p class="small muted max-3xl">Every rule, value, assumption and limitation used by the simulator is listed here, along with the best option in each decision. Nothing is hidden in the calculation.</p></header>' +
        '<div class="notice">' + esc(s.hypothetical_notice) + '</div>' +
        infographic() +
        '<section><h2 class="h2 mb-2">Calculation method</h2><ol class="bullets">' +
        '<li>Every indicator starts at <strong>' + s.base_score + '</strong>.</li>' +
        '<li>The point adjustments of each selected option are added for each indicator (table below).</li>' +
        '<li>For each interaction whose options are all selected, its extra points are added.</li>' +
        '<li>The net points are normalized to the indicator\'s range: a net of 0 gives <strong>' + s.base_score + '</strong>, the best possible total (taking the highest option on every decision) gives <strong>' + s.max_score + '</strong>, and the worst possible total gives <strong>' + s.min_score + '</strong>. Positive and negative nets are scaled separately. The result is rounded and kept between ' + s.min_score + ' and ' + s.max_score + '.</li></ol>' +
        '<p class="small muted mt-2">Several decisions affect the same indicator, and no option is best on every indicator.</p></section>' +
        '<section><h2 class="h2 mb-3">Indicators</h2><div class="grid md-2">' + D.indicators.map((i) =>
            '<div class="card flat small"><p style="font-weight:600">' + esc(i.name) + '</p><p class="xs text-blue mb-1">' + esc(AREA_LABELS[i.area] || i.area) + '</p>' +
            '<p style="color:var(--gray-700)">' + esc(i.description) + '</p><p class="mt-1" style="color:var(--gray-500)"><em>Interpretation:</em> ' + esc(i.interpretation) + '</p></div>').join('') + '</div></section>' +
        '<section><h2 class="h2 mb-3">Decision rules (effect of each option)</h2>' + decisionTables() + '</section>' +
        packageSection() +
        '<section><h2 class="h2 mb-3">Variable interactions</h2><p class="small muted mb-3">An interaction adds an extra effect only when all of its options are selected together.</p>' +
        '<div class="stack" style="gap:1rem">' + interactionCards() + '</div></section>' +
        '<section class="grid md-2" style="gap:1.5rem"><div><h2 class="h2 mb-2">Assumptions</h2><ul class="bullets">' + s.assumptions.map((a) => '<li>' + esc(a) + '</li>').join('') + '</ul></div>' +
        '<div><h2 class="h2 mb-2">Limitations</h2><ul class="bullets">' + s.limitations.map((l) => '<li>' + esc(l) + '</li>').join('') + '</ul></div></section></div>';

    // Accordion behaviour for the "What gets measured" card
    const items = Array.from(document.querySelectorAll('.accordion > li'));
    const toggleAllBtn = document.getElementById('toggle-all');
    function setOpen(li, open) {
        li.classList.toggle('open', open);
        li.querySelector('.acc-btn').setAttribute('aria-expanded', String(open));
        li.querySelector('.acc-panel').hidden = !open;
    }
    function syncToggleAll() {
        toggleAllBtn.textContent = items.every((li) => li.classList.contains('open')) ? 'Collapse all' : 'Expand all';
    }
    items.forEach((li) => li.querySelector('.acc-btn').addEventListener('click', () => {
        setOpen(li, !li.classList.contains('open'));
        syncToggleAll();
    }));
    toggleAllBtn.addEventListener('click', () => {
        const allOpen = items.every((li) => li.classList.contains('open'));
        items.forEach((li) => setOpen(li, !allOpen));
        syncToggleAll();
    });
})();
