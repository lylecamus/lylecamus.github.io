/* "Best options" page: totals each option's six scores and picks the highest per decision. */
(function () {
    'use strict';
    const { D, esc, formatEffect } = window.Sim;
    const keys = D.indicators.map((i) => i.key);
    const sheet = {
        groups: D.groups.map((g) => ({
            title: g.title,
            variables: D.variables.filter((v) => v.group === g.id).map((v) => ({
                name: v.name,
                options: v.options.map((o, n) => ({
                    id: String.fromCharCode(65 + n),
                    label: o.label,
                    scores: keys.map((k) => (o.effects && o.effects[k]) || 0),
                })),
            })),
        })),
    };
    const cls = (v) => (v > 0 ? 'pos-text' : v < 0 ? 'neg-text' : 'zero-text');
    const sum = (a) => a.reduce((n, x) => n + x, 0);
    const best = [];
    sheet.groups.forEach((g) => g.variables.forEach((v) => {
        v.options.forEach((o) => { o.total = sum(o.scores); });
        const max = Math.max.apply(null, v.options.map((o) => o.total));
        v.options.forEach((o) => { o.best = o.total === max; });
        best.push({ group: g.title, name: v.name, option: v.options.find((o) => o.best) });
    }));
    const pkgTotals = D.indicators.map((_, i) => sum(best.map((b) => b.option.scores[i])));
    const pkgTotal = sum(pkgTotals);
    const heads = '<th>Option</th>' + D.indicators.map((i) => '<th>' + esc(i.name) + '</th>').join('') + '<th>Total</th>';
    function table(v) {
        return '<div class="mb-6"><h3 class="h3">' + esc(v.name) + '</h3><div class="table-wrap"><table><thead><tr>' + heads + '</tr></thead><tbody>' +
            v.options.map((o) =>
                '<tr' + (o.best ? ' style="background:var(--green-100)"' : '') + '><td style="font-weight:500">' + esc(o.id + '. ' + o.label) + (o.best ? ' <strong>(best)</strong>' : '') + '</td>' +
                o.scores.map((s) => '<td class="tabular ' + cls(s) + '">' + (s ? formatEffect(s) : '—') + '</td>').join('') +
                '<td class="tabular ' + cls(o.total) + '" style="font-weight:700">' + formatEffect(o.total) + '</td></tr>').join('') +
            '</tbody></table></div></div>';
    }
    const packageTable = '<div class="table-wrap"><table><thead><tr><th>Decision</th><th>Best option</th><th>Total</th></tr></thead><tbody>' +
        best.map((b) => '<tr><td style="font-weight:500">' + esc(b.name) + '</td><td>' + esc(b.option.id + '. ' + b.option.label) + '</td><td class="tabular ' + cls(b.option.total) + '">' + formatEffect(b.option.total) + '</td></tr>').join('') +
        '<tr><td colspan="2" style="font-weight:700">Package total (' + best.length + ' decisions)</td><td class="tabular" style="font-weight:700">' + formatEffect(pkgTotal) + '</td></tr></tbody></table></div>';
    const dimChips = '<div class="chips">' + D.indicators.map((i, n) =>
        '<span class="chip ' + (pkgTotals[n] >= 0 ? 'pos' : 'neg') + '">' + esc(i.name) + ' ' + formatEffect(pkgTotals[n]) + '</span>').join('') + '</div>';
    document.getElementById('app').innerHTML =
        '<div class="container page stack-10">' +
        '<header><h1 class="h1">Best options by total score</h1><p class="small muted max-3xl">Each option\'s six indicator scores are added into one total with equal weight. The highest total in each decision is marked as best. Choosing the best option in every decision gives a package total of <strong>' + formatEffect(pkgTotal) + '</strong>.</p></header>' +
        '<div class="notice">' + esc(D.settings.hypothetical_notice) + ' Blank cells in the scoring sheet count as 0. Equal weighting is an assumption; a different weighting can change which option is best.</div>' +
        '<section><h2 class="h2 mb-3">Recommended package</h2>' + packageTable + '<p class="small muted mt-3">Package total per indicator:</p>' + dimChips + '</section>' +
        sheet.groups.map((g) => '<section><h2 class="h2 mb-3">' + esc(g.title) + '</h2>' + g.variables.map(table).join('') + '</section>').join('') +
        '</div>';
})();
