import { ChapterModule } from '../types/courseTypes';

export const CHAPTER_1_MODULE: ChapterModule = {
  id: 'ch1',
  chapterNumber: 'Chapter 1',
  title: 'Introduction to Civil Engineering Construction Survey',
  shortTitle: 'Introduction & Infrastructure',
  hours: '3 Hrs',
  marksGroup: 'Chapters 1–3 · 16 Marks',
  status: 'ready',
  summary:
    'Establishes the engineering scope of hard vs. soft infrastructure, public-works networks (buildings, transportation, water, sewerage, energy), the reverse logic of setting out vs. topographic surveying, the four governing surveying principles, error sources, and reading design drawings.',
  slides: [
    {
      id: 1,
      title: 'Civil Engineering Construction Survey',
      subtitle: 'Chapter 1: Infrastructure Foundations, Setting Out Principles & Design Data',
      sectionTag: '1.0 Course Opening',
      type: 'title',
      bullets: [
        'Elective II (GE) · Year IV, Part II · 3 Lecture Hrs / 1 Tutorial / 1.5 Practical',
        'Topic 1.1: Basic understanding of civil engineering infrastructure',
        'Topic 1.2: Importance, purpose, duties, principles, and error sources in construction survey',
        'Visual Suite: Field photography, animated sketches, SmartArt taxonomies, and KaTeX formulations',
      ],
      speakerNotes:
        'Welcome students to Civil Engineering Construction Survey (Elective II). Emphasize that while earlier surveying courses focused on mapping existing terrain, construction surveying reverses that workflow: translating design blueprints accurately onto physical earth.',
      takeaway:
        'Construction survey is the indispensable geometric bridge between civil engineering design drawings and constructed reality.',
    },
    {
      id: 2,
      title: 'Chapter 1 Learning Roadmap',
      subtitle: 'From Societal Infrastructure to Field Layout Precision',
      sectionTag: '1.0 Course Opening',
      type: 'roadmap',
      smartArt: {
        layout: 'process-flow',
        heading: 'Four-Stage Conceptual Progression (3 Lecture Hours)',
        nodes: [
          {
            id: 'r1',
            title: '01. Infrastructure Scope',
            subtitle: 'Section 1.1',
            detail:
              'Define public works infrastructure, ownership models (Public, Private, PPP), and the Hard vs. Soft distinction.',
            accent: 'indigo',
          },
          {
            id: 'r2',
            title: '02. Civil Asset Networks',
            subtitle: 'Section 1.1',
            detail:
              'Examine Buildings, Transportation (Road/Rail/Air/Water), Water Supply, Sewerage, and Energy systems.',
            accent: 'sky',
          },
          {
            id: 'r3',
            title: '03. Construction Survey Core',
            subtitle: 'Section 1.2',
            detail:
              'Contrast topographic mapping with setting out; master surveyor duties, 4 core principles, and error prevention.',
            accent: 'emerald',
          },
          {
            id: 'r4',
            title: '04. Design Data & Calculations',
            subtitle: 'Section 1.2',
            detail:
              'Interpret floor plans, contour maps, L-sections, cross-sections, and compute stakeout coordinates & diagonals.',
            accent: 'amber',
          },
        ],
        footerNote:
          'Aligned with Elective II Evaluation Group 1 (Chapters 1–3: 9 Hours total, 16 Marks).',
      },
      speakerNotes:
        'Walk through the 4 stages of Chapter 1 so students see how broad societal infrastructure narrows down into exact field survey execution.',
      takeaway:
        'Every civil structure—from a residential plinth to a hydro spillway—relies on the same core geometric layout logic.',
    },
    {
      id: 3,
      title: 'What Is Infrastructure?',
      subtitle: 'Structures, Systems & Public Works Foundations',
      sectionTag: '1.1 Civil Engineering Infrastructure',
      type: 'definition',
      definition: {
        term: 'Infrastructure & Public Works',
        formalDefinition:
          'Infrastructure refers to the foundational structures, systems, and facilities serving a country, city, or region, including the services and facilities necessary for its economy to function.',
        sourceQuote:
          'US National Research Council: "...both specific functional modes — highways, streets, roads, and bridges; mass transit; airports and airways; water supply and water resources; wastewater management; solid waste treatment and disposal; electric power generation and transmission; telecommunications; and hazardous waste management — and the combined system these modal elements comprise."',
        operationalMeaning:
          'True infrastructure comprehension spans not only physical public works facilities, but also operating procedures, management practices, and development policies interacting with societal demand.',
        keyImplication:
          'Facilitates transport of people & goods, safe drinking water, waste disposal, energy delivery, and information transmission.',
      },
      speakerNotes:
        'Discuss the US National Research Council definition: emphasize that civil engineers build the physical modal elements, which then operate within management and policy ecosystems.',
      takeaway:
        'Infrastructure is an integrated physical-and-operational network that enables modern economic and social life.',
    },
    {
      id: 4,
      title: 'Ownership, Financing & Governance Models',
      subtitle: 'How Infrastructure Is Built, Owned, and Operated',
      sectionTag: '1.1 Civil Engineering Infrastructure',
      type: 'smartart',
      smartArt: {
        layout: 'radial-pillars',
        heading: 'Infrastructure Ownership & Delivery Spectrum',
        nodes: [
          {
            id: 'own1',
            title: 'Public / Government Ownership',
            subtitle: 'Core Civic Assets',
            detail:
              'Most roads, major ports, airports, municipal water distribution systems, and sewage networks are publicly owned and financed.',
            examples: ['National Highways', 'Municipal Water Mains', 'Public Sewerage'],
            accent: 'indigo',
          },
          {
            id: 'own2',
            title: 'Private Ownership',
            subtitle: 'Regulated Utilities & Telecom',
            detail:
              'Energy networks, telecommunications infrastructure, and sole utility or private railway companies are frequently privately owned.',
            examples: ['Telecom Towers', 'Private Power Producers', 'Rail Freight Corridors'],
            accent: 'sky',
          },
          {
            id: 'own3',
            title: 'Public-Private Partnerships (PPP)',
            subtitle: 'Hybrid Delivery Models',
            detail:
              'Government-owned infrastructure is often designed, constructed, or operated by private contractors under concession or BOOT contracts.',
            examples: ['BOT Expressways', 'Hydropower Projects', 'Airport Terminals'],
            accent: 'emerald',
          },
          {
            id: 'own4',
            title: 'Institutional Investment',
            subtitle: 'Long-Term Capital',
            detail:
              'Banks, pension funds, and multilateral development institutions invest in infrastructure due to stable long-life asset cashflows.',
            examples: ['Development Bonds', 'Sovereign Funds', 'Multilateral Loans'],
            accent: 'amber',
          },
        ],
        footerNote:
          'Regardless of public or private financing, survey precision governs construction quantities, billing, and asset longevity.',
      },
      speakerNotes:
        'Highlight that civil engineers work across all three delivery models—and independent survey verification is crucial for contractor payment certification in PPP and public contracts.',
      takeaway:
        'Public, private, and PPP infrastructure projects all depend on verified survey quantities and boundary control.',
    },
    {
      id: 5,
      title: '"Hard" vs. "Soft" Infrastructure',
      subtitle: 'Distinguishing Physical Engineering Networks from Societal Institutions',
      sectionTag: '1.1 Civil Engineering Infrastructure',
      type: 'sketch',
      sketchKey: 'infrastructure-smartart',
      sketchCaption:
        'Interactive SmartArt: Toggle between Hard (Physical Networks) and Soft (Institutional Systems) Infrastructure to inspect civil engineering touchpoints.',
      speakerNotes:
        'Use the interactive SmartArt to clearly contrast Hard Infrastructure (where civil engineering construction survey operates directly) against Soft Infrastructure (which houses and governs society).',
      takeaway:
        'Civil engineering construction focuses primarily on "Hard" infrastructure—large physical networks maintained indefinitely.',
    },
    {
      id: 6,
      title: 'Defining Civil Engineering Infrastructure',
      subtitle: 'Fixed Assets Maintained Indefinitely at Specified Service Standards',
      sectionTag: '1.1 Civil Engineering Infrastructure',
      type: 'definition',
      definition: {
        term: 'Civil Engineering ("Hard") Infrastructure',
        formalDefinition:
          'Limits the term "infrastructure" to fixed physical assets forming a large interconnected network—"where the system as a whole is intended to be maintained indefinitely at a specified standard of service by the continuing replacement and maintenance of its components."',
        operationalMeaning:
          'Encompasses technical structures such as roads, bridges, tunnels, water supply, sewers, electrical grids, and telecommunications.',
        keyImplication:
          'Physical components of interrelated systems providing commodities and services essential to enable, sustain, or enhance societal living conditions.',
      },
      bullets: [
        'Buildings: Residential, commercial, institutional, and heritage structures',
        'Transportation: Highways, railways, waterways, and airways',
        'Water & Sanitation: Supply pipelines, reservoirs, storm drains, and wastewater sewers',
        'Energy Networks: Generation dams, substations, and transmission/distribution corridors',
      ],
      speakerNotes:
        'Emphasize the phrase "maintained indefinitely at a specified standard of service." That is why as-built surveys (Chapter 9) and permanent control monuments matter decades after construction.',
      takeaway:
        'Civil infrastructure assets are built for multi-decade service, demanding durable geometric control from day one.',
    },
    {
      id: 7,
      title: 'Building Infrastructure: Typologies & Site Layout',
      subtitle: 'From Heritage Architecture to High-Rise & Planned Residential Complexes',
      sectionTag: '1.1 Civil Engineering Infrastructure',
      type: 'photo-showcase',
      photos: [
        {
          url: '/assets/chapter1/building_heritage.jpg',
          caption: 'Traditional brick-and-timber institutional building on open terrain',
          category: 'Heritage & Institutional',
          engineeringNote: 'Requires orthogonal plinth squaring and level datum control.',
        },
        {
          url: '/assets/chapter1/building_institutional.jpg',
          caption: 'Large civic convention complex with axial symmetry and landscaped approaches',
          category: 'Civic Complex',
          engineeringNote: 'Demands primary baseline axes and multi-wing grid stakeout.',
        },
        {
          url: '/assets/chapter1/building_residential_aerial.jpg',
          caption: 'Planned residential housing cluster with internal access road network',
          category: 'Residential Subdivision',
          engineeringNote: 'Combines building corner staking with road camber and drainage.',
        },
        {
          url: '/assets/chapter1/building_commercial.jpg',
          caption: 'Multi-story commercial hotel complex with podium and pool deck',
          category: 'Commercial Multi-Story',
          engineeringNote: 'Requires vertical plumb control across successive floor slabs.',
        },
        {
          url: '/assets/chapter1/building_tallest_comparison.jpg',
          caption: 'Comparative structural heights: global supertall towers vs. local telecom tower',
          category: 'Verticality & Scale',
          engineeringNote: 'High-rise towers require laser plumbing and GNSS vertical transfer.',
        },
      ],
      speakerNotes:
        'Show how building scale dictates survey precision: a low-rise house needs accurate batter boards and diagonal checks, whereas a multi-story complex requires strict vertical alignment control.',
      takeaway:
        'Building construction survey progresses from site topography and excavation staking to column grid and vertical plumb control.',
    },
    {
      id: 8,
      title: 'Transportation: Highways & Railways',
      subtitle: 'Linear Corridors Controlling Grade, Curvature, and Superelevation',
      sectionTag: '1.1 Civil Engineering Infrastructure',
      type: 'photo-showcase',
      photos: [
        {
          url: '/assets/chapter1/highway_mountain_hairpin.jpg',
          caption: 'Mountain highway with stacked hairpin bends navigating steep terrain',
          category: 'Hill Highway',
          engineeringNote: 'Requires tight horizontal curve staking, cut/fill slope stakes, and retaining wall lines.',
        },
        {
          url: '/assets/chapter1/highway_urban_corridor.jpg',
          caption: 'Multi-lane divided urban highway corridor with service roads',
          category: 'Urban Expressway',
          engineeringNote: 'Controlled by centerline chainages, cross-sections, and utility offsets.',
        },
        {
          url: '/assets/chapter1/railway_tracks.jpg',
          caption: 'Converging ballasted railway tracks on timber and concrete sleepers',
          category: 'Track Geometry',
          engineeringNote: 'Zero tolerance for abrupt gauge, cant (superelevation), or gradient errors.',
        },
        {
          url: '/assets/chapter1/railway_highspeed_train.jpg',
          caption: 'High-speed electrified passenger rail corridor with overhead catenary masts',
          category: 'High-Speed Rail',
          engineeringNote: 'Requires millimeter-grade alignment control and transition curves.',
        },
        {
          url: '/assets/chapter1/railway_freight_yard.jpg',
          caption: 'Multi-track freight marshaling yard with turnouts and sidings',
          category: 'Rail Freight Yard',
          engineeringNote: 'Dense network of switches/turnouts staked from primary traverse stations.',
        },
      ],
      speakerNotes:
        'Point out why highways and railways are classic linear engineering surveys: every station (chainage) has a design elevation, cross-slope, and horizontal offset.',
      takeaway:
        'Linear corridors rely on centerline chainage stations, transition curves, and tight gradient control.',
    },
    {
      id: 9,
      title: 'Transportation: Airways & Waterways',
      subtitle: 'Precision Pavements, Runways, Canals, and Marine Terminals',
      sectionTag: '1.1 Civil Engineering Infrastructure',
      type: 'photo-showcase',
      photos: [
        {
          url: '/assets/chapter1/airway_airport_terminal.jpg',
          caption: 'Major international airport showing parallel runways, taxiways, and aprons',
          category: 'Airport Complex',
          engineeringNote: 'Strict ICAO longitudinal/transverse slope limits across wide pavements.',
        },
        {
          url: '/assets/chapter1/airway_runway_intersection.jpg',
          caption: 'Intersecting paved runways and high-speed taxiway fillets',
          category: 'Runway Geometry',
          engineeringNote: 'Subgrade, base course, and asphalt lift tolerances verified by laser/total station.',
        },
        {
          url: '/assets/chapter1/waterway_container_terminal.jpg',
          caption: 'Deep-water container terminal with quay wall and gantry crane rails',
          category: 'Marine Port',
          engineeringNote: 'Crane rail parallelism and quay wall alignment require rigid local control.',
        },
        {
          url: '/assets/chapter1/waterway_port_vessel.jpg',
          caption: 'Berthing vessel alongside marine jetty and port apron',
          category: 'Harbor Engineering',
          engineeringNote: 'Integrates hydrographic bathymetry with landward berth survey control.',
        },
        {
          url: '/assets/chapter1/waterway_inland_canal.jpg',
          caption: 'Navigable inland waterway channel serving regional cargo transport',
          category: 'Inland Waterway',
          engineeringNote: 'Requires continuous bank alignment, dredging depth, and lock-gate datum control.',
        },
      ],
      speakerNotes:
        'Highlight runway smoothness and gantry crane rail alignment—both require tighter elevation and line tolerances than ordinary roadways.',
      takeaway:
        'Airways and waterways combine vast spatial footprints with strict surface-grade and alignment tolerances.',
    },
    {
      id: 10,
      title: 'Water Supply & Sewerage Infrastructure',
      subtitle: 'Pressurized Pipelines, Gravity Sewers & Combined Overflow Control',
      sectionTag: '1.1 Civil Engineering Infrastructure',
      type: 'photo-showcase',
      photos: [
        {
          url: '/assets/chapter1/water_elevated_pipeline.jpg',
          caption: 'Large-diameter steel water transmission pipeline on concrete saddle piers',
          category: 'Bulk Water Main',
          engineeringNote: 'Pier spacing, anchor blocks, and thrust angles staked accurately in rugged terrain.',
        },
        {
          url: '/assets/chapter1/water_hillslope_pipeline.jpg',
          caption: 'Penstock / water pipeline descending steep forested terrain',
          category: 'Hillslope Alignment',
          engineeringNote: '3D slope distance and vertical deflection angles govern bend fabrication.',
        },
        {
          url: '/assets/chapter1/water_trench_laying.jpg',
          caption: 'Field trench excavation and pipeline alignment verification',
          category: 'Distribution Trenching',
          engineeringNote: 'Bedding grade and cover depth checked prior to backfilling.',
        },
        {
          url: '/assets/chapter1/water_control_valves.jpg',
          caption: 'Flanged gate valves and distribution manifold assembly',
          category: 'Flow Control',
          engineeringNote: 'Valve chambers located with precise tie-in coordinates for future maintenance.',
        },
        {
          url: '/assets/chapter1/sewer_open_drain_channel.jpg',
          caption: 'Urban drainage channel excavation and concrete lining corridor',
          category: 'Storm Drainage',
          engineeringNote: 'Invert level gradient must ensure continuous self-cleansing flow.',
        },
        {
          url: '/assets/chapter1/sewer_vaulted_brick.jpg',
          caption: 'Historic masonry vaulted underground trunk sewer',
          category: 'Trunk Sewer',
          engineeringNote: 'Underground alignment transferred down shafts via plumb wires or gyro-theodolites.',
        },
      ],
      speakerNotes:
        'Contrast pressurized water mains (which can follow terrain hills with air/scour valves) against gravity sewers (where invert slope cannot tolerate flat spots or reverse grade).',
      takeaway:
        'Gravity sewer lines depend critically on accurate invert level staking; pressurized mains depend on thrust-block and valve coordinates.',
    },
    {
      id: 11,
      title: 'Combined Sewer Overflow (CSO) Schematic',
      subtitle: 'Animated Process Sketch: Dry Weather Treatment vs. Storm Overflow',
      sectionTag: '1.1 Civil Engineering Infrastructure',
      type: 'sketch',
      sketchKey: 'combined-sewer-flow',
      sketchCaption:
        'Interactive Engineering Diagram: Toggle between Dry Weather Flow (diverted cleanly to Treatment Plant) and Storm Runoff Peak (triggering CSO weir overflow).',
      photos: [
        {
          url: '/assets/chapter1/sewer_combined_overflow_diagram.jpg',
          caption: 'Reference CSO diagram showing Homes, Storm Drains, Control Device, and Treatment Plant',
          category: 'Sanitary Engineering',
        },
      ],
      speakerNotes:
        'Demonstrate how hydraulic invert elevations at the Control Device (point A) govern whether wastewater flows to the Sewage Treatment Plant (B) or overflows into receiving rivers (D).',
      takeaway:
        'Millimeter errors in weir crest elevation at sewer control structures directly affect environmental overflow frequency.',
    },
    {
      id: 12,
      title: 'Energy Infrastructure: Generation & Transmission',
      subtitle: 'Hydropower Dams, Spillways & High-Voltage Grid Corridors',
      sectionTag: '1.1 Civil Engineering Infrastructure',
      type: 'photo-showcase',
      photos: [
        {
          url: '/assets/chapter1/energy_hydro_dam_spillway.jpg',
          caption: 'Concrete gravity dam, gated spillway, and intake headrace reservoir',
          category: 'Hydropower Headworks',
          engineeringNote: 'Requires deformation monitoring networks and sub-centimeter spillway crest leveling.',
        },
        {
          url: '/assets/chapter1/energy_hydro_aerial.jpg',
          caption: 'Large hydroelectric barrage spanning river valley with powerhouse bay',
          category: 'Hydroelectric Plant',
          engineeringNote: 'Integrates tunnel alignment, powerhouse foundation grid, and reservoir contour mapping.',
        },
        {
          url: '/assets/chapter1/energy_transmission_hills.jpg',
          caption: 'High-voltage lattice steel transmission towers traversing hilly terrain',
          category: 'Tower Spotting',
          engineeringNote: 'Profile surveying ensures minimum conductor ground clearance across spans.',
        },
        {
          url: '/assets/chapter1/energy_transmission_valley.jpg',
          caption: 'Overhead transmission corridor crossing terraced agricultural valleys',
          category: 'Corridor Alignment',
          engineeringNote: 'Tower leg stubs require diagonal squaring and exact footing pad elevations.',
        },
      ],
      speakerNotes:
        'Relate hydropower and transmission towers directly to Syllabus Chapters 3.4 (Transmission line and tower norms) and 8.2 (Tunnels and Dams).',
      takeaway:
        'Energy infrastructure spans mass concrete dams, underground headrace tunnels, and rugged-terrain transmission tower spotting.',
    },
    {
      id: 13,
      title: 'Electrical Power Grid Flow SmartArt',
      subtitle: 'End-to-End Energy Delivery from Generation to End Users',
      sectionTag: '1.1 Civil Engineering Infrastructure',
      type: 'sketch',
      sketchKey: 'power-grid-flow',
      sketchCaption:
        'Animated Grid SmartArt: Inspect civil survey requirements at each stage from Power Generating Plant through Transmission & Distribution Substations.',
      photos: [
        {
          url: '/assets/chapter1/energy_power_grid_diagram.jpg',
          caption: 'Reference schematic of power generation, step-up/step-down substations, and end users',
          category: 'Energy Network',
        },
      ],
      speakerNotes:
        'Click through each node in the SmartArt to highlight the specific civil survey task—dam datum, tower centerline profiling, substation pad leveling, and underground duct staking.',
      takeaway:
        'Every stage of the electrical grid sits on civil foundations positioned and leveled by construction surveyors.',
    },
    {
      id: 14,
      title: 'What Is Construction Survey?',
      subtitle: 'The Reverse Process: Translating Design Plans Onto Physical Ground',
      sectionTag: '1.2 Importance of Construction Survey',
      type: 'sketch',
      sketchKey: 'surveying-vs-settingout',
      sketchCaption:
        'Animated Process Comparison: Contrast Normal Topographic Surveying (Ground -> Plan) with Setting Out / Construction Survey (Design Plan -> Ground).',
      speakerNotes:
        'This is the conceptual cornerstone of the entire course. Normal surveying captures existing reality into a map; setting out transfers engineered geometry from the plan onto the construction site.',
      takeaway:
        'Setting out is the reverse process of surveying: fixing design plan details accurately onto the ground.',
    },
    {
      id: 15,
      title: 'Normal Surveying vs. Construction Survey',
      subtitle: 'Side-by-Side Comparison of Purpose, Direction, and Field Deliverables',
      sectionTag: '1.2 Importance of Construction Survey',
      type: 'comparison-table',
      comparisonTable: {
        headers: ['Dimension', 'Normal / Topographic Surveying', 'Construction Survey (Setting Out)'],
        rows: [
          [
            'Direction of Work',
            'Ground → Map / Plan (captures existing features & contours)',
            'Design Plan → Ground (reverse process: fixes planned geometry)',
          ],
          [
            'Timing in Project',
            'Pre-design feasibility & topographic mapping phase',
            'Prior to, during, and immediately after construction (as-built)',
          ],
          [
            'Primary Output',
            'Scaled drawings, contour maps, digital terrain models (DTM)',
            'Layout stakes, batter boards, grade marks, offset pegs, quantity checks',
          ],
          [
            'Key Function',
            'Provides geometric baseline needed for engineers to design',
            'Guides contractors on exact horizontal position, elevation, and quantities',
          ],
          [
            'Field Flexibility',
            'Measures terrain as found without altering the site',
            'May coordinate minor design plan modifications when field conflicts arise',
          ],
        ],
        verdict:
          'Accurate topographic maps enable good design; accurate construction survey ensures the built asset matches that design.',
      },
      speakerNotes:
        'Walk students through every row. Note especially that construction survey also executes evaluation and estimation prior to or during construction activities.',
      takeaway:
        'Topographic surveying informs design; construction surveying governs physical execution, quantities, and validation.',
    },
    {
      id: 16,
      title: 'Purpose & Common Types of Construction Survey',
      subtitle: 'Why Every Major Civil Project Depends on Continuous Survey Control',
      sectionTag: '1.2 Importance of Construction Survey',
      type: 'smartart',
      smartArt: {
        layout: 'matrix-grid',
        heading: 'Six Core Purposes of Construction Surveys',
        nodes: [
          {
            id: 'p1',
            title: '1. Control Establishment',
            subtitle: 'Horizontal & Vertical',
            detail:
              'Establish and maintain necessary horizontal (X, Y) and vertical (Z) control stations needed across the site.',
            accent: 'indigo',
          },
          {
            id: 'p2',
            title: '2. Layout Staking',
            subtitle: 'Position & Elevation',
            detail:
              'Provide layout stakes (horizontal and vertical position) for accurate, efficient positioning of buildings, roads, culverts, bridges, and slopes.',
            accent: 'sky',
          },
          {
            id: 'p3',
            title: '3. Quantity Measurements',
            subtitle: 'Area & Volume',
            detail:
              'Measure areas and volumes mandatory to ascertain quantities for billing, progress tracking, and official documentation.',
            accent: 'emerald',
          },
          {
            id: 'p4',
            title: '4. Control Maintenance',
            subtitle: 'Addition & Periodic Checks',
            detail:
              'Improve control stations through addition, replacement, random checks, and periodic verification throughout active earthworks.',
            accent: 'amber',
          },
          {
            id: 'p5',
            title: '5. Progress Documentation',
            subtitle: 'Phase Records',
            detail:
              'Document coordinates of control stations and completed structures to support future construction phases and progress reports.',
            accent: 'slate',
          },
          {
            id: 'p6',
            title: '6. Design Validation',
            subtitle: 'As-Built Survey',
            detail:
              'Validate that finished construction conforms to design specifications via final as-built survey verification.',
            accent: 'rose',
          },
        ],
        footerNote:
          'Common applications: staking out grades/slopes, buildings, pipelines, culverts, bridges, and highways.',
      },
      speakerNotes:
        'Emphasize that a construction surveyor does not just hammer pegs on Day 1 and leave—they maintain, replace, document, quantify, and validate until handover.',
      takeaway:
        'Construction survey spans control setup, layout staking, quantity measurement, station upkeep, documentation, and as-built validation.',
    },
    {
      id: 17,
      title: 'Typical Duties of a Construction Surveyor',
      subtitle: 'Day-to-Day Technical Responsibilities on Active Engineering Sites',
      sectionTag: '1.2 Importance of Construction Survey',
      type: 'pros-cons',
      prosCons: {
        leftTitle: 'Field Control & Staking Duties',
        rightTitle: 'Mapping, Earthwork & Utility Duties',
        leftItems: [
          'Determining horizontal distances, site areas, and deflection/layout angles',
          'Establishing durable reference points for both horizontal and vertical control',
          'Setting stakes and marking lines, grades, batters, and principal geometric points',
          'Laying out building foundations, retaining structures, culverts, and bridge lines',
        ],
        rightItems: [
          'Determining ground profiles along centerlines and cross-section lines for cuts, fills, and earthwork volumes',
          'Preparing large-scale topographic maps to provide data for site drainage and grading design',
          'Determining exact horizontal and vertical placement of underground and overhead utilities',
        ],
        verdict:
          'Procedures always depend on project type, site environment, and financial/schedule conditions.',
      },
      speakerNotes:
        'Review all 7 typical duties from Slide 19 of the reference lecture. Highlight how profiles and cross-sections feed directly into earthwork cut/fill payment volumes.',
      takeaway:
        'A construction surveyor balances high-precision instrument layout with continuous earthwork profiling and utility coordination.',
    },
    {
      id: 18,
      title: 'Essential Mathematical Formulations for Layout',
      subtitle: 'Coordinate Stakeout, Grade Cut/Fill & Diagonal Verification',
      sectionTag: '1.2 Importance of Construction Survey',
      type: 'formula',
      formulaBlock: {
        equation:
          '\\Delta E = D_H \\sin\\alpha, \\quad \\Delta N = D_H \\cos\\alpha \\qquad | \\qquad \\Delta H_{\\text{grade}} = RL_{\\text{design}} - RL_{\\text{ground}}',
        label: 'Eq. 1.1 · Polar Stakeout & Grade Differential',
        description:
          'Total stations compute polar layout vectors (horizontal distance and azimuth) from occupied control stations, while leveling determines exact Cut (ΔH < 0) or Fill (ΔH > 0) heights.',
        symbols: [
          {
            symbol: 'D_H',
            name: 'Horizontal Stakeout Distance',
            unit: 'm',
            description: 'Horizontal distance from instrument station to target layout point.',
          },
          {
            symbol: '\\alpha',
            name: 'Whole-Circle Bearing (Azimuth)',
            unit: 'deg',
            description: 'Clockwise angle from grid North to the stakeout ray.',
          },
          {
            symbol: 'RL_{\\text{design}}',
            name: 'Design Formation Level',
            unit: 'm',
            description: 'Target finished elevation from longitudinal profile or floor plan.',
          },
          {
            symbol: '\\Delta H_{\\text{grade}}',
            name: 'Cut / Fill Depth',
            unit: 'm',
            description: 'Positive (+) indicates FILL required; negative (-) indicates CUT excavation.',
          },
        ],
      },
      speakerNotes:
        'Connect these equations directly to the Chapter 1 topics: Total Station stakeout coordinates (ΔE, ΔN) and unambiguous Cut/Fill sign convention.',
      takeaway:
        'Clear sign conventions in grade differential equations prevent costly Cut/Fill confusion on site.',
    },
    {
      id: 19,
      title: 'Four Fundamental Principles of Construction Survey',
      subtitle: 'Non-Negotiable Rules Governing Every Field Procedure',
      sectionTag: '1.2 Importance of Construction Survey',
      type: 'sketch',
      sketchKey: 'whole-to-part',
      sketchCaption:
        'Interactive Principle Animation: Step through "Whole-to-Part" control breakdown vs. "Part-to-Whole" error accumulation, plus Consistency, Economy, and Independent Checks.',
      smartArt: {
        layout: 'process-flow',
        heading: 'The Four Surveying Principles',
        nodes: [
          {
            id: 'pr1',
            title: '1. Working Whole to Part',
            subtitle: 'Error Containment',
            detail:
              'Establish an initial framework of adjusted control points first, then break down into smaller local networks.',
            accent: 'indigo',
          },
          {
            id: 'pr2',
            title: '2. Consistency',
            subtitle: 'Unified Standards',
            detail:
              'Maintain consistent datums, coordinate systems, units, and field notation across all crews and phases.',
            accent: 'sky',
          },
          {
            id: 'pr3',
            title: '3. Economy',
            subtitle: 'Fit-for-Purpose Accuracy',
            detail:
              'Match instrument precision and effort to the required engineering tolerance—never over-engineer or under-survey.',
            accent: 'emerald',
          },
          {
            id: 'pr4',
            title: '4. Independent Check',
            subtitle: 'Zero Undetected Errors',
            detail:
              'Apply independent geometric or arithmetic checks (e.g., building diagonals, closing traverses) so blunders never pass.',
            accent: 'amber',
          },
        ],
      },
      speakerNotes:
        'Walk through the animation showing why working from Part to Whole allows small errors to snowball outward, whereas Whole to Part traps minor errors inside closed control triangles.',
      takeaway:
        'Whole-to-part control, consistency, economy, and independent checks form the backbone of reliable construction surveying.',
    },
    {
      id: 20,
      title: 'Worked Example: Independent Diagonal & Grade Check',
      subtitle: 'Applying Principle 4 (Independent Check) & Cut/Fill Verification',
      sectionTag: '1.2 Importance of Construction Survey',
      type: 'worked-example',
      workedExample: {
        problem:
          'A rectangular foundation pad of design dimensions $L = 24.000\\text{ m}$ by $W = 10.000\\text{ m}$ is staked out at formation level $RL_{\\text{design}} = 1342.500\\text{ m}$. Existing ground RL at corner $A$ is $1343.180\\text{ m}$, and measured diagonals are $d_1 = 26.000\\text{ m}$ and $d_2 = 26.042\\text{ m}$. Verify rectangularity (tolerance $\\pm 10\\text{ mm}$) and compute excavation depth at corner $A$.',
        given: {
          'Pad Dimensions': '$L = 24.000\\text{ m},\\; W = 10.000\\text{ m}$',
          'Measured Diagonals': '$d_1 = 26.000\\text{ m},\\; d_2 = 26.042\\text{ m}$',
          'Design Formation Level': '$RL_{\\text{design}} = 1342.500\\text{ m}$',
          'Existing Ground Level': '$RL_{\\text{ground}, A} = 1343.180\\text{ m}$',
        },
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Theoretical Diagonal (Pythagoras)',
            math: 'd_{\\text{theo}} = \\sqrt{L^2 + W^2} = \\sqrt{24.000^2 + 10.000^2} = \\sqrt{676} = 26.000\\text{ m}',
            explanation:
              'Using design length and width, an orthogonal rectangle must have equal diagonals of 26.000 m.',
          },
          {
            stepNumber: 2,
            title: 'Apply Independent Diagonal Check',
            math: '\\Delta d = |d_1 - d_2| = |26.000 - 26.042| = 0.042\\text{ m} = 42\\text{ mm} > 10\\text{ mm}',
            explanation:
              'Because the diagonal discrepancy (42 mm) exceeds the 10 mm tolerance, the staked pad is skewed into a parallelogram and must be re-squared before excavation.',
          },
          {
            stepNumber: 3,
            title: 'Compute Grade Differential (Cut/Fill) at Corner A',
            math: '\\Delta H_A = RL_{\\text{design}} - RL_{\\text{ground}, A} = 1342.500 - 1343.180 = -0.680\\text{ m}',
            explanation:
              'The negative sign unambiguously indicates CUT: excavate 0.680 m below existing ground at corner A.',
          },
        ],
        finalAnswer: 'Re-square corner stakes (42 mm skew); CUT 0.680 m at Corner A',
        practicalInsight:
          'Checking both diagonals catches out-of-square layouts in 60 seconds—long before concrete footings are poured.',
      },
      sketchKey: 'building-diagonal-check',
      sketchCaption: 'Interactive Foundation Squaring & Diagonal Verification Sketch',
      speakerNotes:
        'Show students how simple arithmetic checks prevent catastrophic structural skew and wrong excavation depths.',
      takeaway:
        'Never assume perpendicularity from two side lengths alone—always verify both diagonals independently.',
    },
    {
      id: 21,
      title: 'Sources of Errors & Typical Mistakes on Site',
      subtitle: 'Preventing Systematic Equipment Drift and Costly Field Blunders',
      sectionTag: '1.2 Importance of Construction Survey',
      type: 'misconceptions',
      misconceptions: [
        {
          mistake: 'Lack of foresight placing control points inside active work zones',
          consequence: 'Excavators and haul trucks destroy primary control stations mid-project.',
          fieldPrevention: 'Place control hubs clear of haul paths with witness stakes and protective cages.',
        },
        {
          mistake: 'Confused notation for CUT vs. FILL on grade stakes',
          consequence: 'Crews over-excavate or compact fill in the wrong direction, causing costly rework.',
          fieldPrevention: 'Use standardized color-coded flagging and explicit "CUT 0.68 m" / "FILL 0.45 m" markings.',
        },
        {
          mistake: 'Inadequate number of control points & careless referencing',
          consequence: 'No redundancy when one peg is disturbed; impossible to verify instrument setup.',
          fieldPrevention: 'Establish at least 3 intervisible control stations with 2–3 off-site reference ties each.',
        },
        {
          mistake: 'Failure to check building diagonals & incorrect stations/elevations',
          consequence: 'Foundation grid becomes trapezoidal; precast panels or roof trusses fail to fit.',
          fieldPrevention: 'Mandate independent diagonal check and backsight/foresight arithmetic closure.',
        },
        {
          mistake: 'Carrying out computations beyond field measurement accuracy',
          consequence: 'False confidence in millimeter digits derived from centimeter-grade field data.',
          fieldPrevention: 'Match significant figures to instrument precision (Economy principle).',
        },
        {
          mistake: 'Unchecked arithmetic & maladjusted / uncalibrated equipment',
          consequence: 'Cumulative systematic collimation or index errors propagate across long corridors.',
          fieldPrevention: 'Perform regular two-peg level checks, dual-face total station readings, and independent calculation checks.',
        },
      ],
      speakerNotes:
        'Cover every item from Slides 21–22 of the Chapter 1 PDF. Ask students which mistake happens most frequently on real Nepalese construction sites (usually disturbed pegs and confused cut/fill marks!).',
      takeaway:
        'Most construction survey failures stem not from complex math, but from disturbed control points, uncalibrated gear, and skipped checks.',
    },
    {
      id: 22,
      title: 'Design Data: Architectural, Topo & Highway Cross-Sections',
      subtitle: 'Reading the Drawings That Drive Field Staking',
      sectionTag: '1.2 Importance of Construction Survey',
      type: 'photo-showcase',
      photos: [
        {
          url: '/assets/chapter1/design_floor_plan.jpg',
          caption: '1st Floor Architectural Plan with room dimensions, wall axes, and grid callouts',
          category: 'Building Plan',
          engineeringNote: 'Provides center-to-center column grids and clear interior dimensions.',
        },
        {
          url: '/assets/chapter1/design_topo_site_plan.jpg',
          caption: 'Topographic contour map integrated with powerhouse, road alignment, and coordinate table',
          category: 'Site Contour & Setting-Out Plan',
          engineeringNote: 'Lists northing/easting coordinates, curve radii, tangent lengths, and bench marks.',
        },
        {
          url: '/assets/chapter1/design_highway_cross_section.jpg',
          caption: 'Typical highway cross-section showing subbase, 10 ft shoulder, 12 ft lanes, median & pipe underdrain',
          category: 'Highway Typical Section',
          engineeringNote: 'Defines pavement layer thicknesses, cross-slopes, and edge-of-shoulder offsets.',
        },
        {
          url: '/assets/chapter1/design_longitudinal_profile.jpg',
          caption: 'Longitudinal Profile (L-Section) & Cross-Sections at CH 0+000 and CH 0+100',
          category: 'Profile & Cross-Section',
          engineeringNote: 'Displays existing ground RL vs. design formation RL at every chainage.',
        },
        {
          url: '/assets/chapter1/design_cad_3d_corridor.jpg',
          caption: 'Civil 3D / CAD corridor combining plan alignment, superelevation, profile & 3D terrain render',
          category: 'Modern 3D Design Data',
          engineeringNote: 'Digital coordinates and surfaces exported directly to Total Stations and GNSS rovers.',
        },
      ],
      speakerNotes:
        'Show how design data progresses from 2D floor plans and typical road sections to L-sections/X-sections and modern 3D CAD corridor models.',
      takeaway:
        'Surveyors must fluently read floor plans, topo plans, typical sections, L-sections, and 3D CAD corridor exports.',
    },
    {
      id: 23,
      title: 'Interactive L-Section & Cut/Fill Profile Sketch',
      subtitle: 'Visualizing Design Formation Grade vs. Existing Ground Terrain',
      sectionTag: '1.2 Importance of Construction Survey',
      type: 'sketch',
      sketchKey: 'cut-fill-profile',
      sketchCaption:
        'Interactive L-Section Animator: Scrub the Chainage cursor (CH 0+000 to CH 0+100) to inspect existing ground RL, design grade RL, Cut/Fill depth, and cross-section balance.',
      labPreset: 'cut-fill',
      speakerNotes:
        'Demonstrate live how moving along the highway centerline alternates between Cut (excavation) and Fill (embankment) zones, matching Slide 24–25 of the Chapter 1 reference deck.',
      takeaway:
        'Longitudinal profiles and cross-sections convert design grades into exact Cut and Fill stake markings at every chainage.',
    },
    {
      id: 24,
      title: 'Chapter 1 Concept Check & Formative Quiz',
      subtitle: 'Verify Your Mastery Before Advancing to Chapter 2 (Survey Equipment)',
      sectionTag: '1.3 Chapter Review',
      type: 'check-understanding',
      quiz: {
        question:
          'Why is "Working from the Whole to the Part" mandated as the first principle of construction surveying?',
        options: [
          'It allows crews to start staking interior rooms before establishing site boundary coordinates.',
          'It establishes an adjusted primary control framework first so local stakeout errors remain contained rather than accumulating across the site.',
          'It eliminates the need for independent diagonal checks or equipment calibration.',
          'It minimizes the number of benchmark elevations needed on large highway corridors.',
        ],
        correctIndex: 1,
        explanation:
          'Establishing an adjusted primary control network first traps small local measurement errors inside bounded sub-networks. Working from Part to Whole causes errors to accumulate uncontrollably across the structure.',
      },
      speakerNotes:
        'Use this quick check to verify conceptual clarity before transitioning to Chapter 2 (Levels, Theodolites, Total Stations, GPS, and Laser Equipment).',
      takeaway:
        'Next up in the syllabus: Chapter 2 explores the major optical, electronic, satellite, and laser instruments used to execute these layouts.',
    },
  ],
  textbookSections: [
    {
      id: 'sec-1-1',
      number: '1.1',
      title: 'Basic Understanding of Civil Engineering Infrastructure',
      hours: '1.5 Hrs',
      abstract:
        'Defines public works infrastructure, contrasts Hard vs. Soft institutional networks, examines ownership models, and surveys the five core civil infrastructure sectors.',
      paragraphs: [
        'Infrastructure comprises the foundational physical structures, systems, and service facilities necessary for a city, region, or nation to function economically and socially. As framed by the US National Research Council, public works infrastructure spans both individual functional modes—highways, streets, roads, bridges, mass transit, airports, water supply, wastewater management, solid waste systems, electric power generation and transmission, and telecommunications—and the integrated operating and policy frameworks that link them to societal demand.',
        'Engineers distinguish sharply between "Hard" infrastructure and "Soft" infrastructure. Hard infrastructure refers to large physical networks required for a modern industrial nation, such as transportation corridors, transmission grids, urban buildings, water pipelines, and energy generation dams. Soft infrastructure encompasses the societal institutions—financial, healthcare, educational, legal, governance, emergency, and IT systems—that keep a nation functioning.',
        'Civil engineering infrastructure specifically limits the term to fixed physical network assets intended to be maintained indefinitely at a specified standard of service through continuous component maintenance and replacement. These assets may be publicly owned (most highways, ports, municipal water and sewage systems), privately owned (telecommunications and many energy networks), or delivered through Public-Private Partnerships (PPP) backed by institutional finance.',
      ],
      sketchKey: 'infrastructure-smartart',
      sketchCaption: 'Figure 1.1 · Hard vs. Soft Infrastructure Architecture & Ownership Models',
      photos: [
        {
          url: '/assets/chapter1/building_institutional.jpg',
          caption: 'Civic building complex requiring primary baseline grid layout',
          category: 'Buildings',
        },
        {
          url: '/assets/chapter1/highway_mountain_hairpin.jpg',
          caption: 'Mountain highway hairpin curves and retaining structures',
          category: 'Transportation',
        },
        {
          url: '/assets/chapter1/water_elevated_pipeline.jpg',
          caption: 'Elevated steel bulk water transmission pipeline',
          category: 'Water Supply',
        },
        {
          url: '/assets/chapter1/energy_hydro_dam_spillway.jpg',
          caption: 'Hydropower gravity dam and spillway complex',
          category: 'Energy',
        },
      ],
      calloutTitle: 'Five Core Civil Infrastructure Sectors',
      calloutPoints: [
        'Buildings: Residential, commercial, institutional, and heritage structures requiring orthogonal grids and plumb control.',
        'Transportation: Highways, railways, waterways, and airways governed by horizontal curvature, camber, and gradient tolerances.',
        'Water Pipelines: Bulk transmission mains, hillslope penstocks, distribution trenches, and valve chambers.',
        'Sewerage & Drainage: Gravity storm drains, vaulted trunk sewers, and combined sewer overflow (CSO) control structures.',
        'Energy Networks: Hydropower dams, substations, and overhead transmission tower corridors.',
      ],
    },
    {
      id: 'sec-1-2',
      number: '1.2',
      title: 'Importance, Purpose & Principles of Construction Survey',
      hours: '1.5 Hrs',
      abstract:
        'Explains how construction survey reverses normal topographic mapping to transfer design plans onto the ground, details surveyor duties, and establishes the 4 core principles and error controls.',
      paragraphs: [
        'While conventional topographic surveying captures existing natural and man-made ground features to produce a scaled map or contour plan, construction surveying (commonly called setting out) performs the reverse operation: fixing onto the physical ground the exact horizontal locations, elevations, grades, and dimensions shown on engineered design drawings. In addition to physical staking, construction surveys provide pre-construction quantity evaluation, progress estimation, and final as-built validation.',
        'Measurements are referenced to established horizontal and vertical control points around the project site. Common applications include staking out excavation slopes and formation grades, setting out building corners and column grids, aligning pressurized water pipelines, establishing gravity sewer invert slopes, and laying out culverts, bridges, and multi-lane highways.',
        'Every field procedure depends on the project type, site environment, and economic conditions, yet four universal surveying principles always apply: (1) Working from the Whole to the Part, where an adjusted primary control framework is broken down into smaller local networks; (2) Consistency in datum, units, and notation; (3) Economy, working to the required accuracy without wasteful over-precision; and (4) Applying an Independent Check so errors never pass undetected.',
      ],
      sketchKey: 'surveying-vs-settingout',
      sketchCaption: 'Figure 1.2 · Normal Topographic Surveying vs. Setting Out (Reverse Process)',
      keyFormula: {
        equation:
          'd_{\\text{theo}} = \\sqrt{L^2 + W^2}, \\qquad \\Delta H = RL_{\\text{design}} - RL_{\\text{ground}}',
        label: 'Eq. 1.2 · Orthogonal Diagonal Check & Grade Differential',
        description:
          'Independent diagonal verification confirms 90° rectangularity on site, while signed elevation differentials eliminate Cut/Fill confusion.',
        symbols: [
          { symbol: 'L, W', name: 'Design Length & Width', unit: 'm' },
          { symbol: 'd_{\\text{theo}}', name: 'Theoretical Diagonal', unit: 'm' },
          { symbol: '\\Delta H', name: 'Cut (-) or Fill (+) Depth', unit: 'm' },
        ],
      },
      workedExample: {
        problem:
          'A rectangular culvert headwall layout measures $L = 12.000\\text{ m}$ by $W = 5.000\\text{ m}$. Design invert RL is $812.400\\text{ m}$ and existing streambed RL is $812.950\\text{ m}$. Compute the required diagonal for squaring and the excavation depth.',
        given: {
          Length: '$12.000\\text{ m}$',
          Width: '$5.000\\text{ m}$',
          'Design RL': '$812.400\\text{ m}$',
          'Ground RL': '$812.950\\text{ m}$',
        },
        steps: [
          {
            stepNumber: 1,
            title: 'Theoretical Diagonal',
            math: 'd = \\sqrt{12.000^2 + 5.000^2} = \\sqrt{144 + 25} = 13.000\\text{ m}',
            explanation: 'Both diagonals must equal 13.000 m within project tolerance.',
          },
          {
            stepNumber: 2,
            title: 'Excavation Cut Depth',
            math: '\\Delta H = 812.400 - 812.950 = -0.550\\text{ m}',
            explanation: 'Negative value confirms 0.550 m of CUT excavation is required.',
          },
        ],
        finalAnswer: 'Diagonal = 13.000 m · CUT 0.550 m',
      },
    },
    {
      id: 'sec-1-3',
      number: '1.3',
      title: 'Sources of Errors, Field Mistakes & Design Data',
      hours: 'Review',
      abstract:
        'Catalogs systematic instrument errors, crucial field mistakes (destroyed hubs, confused cut/fill marks, unchecked diagonals), and the engineering drawings used during layout.',
      paragraphs: [
        'Surveyors must remain constantly alert to cumulative or systematic errors caused by maladjusted or uncalibrated instruments and poor field habits. Crucial site errors include establishing an inadequate number of control points, inaccuracies in primary control coordinates, physical disturbances to stakes and witness marks by heavy machinery, and careless referencing of key stations.',
        'Typical preventable field mistakes occur due to lack of foresight—placing control hubs directly in the path of excavation—confusing Cut and Fill notation, transposing elevations or chainage stations, failing to check building diagonals, performing calculations to more decimal places than field accuracy justifies, and skipping independent arithmetic checks.',
        'To prevent layout mismatches, surveyors work directly from verified design data packages: architectural floor plans, topographic contour & setting-out maps, typical highway cross-sections, longitudinal profiles (L-sections) with chainage-wise cross-sections, and integrated 3D CAD corridor models.',
      ],
      sketchKey: 'cut-fill-profile',
      sketchCaption: 'Figure 1.3 · Reading Longitudinal Profiles (L-Sections) & Cut/Fill Zones',
      photos: [
        {
          url: '/assets/chapter1/design_floor_plan.jpg',
          caption: 'Architectural 1st floor plan for grid layout',
          category: 'Design Data',
        },
        {
          url: '/assets/chapter1/design_topo_site_plan.jpg',
          caption: 'Topographic contour and infrastructure site setting-out plan',
          category: 'Design Data',
        },
        {
          url: '/assets/chapter1/design_highway_cross_section.jpg',
          caption: 'Typical highway pavement cross-section with lanes, shoulder & median',
          category: 'Design Data',
        },
        {
          url: '/assets/chapter1/design_longitudinal_profile.jpg',
          caption: 'L-Section and Cross-Section sheet (CH 0+000 to 0+100)',
          category: 'Design Data',
        },
      ],
      calloutTitle: 'Six Typical Field Mistakes to Eliminate',
      calloutPoints: [
        '1. Placing control hubs where construction traffic destroys them.',
        '2. Confusing Cut (-) and Fill (+) signage on batter boards and grade stakes.',
        '3. Misreading elevations, design grades, or chainage station numbers.',
        '4. Failing to measure both diagonals when squaring building foundations.',
        '5. Computing coordinates beyond realistic field measurement accuracy.',
        '6. Wasting effort through unchecked arithmetic or careless field book calculations.',
      ],
    },
  ],
};

export const COURSE_MODULES: ChapterModule[] = [
  CHAPTER_1_MODULE,
  {
    id: 'ch2',
    chapterNumber: 'Chapter 2',
    title: 'Major Equipments for Construction Survey',
    shortTitle: 'Survey Equipments & Lasers',
    hours: '3 Hrs',
    marksGroup: 'Chapters 1–3 · 16 Marks',
    status: 'upcoming',
    summary:
      'Covers levels, theodolites, total stations, GNSS/GPS receivers, rotating laser levels, and laser alignment tools for site layout.',
    slides: [],
    textbookSections: [],
  },
  {
    id: 'ch3',
    chapterNumber: 'Chapter 3',
    title: 'Survey Norms and Standards',
    shortTitle: 'Norms & Precision Standards',
    hours: '3 Hrs',
    marksGroup: 'Chapters 1–3 · 16 Marks',
    status: 'upcoming',
    summary:
      'Tolerance norms and precision classes for buildings, roads/bridges, water supply/sewerage, and transmission line towers.',
    slides: [],
    textbookSections: [],
  },
  {
    id: 'ch4',
    chapterNumber: 'Chapter 4',
    title: 'Control Survey for Construction Works',
    shortTitle: 'Surface & Underground Control',
    hours: '3 Hrs',
    marksGroup: 'Chapters 4, 6 · 16 Marks',
    status: 'upcoming',
    summary:
      'Horizontal and vertical control networks, underground control transfer, vertical alignment, and local project controls.',
    slides: [],
    textbookSections: [],
  },
  {
    id: 'ch5',
    chapterNumber: 'Chapter 5',
    title: 'Surveying for Building Construction',
    shortTitle: 'Building Layout & Foundations',
    hours: '7.5 Hrs',
    marksGroup: 'Chapter 5 · 16 Marks',
    status: 'upcoming',
    summary:
      'Understanding building structures, large-scale topo mapping, foundation setting out methods, batter boards, and accessories.',
    slides: [],
    textbookSections: [],
  },
  {
    id: 'ch6',
    chapterNumber: 'Chapter 6',
    title: 'Highways Construction',
    shortTitle: 'Highway Alignment & Control',
    hours: '7.5 Hrs',
    marksGroup: 'Chapters 4, 6 · 16 Marks',
    status: 'upcoming',
    summary:
      'Highway alignment, cross-drainage and road structures, horizontal/vertical control networks, centre-line control, and random control stations.',
    slides: [],
    textbookSections: [],
  },
  {
    id: 'ch7',
    chapterNumber: 'Chapter 7',
    title: 'Street Constructions, Railroads, Culverts and Bridges',
    shortTitle: 'Streets, Rail & Bridges',
    hours: '6 Hrs',
    marksGroup: 'Chapters 7, 9 · 16 Marks',
    status: 'upcoming',
    summary:
      'Setting out urban streets, railway turnouts and superelevation, box/pipe culverts, and bridge piers and abutments.',
    slides: [],
    textbookSections: [],
  },
  {
    id: 'ch8',
    chapterNumber: 'Chapter 8',
    title: 'Alignment and Setting Out of Sewers, Pipelines, Tunnels & Dams',
    shortTitle: 'Sewers, Tunnels & Dams',
    hours: '9 Hrs',
    marksGroup: 'Chapter 8 · 16 Marks',
    status: 'upcoming',
    summary:
      'Grade lasers for gravity sewers, pipeline alignments, underground tunnel breakthrough surveying, and dam deformation control.',
    slides: [],
    textbookSections: [],
  },
  {
    id: 'ch9',
    chapterNumber: 'Chapter 9',
    title: 'As Built Survey',
    shortTitle: 'As-Built Verification',
    hours: '3 Hrs',
    marksGroup: 'Chapters 7, 9 · 16 Marks',
    status: 'upcoming',
    summary:
      'Post-construction geometric verification, deviation reporting, and preparation of certified as-built drawings.',
    slides: [],
    textbookSections: [],
  },
];
