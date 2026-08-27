/**
 * The journal, transcribed from the Journal canvas. Block types map straight
 * to the article renderer: p paragraph, h heading, q pull quote, l bullet list.
 */

export type BlockType = "p" | "h" | "q" | "l";

export interface Block {
  t: BlockType;
  text?: string;
  items?: string[];
}

export interface Post {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  /** Placeholder copy for the card and article images. */
  slotHint: string;
  excerpt: string;
  blocks: Block[];
}

export const POSTS: Post[] = [
  {
    slug: "what-a-block-costs-you-before-you-build",
    title: "What a block costs you before you build on it",
    category: "Cost",
    date: "August 2026",
    readTime: "6 min read",
    author: "By [Name], Director",
    slotHint: "Sloping suburban block before works",
    excerpt: "Two blocks on the same street can differ by eighty thousand dollars in site costs before a single wall goes up. Here is where that money goes.",
    blocks: [
      {
        t: "p",
        text: "Buyers usually compare land on price per square metre and position. Builders compare it on what it takes to get a level, dry, serviced platform to build on. Those two views can be a long way apart, and the gap only shows up once someone digs."
      },
      {
        t: "h",
        text: "Slope is the biggest single variable"
      },
      {
        t: "p",
        text: "A fall of half a metre across a building envelope is ordinary and absorbed in the footing design. A fall of two metres means retaining, engineered footings, more excavation and more spoil to cart away. On steeper Hills blocks we have seen site costs run past a hundred thousand dollars before the slab is poured."
      },
      {
        t: "p",
        text: "The practical test is not how steep the block looks from the road. It is how much of the fall sits inside the footprint of the house you actually want to build."
      },
      {
        t: "q",
        text: "The cheapest way to fix a difficult site is to design for it, not to flatten it."
      },
      {
        t: "h",
        text: "Soil classification changes the footing system"
      },
      {
        t: "p",
        text: "Much of Adelaide sits on reactive clay. A site classified H1 or H2 needs a stiffer raft or piers, and the difference between a slightly reactive site and a highly reactive one can be twenty to forty thousand dollars in concrete and steel. A soil test costs a few hundred dollars and is worth commissioning before you sign a land contract, not after."
      },
      {
        t: "h",
        text: "Access decides how efficiently trades work"
      },
      {
        t: "p",
        text: "A narrow frontage with no side access means everything is craned or carried. Concrete pumps, scaffolding, truss deliveries and waste removal all cost more, and each trade takes longer on site. On tight infill blocks we budget a premium on almost every trade for this reason."
      },
      {
        t: "l",
        items: [
          "Existing trees with significant root zones or council protection",
          "Services in the wrong place — stormwater, sewer junctions, power poles",
          "Demolition and asbestos removal on older established sites",
          "Heritage or character overlays that constrain form and materials"
        ]
      },
      {
        t: "h",
        text: "What to do about it"
      },
      {
        t: "p",
        text: "Before you commit to land, get a builder to walk it with you. An hour on site with someone who has built nearby will tell you more than any desktop report. We do this at no cost, including on blocks we have not been engaged to build on, because a client who buys the wrong land is a project that goes badly for everyone."
      }
    ]
  },
  {
    slug: "fixed-price-contracts-what-fixed-means",
    title: "Fixed price contracts, and what \"fixed\" actually means",
    category: "Contracts",
    date: "July 2026",
    readTime: "5 min read",
    author: "By [Name], Director",
    slotHint: "Contract documents and drawing set on a table",
    excerpt: "Most contract blowouts are not dishonesty. They are provisional sums that were never resolved before the contract was signed.",
    blocks: [
      {
        t: "p",
        text: "A fixed price contract fixes the price of the work described in the documents attached to it. That last clause does the heavy lifting. If the documents are thin, the price is a guess wearing a suit."
      },
      {
        t: "h",
        text: "Provisional sums and prime cost items"
      },
      {
        t: "p",
        text: "A provisional sum is an allowance for work that has not been fully scoped — site works, for example, before a soil test. A prime cost item is an allowance for a product not yet selected, like tapware or an oven. Both are legitimate tools. Both become a problem when a contract is loaded with them to make the headline number look competitive."
      },
      {
        t: "q",
        text: "Count the provisional sums in a quote. That number tells you how much of the price is still unknown."
      },
      {
        t: "h",
        text: "Variations"
      },
      {
        t: "p",
        text: "Variations are inevitable on renovations and rare on well-documented new builds. What matters is process: a written variation, signed before the work happens, showing both the cost and the effect on the program. If a builder is issuing variations verbally and invoicing later, that is the warning sign, not the variation itself."
      },
      {
        t: "h",
        text: "Questions worth asking before you sign"
      },
      {
        t: "l",
        items: [
          "How many provisional sums are in this contract, and what are they for?",
          "Has a soil test been done, and is the footing design priced or allowed?",
          "What is the process and turnaround for a variation?",
          "What happens to the price if approvals take longer than programmed?"
        ]
      },
      {
        t: "p",
        text: "A builder who answers those clearly is telling you how they run a job. That is more useful than the bottom line on page one."
      }
    ]
  },
  {
    slug: "knock-down-rebuild-or-renovate",
    title: "Knock-down rebuild or renovate: how we help clients decide",
    category: "Planning",
    date: "June 2026",
    readTime: "7 min read",
    author: "By [Name], Director",
    slotHint: "Established home before demolition",
    excerpt: "The answer is rarely about the house. It is about how much of it you would keep if the decision were free.",
    blocks: [
      {
        t: "p",
        text: "Clients usually arrive with a preference and want it confirmed. We try to slow that down for one meeting, because the cost difference between the two paths is smaller than most people assume, and the outcomes are very different."
      },
      {
        t: "h",
        text: "Renovation makes sense when the bones are good"
      },
      {
        t: "p",
        text: "A solid double brick home with rooms of a workable size, in a character street, is worth keeping. Renovation lets you retain a facade that could not be rebuilt today, and works well when the new work can be added rather than threaded through the existing structure."
      },
      {
        t: "h",
        text: "Rebuilding makes sense when you would change everything anyway"
      },
      {
        t: "p",
        text: "If the plan involves reworking the roof, the floor level, the wet areas and the orientation, the existing house is a constraint you are paying to work around. Every trade works slower inside an existing building, and every opened wall is a chance to find something unbudgeted."
      },
      {
        t: "q",
        text: "Renovating half a house often costs more per square metre than building a new one, and the two halves never quite meet."
      },
      {
        t: "h",
        text: "The practical comparison"
      },
      {
        t: "l",
        items: [
          "Demolition and disposal costs, against the cost of protecting what stays",
          "Energy performance — a new build meets current standards throughout",
          "Time — approvals for a rebuild are often faster than for a heritage-affected renovation",
          "Resale — a coherent home outperforms an obvious extension"
        ]
      },
      {
        t: "p",
        text: "We put both options on paper with an honest range against each before anyone commits. Occasionally the numbers land close enough that the decision comes down to how attached you are to the house, which is a perfectly good reason either way."
      }
    ]
  },
  {
    slug: "selections-lock-them-early",
    title: "Why we lock selections before we break ground",
    category: "Process",
    date: "May 2026",
    readTime: "4 min read",
    author: "By [Name], Director",
    slotHint: "Materials and finishes samples laid out",
    excerpt: "A tile chosen in month six costs more than the same tile chosen in month one, and not because the tile got more expensive.",
    blocks: [
      {
        t: "p",
        text: "Every selection carries a decision behind it that someone has to make earlier. Tile size affects the screed. Tapware affects rough-in. A freestanding bath affects the slab penetration. Deciding late does not delay the decision, it delays the trade."
      },
      {
        t: "h",
        text: "The cost of a late change"
      },
      {
        t: "p",
        text: "Changing a bathroom layout after rough-in means a plumber returns, a wall is opened, waterproofing is redone and the tiler is rescheduled. The product might be a two hundred dollar difference. The change is four thousand."
      },
      {
        t: "q",
        text: "Selections are not decoration. They are construction information."
      },
      {
        t: "h",
        text: "How we run it"
      },
      {
        t: "p",
        text: "Selections happen during the design stage, over several appointments, with a schedule that gets signed off and attached to the contract. Nothing on that schedule is a placeholder. Where a client genuinely cannot decide, we choose a real product and price it rather than carry an allowance."
      },
      {
        t: "p",
        text: "It is more work up front, and it is the single biggest reason our builds finish close to their contract price."
      }
    ]
  },
  {
    slug: "building-in-a-heritage-overlay",
    title: "Building in a heritage overlay without fighting the council",
    category: "Planning",
    date: "April 2026",
    readTime: "6 min read",
    author: "By [Name], Director",
    slotHint: "Character streetscape in an established suburb",
    excerpt: "Overlays are not a ban on contemporary work. They are a brief, and they reward anyone who reads them properly.",
    blocks: [
      {
        t: "p",
        text: "Several of Adelaide’s best suburbs carry historic area or character overlays. Clients often assume this means a pastiche of the neighbours. In practice, the assessment turns on a handful of measurable things, and once those are respected there is considerable freedom behind the front rooms."
      },
      {
        t: "h",
        text: "What assessors actually look at"
      },
      {
        t: "l",
        items: [
          "Setback and how the facade sits in the rhythm of the street",
          "Roof form and pitch as seen from the public realm",
          "Wall height and the scale of the front elevation",
          "Materials and their reflectivity, particularly at the front",
          "Whether the addition is visible above the original ridge line"
        ]
      },
      {
        t: "q",
        text: "Almost everything an overlay cares about happens in the first six metres of the block."
      },
      {
        t: "h",
        text: "Getting ahead of it"
      },
      {
        t: "p",
        text: "A pre-lodgement conversation with the planner costs nothing and reliably saves weeks. We take a concept, not a finished design, and ask directly what would concern them. Nine times out of ten the feedback is specific and easy to accommodate at that stage."
      },
      {
        t: "p",
        text: "The projects that stall are the ones where a full documentation set is lodged cold, gets a request for further information, and loses two months to a change that would have taken an afternoon at concept stage."
      }
    ]
  },
  {
    slug: "weekly-updates-that-actually-help",
    title: "What a useful weekly site update looks like",
    category: "Process",
    date: "March 2026",
    readTime: "4 min read",
    author: "By [Name], Director",
    slotHint: "Site progress photograph, frame stage",
    excerpt: "Most clients do not want more communication. They want to stop wondering.",
    blocks: [
      {
        t: "p",
        text: "Ask anyone who has built before what went wrong and communication comes up more often than workmanship. Usually the build was fine. The client just spent nine months not knowing whether it was."
      },
      {
        t: "h",
        text: "Three things, every Friday"
      },
      {
        t: "l",
        items: [
          "What was completed this week",
          "What is scheduled for next week, and who is on site",
          "Anything that needs a decision from you, with a date it is needed by"
        ]
      },
      {
        t: "p",
        text: "Plus photographs, including the parts that will be covered up. Clients rarely look at the frame photos at the time. They are very glad to have them three years later when someone needs to know where a stud or a pipe sits."
      },
      {
        t: "q",
        text: "A short update sent every week beats a detailed one sent when there is news."
      },
      {
        t: "p",
        text: "The discipline matters more than the format. A quiet week still gets an update saying it was a quiet week and why — waiting on a certifier, waiting on weather, waiting on a delivery. Silence is what makes people assume the worst."
      }
    ]
  }
];

/** "All" plus each distinct category, in the order the posts introduce them. */
export const CATEGORIES = [
  "All",
  ...POSTS.map((p) => p.category).filter((c, i, a) => a.indexOf(c) === i),
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
