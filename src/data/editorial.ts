export const articles = [
  {
    "id": "inference-systems",
    "section": "Systems",
    "title": "Inference Is Becoming a System",
    "deck": "The economics of generation increasingly depend on memory, networks and scheduling.",
    "lead": "The moment an AI request arrives, a serving system must decide how to process it. Prompt processing and autoregressive generation impose different computational requirements. A long context adds memory traffic; a burst of requests adds queueing. Neither is visible in a headline tokens-per-second number.",
    "body": [
      "Separating prompt processing from decoding may allow each stage to use more suitable hardware. The potential efficiency comes with a price: transferring intermediate state, balancing queues and maintaining reliable service under variable demand. At low utilisation, the simpler combined design may still win.",
      "The unit of comparison should be a useful response delivered within a stated latency and quality target. Time to first token, tail latency, memory consumption and request shape matter alongside average throughput. MLCommons publishes benchmark rules and results that make those conditions explicit.",
      "For agents, the picture becomes still more complicated. A single user task may involve multiple model calls and tool interactions. The cheapest generation step is not necessarily the cheapest completed task. This is an engineering and economic problem, not evidence that any single serving architecture will dominate."
    ],
    "sources": [
      [
        "MLCommons inference benchmarks",
        "https://mlcommons.org/benchmarks/inference-datacenter/"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "two-prices",
    "section": "Industry",
    "title": "The Two Prices of AI Compute",
    "deck": "A cheaper answer does not necessarily mean cheaper access to the machines producing it.",
    "lead": "A curious feature of the AI economy is that the price of a generated token and the price of an accelerator-hour can move in opposite directions. The two measure different markets.",
    "body": [
      "A provider can increase useful output per rented hour through batching, caching, quantisation and higher utilisation. If capacity costs ten units per hour and delivers one million useful tokens, the capacity component is ten units per million. If hourly cost rises to twelve while output doubles, that component falls to six. This is an illustrative calculation, not a market quotation.",
      "Capacity is heterogeneous. A tightly connected cluster under a long-term reservation is not a substitute for a single accelerator available for an afternoon. Reliability, networking, geography and power availability enter the economics.",
      "Lower output prices may increase demand. What matters to an enterprise is ultimately the price of a completed task of acceptable quality, not simply the quoted price per token. That distinction should anchor discussions of the AI infrastructure market."
    ],
    "sources": [
      [
        "MLCommons benchmark results",
        "https://results.mlcommons.org/"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "training-inference",
    "section": "Systems",
    "title": "When Training Becomes an Inference Workload",
    "deck": "Reinforcement learning complicates the boundary between model training and deployment.",
    "lead": "The traditional description of AI separates training from inference. In reinforcement learning and other feedback-driven approaches, generation is also part of the training process.",
    "body": [
      "Candidate outputs supply material for evaluation and updates. Training workers and sampling workers have different needs: parameter updates require coordination and training state, while generation often stresses memory bandwidth and scheduling.",
      "Too little sampling capacity may leave training workers idle. Too much may produce data that is stale relative to an evolving policy. The balance depends on the algorithm, the model and the workload.",
      "Benchmarks that measure time to a target quality are therefore more informative than raw arithmetic throughput alone. The important question is how efficiently the entire feedback loop produces a model that meets an independently specified goal."
    ],
    "sources": [
      [
        "MLCommons training benchmarks",
        "https://mlcommons.org/benchmarks/training/"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "formal-proof",
    "section": "Research",
    "title": "What a Machine-Checked Proof Can—and Cannot—Tell Us",
    "deck": "Formal mathematics offers a glimpse of automated discovery without erasing the boundary between proof and experiment.",
    "lead": "A proof assistant can reject an invalid derivation regardless of how confident its author sounds. This property makes formal mathematics an unusually useful environment for studying AI-assisted reasoning.",
    "body": [
      "Lean and its mathematical library, mathlib, provide a shared language for definitions and proofs. An AI system may propose proof steps; a checker can determine whether they satisfy the formal statement. A successful check does not by itself show that the statement captures the intended informal theorem.",
      "This distinction becomes more important outside mathematics. A verified software invariant can establish a property of a specified model, but the model may omit physical behaviour or human requirements. A laboratory assay is not a proof assistant: calibration, sampling and measurement determine what its result means.",
      "The opportunity is to use formal methods where their assumptions fit and empirical evaluation where they do not. A more useful question than whether AI has achieved general autonomous discovery is which kinds of evidence can be checked independently, and what remains outside that boundary."
    ],
    "sources": [
      [
        "Mathlib mathematical library",
        "https://mathlib.org/"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "interpretability",
    "section": "Research",
    "title": "Looking Inside a Language Model",
    "deck": "Mechanistic interpretability is an experimental science, not a universal certificate of reliability.",
    "lead": "An explanation generated by a language model is not necessarily an explanation of the computation that produced its answer. Interpretability research investigates that difference directly.",
    "body": [
      "Circuit-tracing work tries to identify computational pathways associated with model behaviour. Anthropic has published methods and examples of such analysis and released tools for supported models. These are research contributions, not proof that every internal decision is now transparent.",
      "A convincing interpretation needs more than a visually plausible graph. Interventions, alternative explanations, measurement uncertainty and replication matter. A description that predicts how a model responds to a change is generally more informative than a retrospective story alone.",
      "Interpretability and behavioural evaluation are complementary. Understanding some mechanisms may help design better tests; tests can reveal failures that existing interpretations miss. The goal is better evidence about the system, rather than an attractive picture of its internals."
    ],
    "sources": [
      [
        "Anthropic, Tracing the thoughts of a large language model",
        "https://www.anthropic.com/research/tracing-thoughts-language-model"
      ],
      [
        "Open-source circuit tracing",
        "https://www.anthropic.com/research/open-source-circuit-tracing"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "world-models",
    "section": "Research",
    "title": "Beyond Words: Learning Models of the World",
    "deck": "Predictive representations offer a route to learning useful structure from images, video and action.",
    "lead": "A video contains far more detail than a robot needs to decide its next movement. A world model can attempt to predict useful structure instead of reproducing every pixel.",
    "body": [
      "Joint-embedding predictive architectures learn by predicting representations rather than reconstructing all observed detail. I-JEPA explores this idea in images; V-JEPA 2 extends predictive learning to video and planning. The quality of a representation depends on which distinctions it retains and what it will be used for.",
      "Prediction, planning and real-world control are separate problems. An accurate forecast in a learned representation does not establish that a robot will complete a task under unfamiliar disturbances. A controller must contend with sensor noise, uncertainty and the physical consequences of actions.",
      "Research on world models opens a broader question for AI: which properties of the world must a learned system represent, and which can safely be ignored? Different tasks may require different answers. Testing across real environments is essential."
    ],
    "sources": [
      [
        "I-JEPA, research paper",
        "https://arxiv.org/abs/2301.08243"
      ],
      [
        "V-JEPA 2, research paper",
        "https://arxiv.org/abs/2506.09985"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "cheap-ideas",
    "section": "Science",
    "title": "When Ideas Become Cheap",
    "deck": "AI may expand scientific imagination faster than laboratories can test it.",
    "lead": "A scientist can now ask an AI system to propose rival explanations, suggest experiments or draft analysis code. This can expand the space of questions a researcher considers. But generating a question and establishing its answer remain different activities.",
    "body": [
      "A December 2026 study from Google and collaborators combines surveys, scientific AI interactions, agent trajectories and a catalogue of specialised tools. It offers a valuable view of reported use. These observational sources do not, by themselves, establish a causal productivity gain or the number of valid discoveries produced.",
      "The limiting resource will differ across disciplines. A theoretical researcher may be constrained by proof or conceptual insight; an experimental group may be constrained by instruments, samples or time. In other cases, access to AI may remove the primary bottleneck altogether.",
      "The interesting economic question is what happens to the quality of selected experiments as more proposals compete for attention. Strong triage could raise the return on experimental resources. Weak triage could increase the cost of finding the few hypotheses worth pursuing. Measuring these alternatives is more useful than assuming that more ideas necessarily produce more discoveries."
    ],
    "sources": [
      [
        "Google, AI in Science research update, 15 December 2026",
        "https://arxiv.org/abs/2609.28504"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "reproducibility",
    "section": "Science",
    "title": "A Reproducible Error Is Still an Error",
    "deck": "The difference between rerunning an analysis and supporting a scientific claim.",
    "lead": "A script can execute flawlessly and still answer the wrong question. This is not a paradox: computational consistency and inferential validity are different properties.",
    "body": [
      "The National Academies distinguish reproduction using the same data and computational methods from replication using new data. Both are useful. Neither alone resolves every problem in experimental design, measurement or causal inference.",
      "For example, an observational association may repeat on new data drawn under the same confounding conditions. A correct implementation of a biased procedure can produce a consistent but misleading estimate. Conversely, a well-designed study can yield an unlucky false positive.",
      "As AI makes analysis easier to automate, research tools should preserve the distinction between a successful execution, a statistical finding and an inference that the design justifies. Each requires evidence appropriate to its own question."
    ],
    "sources": [
      [
        "National Academies, Reproducibility and Replicability in Science",
        "https://doi.org/10.17226/25303"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "reviewers",
    "section": "Ideas",
    "title": "When Reviewers Share a Blind Spot",
    "deck": "Why agreement alone is a poor substitute for independent evidence.",
    "lead": "Imagine three readers reviewing a calculation from the same flawed spreadsheet. All may agree that the result is correct because each has inherited the same input error. Their agreement is real, but it adds less evidence than it appears to.",
    "body": [
      "Machine reviewers can share training data, conventions, retrieval sources or task instructions. Even different models may miss the same difficult defect. The relevant question is not simply how many reviewers agree, but what independently observable evidence each has examined.",
      "Diversity of method matters: executing code, inspecting an experimental design, reading the original source and testing a mathematical proposition address different possible failures. Each can also make mistakes.",
      "A review process should measure both missed errors and erroneous flags. Raising every objection may improve sensitivity while creating new work for the people who must adjudicate them. Good oversight is a carefully designed process, not an unqualified vote."
    ],
    "sources": [
      [
        "Knight and Leveson, An Experimental Evaluation of the Assumption of Independence in Multiversion Programming",
        "https://doi.org/10.1109/TSE.1986.6312924"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "authority",
    "section": "Society",
    "title": "Who Is Responsible for the AI Scientist?",
    "deck": "Scientific autonomy raises questions about responsibility, permission and disclosure.",
    "lead": "An AI system that can propose a research experiment may also be connected to computing services, a repository or laboratory instruments. These capabilities bring practical questions about who is responsible for its actions.",
    "body": [
      "Access should correspond to legitimate responsibility. A research group may welcome help writing code while requiring an investigator to approve sensitive data access or public disclosure. Such distinctions already matter in human research teams.",
      "Provenance can help people understand how a result came about. It is not an automatic guarantee of quality. A record of a calculation still needs methodological interpretation, and accountable human researchers remain responsible for the work they publish.",
      "The governance challenge is not to remove autonomy from research, but to ensure that greater autonomy is accompanied by intelligible responsibilities and appropriate oversight."
    ],
    "sources": [
      [
        "W3C provenance overview",
        "https://www.w3.org/TR/prov-overview/"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "biomarkers",
    "section": "Science",
    "title": "Knowing Your Body Is Not the Same as Helping It",
    "deck": "Better measurement and better interventions are different scientific achievements.",
    "lead": "A wearable may estimate a physiological signal with increasing accuracy. Whether a recommended action improves an individual's wellbeing is a different question.",
    "body": [
      "An observed relationship between behaviour and a biomarker can reflect confounding. A biomarker may also be an imperfect substitute for an outcome that matters to a person. Even a beneficial average effect may conceal variation between individuals.",
      "Carefully designed within-person studies can help investigate individual response where appropriate. They have costs: time, adherence, measurement noise and possible carry-over effects. Not every low-risk everyday choice requires an intensive experiment.",
      "The scientific challenge is to decide what kind of evidence is proportionate to the proposed intervention. This is a methodological perspective, not clinical guidance or a claim about any wearable's effectiveness."
    ],
    "sources": [
      [
        "National Academies, Reproducibility and Replicability in Science",
        "https://doi.org/10.17226/25303"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "post-quantum",
    "section": "Industry",
    "title": "Cryptography's Long Transition",
    "deck": "New cryptanalytic research and migration planning operate on different clocks.",
    "lead": "An advance in cryptanalysis can change the expected cost of an attack without demonstrating that an operational attack is practical. Infrastructure migration must account for both the uncertainty of future capability and the time needed to replace deployed systems.",
    "body": [
      "In August 2024, NIST approved three post-quantum standards: ML-KEM for key establishment and ML-DSA and SLH-DSA for digital signatures. These perform different functions. A system that upgrades one is not necessarily protected across every cryptographic dependency.",
      "Migration involves identifying uses of vulnerable algorithms, compatibility testing, key management and replacement of hardware or software where necessary. An approved algorithm does not automatically make the surrounding system secure.",
      "The useful public discussion distinguishes mathematical assumptions, measured attack costs and the operational readiness of a deployment. It should avoid translating a result about one construction into claims that all contemporary cryptography has failed."
    ],
    "sources": [
      [
        "NIST post-quantum cryptography standards",
        "https://csrc.nist.gov/Projects/Post-Quantum-Cryptography"
      ],
      [
        "NIST migration project",
        "https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "robotics",
    "section": "Research",
    "title": "The Distance Between a Simulation and a Robot",
    "deck": "Physical intelligence is tested by the consequences of actions, not only predicted trajectories.",
    "lead": "A robotic system can score well in a simulated environment yet struggle with a different object, lighting condition or floor surface. Simulation is valuable precisely because it allows researchers to control these variations and inspect failure modes.",
    "body": [
      "Learning from video and action data may help a system construct predictions of its surroundings. Planning with those predictions requires additional assumptions about how the learned model corresponds to the physical environment.",
      "A sound evaluation separates familiar situations from genuinely novel ones, reports failures as well as successful trials, and states the resources available to the controller. The costs of a failed action differ dramatically across settings.",
      "The path from a research demonstration to dependable robotics runs through evaluation, engineering and careful deployment. That is a substantial research programme in its own right."
    ],
    "sources": [
      [
        "V-JEPA 2, self-supervised video models",
        "https://arxiv.org/abs/2506.09985"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "education",
    "section": "Society",
    "title": "What Should an AI Tutor Measure?",
    "deck": "A polished answer is not necessarily evidence that a student has learnt.",
    "lead": "A tutor can give a learner an immediate explanation. That is valuable, but the most important question is often whether the learner can apply the idea unaided later.",
    "body": [
      "A useful evaluation distinguishes the quality of the tutor's explanation from a student's retained knowledge, transfer to unfamiliar tasks and ability to recognise uncertainty. These may change in different directions.",
      "An AI system can adapt examples and give timely feedback. It can also make mistakes or encourage dependence on assistance. Evaluation should therefore include delayed assessments, tasks completed without the tool and appropriate human oversight.",
      "Education is one of the places where AI's promise is both immediate and difficult to measure. The objective should be learning, not merely conversation volume or the speed at which homework is completed."
    ],
    "sources": [],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "evaluating-agents",
    "section": "Systems",
    "title": "The Next Platform War Is About Evaluation",
    "deck": "A shared way to specify tasks may matter as much as the models competing to solve them.",
    "lead": "In software engineering, a test that can be run twice is more useful than a demonstration that can only be watched once. The same principle is beginning to shape how AI agents are built.",
    "body": [
      "The team behind Terminal-Bench has developed Harbor, a framework for defining and running agent evaluations. In December 2026 investors announced a $60 million seed round for Manifest, the company developing the Harbor ecosystem. The significance is not the financing alone: a common task format can reduce the friction of comparing agents, environments and verifiers.",
      "A task specification is not a guarantee that the test measures the intended capability. An agent may find a shortcut, exploit an overly narrow verifier or fail in a setting that the task never anticipates. An evaluation platform must make these weaknesses easier to measure and correct, not merely increase the number of trials.",
      "Scientific research adds another complication. A statistical procedure can reproduce a finding without justifying its interpretation. An evaluation should therefore distinguish a completed workflow from the specific claim its evidence supports. The demand for shared evaluation infrastructure creates a research opportunity, not proof that scientific judgment has been automated.",
      "The most interesting platforms will compete on the quality of their tasks and feedback, the repeatability of the environment, and the cost of obtaining an independently useful result. A leaderboard without these qualifications is an invitation to optimise the wrong thing."
    ],
    "sources": [
      [
        "Amplify Partners, investment announcement",
        "https://www.amplifypartners.com/blog-posts/announcing-our-investment-in-harbor"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 3
  }
];
