/* Declaration of AI use page */
(function () {
    'use strict';
    const { D, esc } = window.Sim;
    const ai = D.ai;
    document.getElementById('app').innerHTML =
        '<div class="container narrow page"><h1 class="h1 mb-2">Declaration of AI Use</h1>' +
        '<p class="mb-8" style="color:var(--gray-700)">' + esc(ai.intro) + '</p>' +
        '<section class="mb-8"><h2 class="h2 mb-3" style="font-size:1.125rem">How AI was used</h2><ul class="plain-list" style="gap:.75rem">' +
        ai.uses.map((u) => '<li class="card small"><p style="font-weight:600">' + esc(u.tool) + '</p>' +
            '<p class="mt-1" style="color:var(--gray-700)">' + esc(u.purpose) + '</p>' +
            (u.scope ? '<p class="xs text-blue mt-2">Scope: ' + esc(u.scope) + '</p>' : '') + '</li>').join('') +
        '</ul></section>' +
        '<section class="callout mb-8"><h2 class="h2 mb-2" style="font-size:1.125rem">Responsibility of the group</h2><p class="small">' + esc(ai.responsibility) + '</p></section>' +
        '<section><h2 class="h2 mb-2" style="font-size:1.125rem">Limits and cautions</h2><ul class="bullets">' +
        ai.limits.map((l) => '<li>' + esc(l) + '</li>').join('') + '</ul></section>' +
        '<p class="xs mt-8" style="color:var(--gray-500)">' + esc(D.settings.hypothetical_notice) + '</p></div>';
})();
