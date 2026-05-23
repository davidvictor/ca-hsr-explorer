// California High-Speed Rail route segments.
//
// Schema:
//   id        — unique slug
//   name      — display name
//   phase     — 1 (SF–LA/Anaheim) or 2 (Sacramento, San Diego)
//   miles     — approximate segment length
//   coords    — polyline [lat, lng] points (approximate; not survey-grade)
//   history   — chronological status changes: { year, status, note? }
//   description, funding, challenges — optional context strings/arrays
//
// status values: planned | environmental | design | construction | operational
//
// To add a segment, append an entry below; renders happen automatically.

const SEGMENTS = [
  // ── Phase 1: Bay Area ───────────────────────────────────────────────
  {
    id: 'sf-sj',
    name: 'San Francisco – San Jose',
    phase: 1,
    miles: 50,
    coords: [
      [37.7895, -122.3950], // Transbay
      [37.7765, -122.3970],
      [37.6620, -122.4000],
      [37.6004, -122.3866], // Millbrae / SFO
      [37.5485, -122.3014],
      [37.4848, -122.2281],
      [37.4419, -122.1430], // Palo Alto
      [37.3861, -122.0839], // Mountain View
      [37.3541, -121.9552],
      [37.3297, -121.9024]  // San Jose Diridon
    ],
    history: [
      { year: 2008, status: 'planned', note: 'Bay Area alignment outlined in Prop 1A.' },
      { year: 2012, status: 'design', note: '"Blended" approach adopted — HSR shares the electrified Caltrain corridor rather than a new alignment.' },
      { year: 2017, status: 'design', note: 'Caltrain electrification underway as the prerequisite enabler.' },
      { year: 2024, status: 'environmental', note: 'SJ–SF EIR/EIS materials advanced; final design pending dedicated funding.' }
    ],
    description: 'Will share the electrified Caltrain corridor under a blended operating plan. Capital cost dramatically reduced versus a dedicated alignment; CHSRA contributed ~$714M toward Caltrain electrification.',
    funding: '~$714M from CHSRA contributed to Caltrain electrification project.'
  },

  {
    id: 'sj-gilroy',
    name: 'San Jose – Gilroy',
    phase: 1,
    miles: 30,
    coords: [
      [37.3297, -121.9024],
      [37.2358, -121.7920],
      [37.1370, -121.6580],
      [37.0058, -121.5683]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2020, status: 'environmental', note: 'Draft EIR/EIS released.' },
      { year: 2022, status: 'environmental', note: 'Final EIR/EIS certified by CHSRA Board.' }
    ],
    description: 'Blended segment sharing the Caltrain corridor; Diridon Station rebuild planned to integrate HSR/Caltrain/BART/VTA.'
  },

  {
    id: 'gilroy-merced',
    name: 'Gilroy – Merced (Pacheco Pass)',
    phase: 1,
    miles: 80,
    coords: [
      [37.0058, -121.5683],
      [36.9722, -121.4172],
      [37.0500, -121.2000],
      [37.0830, -120.9100],
      [37.1500, -120.8000],
      [37.2500, -120.6500],
      [37.2879, -120.4810]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2018, status: 'environmental', note: 'Draft EIR/EIS released.' },
      { year: 2022, status: 'environmental', note: 'Final EIR/EIS certified April 2022.' }
    ],
    description: 'The most challenging northern segment: ~13.6 miles of tunneling through the Diablo Range, including a tunnel beneath San Luis Reservoir. No construction funding committed.',
    challenges: ['Pacheco Pass tunnels (~13.6 mi)', 'San Luis Reservoir crossing', 'Endangered species mitigation']
  },

  // ── Phase 1: Central Valley (Initial Operating Segment) ─────────────
  {
    id: 'merced-madera',
    name: 'Merced – Madera (IOS north extension)',
    phase: 1,
    miles: 36,
    coords: [
      [37.2879, -120.4810],
      [37.1500, -120.3400],
      [37.0800, -120.2500],
      [36.9613, -120.0607]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2020, status: 'environmental', note: 'EIR/EIS certified.' },
      { year: 2024, status: 'design', note: 'Design advanced as part of Merced–Bakersfield IOS scope.' },
      { year: 2026, status: 'design', note: 'Final design active; funded under state-only path after federal rescission.' },
      { year: 2031, status: 'operational', note: 'Projected IOS service commencement (per Draft 2026 Business Plan; subject to state funding).' }
    ],
    description: 'Northern extension required to bring the Initial Operating Segment into Merced. Originally included in the 2023 $3.07B federal Federal-State Partnership grant scope; funding was terminated in July 2025 and the state is now delivering it via Cap-and-Trade priority funding.',
    funding: 'Originally federal ($3.07B FSP grant 2023); now state-only via Cap-and-Trade $1B/yr priority allocation (2025).'
  },

  {
    id: 'cp1',
    name: 'Construction Package 1: Madera – Fresno',
    phase: 1,
    miles: 32,
    coords: [
      [36.9613, -120.0607],
      [36.8900, -119.9800],
      [36.8400, -119.9100],
      [36.7900, -119.8500],
      [36.7378, -119.7871]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2013, status: 'design', note: 'Design-build contract awarded to Tutor Perini/Zachry/Parsons.' },
      { year: 2015, status: 'construction', note: 'Official groundbreaking ceremony in Fresno (January 6, 2015).' },
      { year: 2017, status: 'construction', note: 'Fresno River Viaduct completed — first finished HSR structure.' },
      { year: 2024, status: 'construction', note: 'Major structures substantially complete (~93%).' },
      { year: 2026, status: 'construction', note: 'Guideway essentially complete; ready for track-laying. Part of the ~80 mi (67%) of IOS guideway declared ready in April 2026.' },
      { year: 2031, status: 'operational', note: 'Projected IOS service commencement.' }
    ],
    description: 'First construction package. Includes the Fresno River Viaduct, San Joaquin River Viaduct, and multiple grade separations.',
    challenges: ['San Joaquin River Viaduct (1,600 ft)', 'Right-of-way acquisition disputes early in the package'],
    funding: 'Funded through Prop 1A bond proceeds + federal ARRA matching.'
  },

  {
    id: 'cp23',
    name: 'Construction Packages 2–3: Fresno – Tulare/Kern Co. line',
    phase: 1,
    miles: 65,
    coords: [
      [36.7378, -119.7871],
      [36.5500, -119.7000],
      [36.3275, -119.6457], // Kings/Tulare
      [36.1000, -119.5000],
      [36.0000, -119.4500],
      [35.7000, -119.2500]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2015, status: 'design', note: 'Design-build contract awarded to Dragados/Flatiron.' },
      { year: 2017, status: 'construction', note: 'Heavy construction commenced.' },
      { year: 2024, status: 'construction', note: '~75% complete; multiple viaducts and grade separations active.' },
      { year: 2026, status: 'construction', note: 'Continuous guideway progressing toward end-of-2026 completion target across Madera/Fresno/Kings/Tulare counties.' },
      { year: 2031, status: 'operational', note: 'Projected IOS service commencement.' }
    ],
    description: 'Largest construction package by length. Includes 36 grade separations and the Kings/Tulare regional station site (between Hanford and Visalia).',
    challenges: ['Tule River Viaduct', 'Multiple county-line crossings', 'Cross Valley Corridor coordination']
  },

  {
    id: 'cp4',
    name: 'Construction Package 4: Kern Co. line – Poplar Ave (Bakersfield)',
    phase: 1,
    miles: 22,
    coords: [
      [35.7000, -119.2500],
      [35.5950, -119.3400], // Wasco Viaduct area
      [35.5500, -119.1500],
      [35.4500, -119.0700],
      [35.3733, -119.0187]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2016, status: 'design', note: 'Design-build contract awarded to California Rail Builders.' },
      { year: 2017, status: 'construction' },
      { year: 2023, status: 'construction', note: '~95% complete.' },
      { year: 2026, status: 'construction', note: 'Guideway and Wasco Viaduct complete; awaiting track-laying.' },
      { year: 2031, status: 'operational', note: 'Projected IOS service commencement.' }
    ],
    description: 'Includes the Wasco Viaduct and approaches to Bakersfield. Substantially complete pending final grading and track-bed work.',
    challenges: ['Wasco Viaduct (~1 mi)']
  },

  {
    id: 'bakersfield-ext',
    name: 'Bakersfield extension (Poplar Ave → F St station)',
    phase: 1,
    miles: 12,
    coords: [
      [35.3733, -119.0187],
      [35.3733, -119.0500],
      [35.3733, -119.0850]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2020, status: 'environmental', note: 'F Street downtown station location selected.' },
      { year: 2024, status: 'design', note: 'Final design advancing as part of IOS scope.' },
      { year: 2031, status: 'operational', note: 'Projected IOS service commencement.' }
    ],
    description: 'Required to bring the IOS into downtown Bakersfield at the F Street station site (relocated from the original Truxtun Ave alignment).'
  },

  // ── Phase 1: Southern California ────────────────────────────────────
  {
    id: 'bakersfield-palmdale',
    name: 'Bakersfield – Palmdale (Tehachapi crossing)',
    phase: 1,
    miles: 80,
    coords: [
      [35.3733, -119.0187],
      [35.2800, -118.7500],
      [35.1500, -118.5500],
      [35.1000, -118.4500],
      [34.8000, -118.2500],
      [34.5794, -118.1165]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2017, status: 'environmental', note: 'Draft EIR/EIS released.' },
      { year: 2021, status: 'environmental', note: 'Final EIR/EIS certified.' }
    ],
    description: 'Crosses the Tehachapi Mountains with extensive tunneling — among the most demanding alignment segments. No construction funding identified.',
    challenges: ['Multiple long tunnels through Tehachapi range', 'San Andreas Fault crossing', 'Soledad Pass approaches']
  },

  {
    id: 'palmdale-burbank',
    name: 'Palmdale – Burbank',
    phase: 1,
    miles: 38,
    coords: [
      [34.5794, -118.1165],
      [34.4500, -118.2000],
      [34.4000, -118.3000],
      [34.2500, -118.3500],
      [34.1808, -118.3090]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2022, status: 'environmental', note: 'Draft EIR/EIS released; SR-14 corridor refinement adopted.' },
      { year: 2024, status: 'environmental', note: 'Final EIR/EIS in progress.' }
    ],
    description: 'Crosses the San Gabriel Mountains with substantial tunneling. SR-14 corridor refinement adopted to address Acton/Agua Dulce community concerns.',
    challenges: ['San Gabriel Mountain tunnels', 'San Andreas Fault crossing', 'Angeles National Forest']
  },

  {
    id: 'burbank-la',
    name: 'Burbank – Los Angeles Union Station',
    phase: 1,
    miles: 14,
    coords: [
      [34.1808, -118.3090],
      [34.1500, -118.2900],
      [34.1200, -118.2700],
      [34.0560, -118.2364]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2022, status: 'environmental', note: 'Draft EIR/EIS released.' }
    ],
    description: 'Predominantly follows the existing Metrolink corridor. The LA Union Station Run-Through Tracks project is a critical enabler.'
  },

  {
    id: 'la-anaheim',
    name: 'Los Angeles – Anaheim',
    phase: 1,
    miles: 30,
    coords: [
      [34.0560, -118.2364],
      [33.9700, -118.1700],
      [33.8700, -117.9500],
      [33.8068, -117.8857]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2023, status: 'environmental', note: 'Final EIR/EIS certified.' }
    ],
    description: 'Shares the LOSSAN corridor with Metrolink and Amtrak Pacific Surfliner. Anaheim ARTIC is the southern Phase 1 terminus.'
  },

  // ── Phase 2 ─────────────────────────────────────────────────────────
  {
    id: 'merced-sac',
    name: 'Merced – Sacramento (Phase 2)',
    phase: 2,
    miles: 110,
    coords: [
      [37.2879, -120.4810],
      [37.5000, -120.8500],
      [37.7000, -121.1500],
      [38.1000, -121.3000],
      [38.5816, -121.4944]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2024, status: 'planned', note: 'Phase 2 alignment study active; no certified EIR/EIS.' }
    ],
    description: 'Northern Phase 2 extension to the state capital. No construction funding committed.'
  },

  {
    id: 'la-sd',
    name: 'Los Angeles – San Diego via Inland Empire (Phase 2)',
    phase: 2,
    miles: 165,
    coords: [
      [34.0560, -118.2364],
      [34.0500, -117.7500],
      [33.9500, -117.4000],
      [33.7000, -117.2000],
      [33.4500, -117.1500],
      [33.1280, -117.0680],
      [32.7157, -117.1611]
    ],
    history: [
      { year: 2008, status: 'planned' },
      { year: 2024, status: 'planned', note: 'Alignment via Inland Empire (Ontario, Riverside, Murrieta) — not coastal LOSSAN corridor.' }
    ],
    description: 'Routes inland via the Inland Empire rather than the coastal Pacific Surfliner corridor, which is constrained and at risk from sea-level rise.'
  }
];
