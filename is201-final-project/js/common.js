/* Shared helpers: data access, calculation, header/footer. */
(function () {
    'use strict';

    const D = window.SIM_DATA;

    const AREA_LABELS = {
        equity: 'Equity & Social Justice',
        governance: 'Technology Governance & Responsible Innovation',
        sustainability: 'Computing & Sustainability',
        privacy: 'Privacy, Data & Digital Rights',
        security: 'Cybersecurity',
        efficiency: 'Service Performance',
    };

    const WARNING_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/></svg>';

    function esc(value) {
        const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
        return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => map[c]);
    }

    function formatEffect(v) {
        return v > 0 ? '+' + v : String(v);
    }

    function indicatorName(key) {
        const i = D.indicators.find((x) => x.key === key);
        return i ? i.name : key;
    }

    function effectChips(effects) {
        return Object.entries(effects || {})
            .map(([k, v]) => '<span class="chip ' + (v > 0 ? 'pos' : 'neg') + '">' + esc(indicatorName(k)) + ' ' + formatEffect(v) + '</span>')
            .join('');
    }

    /** Escape text and turn reference markers such as [36] or [R3, R5] into links to the numbered reference list. */
    function linkRefs(text) {
        return esc(text).replace(/\[(R?\d+(?:,\s*R?\d+)*)\]/g, (m, inner) =>
            '[' + inner.split(/,\s*/).map((t) => {
                const n = t.replace(/^R/, '');
                return '<a class="ref-link" href="references.html#ref-' + n + '">' + n + '</a>';
            }).join(', ') + ']');
    }
    function evidenceList(option) {
        const ev = option.evidence || [];
        if (!ev.length) return '<p class="xs muted">' + (option.unscored ? 'Not yet scored in the consequences scoring sheet, so this option makes no adjustment.' : 'No adjustment on any indicator.') + '</p>';
        return '<ul class="evidence">' + ev.map((e) =>
            '<li><strong>' + esc(indicatorName(e.indicator)) + ' <span class="' + (e.points > 0 ? 'pos-text' : e.points < 0 ? 'neg-text' : '') + '">' + (e.points ? formatEffect(e.points) : '0') + '</span>:</strong> ' + linkRefs(e.text) + '</li>').join('') + '</ul>';
    }
    function defaultSelection() {
        const sel = {};
        D.variables.forEach((v) => { if (v.options.length) sel[v.id] = v.options[0].id; });
        return sel;
    }

    /** Option ids that must all be selected for an interaction to fire (two, or three for Interaction 7). */
    function interactionIds(i) { return [i.option_a_id, i.option_b_id, i.option_c_id].filter(Boolean); }
    function interactionPair(i) { return [i.option_a_label, i.option_b_label, i.option_c_label].filter(Boolean); }
    /** score = normalized(net of option effects + effects of interactions whose options are all selected), base_score when net is 0 */
    function calculate(selection) {
        const { base_score, min_score, max_score } = D.settings;
        const selected = new Set(Object.values(selection));
        const points = {};
        const raw = {};
        const breakdown = {};
        D.indicators.forEach((i) => { points[i.key] = 0; breakdown[i.key] = []; });

        D.variables.forEach((v) => {
            const option = v.options.find((o) => o.id === selection[v.id]);
            if (!option) return;
            Object.entries(option.effects || {}).forEach(([k, val]) => {
                if (!(k in points) || !val) return;
                points[k] += val;
                breakdown[k].push({ source: v.name + ': ' + option.label, kind: 'option', value: val });
            });
        });

        const activeInteractions = D.interactions.filter((i) => interactionIds(i).every((id) => selected.has(id)));
        activeInteractions.forEach((i) => {
            Object.entries(i.effects || {}).forEach(([k, val]) => {
                if (!(k in points) || !val) return;
                points[k] += val;
                breakdown[k].push({ source: i.name, code: i.code, kind: 'interaction', value: val });
            });
        });

        const scores = {};
        const bounds = pointBounds();
        Object.keys(points).forEach((k) => {
            raw[k] = normalize(points[k], bounds[k]);
            scores[k] = Math.min(max_score, Math.max(min_score, Math.round(raw[k])));
        });
        return { scores, raw, points, breakdown, activeInteractions, bounds };
    }
    /** Best and worst achievable net option points per indicator (one option chosen per decision). */
    let boundsCache = null;
    function pointBounds() {
        if (boundsCache) return boundsCache;
        const b = {};
        D.indicators.forEach((i) => { b[i.key] = { best: 0, worst: 0 }; });
        D.variables.forEach((v) => {
            Object.keys(b).forEach((k) => {
                const vals = v.options.map((o) => (o.effects || {})[k] || 0);
                b[k].best += Math.max(0, ...vals);
                b[k].worst += Math.min(0, ...vals);
            });
        });
        boundsCache = b;
        return b;
    }
    /** Scale net points so 0 maps to the base score, the best possible total to max_score and the worst to min_score. */
    function normalize(net, bound) {
        const { base_score, min_score, max_score } = D.settings;
        if (net > 0) return bound.best > 0 ? base_score + (max_score - base_score) * net / bound.best : base_score;
        if (net < 0) return bound.worst < 0 ? base_score - (base_score - min_score) * net / bound.worst : base_score;
        return base_score;
    }

    function scoreBand(score) {
        const { min_score: min, max_score: max } = D.settings;
        const pct = max === min ? 0 : (score - min) / (max - min);
        return pct < 0.4 ? 'low' : pct < 0.7 ? 'medium' : 'high';
    }

    function renderChrome() {
        const page = document.body.dataset.page;
        const links = [
            ['index.html', 'Overview', 'home'],
            ['simulator.html', 'Simulator', 'simulator'],
            ['how-it-works.html', 'How it works', 'model'],
            ['references.html', 'References, AI Use, and Contributions', 'references'],
        ];
        const items = links.map((l) =>
            '<a href="' + l[0] + '"' + (l[2] === page ? ' class="active" aria-current="page"' : '') + '>' + l[1] + '</a>').join('');

        const header = document.getElementById('site-header');
        if (header) {
            header.className = 'site-header';
            header.innerHTML =
                '<div class="container header-bar">' +
                '<a href="index.html" class="brand"><img src="images/logo.png" alt="Logo">' +
                '<span class="name">IS 201 Final Project<small>Technology &amp; Society Ethics Simulator</small></span>' +
                '<span class="sem">1st Sem SY 2026-2027</span></a>' +
                '<nav class="nav" aria-label="Main">' + items + '</nav>' +
                '<button class="menu-btn" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobile-nav">&#9776;</button>' +
                '</div>' +
                '<nav class="mobile-nav" id="mobile-nav" aria-label="Mobile">' + items + '</nav>';
            const btn = header.querySelector('.menu-btn');
            const mobile = header.querySelector('.mobile-nav');
            btn.addEventListener('click', () => {
                const open = mobile.classList.toggle('open');
                btn.setAttribute('aria-expanded', String(open));
                btn.innerHTML = open ? '&times;' : '&#9776;';
            });
        }

        const footer = document.getElementById('site-footer');
        if (footer) {
            footer.className = 'site-footer';
            footer.innerHTML =
                '<div class="container">' +
                '<p>IS 201 Final Project · 1st Sem SY 2026-2027 · Technology and Society Ethics Simulator</p>' +
                '<p>All values are hypothetical illustrations of ethical trade-offs. They are not predictions of real-world outcomes.</p>' +
                '</div>';
        }
    }

    window.Sim = { D, AREA_LABELS, WARNING_ICON, esc, formatEffect, indicatorName, effectChips, linkRefs, interactionPair, evidenceList, defaultSelection, calculate, scoreBand };
    document.addEventListener('DOMContentLoaded', renderChrome);
})();
