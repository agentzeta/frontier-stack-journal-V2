export const articles = [
  {
    "id": "human-approval",
    "section": "Security",
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "title": "A human answered the phone. Who changed the payment?",
    "deck": "A bank can authenticate a caller and still struggle to explain who approved the final instruction.",
    "lead": "Imagine calling a bank to raise a payment limit. You identify yourself, explain the purchase and pass a security check. The assistant reads out the amount. You agree. A moment later, software fills in a beneficiary from an earlier conversation.",
    "body": [
      "The bank could have a perfect recording of the call and still lack the one fact that matters in a dispute. Did you approve that beneficiary?",
      "As synthetic speech improves, it is tempting to make proof of humanity the centrepiece of a new security system. The attraction is obvious. A newsroom wants to interview a witness. A school wants to assess a student. A bank wants to recognise an instruction. Yet each institution needs a different answer.",
      "A witness may speak through a translation service. A pupil might use a spelling assistant and defend the argument in person. A bank may welcome software that prepares a payment under a standing instruction. A single badge saying “human” erases all three distinctions.",
      "WebAuthn makes a narrower distinction between user presence and user verification. A gesture can show interaction with an authenticator. A device may also verify a user locally. Neither observation tells a bank which terms appeared on a separate screen while the person was talking.",
      "For the payment dispute, begin with the amount and recipient the customer saw. Compare them with the terms the bank acted on. If the recipient changed, ask who had discretion to make that substitution. Give the customer the same account of events in plain language.",
      "A test of humanity also carries a cost. A person who uses a speech-generating device might be refused service precisely because the device worked as intended. Count how often legitimate customers are turned away, whether an accessible alternative works and how long an appeal takes.",
      "At the next procurement demonstration, ask the vendor to replay the instruction beside the payment actually sent. Then ask the question the customer will ask first. Where did that name come from?"
    ],
    "sources": [
      [
        "W3C • Web Authentication Level 2",
        "https://www.w3.org/TR/webauthn-2/"
      ],
      [
        "NIST • Authentication and Authenticator Management",
        "https://pages.nist.gov/800-63-4/sp800-63b.html"
      ]
    ],
    "minutes": 2
  },
  {
    "id": "second-payment",
    "section": "Security",
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "title": "The most expensive button in agent commerce",
    "deck": "A checkout times out. Should the assistant try again?",
    "lead": "An assistant books a room for a visiting engineer. Just after it presses Pay, the hotel website stops responding. The engineer is on a train. A cheaper room has appeared on another site.",
    "body": [
      "The assistant has a reason to hurry. It also has a reason to wait. The original booking may have succeeded. If the assistant books again, the company could owe two hotels for one night.",
      "A browser can be a perfectly adequate way to make the first purchase. A structured payment service can offer an advantage on the second attempt. Stripe, for example, documents how clients can reuse an idempotency key when retrying certain requests. The protection applies within the service’s rules. A different hotel has no reason to recognise that key.",
      "The same issue arises at a smaller scale when one agent pays another for a calculation. Protocols such as x402 give services a way to request payment over HTTP. The commercial question is whether the buyer can tie the payment to a usable result. A receipt for an interrupted download leaves that question open.",
      "Give a prospective supplier three examples. A room is booked and the reply is lost. A card is declined. The payment succeeds and the hotel cancels. Ask what the traveller sees in each case and who resolves a disagreement. A single red error message is a poor answer to all three.",
      "The engineer eventually calls the hotel. A receptionist finds the reservation in seconds. That unglamorous lookup is the service the assistant was missing."
    ],
    "sources": [
      [
        "Stripe • Idempotent requests",
        "https://docs.stripe.com/api/idempotent_requests"
      ],
      [
        "x402 • Protocol documentation",
        "https://docs.x402.org/"
      ]
    ],
    "minutes": 2
  },
  {
    "id": "scientific-speed",
    "section": "Science",
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "title": "Four ways to read a scientific breakthrough",
    "deck": "Google’s December reports span a theorem, a laboratory result, a benchmark and a software release. Each calls for a different follow-up.",
    "lead": "The number five became ten. That is the striking detail in one of Google’s recent reports on scientific AI. The detail that should travel with it is the denominator, fifteen.",
    "body": [
      "Google reports that on fifteen selected CASP17 targets the number of AlphaFold 3 predictions reaching its near-experimental threshold rose from five to ten with Gemini assistance. The threshold was a TM-score of at least 0.90. Doubling the count above that line does not mean that every prediction became twice as accurate.",
      "In a separate experiment, Google reports a best improvement of 37 per cent in carbon dioxide conversion by a bacterial form of Rubisco. The result concerns an enzyme under experimental conditions. A farm growing a crop faces a much longer chain of uncertainties.",
      "The quantum memory example changes the meaning of “works” again. Google describes a formally verified result about a family of three-dimensional mathematical models. A proof about those models leaves open how to build a usable physical memory.",
      "Finally, Google reports improvements to nine of ten widely cited open-source simulation engines. The value of a faster routine depends on the share of a real workload it occupies and how widely users adopt the update. The comparison with national computing capacity is a projection.",
      "Each of these results deserves its own follow-up. Look for performance on fresh targets, behaviour in plants, experimental feasibility and time saved by ordinary users. A single tally of AI discoveries would conceal the work still ahead."
    ],
    "sources": [
      [
        "Google DeepMind • Gemini 4 science case studies",
        "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-4-accelerating-science/"
      ]
    ],
    "minutes": 2
  },
  {
    "id": "agent-memory",
    "section": "Systems",
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "title": "The assistant that remembered both addresses",
    "deck": "An archive becomes useful when a reader can see which fact applied at the time.",
    "lead": "The delivery went to an old office. The assistant can quote two emails with equal confidence. One says the firm is moving. The other says the move has been delayed.",
    "body": [
      "Search can find both messages. It cannot settle whether the delay applied to this shipment, or whether the writer was entitled to change the destination. A useful customer service record needs the decision as it stood when the parcel left.",
      "Historians and accountants know this problem well. A correction made on Friday can describe a change that took effect on Tuesday. The team investigating Wednesday’s shipment needs to know both when the address became valid and when the dispatcher could have known about it.",
      "Provenance standards give developers a vocabulary for describing revision and derivation. They leave institutions to decide how to resolve disagreement and how much personal history to keep. Keeping the contents of every message indefinitely can turn an address book into a privacy liability.",
      "A good test takes two minutes. Ask for today’s address. Then ask why Wednesday’s parcel went elsewhere. An assistant that gives the same explanation twice may have an excellent memory for words and a poor one for events."
    ],
    "sources": [
      [
        "W3C • PROV-O",
        "https://www.w3.org/TR/prov-o/"
      ]
    ],
    "minutes": 1
  },
  {
    "id": "hardware-proof",
    "section": "Research",
    "title": "The bracket that passed in simulation",
    "deck": "A lighter part can look like an engineering breakthrough until a supplier changes the alloy.",
    "lead": "A design team has room for one more physical test. Should it spend the slot on the lightest bracket its model produced, or on the one most likely to reveal a flaw in the simulation?",
    "body": [
      "Suppose the lighter bracket clears the stress limit by a narrow margin. The result depends on the loads, the alloy, the way the bracket is fixed and the resolution of the simulation. The supplier now proposes a substitute material. The old calculation still describes the original design. It says little about what the factory will ship.",
      "The team has two ways to use the test. It can confirm performance under the conditions it knows best. Or it can choose a load and material combination where two plausible models disagree. The second test could change a whole family of designs, even if the particular bracket breaks.",
      "NASA’s modelling and simulation standard gives engineers a language for evaluating the credibility of a model for an intended use. The difficult word is “intended”. A model that helps a designer discard an obviously weak shape may be a poor basis for approving a production run.",
      "That distinction matters for anyone buying AI design software. Ask the vendor to open a past design review, change the supplier specification and identify which conclusions need fresh evidence. A long list of candidates is easy to count. The cost of one misplaced approval is easier to overlook.",
      "For the engineer with a single test slot, the best outcome may be a decision to retire the simulation that picked the winner."
    ],
    "sources": [
      [
        "NASA-STD-7009B, Standard for Models and Simulations (2024).",
        "https://standards.nasa.gov/standard/nasa/nasa-std-7009"
      ]
    ],
    "kind": "Perspective",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "ai-patch-release",
    "section": "Systems",
    "title": "The patch passed. Then the branch moved.",
    "deck": "A release manager faces a question that a green test report leaves open.",
    "lead": "At 10.03 a maintenance agent finishes a patch. At 10.07 a colleague merges a change to the same service. At 10.10 the release manager opens the first report. Which version did the tests cover?",
    "body": [
      "This fictional handover captures a problem that predates coding agents. A test describes the code that ran, under the conditions in which it ran. The release manager needs to know whether the proposed change still works in the version about to reach users.",
      "GitHub’s protected branches can require status checks and reviews. A team can choose how strictly to require a branch to be current. Build provenance adds a different piece of evidence by recording how a particular artifact came into existence.",
      "Those records help untangle a disagreement. A contractor may be right that its change passed every agreed test. The customer may be equally right to insist on another run after the dependency changed. Neither record alone settles the customer’s release policy.",
      "A useful trial would give reviewers a month of historical changes, with the outcome concealed. Ask them which need a new test and which can proceed. Count unnecessary reruns alongside missed regressions. A system that sends every patch back to the queue may look safe while making an emergency repair slower.",
      "The best question to put to the agent at 10.10 is a small one. Show me what changed after the last successful test."
    ],
    "sources": [
      [
        "GitHub, About protected branches.",
        "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"
      ],
      [
        "NIST SP 800-218, Secure Software Development Framework v1.1 (2022).",
        "https://csrc.nist.gov/pubs/sp/800/218/final"
      ],
      [
        "SLSA v1.2, Provenance.",
        "https://slsa.dev/spec/v1.2/provenance"
      ]
    ],
    "kind": "Perspective",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "science-road-not-taken",
    "section": "Science",
    "title": "What the failed run left behind",
    "deck": "A negative result and a broken instrument tell the next researcher very different things.",
    "lead": "In a laboratory notebook, “no change” might be followed by four words that never reach a paper. The sensor was disconnected.",
    "body": [
      "The omission matters to a research assistant looking for work it can skip. A well measured null result may narrow the range of plausible effects. A run with no measurement leaves the original question open.",
      "A more awkward case sits between the two. A researcher may abandon a comparison after discovering that a setting changed midway through the run. The data might help diagnose the instrument even if they cannot answer the intended question. Calling the whole run a failure obscures what survived.",
      "The W3C provenance model describes relationships among activities, entities and agents. A group can use those relationships to connect a later correction with the analysis it displaced. Someone still has to explain the significance of the change.",
      "Recording every keystroke would create another problem. Researchers need room to explore privately. A compact note about the decision, the observation behind it and the conditions for reconsidering it can be more useful than a transcript.",
      "Try handing the notebook to a colleague six months later. If she knows which question remains unanswered and why, the failed run has done some work."
    ],
    "sources": [
      [
        "W3C • PROV-O",
        "https://www.w3.org/TR/prov-o/"
      ]
    ],
    "kind": "Perspective",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 1
  },
  {
    "id": "interview-after-coding",
    "section": "Society",
    "title": "The third candidate asked about the denominator",
    "deck": "A proposed interview exercise tests whether a candidate knows when to challenge a machine’s answer.",
    "lead": "Three candidates receive a spreadsheet. Eight customers responded to a survey and four were satisfied. Two other customers never replied. The machine writes that satisfaction was 40 per cent.",
    "body": [
      "The first candidate accepts the figure. The second changes it to 50 per cent. The third asks to see the wording of the question.",
      "Four out of ten invited customers confirmed satisfaction. Four out of eight respondents were satisfied. Both fractions describe the records. Neither tells us how the two silent customers felt.",
      "Now give the candidates a second task. Write the sentence that will go into a board report. A careful answer might give both the response rate and the fraction among respondents. That sentence lets a director decide whether to commission a follow-up.",
      "There is a trap for the interviewer too. A rubric that awards full marks only for 50 per cent punishes someone who noticed the ambiguity. A rubric that rewards every objection encourages delay when the definition is perfectly clear.",
      "I would pair this example with a clean case and watch what changes. Does the candidate leave a correct calculation alone? Can another assessor recognise the same reasoning? Before using the exercise in recruitment, test accessibility, scoring consistency and relevance to the job. No hiring outcome has been validated here."
    ],
    "sources": [],
    "kind": "Opinion",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 2
  },
  {
    "id": "agent-economy-institutions",
    "section": "Industry",
    "title": "The cheapest quote included a renewal",
    "deck": "What a purchasing agent should tell its owner about a bargain.",
    "lead": "A small business asks its assistant to find a cheaper software subscription. It returns a quote 15 per cent below the current price. The new contract also renews for a second year.",
    "body": [
      "The saving is real under one assumption. The business must still want the service next year. A founder expecting to replace the software in six months might willingly pay more for the right to leave.",
      "This is where the transcript of a negotiation can be oddly unhelpful. It records a discussion of price. The person buying the service needs a comparison of obligations. Who can cancel, on which date, and what happens to data after the subscription ends?",
      "Consider a trial in which an assistant may obtain quotes but has no purchasing power. Give it two offers with identical first-year costs. Vary the renewal terms, support commitment and cost of switching. Ask buyers which term they had to discover for themselves.",
      "The result worth tracking is the number of decisions that changed after someone read the full contract. If a buyer discovers a consequential condition only after signing, the time saved on negotiation is small consolation."
    ],
    "sources": [],
    "kind": "Commentary",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 1
  },
  {
    "id": "inference-systems",
    "section": "Systems",
    "title": "Inference Is Becoming a System",
    "deck": "The economics of generation increasingly depend on memory, networks and scheduling.",
    "lead": "A reader sees the first word of an answer almost immediately. Then the reply crawls across the screen. Which part of the service should the operator fix?",
    "body": [
      "Separating prompt processing from decoding may allow each stage to use more suitable hardware. The potential efficiency comes with a price: transferring intermediate state, balancing queues and maintaining reliable service under variable demand. At low utilisation, the simpler combined design may still win.",
      "The unit of comparison should be a useful response delivered within a stated latency and quality target. Time to first token, tail latency, memory consumption and request shape matter alongside average throughput. MLCommons publishes benchmark rules and results that make those conditions explicit.",
      "Ask for two clocks on the same chart. One should start at the request and stop at the first useful text. The other should run until the reader has the complete answer. A service can improve on one while getting worse on the other."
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
    "minutes": 1
  },
  {
    "id": "two-prices",
    "section": "Industry",
    "title": "The Two Prices of AI Compute",
    "deck": "A cheaper answer does not necessarily mean cheaper access to the machines producing it.",
    "lead": "An accelerator rental rises from ten to twelve units an hour. The customer pays less for the same amount of output. Both invoices can be right.",
    "body": [
      "A provider can increase useful output per rented hour through batching, caching, quantisation and higher utilisation. If capacity costs ten units per hour and delivers one million useful tokens, the capacity component is ten units per million. If hourly cost rises to twelve while output doubles, that component falls to six. This is an illustrative calculation, not a market quotation.",
      "Capacity is heterogeneous. A tightly connected cluster under a long-term reservation is not a substitute for a single accelerator available for an afternoon. Reliability, networking, geography and power availability enter the economics.",
      "The finance team can settle the argument by pricing a week of accepted work, including the calls that had to be repeated."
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
    "minutes": 1
  },
  {
    "id": "training-inference",
    "section": "Systems",
    "title": "When Training Becomes an Inference Workload",
    "deck": "Reinforcement learning complicates the boundary between model training and deployment.",
    "lead": "An expensive training cluster sits idle while another group of machines generates answers for it to learn from. The queue has moved upstream.",
    "body": [
      "Candidate outputs supply material for evaluation and updates. Training workers and sampling workers have different needs: parameter updates require coordination and training state, while generation often stresses memory bandwidth and scheduling.",
      "Too little sampling capacity may leave training workers idle. Too much may produce data that is stale relative to an evolving policy. The balance depends on the algorithm, the model and the workload.",
      "Before buying more hardware, follow one batch from its first generated answer to its final update. A queue can be cheaper to fix than a cluster is to expand."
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
    "minutes": 1
  },
  {
    "id": "formal-proof",
    "section": "Research",
    "title": "What a Machine-Checked Proof Can—and Cannot—Tell Us",
    "deck": "Formal mathematics offers a glimpse of automated discovery without erasing the boundary between proof and experiment.",
    "lead": "A proof checker accepts a theorem about a bridge. The engineer reads the assumptions and discovers that the theorem describes a bridge with no wind.",
    "body": [
      "Lean and its mathematical library, mathlib, provide a shared language for definitions and proofs. An AI system may propose proof steps; a checker can determine whether they satisfy the formal statement. A successful check does not by itself show that the statement captures the intended informal theorem.",
      "This distinction becomes more important outside mathematics. A verified software invariant can establish a property of a specified model, but the model may omit physical behaviour or human requirements. A laboratory assay is not a proof assistant: calibration, sampling and measurement determine what its result means.",
      "For the bridge engineer, the next document to inspect is the list of loads excluded from the theorem."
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
    "minutes": 1
  },
  {
    "id": "interpretability",
    "section": "Research",
    "title": "Looking Inside a Language Model",
    "deck": "Mechanistic interpretability is an experimental science, not a universal certificate of reliability.",
    "lead": "A diagram of a model’s reasoning can be persuasive even when several routes through the network would produce the same answer. What would make one explanation more convincing?",
    "body": [
      "Circuit-tracing work tries to identify computational pathways associated with model behaviour. Anthropic has published methods and examples of such analysis and released tools for supported models. These are research contributions, not proof that every internal decision is now transparent.",
      "A convincing interpretation needs more than a visually plausible graph. Interventions, alternative explanations, measurement uncertainty and replication matter. A description that predicts how a model responds to a change is generally more informative than a retrospective story alone.",
      "The most revealing figure in an interpretability paper may be the one showing where the proposed explanation stopped working."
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
    "minutes": 1
  },
  {
    "id": "world-models",
    "section": "Research",
    "title": "Beyond Words: Learning Models of the World",
    "deck": "Predictive representations offer a route to learning useful structure from images, video and action.",
    "lead": "A film cuts away just as a glass slides off the table. A viewer can anticipate the crash without picturing the exact arrangement of the shards.",
    "body": [
      "Joint-embedding predictive architectures learn by predicting representations rather than reconstructing all observed detail. I-JEPA explores this idea in images; V-JEPA 2 extends predictive learning to video and planning. The quality of a representation depends on which distinctions it retains and what it will be used for.",
      "Prediction, planning and real-world control are separate problems. An accurate forecast in a learned representation does not establish that a robot will complete a task under unfamiliar disturbances. A controller must contend with sensor noise, uncertainty and the physical consequences of actions.",
      "For the glass on the table, anticipating a fall is one task. Choosing where to put a hand to prevent it is another."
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
    "minutes": 1
  },
  {
    "id": "cheap-ideas",
    "section": "Science",
    "title": "Who gets the last hour in the lab?",
    "deck": "When a model proposes hundreds of promising ideas, the scarce resource is the next careful test.",
    "lead": "Suppose a laboratory has one instrument slot left this week. One proposal has a compelling explanation. A second has an awkward observation that could overturn three earlier results. Which one should get the hour?",
    "body": [
      "Anthropic’s Claude Conjectures project gives the question a scale. The company reports tens of thousands of candidate findings from public scientific data, a catalogue of several hundred and up to $100 million in grants for researchers to investigate them. Those three quantities describe a search, a selection and a funding commitment. The number of confirmed discoveries remains a different question.",
      "Google’s recent science reports illustrate another difficulty. In one exercise, the number of near-experimental structure predictions rose from five to ten on fifteen selected targets. In another, maintainers worked on performance improvements in simulation software. An accuracy threshold tells a reader little about the cost of adopting a patch, and a faster simulation says little about the validity of the model being simulated.",
      "A researcher choosing the next experiment could begin by writing two sentences. What would we do if the result came back as expected? What would we do if it came back the other way? Identical answers make a good reason to give the slot to somebody else.",
      "That rule has limits. Replication can be worth doing precisely because nobody expects the result to change. An instrument check may protect an entire programme. And a surprising observation can be valuable well before anyone can say what practical decision it affects.",
      "There is a simple way to find out whether an automated selector helps. Save the choices made by people and machines before results arrive. Keep a small sample of proposals that both passed over. Otherwise, a laboratory will learn a great deal about its favourites and almost nothing about the discoveries it missed.",
      "The researcher with the last hour may still choose the awkward observation. At least the next person to open the notebook will know why."
    ],
    "sources": [
      [
        "Anthropic • Introducing Claude Conjectures",
        "https://www.anthropic.com/conjectures"
      ],
      [
        "Google DeepMind • Gemini 4 science case studies",
        "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-4-accelerating-science/"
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
    "lead": "A spreadsheet divides by everyone invited to a survey. The paper says it divided by everyone who answered. The script will reproduce that discrepancy every time.",
    "body": [
      "The National Academies distinguish reproduction using the same data and computational methods from replication using new data. Both are useful. Neither alone resolves every problem in experimental design, measurement or causal inference.",
      "For example, an observational association may repeat on new data drawn under the same confounding conditions. A correct implementation of a biased procedure can produce a consistent but misleading estimate. Conversely, a well-designed study can yield an unlucky false positive.",
      "A useful replication report would print the invitation count and the response count side by side. A reader could then see exactly which question the calculation answered."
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
    "minutes": 1
  },
  {
    "id": "reviewers",
    "section": "Ideas",
    "title": "When Reviewers Share a Blind Spot",
    "deck": "Why agreement alone is a poor substitute for independent evidence.",
    "lead": "Three reviewers agree on a total. Each has opened a different report. All three reports draw on the same faulty spreadsheet.",
    "body": [
      "Machine reviewers can share training data, conventions, retrieval sources or task instructions. Even different models may miss the same difficult defect. The relevant question is not simply how many reviewers agree, but what independently observable evidence each has examined.",
      "Knight and Leveson studied a related concern in independently written software. Their work provides an analogy for evaluating AI reviewers. It does not measure how often any two modern models will fail together.",
      "Give the fourth reviewer the raw entries and withhold the totals. If that changes the verdict, the team has learnt something a fourth vote could never reveal."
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
    "minutes": 1
  },
  {
    "id": "authority",
    "section": "Society",
    "title": "Who Is Responsible for the AI Scientist?",
    "deck": "Scientific autonomy raises questions about responsibility, permission and disclosure.",
    "lead": "A research assistant has permission to draft a report. A collaborator reads the finished document and presses Send. Which of them checked that the people named in it had agreed to publication?",
    "body": [
      "Access should correspond to legitimate responsibility. A research group may welcome help writing code while requiring an investigator to approve sensitive data access or public disclosure. Such distinctions already matter in human research teams.",
      "Provenance can help people understand how a result came about. It is not an automatic guarantee of quality. A record of a calculation still needs methodological interpretation, and accountable human researchers remain responsible for the work they publish.",
      "Before sending the next report, ask one person to name the decision they own and the evidence that would cause them to delay it."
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
    "minutes": 1
  },
  {
    "id": "biomarkers",
    "section": "Science",
    "title": "Knowing Your Body Is Not the Same as Helping It",
    "deck": "Better measurement and better interventions are different scientific achievements.",
    "lead": "On evenings when someone takes a walk, a wearable records better sleep. On those evenings the wearer also finishes work earlier. Which change deserves the credit?",
    "body": [
      "An observed relationship between behaviour and a biomarker can reflect confounding. A biomarker may also be an imperfect substitute for an outcome that matters to a person. Even a beneficial average effect may conceal variation between individuals.",
      "Carefully designed within-person studies can help investigate individual response where appropriate. They have costs: time, adherence, measurement noise and possible carry-over effects. Not every low-risk everyday choice requires an intensive experiment.",
      "A useful first step is to write down the competing explanation before opening another week of data. A device can make a pattern strikingly visible while leaving its cause unresolved."
    ],
    "sources": [
      [
        "National Academies • Reproducibility and Replicability in Science",
        "https://doi.org/10.17226/25303"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 1
  },
  {
    "id": "post-quantum",
    "section": "Industry",
    "title": "Cryptography's Long Transition",
    "deck": "New cryptanalytic research and migration planning operate on different clocks.",
    "lead": "Two organisations install the same new cryptographic library. One can update its records overnight. The other has a decade of signed documents that customers still need to verify.",
    "body": [
      "In August 2024, NIST approved three post-quantum standards: ML-KEM for key establishment and ML-DSA and SLH-DSA for digital signatures. These perform different functions. A system that upgrades one is not necessarily protected across every cryptographic dependency.",
      "Migration involves identifying uses of vulnerable algorithms, compatibility testing, key management and replacement of hardware or software where necessary. An approved algorithm does not automatically make the surrounding system secure.",
      "Ask the records team to open one old document on a replacement system. The answer will expose dependencies an inventory of new software can miss."
    ],
    "sources": [
      [
        "NIST post-quantum cryptography standards",
        "https://csrc.nist.gov/Projects/Post-Quantum-Cryptography"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 1
  },
  {
    "id": "robotics",
    "section": "Research",
    "title": "The Distance Between a Simulation and a Robot",
    "deck": "Physical intelligence is tested by the consequences of actions, not only predicted trajectories.",
    "lead": "A robot picks up a mug on a familiar bench. A visitor moves the mug a few centimetres and changes the lighting. The second attempt is the one a buyer should ask to see.",
    "body": [
      "Learning from video and action data may help a system construct predictions of its surroundings. Planning with those predictions requires additional assumptions about how the learned model corresponds to the physical environment.",
      "A sound evaluation separates familiar situations from genuinely novel ones, reports failures as well as successful trials, and states the resources available to the controller. The costs of a failed action differ dramatically across settings.",
      "An informative demonstration shows the failed grasp, how the robot came to rest and whether a person had to reset it before the next attempt."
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
    "minutes": 1
  },
  {
    "id": "education",
    "section": "Society",
    "title": "What Should an AI Tutor Measure?",
    "deck": "A polished answer is not necessarily evidence that a student has learnt.",
    "lead": "A pupil solves six equations with a tutor beside her. The seventh, a day later and without hints, is the one her teacher wants to see.",
    "body": [
      "A useful evaluation distinguishes the quality of the tutor's explanation from a student's retained knowledge, transfer to unfamiliar tasks and ability to recognise uncertainty. These may change in different directions.",
      "An AI system can adapt examples and give timely feedback. It can also make mistakes or encourage dependence on assistance. Evaluation should therefore include delayed assessments, tasks completed without the tool and appropriate human oversight.",
      "Give the pupil a problem with unfamiliar wording. Ask her to explain why her first step works. Keep the original answer sheet out of sight."
    ],
    "sources": [],
    "kind": "Opinion",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 1
  },
  {
    "id": "evaluating-agents",
    "section": "Systems",
    "title": "What did the benchmark reward?",
    "deck": "A shared way to specify tasks may matter as much as the models competing to solve them.",
    "lead": "A coding agent earns full marks. A maintainer opens the solution and discovers that the program returns a fixed answer for the one example in the test.",
    "body": [
      "Harbor gives developers a way to specify tasks and the environments in which agents run. Standardising that packaging makes a result easier to repeat. It leaves the test designer with a harder job. What counts as success?",
      "A task specification is not a guarantee that the test measures the intended capability. An agent may find a shortcut, exploit an overly narrow verifier or fail in a setting that the task never anticipates. An evaluation platform must make these weaknesses easier to measure and correct, not merely increase the number of trials.",
      "Scientific research adds another complication. A statistical procedure can reproduce a finding without justifying its interpretation. An evaluation should therefore distinguish a completed workflow from the specific claim its evidence supports. The demand for shared evaluation infrastructure creates a research opportunity, not proof that scientific judgment has been automated.",
      "Add an unseen example and repeat the run. If the score collapses, the first result taught the evaluator more about the test than about the agent."
    ],
    "sources": [
      [
        "Harbor • Task environments",
        "https://github.com/harbor-framework/harbor/blob/main/docs-mintlify/tasks/environment.mdx"
      ]
    ],
    "kind": "Analysis",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 1
  }
];
