/** The five stages on /process, transcribed from the Process canvas. */

export interface Stage {
  n: string;
  id: string;
  title: string;
  duration: string;
  lede: string;
  body: string;
  happens: string[];
  receive: string[];
  /** Only stage four carries a photograph in the canvas. */
  image?: { id: string; placeholder: string };
}

export const STAGES: Stage[] = [
  {
    n: "01",
    id: "stage-1",
    title: "Consultation",
    duration: "1–2 weeks",
    lede: "We walk the block with you and talk honestly about what it will take to build there.",
    body: "Slope, access, easements, trees, orientation and the neighbours all shape what a home on your site costs. We'd rather raise those in week one than in month eight. You'll leave the first meeting knowing whether your brief and your budget agree with each other.",
    happens: [
      "Site walk with the builder",
      "Brief, wish list and non-negotiables",
      "Early feasibility and cost range",
    ],
    receive: [
      "Written scope of works",
      "Indicative budget range",
      "No fee, no obligation",
    ],
  },
  {
    n: "02",
    id: "stage-2",
    title: "Design",
    duration: "8–14 weeks",
    lede: "The home gets drawn, costed and priced while it can still be changed cheaply.",
    body: "Working with your designer or ours, we move from concept to a resolved plan, then run it past our trades for real pricing. Selections — cabinetry, tiling, tapware, flooring, external cladding — are locked into a schedule at this stage, so the contract price is a price rather than an estimate.",
    happens: [
      "Concept and floor plan development",
      "Selections appointments",
      "Trade pricing against real drawings",
    ],
    receive: [
      "Final plans and elevations",
      "Fixed selection schedule",
      "Fixed-price building contract",
    ],
  },
  {
    n: "03",
    id: "stage-3",
    title: "Planning",
    duration: "6–12 weeks",
    lede: "Approvals, engineering and the paperwork that keeps a site moving.",
    body: "We lodge and manage development and building approvals, commission soil tests and engineering, arrange insurances and set the construction program. Council timeframes are the one part of a build we can't compress, so we run this stage in parallel with everything else we can.",
    happens: [
      "Development and building approvals",
      "Soil classification and engineering",
      "Insurances, permits and site setup",
    ],
    receive: [
      "Approved documentation set",
      "Construction program with dates",
      "Payment schedule by stage",
    ],
  },
  {
    n: "04",
    id: "stage-4",
    title: "Build",
    duration: "9–14 months",
    lede: "Slab, frame, lock-up, fit-off — with the same trades on site throughout.",
    body: "You get a weekly written update with photographs, and the builder's mobile number. Site meetings happen at each major milestone. Anything that needs a decision comes to you with a recommendation and a price attached, not as a surprise on an invoice.",
    happens: [
      "Site works, footings and slab",
      "Frame, roof and lock-up",
      "Fit-out, fit-off and external works",
    ],
    receive: [
      "Weekly update with photographs",
      "Milestone site walkthroughs",
      "Independent inspections at each stage",
    ],
    image: { id: "pr-build", placeholder: "Frame or lock-up stage on site" },
  },
  {
    n: "05",
    id: "stage-5",
    title: "Handover",
    duration: "2–4 weeks",
    lede: "We hand over with the defect list closed, not open.",
    body: "You walk the finished home with us and mark anything you're not happy with. That work is completed before keys change hands. After you move in, a twelve-month maintenance period covers the settling and adjustments every new home needs.",
    happens: [
      "Pre-handover inspection with you",
      "Defects rectified before keys",
      "Walkthrough of systems and appliances",
    ],
    receive: [
      "Keys and certificate of occupancy",
      "Manuals, warranties and as-built set",
      "Statutory warranty + 12-month maintenance",
    ],
  },
];
