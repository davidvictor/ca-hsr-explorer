// Project events — political, funding, construction milestones, delays.
//
// type: political | fund | milestone | delay
// mapLoc (optional): [lat, lng] — if present, the event is plotted on the
//   map when the "Milestones" layer is on.

const EVENTS = [
  { year: 1996, type: 'political', title: 'California High-Speed Rail Authority created',
    detail: 'AB 1420 establishes the CHSRA to plan and develop a statewide high-speed rail system.' },

  { year: 2005, type: 'milestone', title: 'Statewide Program EIR/EIS certified',
    detail: 'First system-level environmental document covering SF–LA alignment alternatives.' },

  { year: 2008, type: 'fund', title: 'Proposition 1A passes (52.7%)',
    detail: '$9.95B general-obligation bond authorized to fund the system, with statutory conditions on matching funds, ridership, and operating subsidy.' },

  { year: 2010, type: 'fund', title: 'Federal ARRA stimulus award',
    detail: '$2.25B awarded via the American Recovery and Reinvestment Act, plus additional FRA grants — ~$3.5B in federal commitments total.' },

  { year: 2011, type: 'political', title: 'Central Valley chosen as starting point',
    detail: 'Authority elects to begin construction in the Central Valley, in part to retain federal grants tied to a 2017 obligation deadline.' },

  { year: 2012, type: 'political', title: 'Blended Plan and revised business plan',
    detail: 'Project cost revised to $68B from $98B by adopting a "blended" approach: HSR shares existing Caltrain/Metrolink corridors near terminals.' },

  { year: 2015, type: 'milestone', title: 'Groundbreaking in Fresno',
    detail: 'Ceremonial start of construction on Construction Package 1 (Madera–Fresno) on January 6, 2015.',
    mapLoc: [36.7378, -119.7871] },

  { year: 2017, type: 'milestone', title: 'CP 2-3 and CP 4 construction commences',
    detail: 'Heavy construction begins across the bulk of the Central Valley alignment. Fresno River Viaduct completed.',
    mapLoc: [35.85, -119.30] },

  { year: 2019, type: 'political', title: 'Newsom State of the State address',
    detail: 'Governor Newsom announces focus on completing the Merced–Bakersfield IOS first, rather than the full SF–LA Phase 1 in one push.' },

  { year: 2019, type: 'fund', title: 'Federal grant termination',
    detail: 'Trump administration terminates a $929M federal grant in May 2019, citing project delays and concerns about meeting grant conditions.' },

  { year: 2020, type: 'milestone', title: 'Bakersfield F Street station site adopted',
    detail: 'CHSRA shifts the Bakersfield station from the original Truxtun Ave alignment to the F Street downtown site.' },

  { year: 2021, type: 'fund', title: 'Federal grant restored',
    detail: 'Biden administration restores the $929M ARRA grant in June 2021, recommitting federal support.' },

  { year: 2022, type: 'milestone', title: 'Northern Phase 1 EIR/EIS certifications',
    detail: 'San Jose–Merced and Bakersfield–Palmdale Final EIR/EIS documents reach certification, clearing major segments for design and construction phases.' },

  { year: 2023, type: 'fund', title: 'Federal-State Partnership grant',
    detail: '$3.07B awarded December 2023 under the Bipartisan Infrastructure Law to advance the Merced–Bakersfield IOS scope.' },

  { year: 2024, type: 'milestone', title: 'Track and systems contract advances',
    detail: 'RFPs for trainsets and track/systems delivery progress, targeting an early-2030s IOS service start.',
    mapLoc: [36.50, -119.50] },

  { year: 2025, type: 'political', title: 'Federal funding compliance review',
    detail: 'New federal administration opens a compliance investigation into prior grants; ~$4B in committed federal funds reported at risk.' },

  { year: 2025, type: 'delay', title: 'IOS service date pushed to early 2030s',
    detail: 'Business plan updates and independent reviews indicate Merced–Bakersfield revenue service is unlikely before 2030–2033.' },

  { year: 2025, type: 'fund', title: 'Federal $4.2B termination',
    detail: 'Transportation Secretary Sean Duffy terminates ~$4.2B in remaining federal commitments (July 2025) after FRA concludes CHSRA will not meet its 2033 Merced–Bakersfield commitment.' },

  { year: 2025, type: 'milestone', title: 'Track & systems RFP issued',
    detail: 'CHSRA Board opens the Track & Systems RFP for the entire Central Valley IOS (Merced extension to downtown Bakersfield) on November 26, 2025. Proposals due March 2, 2026.',
    mapLoc: [36.30, -119.50] },

  { year: 2025, type: 'political', title: 'State drops federal-rescission lawsuit; pivots to state-only funding',
    detail: 'December 2025: State drops its legal challenge to the federal rescission and commits to delivering the IOS without a federal partner. Cap-and-Trade reauthorization prioritizes $1B/year for HSR ahead of other uses.' },

  { year: 2026, type: 'fund', title: 'Congress permanently rescinds $929M',
    detail: 'February 2026: Consolidated Appropriations Act 2026 permanently cancels the $929M ARRA grant that had been restored under the prior administration.' },

  { year: 2026, type: 'milestone', title: 'Track installation announced',
    detail: 'February 3, 2026: Governor Newsom announces track installation will begin in 2026 — major milestone following completion of the 150-acre Southern Railhead facility (storage/staging hub for track materials).',
    mapLoc: [35.40, -119.05] },

  { year: 2026, type: 'fund', title: 'Draft 2026 Business Plan issued',
    detail: 'February 28, 2026: Draft Plan reduces Phase 1 estimate by $1.7B to $126.2B via scope streamlining. Board adoption planned for June 1, 2026.' },

  { year: 2026, type: 'milestone', title: '~80 miles of IOS guideway complete',
    detail: 'April 2026: ~80 miles (67%) of contiguous IOS guideway declared complete and ready for track-laying. 58 civil structures complete, 30 underway, 4 not yet started.',
    mapLoc: [36.10, -119.50] },

  { year: 2026, type: 'milestone', title: 'End-of-2026 target: guideway complete',
    detail: 'CHSRA targets completion of Merced–Bakersfield guideway construction by end of 2026, followed by track installation.' },

  { year: 2030, type: 'milestone', title: 'Projected IOS service start (planning target)',
    detail: 'Per 2026 Draft Business Plan, Merced–Bakersfield service remains targeted for the early 2030s, now under state-only funding.' }
];
