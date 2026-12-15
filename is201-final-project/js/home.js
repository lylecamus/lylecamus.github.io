/* Overview page */
(function () {
    'use strict';
    const { D, AREA_LABELS, WARNING_ICON, esc } = window.Sim;
    const s = D.settings;
    const userIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"/></svg>';

    const stakeholders = s.stakeholders.map((x) =>
        '<div class="card"><div class="card-title">' + userIcon + '<h3 class="h3 small">' + esc(x.name) + '</h3></div>' +
        '<p class="small muted">' + esc(x.description) + '</p></div>').join('');

    const variables = D.variables.map((v) =>
        '<li class="card flat"><p class="small" style="font-weight:500">' + esc(v.name) + '</p>' +
        '<p class="xs" style="color:var(--gray-500)">' + v.options.map((o) => esc(o.label)).join(' · ') + '</p></li>').join('');

    const indicators = D.indicators.map((i) =>
        '<li class="card flat"><p class="small" style="font-weight:500">' + esc(i.name) + '</p>' +
        '<p class="xs text-blue">' + esc(AREA_LABELS[i.area] || i.area) + '</p>' +
        '<p class="xs mt-1" style="color:var(--gray-500)">' + esc(i.description) + '</p></li>').join('');

    const video = s.video_id && /^[\w-]{11}$/.test(s.video_id)
        ? '<div class="video-wrap" style="position:relative;padding-bottom:56.25%;height:0"><iframe src="https://www.youtube.com/embed/' + esc(s.video_id) + '" title="Project video" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>'
        : '<div class="notice">Group video (10-12 minutes) will be embedded here. ' + esc(s.video_note || '') + '</div>';
    document.getElementById('app').innerHTML =
        '<section class="hero"><div class="container">' +
        '<p class="eyebrow">Scenario</p><h1>' + esc(s.scenario_title) + '</h1>' +
        '<p class="lead">' + esc(s.scenario_summary) + '</p>' +
        '<div class="actions"><a href="simulator.html" class="btn btn-primary">Open the simulator</a>' +
        '<a href="how-it-works.html" class="btn btn-outline">See how the model works</a></div></div></section>' +
        '<div class="container page stack-10" style="padding-top:2.5rem;padding-bottom:2.5rem">' +
        '<div class="notice">' + WARNING_ICON + '<p>' + esc(s.hypothetical_notice) + '</p></div>' +
        '<section><h2 class="h2 mb-2">Group</h2><p class="h3 mb-2">' + esc(s.team_name) + '</p>' +
        '<ul class="bullets">' + D.team.map((m) => '<li>' + esc(m.name) + '</li>').join('') + '</ul></section>' +
        '<section><h2 class="h2 mb-3">Project video</h2>' + video + '</section>' +
        '<section><h2 class="h2 mb-2">Context</h2><p class="max-4xl" style="color:var(--gray-700)">' + esc(s.scenario_context) + '</p></section>' +
        '<section><h2 class="h2 mb-4">Stakeholders</h2><div class="grid sm-2 lg-3">' + stakeholders + '</div></section>' +
        '<section class="grid md-2 gap-8">' +
        '<div><h2 class="h2 mb-3">' + D.variables.length + ' decisions you control</h2><ul class="plain-list">' + variables + '</ul></div>' +
        '<div><h2 class="h2 mb-3">' + D.indicators.length + ' consequences measured</h2><ul class="plain-list">' + indicators + '</ul></div>' +
        '</section></div>';
})();
