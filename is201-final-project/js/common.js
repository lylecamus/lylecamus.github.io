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

    /** Escape text and turn reference markers such as [36], [R25] or [R3, R5] into links to the numbered reference list. */
    function linkRefs(text) {
        return esc(text).replace(/\[(R?\d+(?:,\s*R?\d+)*)\]/g, (m, inner) =>
            '[' + inner.split(/,\s*/).map((t) => {
                const n = t.replace(/^R/, '');
                return '<a class="ref-link" href="references.html#ref-' + n + '">' + t + '</a>';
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
        D.variables.forEach((v) => {
            const preset = v.options.find((o) => o.is_default) || v.options[0];
            if (preset) sel[v.id] = preset.id;
        });
        return sel;
    }

    /** score = clamp(base + option effects + effects of interactions whose two options are both selected) */
    function calculate(selection) {
        const { base_score, min_score, max_score } = D.settings;
        const selected = new Set(Object.values(selection));
        const scale = D.settings.points_scale || 1;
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

        const activeInteractions = D.interactions.filter((i) => selected.has(i.option_a_id) && selected.has(i.option_b_id));
        activeInteractions.forEach((i) => {
            Object.entries(i.effects || {}).forEach(([k, val]) => {
                if (!(k in points) || !val) return;
                points[k] += val;
                breakdown[k].push({ source: i.name, kind: 'interaction', value: val });
            });
        });

        const scores = {};
        Object.keys(points).forEach((k) => {
            raw[k] = base_score + Math.round(points[k] * scale);
            scores[k] = Math.min(max_score, Math.max(min_score, raw[k]));
        });
        return { scores, raw, points, scale, breakdown, activeInteractions };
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
            ['scores.html', 'Best options', 'scores'],
            ['references.html', 'References, AI Use & Team', 'references'],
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

    window.Sim = { D, AREA_LABELS, WARNING_ICON, esc, formatEffect, indicatorName, effectChips, linkRefs, evidenceList, defaultSelection, calculate, scoreBand };
    document.addEventListener('DOMContentLoaded', renderChrome);
})();
