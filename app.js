(function () {
  // ── Constants ────────────────────────────────────────
  const STATUS_COLORS = {
    operational:   '#16a34a',
    construction:  '#f97316',
    design:        '#3b82f6',
    environmental: '#a855f7',
    planned:       '#9ca3af'
  };

  const STATUS_LABELS = {
    operational:   'Operational',
    construction:  'Under construction',
    design:        'Design / engineering',
    environmental: 'Environmental review',
    planned:       'Planned'
  };

  const CHALLENGE_COLORS = {
    tunnel:  '#0f766e',
    viaduct: '#b45309',
    enabler: '#6d28d9',
    seismic: '#be123c'
  };

  // ── State ────────────────────────────────────────────
  const state = {
    year: 2025,
    layers: {
      route: true,
      stations: true,
      milestones: false,
      challenges: false
    },
    showPhase2: true,
    eventTypes: {
      political: true,
      fund: true,
      milestone: true,
      delay: true
    },
    playing: false,
    playInterval: null
  };

  // ── Map setup ────────────────────────────────────────
  const map = L.map('map', {
    center: [36.5, -119.5],
    zoom: 6,
    minZoom: 5,
    maxZoom: 14,
    zoomControl: true,
    scrollWheelZoom: true
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  const routeLayer      = L.layerGroup().addTo(map);
  const stationsLayer   = L.layerGroup().addTo(map);
  const milestonesLayer = L.layerGroup();
  const challengesLayer = L.layerGroup();

  // ── Helpers ──────────────────────────────────────────
  function statusForYear(segment, year) {
    let current = { status: 'planned', note: null, year: segment.history[0]?.year };
    for (const h of segment.history) {
      if (h.year <= year) current = h;
    }
    return current;
  }

  // ── Renderers ────────────────────────────────────────
  function renderRoute() {
    routeLayer.clearLayers();
    if (!state.layers.route) return;

    SEGMENTS.forEach(seg => {
      if (seg.phase === 2 && !state.showPhase2) return;

      const stat  = statusForYear(seg, state.year);
      const color = STATUS_COLORS[stat.status] || STATUS_COLORS.planned;

      const line = L.polyline(seg.coords, {
        color,
        weight: 5,
        opacity: 0.9,
        lineCap: 'round',
        lineJoin: 'round'
      });

      line.bindTooltip(
        `<strong>${seg.name}</strong><br>${STATUS_LABELS[stat.status]} · ${seg.miles} mi`,
        { className: 'segment-tooltip', sticky: true }
      );

      line.on('click', () => showSegmentDetail(seg));
      line.addTo(routeLayer);
    });
  }

  function renderStations() {
    stationsLayer.clearLayers();
    if (!state.layers.stations) return;

    STATIONS.forEach(st => {
      if (st.phase === 2 && !state.showPhase2) return;

      const isTerminus = st.type === 'terminus';
      const marker = L.circleMarker([st.lat, st.lng], {
        radius: isTerminus ? 7 : 5,
        fillColor: '#ffffff',
        color: '#1c1c1e',
        weight: 2,
        fillOpacity: 1
      });

      marker.bindTooltip(st.name, { direction: 'top', offset: [0, -4] });
      marker.on('click', () => showStationDetail(st));
      marker.addTo(stationsLayer);
    });
  }

  function renderMilestones() {
    milestonesLayer.clearLayers();
    if (!state.layers.milestones) {
      if (map.hasLayer(milestonesLayer)) map.removeLayer(milestonesLayer);
      return;
    }
    if (!map.hasLayer(milestonesLayer)) map.addLayer(milestonesLayer);

    EVENTS
      .filter(e => e.year <= state.year && e.mapLoc)
      .forEach(e => {
        const marker = L.marker(e.mapLoc, {
          icon: L.divIcon({
            html: `<div class="milestone-marker">${e.year}</div>`,
            className: '',
            iconSize: [44, 18],
            iconAnchor: [22, 9]
          })
        });
        marker.bindPopup(`<strong>${e.title}</strong><br><span style="color:#6b7280;font-size:12px;">${e.detail}</span>`);
        marker.addTo(milestonesLayer);
      });
  }

  function renderChallenges() {
    challengesLayer.clearLayers();
    if (!state.layers.challenges) {
      if (map.hasLayer(challengesLayer)) map.removeLayer(challengesLayer);
      return;
    }
    if (!map.hasLayer(challengesLayer)) map.addLayer(challengesLayer);

    CHALLENGES.forEach(c => {
      const marker = L.circleMarker([c.lat, c.lng], {
        radius: 7,
        fillColor: CHALLENGE_COLORS[c.category] || '#1c1c1e',
        color: '#ffffff',
        weight: 2,
        fillOpacity: 1
      });
      marker.bindTooltip(`${c.name}`, { direction: 'top', offset: [0, -4] });
      marker.on('click', () => showChallengeDetail(c));
      marker.addTo(challengesLayer);
    });
  }

  // ── Detail panels ────────────────────────────────────
  function showSegmentDetail(seg) {
    const stat = statusForYear(seg, state.year);
    const panel = document.getElementById('detail-panel');

    const parts = [
      `<div class="name">${seg.name}</div>`,
      `<span class="status-pill" style="background:${STATUS_COLORS[stat.status]}">${STATUS_LABELS[stat.status]}</span>`,
      `<dl><dt>Phase</dt><dd>${seg.phase}</dd><dt>Length</dt><dd>${seg.miles} mi</dd><dt>Year</dt><dd>${state.year}</dd></dl>`,
      `<p>${seg.description || ''}</p>`
    ];

    if (stat.note) {
      parts.push(`<p><strong>As of ${stat.year}:</strong> ${stat.note}</p>`);
    }
    if (seg.challenges && seg.challenges.length) {
      parts.push(
        `<p><strong>Engineering challenges</strong></p><ul>${seg.challenges.map(c => `<li>${c}</li>`).join('')}</ul>`
      );
    }
    if (seg.funding) {
      parts.push(`<p><strong>Funding note:</strong> ${seg.funding}</p>`);
    }

    parts.push('<p style="margin-top:12px;"><strong>Status history</strong></p>');
    parts.push('<div class="history-list">');
    seg.history.forEach(h => {
      parts.push(
        `<div class="hist-item"><span class="hist-year">${h.year}</span> — ${STATUS_LABELS[h.status]}` +
        (h.note ? `<span class="hist-note">${h.note}</span>` : '') +
        `</div>`
      );
    });
    parts.push('</div>');

    panel.innerHTML = parts.join('');
  }

  function showStationDetail(st) {
    const panel = document.getElementById('detail-panel');
    panel.innerHTML = `
      <div class="name">${st.name}</div>
      <span class="status-pill" style="background:#1c1c1e">${st.type === 'terminus' ? 'Terminus' : 'Station'} · Phase ${st.phase}</span>
      <p>${st.description}</p>
    `;
  }

  function showChallengeDetail(c) {
    const panel = document.getElementById('detail-panel');
    const label = c.category.charAt(0).toUpperCase() + c.category.slice(1);
    panel.innerHTML = `
      <div class="name">${c.name}</div>
      <span class="status-pill" style="background:${CHALLENGE_COLORS[c.category]}">${label}</span>
      <p>${c.detail}</p>
    `;
  }

  // ── Events list ──────────────────────────────────────
  function renderEvents() {
    const panel = document.getElementById('events-panel');
    document.getElementById('events-year').textContent = state.year;

    const list = EVENTS
      .filter(e => e.year <= state.year && state.eventTypes[e.type])
      .sort((a, b) => b.year - a.year);

    if (!list.length) {
      panel.innerHTML = '<p class="hint">No events match the current filters.</p>';
      return;
    }

    panel.innerHTML = list.map(e => `
      <div class="event ${e.type}">
        <div class="event-year">${e.year} · ${e.type}</div>
        <div class="event-title">${e.title}</div>
        <div class="event-detail">${e.detail}</div>
      </div>
    `).join('');
  }

  // ── Header stats ─────────────────────────────────────
  function renderStats() {
    document.getElementById('stat-year').textContent = state.year;
    document.getElementById('year-display').textContent = state.year;

    let milesOp = 0, milesUc = 0;
    SEGMENTS.forEach(seg => {
      if (seg.phase === 2 && !state.showPhase2) return;
      const stat = statusForYear(seg, state.year);
      if (stat.status === 'operational')  milesOp += seg.miles;
      if (stat.status === 'construction') milesUc += seg.miles;
    });
    document.getElementById('stat-op').textContent = milesOp;
    document.getElementById('stat-uc').textContent = milesUc;

    const budget = budgetForYear(state.year);
    document.getElementById('stat-budget').textContent = '$' + budget.estimate + 'B';
    document.getElementById('stat-budget').title = budget.source;

    const funding = fundingForYear(state.year);
    document.getElementById('stat-funding').textContent = '$' + funding.amount + 'B';
    document.getElementById('stat-funding').title = funding.source;
  }

  function renderAll() {
    renderRoute();
    renderStations();
    renderMilestones();
    renderChallenges();
    renderEvents();
    renderStats();
  }

  // ── Wiring ───────────────────────────────────────────
  document.querySelectorAll('[data-layer]').forEach(cb => {
    cb.addEventListener('change', e => {
      state.layers[e.target.dataset.layer] = e.target.checked;
      renderAll();
    });
  });

  document.querySelector('[data-phase="2"]').addEventListener('change', e => {
    state.showPhase2 = e.target.checked;
    renderAll();
  });

  document.querySelectorAll('[data-event-type]').forEach(cb => {
    cb.addEventListener('change', e => {
      state.eventTypes[e.target.dataset.eventType] = e.target.checked;
      renderEvents();
    });
  });

  const slider = document.getElementById('year-slider');
  slider.addEventListener('input', e => {
    state.year = parseInt(e.target.value, 10);
    renderAll();
  });

  // Play / pause through years
  const playBtn = document.getElementById('play-btn');
  function stopPlay() {
    if (state.playInterval) clearInterval(state.playInterval);
    state.playInterval = null;
    state.playing = false;
    playBtn.textContent = '▶';
    playBtn.classList.remove('playing');
  }
  function startPlay() {
    state.playing = true;
    playBtn.textContent = '❚❚';
    playBtn.classList.add('playing');
    state.playInterval = setInterval(() => {
      let next = state.year + 1;
      if (next > parseInt(slider.max, 10)) next = parseInt(slider.min, 10);
      state.year = next;
      slider.value = next;
      renderAll();
    }, 650);
  }
  playBtn.addEventListener('click', () => {
    if (state.playing) stopPlay(); else startPlay();
  });

  // Stop playback when the user manually scrubs
  slider.addEventListener('pointerdown', stopPlay);

  // ── Boot ─────────────────────────────────────────────
  renderAll();
})();
