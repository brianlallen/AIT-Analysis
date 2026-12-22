export type SiteLink = [label: string, href: string];

export type Platform = {
  name: string;
  sites: SiteLink[];
  city: string;
  state: string;
  founded: string;
  focus: string;
};

export type DirectoryData = {
  ca: Platform[];
  other: Platform[];
  stateNames: Record<string, string>;
};

export const directoryData: DirectoryData = {
  "ca": [
    {
      "name": "Scale AI (Outlier, Remotasks)",
      "sites": [
        [
          "scale.com",
          "https://scale.com/"
        ],
        [
          "outlier.ai",
          "https://outlier.ai/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2016",
      "focus": "Data labeling, RLHF, evaluations and RL environments for AI labs, government and enterprises; contributor platforms Outlier and Remotasks"
    },
    {
      "name": "Surge AI (DataAnnotation.tech)",
      "sites": [
        [
          "surgehq.ai",
          "https://surgehq.ai/"
        ],
        [
          "dataannotation.tech",
          "https://www.dataannotation.tech/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2020",
      "focus": "Expert human data for frontier models: SFT, RLHF, post-training and RL environments; recruits through DataAnnotation"
    },
    {
      "name": "Mercor",
      "sites": [
        [
          "mercor.com",
          "https://www.mercor.com/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2023",
      "focus": "Expert contractor marketplace for AI training, evaluations, post-training and benchmarks"
    },
    {
      "name": "Handshake (Handshake AI)",
      "sites": [
        [
          "joinhandshake.com/ai",
          "https://joinhandshake.com/ai/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2014 (Handshake AI 2025)",
      "focus": "Expert network drawn from its university career platform for AI training, grading and evaluation; acquired Cleanlab (Jan 2026)"
    },
    {
      "name": "AfterQuery",
      "sites": [
        [
          "afterquery.com",
          "https://www.afterquery.com/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2025",
      "focus": "Expert data, post-training and evaluations for frontier AI labs"
    },
    {
      "name": "Arcfront (Pareto AI team joined Dec 2026)",
      "sites": [
        [
          "arcfront.ai",
          "https://arcfront.ai/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2026",
      "focus": "Training data from expert decision records, RL environments and sector evals"
    },
    {
      "name": "Datacurve",
      "sites": [
        [
          "datacurve.ai",
          "https://datacurve.ai/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2024",
      "focus": "Coding data from software engineers for training and evaluating LLMs; agent traces and RL environments"
    },
    {
      "name": "Hive (now Deploy)",
      "sites": [
        [
          "thehive.ai",
          "https://thehive.ai/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2013",
      "focus": "Managed data collection and annotation with a large crowd workforce; company rebranded as Deploy in Oct 2026"
    },
    {
      "name": "HumanSignal (Label Studio)",
      "sites": [
        [
          "humansignal.com",
          "https://humansignal.com/"
        ],
        [
          "labelstud.io",
          "https://labelstud.io/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2019",
      "focus": "Label Studio open-source and enterprise labeling platform; human evaluation and expert labeling"
    },
    {
      "name": "Labelbox (Alignerr)",
      "sites": [
        [
          "labelbox.com",
          "https://labelbox.com/"
        ],
        [
          "alignerr.com",
          "https://www.alignerr.com/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2018",
      "focus": "Labeling platform, RL environments and post-training data; Alignerr is its expert network"
    },
    {
      "name": "Mechanize",
      "sites": [
        [
          "mechanize.work",
          "https://www.mechanize.work/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2025",
      "focus": "RL environments and evals for frontier coding agents"
    },
    {
      "name": "micro1",
      "sites": [
        [
          "micro1.ai",
          "https://www.micro1.ai/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2022",
      "focus": "Expert human data, agent evaluations and training environments"
    },
    {
      "name": "Patronus AI",
      "sites": [
        [
          "patronus.ai",
          "https://www.patronus.ai/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2023",
      "focus": "Behavioral research lab: RL environments, evaluations and expert review of agent transcripts"
    },
    {
      "name": "Proximal",
      "sites": [
        [
          "proximal.ai",
          "https://www.proximal.ai/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2025",
      "focus": "Coding training data, verifiers and RL environments"
    },
    {
      "name": "Sama (formerly Samasource)",
      "sites": [
        [
          "sama.com",
          "https://www.sama.com/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2008",
      "focus": "Managed data annotation and labeling, model evaluation and preference data"
    },
    {
      "name": "Snorkel AI",
      "sites": [
        [
          "snorkel.ai",
          "https://snorkel.ai/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2019",
      "focus": "Frontier AI data lab: expert data, preference data, evaluations and RL environments"
    },
    {
      "name": "SuperAnnotate",
      "sites": [
        [
          "superannotate.com",
          "https://www.superannotate.com/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2018",
      "focus": "Annotation platform plus vetted expert network and managed labeling for LLM fine-tuning and evaluation"
    },
    {
      "name": "Taste Labs",
      "sites": [
        [
          "tastelabs.com",
          "https://tastelabs.com/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2026",
      "focus": "Expert 'taste' data and evaluations for subjective domains such as design"
    },
    {
      "name": "Turing",
      "sites": [
        [
          "turing.com",
          "https://www.turing.com/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "2018",
      "focus": "Coding and expert data, RL environments and evaluations for frontier AI labs"
    },
    {
      "name": "Uber AI Solutions",
      "sites": [
        [
          "uber.com/ai-solutions",
          "https://www.uber.com/us/en/ai-solutions/"
        ]
      ],
      "city": "San Francisco",
      "state": "CA",
      "founded": "Division of Uber (founded 2009)",
      "focus": "Uber's AI data division: data collection, annotation, human-in-the-loop validation and evaluation"
    },
    {
      "name": "Bespoke Labs",
      "sites": [
        [
          "bespokelabs.ai",
          "https://bespokelabs.ai/"
        ]
      ],
      "city": "Mountain View",
      "state": "CA",
      "founded": "Not stated (first SEC filing Jun 2024)",
      "focus": "RL environments, data curation and optimization for AI agents"
    },
    {
      "name": "Deccan AI (Deccan AI Experts, formerly Soul AI)",
      "sites": [
        [
          "deccan.ai",
          "https://www.deccan.ai/"
        ]
      ],
      "city": "Mountain View",
      "state": "CA",
      "founded": "2024",
      "focus": "Post-training data, RLHF and evaluation across coding, multimodal and physical AI; contributor platform formerly called Soul AI"
    },
    {
      "name": "Datasaur",
      "sites": [
        [
          "datasaur.ai",
          "https://datasaur.ai/"
        ]
      ],
      "city": "San Francisco Bay Area",
      "state": "CA",
      "founded": "2019",
      "focus": "Data Studio labeling platform (text/NLP); company now leads with private enterprise AI"
    },
    {
      "name": "iMerit",
      "sites": [
        [
          "imerit.ai",
          "https://imerit.ai/"
        ]
      ],
      "city": "San Jose",
      "state": "CA",
      "founded": "2012",
      "focus": "Data annotation, RLHF, fine-tuning and model evaluation services; acquired by EXL (completed Aug 3, 2026)"
    },
    {
      "name": "Deepen AI",
      "sites": [
        [
          "deepen.ai",
          "https://www.deepen.ai/"
        ]
      ],
      "city": "Santa Clara",
      "state": "CA",
      "founded": "2017",
      "focus": "Annotation and labeling tools and services, RLHF preference data, physical AI data"
    },
    {
      "name": "Collinear AI",
      "sites": [
        [
          "collinear.ai",
          "https://collinear.ai/"
        ]
      ],
      "city": "Sunnyvale",
      "state": "CA",
      "founded": "2024",
      "focus": "RL environments, verifiers, training data and private evaluations"
    }
  ],
  "other": [
    {
      "name": "Cogito Tech",
      "sites": [
        [
          "cogitotech.com",
          "https://www.cogitotech.com/"
        ]
      ],
      "city": "Levittown",
      "state": "NY",
      "founded": "2011",
      "focus": "Data annotation and curation, LLM evaluation and RLHF services"
    },
    {
      "name": "Fleet AI",
      "sites": [
        [
          "fleetai.com",
          "https://www.fleetai.com/"
        ]
      ],
      "city": "New York",
      "state": "NY",
      "founded": "2024",
      "focus": "RL training environments ('gyms') and evaluations for AI agents; also has a San Francisco office"
    },
    {
      "name": "Invisible Technologies",
      "sites": [
        [
          "invisibletech.ai",
          "https://invisibletech.ai/"
        ]
      ],
      "city": "New York",
      "state": "NY",
      "founded": "2015",
      "focus": "AI training data, RLHF and RL environments with the Meridial expert network"
    },
    {
      "name": "Shaip (part of Ubiquity)",
      "sites": [
        [
          "shaip.com",
          "https://www.shaip.com/"
        ]
      ],
      "city": "New York",
      "state": "NY",
      "founded": "2019",
      "focus": "AI training data collection, annotation, RLHF and model evaluation"
    },
    {
      "name": "Innodata",
      "sites": [
        [
          "innodata.com",
          "https://innodata.com/"
        ]
      ],
      "city": "Ridgefield Park",
      "state": "NJ",
      "founded": "1988",
      "focus": "Generative AI training data, annotation, RLHF and evaluation services"
    },
    {
      "name": "Centaur Labs (Centaur.ai)",
      "sites": [
        [
          "centaur.ai",
          "https://centaur.ai/"
        ]
      ],
      "city": "Boston",
      "state": "MA",
      "founded": "2017",
      "focus": "Expert annotation, mainly medical and scientific data, via the DiagnosUs expert crowd"
    },
    {
      "name": "Alegion",
      "sites": [
        [
          "alegion.com",
          "https://alegion.com/"
        ]
      ],
      "city": "Austin",
      "state": "TX",
      "founded": "2012",
      "focus": "Managed data collection and annotation with a crowd workforce"
    },
    {
      "name": "TaskUs",
      "sites": [
        [
          "taskus.com",
          "https://www.taskus.com/"
        ]
      ],
      "city": "New Braunfels",
      "state": "TX",
      "founded": "2008",
      "focus": "AI and data operations: data feedback, evaluations, AI safety and alignment"
    },
    {
      "name": "Defined.ai",
      "sites": [
        [
          "defined.ai",
          "https://defined.ai/"
        ]
      ],
      "city": "Seattle",
      "state": "WA",
      "founded": "2015",
      "focus": "Marketplace and services for AI training data (speech, text, image)"
    },
    {
      "name": "OpenTrain AI",
      "sites": [
        [
          "opentrain.ai",
          "https://www.opentrain.ai/"
        ]
      ],
      "city": "Seattle",
      "state": "WA",
      "founded": "2022",
      "focus": "Talent marketplace connecting AI companies with AI trainers and data labelers"
    }
  ],
  "stateNames": {
    "CA": "California",
    "NY": "New York",
    "NJ": "New Jersey",
    "MA": "Massachusetts",
    "TX": "Texas",
    "WA": "Washington"
  }
};
