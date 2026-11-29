/* References page */
(function () {
    'use strict';
    const { D, esc } = window.Sim;
    document.getElementById('app').innerHTML =
        '<div class="container narrow page"><h1 class="h1 mb-1">References</h1>' +
        '<p class="small muted mb-6">Sources supporting the model\'s rules. See "How it works" for which rule each source supports.</p>' +
        '<ol class="refs">' + D.settings.references.map((r) =>
            '<li style="padding-left:.25rem">' + esc(r.citation) +
            (r.url ? '<a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.url) + '</a>' : '') + '</li>').join('') +
        '</ol></div>';
})();
