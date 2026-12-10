export type SuiteId = 'manufacturing' | 'supply-chain' | 'logistics' | 'retail';

export interface PartnerLogo {
  name: string;
  src: string;
}

export interface CredibilityMetric {
  value: string;
  label: string;
  group: 'Scientific Foundation' | 'Enterprise Impact';
}

export interface IndustrySuite {
  id: SuiteId;
  index: string;
  name: string;
  shortName: string;
  tagline: string;
  ownerQuestion: string;
  executiveSummary: string;
  decisionsSolved: string[];
  engines: string[];
  targetOutcomes: { metric: string; detail: string }[];
  integrations: string[];
  featuredCaseSlug: string;
}

export interface CaseStudy {
  slug: string;
  sector: 'Retail' | 'Manufacturing' | 'Logistics';
  suiteDomains: ('Manufacturing' | 'Supply Chain' | 'Logistics' | 'Retail')[];
  proofType: 'quantified' | 'scope';
  title: string;
  image: string;
  imageAlt: string;
  headlineStats: { value: string; label: string }[];
  summary: string;
  background: string;
  challenge: string[];
  solution: string[];
  impact: string[];
  stackIntegrations: string;
}

export interface Leader {
  index: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface ResourceArticle {
  slug: string;
  category: 'Articles' | 'Partnerships' | 'Media & Events';
  title: string;
  readTime: string;
  image: string;
  excerpt: string;
  body: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PARTNER_LOGOS: PartnerLogo[] = [
  { name: 'Adidas', src: '/assets/makkook/partner-adidas.webp' },
  { name: 'Vodafone', src: '/assets/makkook/partner-vodafone.webp' },
  { name: 'Meta', src: '/assets/makkook/partner-meta.webp' },
  { name: 'Promech', src: '/assets/makkook/partner-promech.webp' },
  { name: 'Simplex', src: '/assets/makkook/partner-simplex.webp' },
  { name: 'Clearpath', src: '/assets/makkook/partner-clearpath.webp' },
  { name: 'Engaz', src: '/assets/makkook/partner-engaz.webp' },
  { name: 'Fruitful Solutions', src: '/assets/makkook/partner-fruitful.webp' },
  { name: 'Enpro', src: '/assets/makkook/partner-enpro.webp' },
  { name: 'Practex', src: '/assets/makkook/partner-practex.webp' },
  { name: 'Eiqan', src: '/assets/makkook/partner-eiqan.webp' },
  { name: 'PlanSee', src: '/assets/makkook/partner-plansee.webp' },
  { name: 'IGIPS', src: '/assets/makkook/partner-igips.webp' },
  { name: 'MSC', src: '/assets/makkook/partner-msc.webp' },
  { name: 'Tamkeen Hub', src: '/assets/makkook/partner-tamkeen.webp' },
];

export const CREDIBILITY_METRICS: CredibilityMetric[] = [
  { value: '60+', label: 'Peer-Reviewed Papers', group: 'Scientific Foundation' },
  { value: '1', label: 'International Award', group: 'Scientific Foundation' },
  { value: '70+', label: 'AI Projects', group: 'Enterprise Impact' },
  { value: '17+', label: 'Industries', group: 'Enterprise Impact' },
  { value: '7+', label: 'Countries', group: 'Enterprise Impact' },
];

export const DIOS_INTEGRATIONS = [
  {
    system: 'ERP',
    examples: 'SAP, Oracle, Microsoft Dynamics, Odoo',
    role: 'Syncs sales orders, BOMs, purchasing, and inventory ledger constraints.',
  },
  {
    system: 'MES',
    examples: 'Plant floor execution & batch tracking',
    role: 'Captures line changeover windows, crew shifts, and real-time scrap rates.',
  },
  {
    system: 'CRM',
    examples: 'Salesforce, HubSpot, enterprise demand',
    role: 'Translates pipeline commitments and priority accounts into feasible schedules.',
  },
  {
    system: 'SCADA & WMS',
    examples: 'Telemetry, warehouse & fleet feeds',
    role: 'Triggers closed-loop replanning before bottlenecks cascade across sites.',
  },
];

export const DIOS_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Encode Your Enterprise',
    description:
      'DIOS connects to your ERP, MES, WMS, and SCADA, building a live structured model of your operation updated in real time.',
  },
  {
    step: '02',
    title: 'Define Your Decisions',
    description:
      'Your operations team configures objectives, constraints, and trade-offs. DIOS converts that into an executable optimization model automatically.',
  },
  {
    step: '03',
    title: 'Compute The Optimal Decision',
    description:
      'DIOS evaluates billions of permutations and returns the mathematically provable best answer. Not a recommendation—the optimal decision.',
  },
  {
    step: '04',
    title: 'Execute & Monitor',
    description:
      'The decision executes directly into your systems. DIOS monitors outcomes and re-optimizes continuously when floor or market reality changes.',
  },
  {
    step: '05',
    title: 'Decisions Compose Into Systems',
    description:
      'DIOS orchestrates the full chain—from demand forecast to planning, scheduling, workforce, and logistics—in one synchronized flow.',
  },
];

export interface DiosSyncStage {
  index: string;
  name: string;
  scope: string;
  upstreamInput: string;
  solverBalance: string;
  downstreamCommand: string;
  suiteLabel: string;
  suitePath: string;
}

export const DIOS_SYNC_CHAIN: DiosSyncStage[] = [
  {
    index: '01',
    name: 'Demand',
    scope: 'POS & Order Signals',
    upstreamInput: 'Live POS velocity, CRM pipeline commitments, and promo elasticity curves.',
    solverBalance: 'Separates true SKU demand from stockout distortion and bulk-buying noise.',
    downstreamCommand: 'Publishes constraint-weighted demand envelopes directly into planning.',
    suiteLabel: 'Retail Suite',
    suitePath: '/suites/retail',
  },
  {
    index: '02',
    name: 'Planning',
    scope: 'Multi-Horizon Capacity',
    upstreamInput: 'Demand envelopes, supplier MOQs, shelf-life limits, and depot stock.',
    solverBalance: 'Weighs working capital turns against service floors and expiry risk.',
    downstreamCommand: 'Locks feasible replenishment and campaign volumes across sites.',
    suiteLabel: 'Supply Chain Suite',
    suitePath: '/suites/supply-chain',
  },
  {
    index: '03',
    name: 'Scheduling',
    scope: 'Line & Batch Sequence',
    upstreamInput: 'Campaign volumes, shared furnace calendars, and live floor scrap logs.',
    solverBalance: 'Sequences batches to cut changeover hours while protecting OTIF windows.',
    downstreamCommand: 'Writes exact line run-lists and frozen execution windows into MES.',
    suiteLabel: 'Manufacturing Suite',
    suitePath: '/suites/manufacturing',
  },
  {
    index: '04',
    name: 'Workforce',
    scope: 'Shift & Skill Rosters',
    upstreamInput: 'Scheduled line run-lists, crew certifications, and hourly store footfall.',
    solverBalance: 'Matches certified teams to peak operational load without overtime spikes.',
    downstreamCommand: 'Dispatches skill-matched shift rosters and field schedules in real time.',
    suiteLabel: 'Manufacturing Suite',
    suitePath: '/suites/manufacturing',
  },
  {
    index: '05',
    name: 'Logistics',
    scope: 'Fleet & Dock Dispatch',
    upstreamInput: 'Batch release times, warehouse dock slots, and customer time windows.',
    solverBalance: 'Consolidates multi-stop routes and catches critical-path delay cascades.',
    downstreamCommand: 'Executes optimal fleet dispatch and triggers closed-loop replanning.',
    suiteLabel: 'Logistics Suite',
    suitePath: '/suites/logistics',
  },
];

export const DIOS_SPEED_PILLARS = [
  {
    index: '01',
    title: 'Pre-Modeled Operations',
    description:
      'DIOS is pre-built around the universal building blocks of enterprise operations: items, resources, workers, locations, time, demand, and cost.',
  },
  {
    index: '02',
    title: 'Industry-Ready Engines',
    description:
      'Every DIOS engine already encodes your industry’s operational logic. Your data and constraints are configuration, not custom development.',
  },
  {
    index: '03',
    title: 'Live in Weeks, Not Years',
    description:
      'Deploy above existing ERP, MES, or WMS infrastructure without rip-and-replace delays or hiring a dedicated data science team.',
  },
];

export const INDUSTRY_SUITES: IndustrySuite[] = [
  {
    id: 'manufacturing',
    index: '01',
    name: 'Manufacturing Suite',
    shortName: 'Manufacturing',
    tagline: 'Multi-Horizon Production & Asset Sequencing',
    ownerQuestion:
      'What should we produce, in what sequence, on which lines, with which crew, at what batch size, and when should we maintain?',
    executiveSummary:
      'Replaces static spreadsheet scheduling with solver-backed multi-horizon planning across furnaces, lines, shifts, and maintenance windows.',
    decisionsSolved: [
      'Quarterly, monthly, weekly, and daily capacity-feasible scheduling',
      'Changeover-aware sequencing across shared furnaces and lines',
      'Crew & shift allocation matched to product-line compatibility',
      'Closed-loop replanning when downtime or scrap hits the floor',
    ],
    engines: [
      'Demand & Capacity Scenario Engine',
      'Multi-Horizon Production Planning Optimizer',
      'Changeover-Aware Sequencing Engine',
      'Execution-Aware Replanning Engine',
    ],
    targetOutcomes: [
      { metric: 'Lower Changeovers', detail: 'Solver-optimized campaign sequencing on shared assets' },
      { metric: 'Higher OTIF', detail: 'Constraint-feasible delivery commitments across horizons' },
      { metric: 'Full Audit Trail', detail: 'Plan versioning, constraint overrides, and exception logs' },
    ],
    integrations: ['ERP & Order Management', 'MES & Production Logs', 'Furnace & Line Calendars'],
    featuredCaseSlug: 'multi-horizon-production-planning-for-high-complexity-glass-manufacturing',
  },
  {
    id: 'supply-chain',
    index: '02',
    name: 'Supply Chain Suite',
    shortName: 'Supply Chain',
    tagline: 'Network Inventory & Working Capital Balance',
    ownerQuestion:
      'How much inventory, at which locations, replenished by whom, shipped in what configuration, to balance service level against cost?',
    executiveSummary:
      'Aligns procurement, warehouse capacity, and multi-echelon replenishment to free trapped working capital without sacrificing shelf availability.',
    decisionsSolved: [
      'Multi-echelon safety stock and reorder allocation across depots',
      'Supplier MOQ, lead-time variance, and bulk discount trade-offs',
      'Shelf-life and perishability synchronization across distribution nodes',
      'Container & pallet load optimization against cold-chain limits',
    ],
    engines: [
      'Multi-Echelon Inventory Optimizer',
      'Supplier Allocation & Procurement Engine',
      'Perishability & Markdown Synchronization',
      'Scenario Stress-Testing Engine',
    ],
    targetOutcomes: [
      { metric: '-39% Cycle Time', detail: 'Faster inventory turns and liberated working capital' },
      { metric: '+4.4pp Availability', detail: 'Fewer stockouts on high-velocity SKUs' },
      { metric: '-70% Waste', detail: 'Synchronized replenishment aligned to shelf life' },
    ],
    integrations: ['ERP Inventory Ledger', 'WMS Pallet & Cold-Chain', 'Supplier Portals'],
    featuredCaseSlug: 'inventory-optimization-for-high-scale-hypermarket-retail',
  },
  {
    id: 'logistics',
    index: '03',
    name: 'Logistics Suite',
    shortName: 'Logistics',
    tagline: 'Deterministic Fleet Dispatch & Delay Prevention',
    ownerQuestion:
      'Which vehicles, which routes, which loads, which drivers, at what time, to minimize cost and maximize on-time delivery?',
    executiveSummary:
      'A GPS dot only tells you where your fleet is. DIOS Logistics synchronizes vehicles, drivers, depot capacity, and delivery windows into optimal dispatch.',
    decisionsSolved: [
      'Dynamic vehicle routing with strict customer time-window constraints',
      'Load consolidation and multi-stop sequence optimization',
      'Early critical-path delay prediction across interdependent tasks',
      'Proactive mitigation dispatch before inbound delays cascade',
    ],
    engines: [
      'Fleet Dispatch & Route Optimizer',
      'Project & Shipment Delay Prediction Engine',
      'Depot Capacity Synchronization Engine',
      'Driver & Shift Compliance Scheduler',
    ],
    targetOutcomes: [
      { metric: '~25% Fewer Delays', detail: 'Early warning on critical-path bottlenecks' },
      { metric: '~30% Higher OTIF', detail: 'On-time delivery across multi-site schedules' },
      { metric: '~20% Utilization', detail: 'Higher fleet, crew, and equipment productivity' },
    ],
    integrations: ['TMS & Fleet Telematics', 'WMS Dock Scheduling', 'Project & ERP Timelines'],
    featuredCaseSlug: 'predicting-delays-before-they-disrupt-operations',
  },
  {
    id: 'retail',
    index: '04',
    name: 'Retail Suite',
    shortName: 'Retail',
    tagline: 'Store-Level Margin, Labor & Shelf Synchronization',
    ownerQuestion:
      'How many staff per shift, what to order, what to mark down, which promotions to run, across every store, every day?',
    executiveSummary:
      'Synchronizes high-frequency POS demand with store labor, replenishment, and pricing execution—turning volatile footfall into measurable gross margin.',
    decisionsSolved: [
      'Automated daily SKU replenishment across thousands of active SKUs',
      'Store-level shift staffing aligned to hourly footfall curves',
      'Dynamic markdown and promotional margin optimization',
      'Eliminating conflict between bulk-buying targets and store buffers',
    ],
    engines: [
      'SKU-Store Replenishment Optimizer',
      'Dynamic Pricing & Markdown Engine',
      'Store Workforce Shift Scheduler',
      'Promo & Margin Trade-off Engine',
    ],
    targetOutcomes: [
      { metric: '+5.3pp Margin', detail: 'Expanded gross margin in high-scale hypermarkets' },
      { metric: '+45% Cash Flow', detail: 'Higher monthly liquid capital from faster turns' },
      { metric: '2.47M+ Decisions', detail: 'Automated constraint-feasible SKU executions' },
    ],
    integrations: ['POS Real-Time Feeds', 'ERP & Purchasing', 'Store Workforce Systems'],
    featuredCaseSlug: 'inventory-optimization-for-high-scale-hypermarket-retail',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'inventory-optimization-for-high-scale-hypermarket-retail',
    sector: 'Retail',
    suiteDomains: ['Retail', 'Supply Chain', 'Logistics'],
    proofType: 'quantified',
    title: 'Inventory Optimization for High-Scale Hypermarket Retail',
    image: '/src/assets/images/case_retail_supply_1796857254316.jpg',
    imageAlt: 'High-scale automated hypermarket distribution hub and pallet lanes at twilight',
    headlineStats: [
      { value: '$7.7M', label: '4-Month Impact' },
      { value: '+5.3pp', label: 'Gross Margin Lift' },
      { value: '-39%', label: 'Inventory Cycle' },
    ],
    summary:
      'A 60-store hypermarket network (35.5B EGP annual revenue, 17,500 active SKUs) deployed Makkook DIOS Retail Suite over a 4-month live test, executing 2.47M automated SKU decisions.',
    background:
      'The client is a prominent hypermarket retail network managing 60 full-format stores with an annual revenue baseline of 35.5B EGP. Facing the computational complexity of 17,500 active SKUs across high-velocity and perishable categories, the organization deployed DIOS Retail Suite for a 4-month live evaluation under real operational pressure.',
    challenge: [
      'KPI Friction: Procurement over-purchased to hit bulk discount targets while store managers over-stocked safety buffers.',
      'Capital Stagnation: Manual planning created a 36-day inventory cycle, locking up operational cash flow.',
      'Perishable Waste: Static allocation formulas generated a $4.2M/year baseline waste and shrink cost.',
      'Passive Tech Stack: Legacy ERP and BI dashboards reported stockouts post-mortem instead of preventing margin erosion.',
    ],
    solution: [
      'Optimization-Native Engine: Calculated global multi-objective trade-offs across purchasing, logistics, and store operations simultaneously.',
      'Constraint Modeling: Compiled physical warehouse pallet limits, cold-chain rules, supplier MOQs, and shelf-life timelines.',
      'Automated Execution: Processed and executed 2.47 million constraint-feasible SKU decisions over the 4-month deployment.',
    ],
    impact: [
      '$7.7M USD total validated optimization impact over 4 months ($4.2M availability lift, $1.9M working capital liberated, $1.0M shrink saved, $600K supply chain & fleet efficiency).',
      'Shelf availability rose +4.4 percentage points (93.4% to 97.8%).',
      'Inventory cycle compressed -39% (36 days down to 22 days), lifting annual turnover from ~10x to ~17x.',
      'Gross margin expanded +5.3 percentage points (18.5% to 23.8%) and net monthly cash flow rose +45% ($2.74M to $3.96M/month).',
    ],
    stackIntegrations:
      'Bidirectional integration above existing ERP, Warehouse Management Systems (WMS), and Point-of-Sale (POS) networks with Structured Decision Configuration for the client operations team.',
  },
  {
    slug: 'multi-horizon-production-planning-for-high-complexity-glass-manufacturing',
    sector: 'Manufacturing',
    suiteDomains: ['Manufacturing'],
    proofType: 'scope',
    title: 'Multi-Horizon Production Planning for High-Complexity Glass Manufacturing',
    image: '/src/assets/images/case_glass_manufacturing_1796857255253.jpg',
    imageAlt: 'Automated continuous glass manufacturing annealing line with molten glass ribbon',
    headlineStats: [
      { value: '4 Engines', label: 'Planning Cockpit' },
      { value: '4 Horizons', label: 'Multi-Horizon Sync' },
      { value: 'On-Prem', label: 'OT Security Ready' },
    ],
    summary:
      'A continuous glass manufacturer running shared furnaces and downstream lines replaced manual spreadsheet firefighting with a 4-engine DIOS Planning Cockpit.',
    background:
      'A large glass manufacturer running continuous production across multiple shared furnaces and downstream lines needed to balance demand, capacity constraints, product-line compatibility, and changeover sequences across quarterly, monthly, weekly, and daily horizons simultaneously.',
    challenge: [
      'No structured translation of sales demand into capacity-feasible multi-horizon schedules.',
      'Manual changeover sequencing causing avoidable furnace and line downtime losses.',
      'Inability to fold live floor signals—downtime, scrap, and actual output—into daily replanning.',
      'Zero visibility into constraint trade-offs, scenario comparisons, or plan audit history.',
    ],
    solution: [
      'Deployed an integrated Production Planning Optimization Platform unifying four specialized engines inside a single Planning Cockpit.',
      'Included Demand & Capacity Scenario Engine, Multi-Horizon Production Planning Optimizer, Changeover-Aware Sequencing Engine, and Execution-Aware Replanning Engine.',
      'Equipped planners with an interactive Gantt schedule, constraint explanations, exception alerts, and full plan versioning.',
    ],
    impact: [
      'Reduced changeover hours through solver-optimized sequencing across shared furnaces and lines.',
      'Improved OTIF delivery rate through constraint-aware multi-horizon planning.',
      'Increased schedule stability via frozen execution windows and closed-loop floor feedback.',
      'Eliminated reactive spreadsheet firefighting while establishing full decision auditability.',
    ],
    stackIntegrations:
      'Constraint Optimization (MILP/CP-SAT) deployed as containerized microservices on-premise for OT security compliance, integrated with ERP, Order Management, WIP, downtime/scrap logs, and furnace calendars.',
  },
  {
    slug: 'predicting-delays-before-they-disrupt-operations',
    sector: 'Logistics',
    suiteDomains: ['Logistics', 'Supply Chain', 'Manufacturing'],
    proofType: 'quantified',
    title: 'Predicting Delays Before They Disrupt Operations',
    image: '/src/assets/images/case_logistics_dispatch_1796857255093.jpg',
    imageAlt: 'Multi-bay freight terminal and synchronized commercial fleet loading docks at twilight',
    headlineStats: [
      { value: '~25%', label: 'Delays Reduced' },
      { value: '~30%', label: 'On-Time Delivery' },
      { value: '~20%', label: 'Resource Lift' },
    ],
    summary:
      'A multi-site industrial and logistics operation deployed the DIOS Project Delay Prediction Engine to catch critical-path bottlenecks before schedules slipped.',
    background:
      'A multi-site industrial and logistics operation managing interdependent production runs, material movement, warehouses, and suppliers relied on static schedules and manual progress reporting, leaving teams blind to emerging delays.',
    challenge: [
      'Recurring delays triggered by material shortages and late inbound shipments.',
      'Production and warehouse bottlenecks with limited real-time task dependency visibility.',
      'Reactive rescheduling only after missed deadlines caused cascading cost overruns and idle resources.',
    ],
    solution: [
      'Deployed the Project Delay Prediction Engine across production and logistics timelines.',
      'Analyzed task dependencies, labor/equipment/material availability, historical throughput, and real-time operational signals.',
      'Flagged at-risk activities and critical-path threats early so operations teams could mitigate proactively.',
    ],
    impact: [
      'Project delays reduced by ~25% across multi-site interdependent workflows.',
      'On-time project delivery improved by ~30%.',
      'Cost overruns cut by ~15% while resource utilization improved by ~20%.',
    ],
    stackIntegrations:
      'Decision Intelligence & Process Intelligence integrated via secure cloud or hybrid APIs with project management tools, ERP, WMS, and operational dashboards.',
  },
  {
    slug: 'cutting-energy-costs-through-intelligent-load-optimization',
    sector: 'Manufacturing',
    suiteDomains: ['Manufacturing'],
    proofType: 'scope',
    title: 'Cutting Energy Costs Through Intelligent Load Optimization',
    image: '/assets/makkook/fff68b91e7f74aa8ab376457b27b1554.webp',
    imageAlt: 'Industrial facility power load balancing and energy optimization system',
    headlineStats: [
      { value: 'Peak Shaving', label: 'Tariff Savings' },
      { value: 'Zone Control', label: 'Occupancy Sync' },
      { value: 'Real-Time', label: 'SCADA Telemetry' },
    ],
    summary:
      'An industrial and commercial multi-building operator eliminated peak-load tariff penalties by aligning equipment and HVAC loads with live production activity.',
    background:
      'A large commercial facility and industrial operation with fluctuating occupancy and production loads across HVAC, machinery, and lighting relied on static schedules and post-mortem utility bills.',
    challenge: [
      'High energy bills driven by avoidable peak-load demand penalties.',
      'Equipment and HVAC running at full load during low-occupancy or idle line windows.',
      'No real-time correlation between utility draw, production schedules, and facility occupancy.',
    ],
    solution: [
      'Deployed the DIOS Energy Optimization Engine ingesting real-time SCADA meter feeds, production schedules, and thermal profiles.',
      'Automated optimal load-shifting and equipment staging rules without disrupting production throughput.',
    ],
    impact: [
      'Reduced peak-demand utility penalties across multi-zone industrial facilities.',
      'Eliminated idle energy waste during off-shift and low-utilization intervals.',
      'Established continuous energy intensity visibility aligned with sustainability targets.',
    ],
    stackIntegrations:
      'SCADA / BMS telemetry, production shift calendars, smart sub-meters, and facility control systems.',
  },
  {
    slug: 'from-static-prices-to-continuous-price-optimization',
    sector: 'Retail',
    suiteDomains: ['Retail', 'Supply Chain'],
    proofType: 'scope',
    title: 'From Static Prices to Continuous Price Optimization',
    image: '/assets/makkook/ffeb97e19fb14cf29ff7884d69733006.webp',
    imageAlt: 'Dynamic retail pricing and margin elasticity engine visualization',
    headlineStats: [
      { value: 'Live Elasticity', label: 'Live Price Curves' },
      { value: 'Margin Guard', label: 'Smart Markdowns' },
      { value: 'Zero Manual', label: 'Auto Rule Engine' },
    ],
    summary:
      'A multi-channel retail and e-commerce operator replaced manual spreadsheet price updates with continuous, inventory-aware price optimization.',
    background:
      'A retail and e-commerce business operating across online channels and physical stores faced pricing influenced by seasonality, promotions, stock aging, and marketplace competition.',
    challenge: [
      'Static pricing failed to reflect real-time demand shifts across channels.',
      'Margin erosion triggered by reactive competitor price-matching.',
      'Overstock on slow-moving SKUs paired with missed margin on high-demand items.',
    ],
    solution: [
      'Deployed the DIOS Dynamic Pricing Engine analyzing historical demand, stock aging, inventory buffers, and competitive signals.',
      'Computed profit-maximizing price and markdown adjustments under strict brand and margin guardrails.',
    ],
    impact: [
      'Eliminated manual pricing updates across thousands of active SKUs.',
      'Protected gross margins while accelerating clearance on aging stock.',
      'Delivered measurable promotional ROI visibility across online and store channels.',
    ],
    stackIntegrations:
      'ERP pricing tables, e-commerce storefronts, POS systems, and competitive market data feeds.',
  },
  {
    slug: 'aligning-workforce-capacity-with-real-operational-demand',
    sector: 'Logistics',
    suiteDomains: ['Logistics'],
    proofType: 'scope',
    title: 'Aligning Workforce Capacity with Real Operational Demand',
    image: '/assets/makkook/121a5248793a4ce596810232c92daa36.webp',
    imageAlt: 'Multi-site technician and shift workforce scheduling optimization',
    headlineStats: [
      { value: 'Skill-Matched', label: 'Crew & Shift Fit' },
      { value: 'Lower Overtime', label: 'Aligned Rosters' },
      { value: 'Faster SLA', label: 'Geo Dispatch Sync' },
    ],
    summary:
      'A multi-site field service and logistics operator replaced fixed supervisor rosters with dynamic skill-, proximity-, and demand-aware scheduling.',
    background:
      'A service-intensive operation managing rotating shifts and mobile technicians across distributed sites relied on manual spreadsheets and supervisor guesswork to assign daily workloads.',
    challenge: [
      'Overstaffing during quiet intervals paired with understaffing and overtime spikes during peaks.',
      'Slow response times on urgent field requests due to suboptimal technician routing.',
      'Uneven workload distribution across zones and skill tiers.',
    ],
    solution: [
      'Deployed the DIOS Workforce & Technician Scheduling Engine combining forecasted demand, skills, shift rules, and travel proximity.',
      'Generated optimal daily rosters and dynamic dispatch updates as urgent tickets arrived.',
    ],
    impact: [
      'Cut reactive overtime costs while smoothing workload balance across mobile teams.',
      'Improved urgent service SLA adherence through proximity-aware dispatch.',
      'Freed operations supervisors from hours of daily manual roster adjustments.',
    ],
    stackIntegrations:
      'Field Service Management (FSM), HR/shift rosters, GPS dispatch, and SLA ticketing systems.',
  },
  {
    slug: 'identifying-churn-risk-before-customers-leave',
    sector: 'Retail',
    suiteDomains: ['Retail'],
    proofType: 'scope',
    title: 'Identifying Churn Risk Before Customers Leave',
    image: '/assets/makkook/be98c26883ac4d87aa093d0fd446f549.webp',
    imageAlt: 'Customer retention telemetry and predictive churn risk detection',
    headlineStats: [
      { value: 'Early Warning', label: 'Pre-Churn Detection' },
      { value: 'CRM Synced', label: 'Retention Triggers' },
      { value: 'Higher LTV', label: 'Protected Revenue' },
    ],
    summary:
      'Enterprise retail and subscription operators shifted from reactive win-back campaigns to real-time churn risk scoring and proactive account intervention.',
    background:
      'High-volume B2C and B2B retail operations often spot customer attrition only after purchase frequency collapses, making retention campaigns costly and low-yield.',
    challenge: [
      'Fragmented purchase, support ticket, and engagement signals across disconnected databases.',
      'Generic retention discounts eroding margins on customers who would have stayed anyway.',
      'No early warning loop alerting account or CRM teams ahead of drop-off.',
    ],
    solution: [
      'Deployed DIOS Churn Risk & Retention Decision Engine to unify transaction cadence, basket shifts, and support signals.',
      'Prioritized high-LTV accounts showing early behavioral drift and matched optimal retention actions.',
    ],
    impact: [
      'Enabled proactive retention outreach weeks before measurable revenue attrition.',
      'Focused promotional spend strictly on high-impact at-risk segments instead of blanket discounting.',
      'Closed the feedback loop between store/digital behavior and CRM execution.',
    ],
    stackIntegrations:
      'CRM, POS transaction history, e-commerce telemetry, and automated marketing execution pipelines.',
  },
  {
    slug: 'transforming-customer-feedback-into-operational-intelligence',
    sector: 'Retail',
    suiteDomains: ['Retail', 'Logistics'],
    proofType: 'scope',
    title: 'Transforming Customer Feedback into Operational Intelligence',
    image: '/assets/makkook/9b20547c779c4c2792a79058f131e4cd.webp',
    imageAlt: 'Unstructured customer feedback translated into operational root-cause intelligence',
    headlineStats: [
      { value: 'Omnichannel', label: 'Reviews & Tickets' },
      { value: 'Root-Cause', label: 'Auto Issue Routing' },
      { value: 'Lower Returns', label: 'Resolution Loop' },
    ],
    summary:
      'A multi-channel retail and service operation turned unstructured reviews, return reasons, and support tickets into structured operational fixes.',
    background:
      'Customer interactions across e-commerce platforms, delivery operations, emails, chat, and call-center tickets relied on manual CRM tagging, hiding systemic fulfillment and quality issues.',
    challenge: [
      'High volumes of unstructured Arabic and English feedback across disconnected support channels.',
      'Slow identification of recurring delivery delays, packaging defects, and SKU quality problems.',
      'Manual ticket classification causing inconsistent routing and elevated repeat complaint rates.',
    ],
    solution: [
      'Deployed the DIOS NLP Operational Insights Engine across reviews, return logs, and support tickets.',
      'Mapped unstructured complaints directly to warehouse, courier, and product SKUs for root-cause action.',
    ],
    impact: [
      'Accelerated detection of recurring fulfillment and product defects before return rates spiked.',
      'Reduced manual support triage overhead and shortened time-to-resolution.',
      'Connected frontline customer voice directly to warehouse and supplier quality owners.',
    ],
    stackIntegrations:
      'CRM ticketing systems, e-commerce review feeds, call-center transcripts, and operations BI.',
  },
];

export const LEADERSHIP_TEAM: Leader[] = [
  {
    index: '01',
    name: 'Eng. Mahmoud Hegab',
    role: 'Co-Founder & CEO',
    image: '/assets/makkook/b0dd4e085eb746af9671ffe851080864.webp',
    bio: 'Strategic business architect with 25 years of experience across 20+ industries and 2 successful exits from 2002 to 2016. Former Business Unit Head (EGID/EGX).',
  },
  {
    index: '02',
    name: 'Mr. Mohamed Tobar',
    role: 'Co-Founder & COO',
    image: '/assets/makkook/f880d1a72a9a4b71b72d7502130db38b.webp',
    bio: 'Product growth strategist with 15+ years scaling SaaS, EdTech, and enterprise technology. Led product-market fit and enterprise product delivery.',
  },
  {
    index: '03',
    name: 'Dr. Ayman El-Kilany',
    role: 'Chief AI Officer (CAIO)',
    image: '/assets/makkook/d2957d1a95f3483abfe0e255194bbedd.webp',
    bio: '20+ years in deep learning, data mining, and intelligent systems. Assistant Professor at Cairo University & EUI with 16 peer-reviewed AI scientific publications.',
  },
  {
    index: '04',
    name: 'Prof. Ali Khater',
    role: 'Chief Optimization Officer',
    image: '/assets/makkook/80e26c2cd9a74f4ebbbbeb6c67c6fb89.webp',
    bio: '30+ years in Optimization Algorithms & Operations Research. Professor at MSA & Cairo University with 35 OR scientific papers, leading core optimization solvers.',
  },
];

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    slug: 'shark-tank-egypt-not-just-another-ai-tool',
    category: 'Media & Events',
    title: '“Is it just another AI tool?” What we told the Sharks on Shark Tank Egypt',
    readTime: '4 min read',
    image: '/assets/makkook/159386edcbd041a090a1538d30abba82.webp',
    excerpt:
      'Why generative chatbots and passive BI dashboards fail on factory floors—and how mathematical decision intelligence commands real operational margin.',
    body: [
      'When business owners hear “AI” today, most picture a chatbot summarizing PDFs or a dashboard visualizing yesterday’s mistakes. On Shark Tank Egypt, we addressed that skepticism head-on.',
      'Industrial operations do not suffer from a lack of charts—they suffer from combinatorial complexity. When you have 17,500 SKUs across 60 stores, or shared glass furnaces feeding multiple lines under strict delivery deadlines, human intuition and spreadsheets hit a mathematical wall.',
      'Makkook DIOS is not a wrapper around an LLM. It is an optimization-native Decision Intelligence Operating System grounded in Operations Research and constraint solvers—built so your existing operations team executes the provably optimal decision in real time.',
    ],
  },
  {
    slug: '6-5-million-decisions-fb-production-planning',
    category: 'Articles',
    title: '6.5 Million Decisions: Inside One Hour of F&B Production Planning',
    readTime: '4 min read',
    image: '/assets/makkook/eb6afc2268a44885a40322eb5951d55f.webp',
    excerpt:
      'Breaking down the hidden combinatorial explosion inside daily food & beverage batching, shelf-life constraints, and line changeover sequences.',
    body: [
      'Inside a mid-to-large food and beverage plant, a single shift schedule balances ingredient expiry windows, allergen washdowns, packaging line compatibility, crew skills, and distributor cutoff times.',
      'Even a modest product catalog produces millions of interacting variable combinations every hour. Planners relying on static spreadsheets are forced to settle for the first "feasible" plan rather than the optimal one—quietly bleeding margin through avoidable changeovers and overtime.',
      'By encoding these physical constraints once inside DIOS Manufacturing Suite, operations teams evaluate millions of permutations in seconds and lock in schedules that maximize throughput and OTIF reliability.',
    ],
  },
  {
    slug: 'why-forecast-accuracy-isnt-your-real-problem',
    category: 'Articles',
    title: 'Why Forecast Accuracy Isn’t Your Real Problem',
    readTime: '6 min read',
    image: '/assets/makkook/35012c0b89844620bc881972388215fb.webp',
    excerpt:
      'Chasing another 2% in demand forecast accuracy rarely moves P&L if your downstream replenishment, routing, and scheduling decisions remain manual.',
    body: [
      'Companies routinely invest six figures trying to squeeze a 2% gain out of demand forecasting—only to hand those numbers to planners who still allocate stock and trucks using static rules of thumb.',
      'A better prediction does not tell you which supplier MOQ trade-off minimizes working capital, or which campaign sequence minimizes furnace changeover losses when an urgent order arrives.',
      'Real financial impact—like the $7.7M 4-month yield validated in hypermarket retail—comes when predictive signals feed directly into a mathematical optimization engine that decides and executes the optimal action across inventory, logistics, and floor capacity simultaneously.',
    ],
  },
  {
    slug: 'makkook-simplex-cnc-strategic-partnership',
    category: 'Partnerships',
    title:
      'The Intelligence x Manufacturing Revolution: Makkook AI and Simplex Forge Strategic Partnership',
    readTime: '1 min read',
    image: '/assets/makkook/56ecfc83d808485ebd57ed22878a45e1.webp',
    excerpt:
      'Makkook AI and Simplex CNC launch a strategic partnership to bring real-time Operational AI directly to regional CNC manufacturing.',
    body: [
      'CAIRO, EGYPT — Makkook AI and Simplex CNC have launched a strategic partnership to bring deterministic Decision Intelligence into Egyptian and regional CNC manufacturing.',
      'For too long, regional manufacturers have been caught between rising production demands and fragmented manual scheduling. Embedding DIOS optimization directly alongside industrial CNC hardware empowers plant owners to slash idle machine hours and improve delivery reliability.',
    ],
  },
  {
    slug: 'manutech-alliance-declaration',
    category: 'Partnerships',
    title:
      'The ManuTech Declaration: Makkook AI, Promech Group, and Fruitful Solutions Reclaiming Industrial Sovereignty',
    readTime: '1 min read',
    image: '/assets/makkook/b34a0135d2e349a092a128381e7efefd.webp',
    excerpt:
      'Hosted by ITIDA EME at the Imhotep Innovation & Development Center, the ManuTech Alliance unites industrial engineering, ERP execution, and Decision Intelligence.',
    body: [
      'CAIRO, EGYPT — Hosted by ITIDA EME at the Imhotep Innovation and Development Center, Makkook AI joined forces with Promech Group and Fruitful Solutions to launch the ManuTech Alliance.',
      'As global supply chains face unprecedented volatility, Middle Eastern manufacturers gain a localized, full-stack alternative to legacy international vendors—combining hardware engineering, enterprise systems integration, and Makkook’s DIOS optimization engine.',
    ],
  },
];

export const EXECUTIVE_FAQS: FaqItem[] = [
  {
    question: 'How fast can we expect to see measurable ROI after deployment?',
    answer:
      'Because DIOS engines already encode industrial building blocks, deployments go live in weeks rather than years. In our 60-store hypermarket retail deployment, DIOS delivered $7.7M USD in validated optimization impact within a 4-month live period.',
  },
  {
    question: 'How is DIOS different from traditional BI dashboards or generative AI chatbots?',
    answer:
      'BI dashboards explain what went wrong yesterday; generative AI summarizes text. DIOS uses mathematical optimization solvers (MILP, CP-SAT, heuristics) to compute and execute the single provably best operational decision across millions of constraints.',
  },
  {
    question: 'Does Decision Intelligence replace human operators or middle management?',
    answer:
      'Never. DIOS empowers your existing operations team—not an external lab of data scientists—with Structured Decision Configuration so leaders set business guardrails, evaluate trade-offs, and stay in command.',
  },
  {
    question: 'Do we need to replace our current ERP, WMS, or legacy systems to use DIOS?',
    answer:
      'No. DIOS sits cleanly above your existing ERP (SAP, Oracle, Microsoft Dynamics, Odoo), MES, WMS, CRM, and SCADA layers via bidirectional APIs. Zero rip-and-replace is required.',
  },
  {
    question: 'Where does DIOS run — cloud or on-premise?',
    answer:
      'Both. DIOS deploys in secure cloud, hybrid, or strictly on-premise containerized environments to satisfy industrial Operational Technology (OT) security policies.',
  },
  {
    question: 'How do we start working with Makkook?',
    answer:
      'Start with a 30-minute Discovery Assessment. Our engineering leads review your current operational bottlenecks, verify data readiness in your existing ERP/MES/WMS, and scope a focused live pilot.',
  },
];

export const WEBINAR_DETAILS = {
  episode: 'Episode 1 · FMCG Operations',
  title: 'The Hidden Cost in Manufacturing & Supply Chain',
  subtitle:
    'A lot of what an FMCG operation loses never shows up as a line item. It hides in decisions made too late, in silos, one at a time, and not optimal: what to produce, what to stock, what to ship.',
  dateLabel: 'Saturday, December 12 · 8:00 PM Cairo (GMT+2)',
  formatLabel: 'Live Executive Briefing on Zoom',
  host: LEADERSHIP_TEAM[0],
  whyAttend:
    'Planning is done in pieces—production on its own, inventory on its own, distribution on its own. When reality changes, the plan is rebuilt by hand after the moment to act has passed. This session names that hidden cost and shows what changes when every constraint is weighed together in one decision.',
  agenda: [
    '01. What the hidden cost actually is — decisions arriving late and sequentially instead of together',
    '02. Why better demand forecasts alone do not fix margin leakage',
    '03. Where silent losses hide across FMCG manufacturing & replenishment',
    '04. Resolving procurement vs. warehouse vs. floor KPI conflicts',
    '05. Live walkthrough: unified production, inventory, and dispatch optimization',
    '06. Deploying above your current ERP without disrupting daily operations',
    '07. Executive Q&A with Eng. Mahmoud Hegab',
  ],
};
