// Phase 1 cost estimates over time, in billions USD.
// Source: CHSRA business plans and project update reports.

const BUDGET = [
  { year: 2008, estimate: 33.6,  source: '2008 Business Plan' },
  { year: 2009, estimate: 42.6,  source: '2009 Business Plan' },
  { year: 2012, estimate: 68.4,  source: '2012 Revised Business Plan (blended approach)' },
  { year: 2014, estimate: 67.6,  source: '2014 Business Plan' },
  { year: 2016, estimate: 64.2,  source: '2016 Business Plan' },
  { year: 2018, estimate: 77.3,  source: '2018 Business Plan' },
  { year: 2020, estimate: 80.3,  source: '2020 Business Plan' },
  { year: 2022, estimate: 105,   source: '2022 Project Update Report' },
  { year: 2024, estimate: 128,   source: '2024 Project Update Report (upper end of range)' },
  { year: 2026, estimate: 126.2, source: 'Draft 2026 Business Plan (Phase 1; down $1.7B from prior estimate)' }
];

// Cumulative funding committed/secured, in billions USD.
// Approximations from public reporting; net of rescissions.
const FUNDING_SECURED = [
  { year: 2008, amount: 9.95, source: 'Prop 1A bond authorization' },
  { year: 2010, amount: 13.0, source: 'ARRA / FRA federal grants added (~$3B)' },
  { year: 2014, amount: 14.5, source: 'Cap-and-Trade continuous appropriation begins (~25% of proceeds)' },
  { year: 2019, amount: 19.0, source: 'Cumulative Cap-and-Trade contributions through 2019' },
  { year: 2021, amount: 20.0, source: '$929M federal grant restored' },
  { year: 2023, amount: 23.5, source: '+$3.07B Federal-State Partnership grant (Bipartisan Infrastructure Law)' },
  { year: 2024, amount: 25.0, source: 'Cumulative Cap-and-Trade contributions continue' },
  { year: 2025, amount: 20.8, source: 'Net of ~$4.2B federal termination (Duffy/FRA, July 2025)' },
  { year: 2026, amount: 22.0, source: 'State-only path: +$1B/yr Cap-and-Trade priority; $929M federally rescinded' }
];

function budgetForYear(year) {
  let last = BUDGET[0];
  for (const b of BUDGET) if (b.year <= year) last = b;
  return last;
}

function fundingForYear(year) {
  let last = FUNDING_SECURED[0];
  for (const f of FUNDING_SECURED) if (f.year <= year) last = f;
  return last;
}
