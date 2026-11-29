/* Team page */
(function () {
    'use strict';
    const { D, esc } = window.Sim;
    const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase();
    const userIcon = '<svg width="56" height="56" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clip-rule="evenodd"/></svg>';

    document.getElementById('app').innerHTML =
        '<section class="hero center"><div class="container"><p class="eyebrow">Our team</p>' +
        '<h1>' + esc(D.settings.team_name) + '</h1>' +
        '<p class="lead">The people behind the Technology and Society Ethics Simulator.</p></div></section>' +
        '<div class="container page" style="padding-top:2.5rem;padding-bottom:2.5rem"><div class="team">' +
        D.team.map((m) =>
            '<article class="card member"><div class="avatar" role="img" aria-label="' + esc(m.name) + '">' + userIcon + '<span>' + esc(initials(m.name)) + '</span></div>' +
            '<div class="body"><h2 class="h3">' + esc(m.name) + '</h2>' +
            (m.role_title ? '<p class="xs text-blue mb-2">' + esc(m.role_title) + '</p>' : '') +
            (m.contribution ? '<p class="contrib">' + esc(m.contribution) + '</p>' : '<p class="empty">Contribution to be added.</p>') +
            '</div></article>').join('') + '</div></div>';
})();
