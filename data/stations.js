// Stations on the CA HSR system.
// type: terminus | station
// phase: 1 | 2

const STATIONS = [
  { id: 'transbay',    name: 'San Francisco Transbay',    lat: 37.7895, lng: -122.3950, phase: 1, type: 'terminus',
    description: 'Northern Phase 1 terminus. Shared with Caltrain under the blended operation.' },
  { id: 'millbrae',    name: 'Millbrae / SFO',            lat: 37.6004, lng: -122.3866, phase: 1, type: 'station',
    description: 'BART + Caltrain interchange; provides connection to SFO airport.' },
  { id: 'sjdiridon',   name: 'San Jose Diridon',          lat: 37.3297, lng: -121.9024, phase: 1, type: 'station',
    description: 'Major regional hub. Diridon Station rebuild planned to integrate HSR, Caltrain, BART, and VTA.' },
  { id: 'gilroy',      name: 'Gilroy',                    lat: 37.0058, lng: -121.5683, phase: 1, type: 'station',
    description: 'Southernmost Bay Area station before Pacheco Pass crossing.' },
  { id: 'merced',      name: 'Merced',                    lat: 37.2879, lng: -120.4810, phase: 1, type: 'station',
    description: 'Northern terminus of the planned Merced–Bakersfield Interim Operating Segment (IOS).' },
  { id: 'madera',      name: 'Madera',                    lat: 36.9613, lng: -120.0607, phase: 1, type: 'station',
    description: 'Central Valley intermediate station within Construction Package 1.' },
  { id: 'fresno',      name: 'Fresno',                    lat: 36.7378, lng: -119.7871, phase: 1, type: 'station',
    description: 'Site of the January 6, 2015 groundbreaking ceremony; downtown station.' },
  { id: 'kingstulare', name: 'Kings / Tulare',            lat: 36.3275, lng: -119.6457, phase: 1, type: 'station',
    description: 'Regional station serving Hanford and Visalia areas.' },
  { id: 'bakersfield', name: 'Bakersfield (F Street)',    lat: 35.3733, lng: -119.0187, phase: 1, type: 'station',
    description: 'Southern terminus of the IOS. F Street downtown site adopted in 2020.' },
  { id: 'palmdale',    name: 'Palmdale',                  lat: 34.5794, lng: -118.1165, phase: 1, type: 'station',
    description: 'High Desert station. Proposed connection to Brightline West Las Vegas service.' },
  { id: 'burbank',     name: 'Burbank Airport',           lat: 34.1808, lng: -118.3090, phase: 1, type: 'station',
    description: 'LA Basin northern gateway station near Bob Hope Airport.' },
  { id: 'lautc',       name: 'Los Angeles Union Station', lat: 34.0560, lng: -118.2364, phase: 1, type: 'station',
    description: 'Major SoCal hub. The LAUS Run-Through Tracks project enables HSR through-running to Anaheim.' },
  { id: 'anaheim',     name: 'Anaheim ARTIC',             lat: 33.8068, lng: -117.8857, phase: 1, type: 'terminus',
    description: 'Southern Phase 1 terminus at the Anaheim Regional Transportation Intermodal Center.' },
  { id: 'sacramento',  name: 'Sacramento',                lat: 38.5816, lng: -121.4944, phase: 2, type: 'terminus',
    description: 'Northern Phase 2 terminus at the state capital.' },
  { id: 'sandiego',    name: 'San Diego',                 lat: 32.7157, lng: -117.1611, phase: 2, type: 'terminus',
    description: 'Southern Phase 2 terminus via the Inland Empire routing.' }
];
