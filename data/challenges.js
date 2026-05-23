// Notable engineering challenges and key structures.
// category: tunnel | viaduct | enabler | seismic

const CHALLENGES = [
  { id: 'pacheco',     name: 'Pacheco Pass Tunnels',
    lat: 37.050,  lng: -121.200, category: 'tunnel',
    detail: '~13.6 miles of tunneling through the Diablo Range, including a tunnel beneath San Luis Reservoir. Required for the SF–Central Valley connection.' },

  { id: 'sanluisres',  name: 'San Luis Reservoir Crossing',
    lat: 37.083,  lng: -121.130, category: 'tunnel',
    detail: '1.5-mile tunnel beneath a major state water-supply reservoir. Heightened environmental and operational sensitivities.' },

  { id: 'fresnoriver', name: 'Fresno River Viaduct',
    lat: 36.920,  lng: -120.010, category: 'viaduct',
    detail: '1,600-ft prestressed concrete viaduct — the first completed major HSR structure (2017).' },

  { id: 'sjrviaduct',  name: 'San Joaquin River Viaduct',
    lat: 36.880,  lng: -119.950, category: 'viaduct',
    detail: '1,600-ft viaduct over the San Joaquin River; signature structure of Construction Package 1.' },

  { id: 'wasco',       name: 'Wasco Viaduct',
    lat: 35.595,  lng: -119.340, category: 'viaduct',
    detail: 'Mile-long viaduct near Wasco — signature structure of Construction Package 4.' },

  { id: 'tehachapi',   name: 'Tehachapi Mountain Tunnels',
    lat: 35.100,  lng: -118.450, category: 'tunnel',
    detail: 'Multiple long tunnels through the Tehachapi range. Cumulative tunneling is among the longest on the project.' },

  { id: 'sangabriel',  name: 'San Gabriel Mountain Tunnels',
    lat: 34.350,  lng: -118.300, category: 'tunnel',
    detail: 'Long tunnels under Angeles National Forest. Crosses the San Andreas fault.' },

  { id: 'sanandreas-s', name: 'San Andreas Fault crossing (south)',
    lat: 34.480,  lng: -118.250, category: 'seismic',
    detail: 'Active fault crossing requires specialized seismic design (offset tunnels, replaceable track segments).' },

  { id: 'lausrtt',     name: 'LAUS Run-Through Tracks',
    lat: 34.0560, lng: -118.2364, category: 'enabler',
    detail: 'Converts LA Union Station from a stub-end terminal to run-through operation. Critical enabler for HSR to continue to Anaheim.' },

  { id: 'caltrainelec', name: 'Caltrain Electrification',
    lat: 37.4419, lng: -122.1430, category: 'enabler',
    detail: 'Electrified Caltrain corridor between SF and San Jose. Completed 2024 as the prerequisite for HSR blended operation.' },

  { id: 'southrailhead', name: 'Southern Railhead Facility',
    lat: 35.45, lng: -119.07, category: 'enabler',
    detail: '150-acre receiving and staging hub for track and systems materials, completed early 2026 ahead of track installation. Enables the 2026 track-laying start.' }
];
