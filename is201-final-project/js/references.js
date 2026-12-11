/* Page 4: References, AI Use, and Contributions */
(function () {
    'use strict';
    const { D, esc } = window.Sim;
    const ai = D.ai;
    const references = '<section id="references" class="mb-8"><h2 class="h1 mb-1">References</h2>' +
        '<p class="small muted mb-6">Numbered sources cited in the score rationale, such as [36] or [R25]. See "How it works" for the rationale behind each score.</p>' +
        '<ol class="refs">' + D.settings.references.map((r) =>
            '<li id="ref-' + r.n + '"><span class="ref-num">[' + r.n + ']</span> ' + (r.citation ? esc(r.citation) : '') +
            (r.url ? '<a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.url) + '</a>' : '') + '</li>').join('') +
        '</ol>' + ((D.settings.additional_references || []).length ?
            '<h3 class="h3 mt-4 mb-2">Additional sources (listed without a number in the References sheet)</h3><ul class="bullets">' +
            D.settings.additional_references.map((u) => '<li><a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(u) + '</a></li>').join('') + '</ul>' : '') + '</section>';
    const aiUse = '<section id="ai-use" class="mb-8"><h2 class="h1 mb-2">Declaration of AI Use</h2>' +
        '<p class="mb-4" style="color:var(--gray-700)">' + esc(ai.intro) + '</p>' +
        '<h3 class="h3 mb-3">How AI was used</h3><ul class="plain-list" style="gap:.75rem">' +
        ai.uses.map((u) => '<li class="card small"><p style="font-weight:600">' + esc(u.tool) + '</p>' +
            '<p class="mt-1" style="color:var(--gray-700)">' + esc(u.purpose) + '</p>' +
            (u.scope ? '<p class="xs text-blue mt-2">Scope: ' + esc(u.scope) + '</p>' : '') + '</li>').join('') +
        '</ul><div class="callout mt-4"><h3 class="h3 mb-2">Responsibility of the group</h3><p class="small">' + esc(ai.responsibility) + '</p></div>' +
        '<h3 class="h3 mt-4 mb-2">Limits and cautions</h3><ul class="bullets">' +
        ai.limits.map((l) => '<li>' + esc(l) + '</li>').join('') + '</ul></section>';
    const team = '<section id="team"><h2 class="h1 mb-1">Team contributions</h2>' +
        '<p class="small muted mb-4">' + esc(D.settings.team_name) + '</p><div class="stack" style="gap:.75rem">' +
        D.team.map((m) =>
            '<article class="card small"><p style="font-weight:600">' + esc(m.name) + '</p>' +
            (m.role_title ? '<p class="xs text-blue">' + esc(m.role_title) + '</p>' : '') +
            (m.contribution ? '<p class="mt-1" style="color:var(--gray-700)">' + esc(m.contribution) + '</p>' : '<p class="mt-1 muted">Contribution to be added.</p>') +
            '</article>').join('') + '</div></section>';
    document.getElementById('app').innerHTML =
        '<div class="container narrow page">' + references + aiUse + team +
        '<p class="xs mt-8" style="color:var(--gray-500)">' + esc(D.settings.hypothetical_notice) + '</p></div>';
})();
