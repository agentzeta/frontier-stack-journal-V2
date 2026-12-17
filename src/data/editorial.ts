export const articles = [
  {
    "id": "hardware-proof",
    "section": "Research",
    "title": "Hardware's next bottleneck is proof, not design",
    "deck": "AI could accelerate physical engineering. The valuable infrastructure may be what turns a promising simulation into a decision an engineer can defend.",
    "lead": "A designer can now ask a model for ten variants of a component before lunch. A factory cannot necessarily manufacture ten variants before dinner. The gap between those two clocks is where the next frontier of AI-assisted engineering becomes interesting.",
    "body": [
      "In its 2027 predictions, Andreessen Horowitz argues that creative physical design may follow code as a major AI use case, while acknowledging that the physical world is less deterministic. This is not simply a prediction that CAD will acquire a chatbot. It implies a changing relationship between search, verification and capital expenditure.",
      "A software team can compile a candidate, run an automated test and discard the change. A mechanical engineer must contend with material variation, tolerances, meshing assumptions, supplier availability and, ultimately, the behaviour of manufactured parts. Simulation can reduce the number of experiments but cannot make them unnecessary.",
      "Imagine a team optimising a pressure-loaded bracket. An AI suggests a lighter geometry that passes a numerical stress analysis. The result is useful only in relation to the assumed loads, material model, boundary conditions, mesh resolution and intended manufacturing process. Changing the supplier or alloy may change which assumptions are defensible. A physical test might reveal a failure mechanism absent from the simulation. The winning team is the one that learns quickly from such discrepancies, not necessarily the one that generates the most geometry.",
      "This is why the metaphor of continuous integration needs care. Modern software engineering gives us reusable test environments. Hardware needs something additional: an account of the relationship between digital predictions and observations of particular physical specimens.",
      "Verification and validation of models are not new. NASA's standard for models and simulations, NASA-STD-7009B, describes requirements for model development, use and defined acceptance criteria. Engineers have long understood that a computationally sound numerical model and a sufficiently representative model of physical behaviour are different achievements.",
      "What AI changes is the volume and pace of candidate designs. The task is to make established engineering disciplines practical at that new pace.",
      "An effective engineering workflow would preserve the circumstances of each result: what was being assessed, which assumptions were used, how the measurement was obtained, where uncertainty remains, and which human engineer accepted the conclusion.",
      "Tests would be chosen for their ability to eliminate consequential uncertainty. Repeating a simulation under identical assumptions can establish computational repeatability. Comparing its predictions with held-out physical measurements can test a different proposition. Neither alone proves safe use in all environments.",
      "The commercial opportunity may therefore arrive as an integration with existing CAD, simulation and laboratory systems, rather than a new universal design tool. A small manufacturer facing expensive repeat tests might pay for a review that can identify needless rework and missing validation evidence. A large engineering company might value traceability between design revisions and test results. These are customer hypotheses, not validated savings.",
      "A credible experiment would choose a modest, non-safety-critical component, define acceptance criteria in advance, compare operations against a conventional engineer-led workflow, and track test time, material costs, failed assumptions and physical measurement errors. It would report where the accelerated design process performs worse, not simply exhibit successful parts.",
      "There is a wider consequence. The most interesting proprietary assets might be the accumulated relationships between design decisions, simulation assumptions and physical outcomes. Designs alone can be generated cheaply. Carefully documented experience of what does and does not work is harder to obtain.",
      "The companies that learn to capture that experience without pretending simulation is reality may create a durable advantage. The future of physical AI is not a world in which engineers stop testing. It is a world in which the economics of deciding what to test become much more important."
    ],
    "sources": [
      [
        "Andreessen Horowitz, Big Ideas 2027: Part 1 (16 Dec 2026).",
        "https://a16z.com/newsletter/big-ideas-2027-part-1/"
      ],
      [
        "NASA-STD-7009B, Standard for Models and Simulations (2024).",
        "https://standards.nasa.gov/standard/nasa/nasa-std-7009"
      ]
    ],
    "kind": "Perspective",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 3
  },
  {
    "id": "ai-patch-release",
    "section": "Systems",
    "title": "When the AI writes the patch, who owns the release?",
    "deck": "The rise of autonomous software maintenance puts a familiar problem in unfamiliar hands: deciding which changes may reach production.",
    "lead": "It is easy to celebrate an agent that fixes a bug. It is harder to decide whether that agent should be allowed to ship the fix.",
    "body": [
      "The difference is becoming commercially significant. As coding assistants develop into agents that inspect repositories, create branches and propose modifications, enterprises may increasingly receive competent software changes from parties outside their own engineering teams. Andreessen Horowitz's 2027 predictions contemplate precisely this evolution, alongside greater use of evaluation and formal methods.",
      "The software supply chain already has mechanisms for evaluating changes. Required checks, protected branches, review rules and deployment controls are established tools. GitHub's own documentation explains how required checks can restrict merging and how an organisation can designate a particular integration as the expected source of a check. NIST's Secure Software Development Framework includes provenance and security requirements for software releases. The SLSA framework describes verifiable provenance for software artifacts.",
      "AI does not render these practices obsolete. It increases the frequency and diversity of changes they may need to govern.",
      "Consider a contracted software maintenance provider. Its agent identifies an error, proposes a patch and produces a passing test report. Between the evaluation and the intended merge, another authorised contributor changes the code. The earlier tests may no longer establish what they seemed to establish. Even a technically correct patch might conflict with the purchaser's maintenance window, security policy or approval requirements.",
      "The organisation receiving the proposal needs to answer several materially different questions: did the patch pass meaningful checks; is the tested software the software being released; is the change permitted; and who accepts responsibility for the result?",
      "A single score cannot answer them all.",
      "A test suite describes a set of properties under particular conditions. It does not define who can deploy a change, grant the rights to release it, or ensure that an organisation's operating conditions have remained unchanged. Nor can a formal proof of a particular specification establish that every decision-relevant property was included in the specification.",
      "A plausible emerging market sits between development tools and the people accountable for production. Its purpose would be to make the existing checks usable when AI-generated changes arrive from many sources, using different tools, under different commercial arrangements.",
      "Such a company should begin by integrating with existing infrastructure rather than replacing Git hosting, CI platforms or identity systems. It could help an enterprise inventory the checks on external contributions, make evaluations easier to inspect, and expose ambiguity about what has been authorised. Low-risk changes with straightforward rollback may be treated differently from modifications with permanent consequences or expansive access.",
      "There is a special danger in designing these products around automatic approval. Every new convenience creates a new dependency. If a test provider is compromised, a check incomplete, or a specification wrong, a reassuring interface may conceal the problem. The product must display unresolved questions and support refusal and escalation. It should be evaluated against intentionally stale, wrong and incomplete evidence, as well as valid changes, preferably with independent oversight.",
      "An initial pilot need not touch production. A customer could supply anonymised records from historical pull requests and ask whether a new review workflow reliably identifies changes that would have required additional checks. Compare its judgement with the organisation's actual engineering policies and independent reviewers. Measure material omissions, false alarms, time taken and changes in reviewer workload.",
      "Only after a shadow-mode pilot establishes its limitations should the organisation decide whether any part of the process can be automated.",
      "The real advance may not be that machines write perfect code. It may be that organisations learn to absorb far more machine-generated work without losing the ability to determine what they have accepted and why."
    ],
    "sources": [
      [
        "Andreessen Horowitz, Big Ideas 2027: Parts 1–2 (16 Dec 2026).",
        "https://a16z.com/newsletter/big-ideas-2027-part-2/"
      ],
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
    "minutes": 3
  },
  {
    "id": "science-road-not-taken",
    "section": "Science",
    "title": "Science's overlooked dataset: the road not taken",
    "deck": "Training AI to perform research may require learning from the experiments researchers abandoned, corrected and could not explain.",
    "lead": "A scientific paper is a polished account of a result. A research laboratory is a less orderly place. Instruments fail, sample preparations drift, measurements conflict with expectations and promising ideas turn out not to work.",
    "body": [
      "These episodes are rarely the centrepiece of a publication. Yet they may contain valuable information for an AI system trying to learn how science is actually performed.",
      "In the first part of its 2027 predictions, Andreessen Horowitz explores the possibility of training models on the activities of scientists, drawing attention to experimental notebooks, instrument records and simulations. The argument is compelling, but it also raises a question: which of those records can support reliable learning?",
      "An experiment that produces an unanticipated outcome can be informative. It can also be uninformative because the protocol failed. These cases should not be conflated.",
      "Imagine a laboratory testing an intervention against a control. An apparently negative result might reflect insufficient statistical power, errors in sample preparation, a defective instrument or a genuinely absent effect under the tested conditions. A notebook entry saying \"didn't work\" cannot distinguish those explanations. Conversely, a positive-looking signal need not establish the intended causal result if selection and measurement decisions confound it.",
      "Building a scientific AI from records of outcomes therefore requires more than transcribing notebooks. The data must preserve the question, relevant methods, attempted procedures, controls and limitations. It must distinguish the scientist's provisional interpretation from an independently supported conclusion.",
      "This distinction matters because an AI model can learn a laboratory's habits as readily as it can learn a laboratory's expertise. A distinctive workflow may reflect genuine tacit knowledge, but it may also reproduce its blind spots.",
      "The FAIR principles for scientific data stewardship, published in 2016, already emphasised making data findable, accessible, interoperable and reusable, including to machines. The W3C PROV ontology provides vocabulary for expressing the origin, derivation and responsible actors of records. These provide useful foundations; neither automatically establishes the validity of an experimental conclusion.",
      "The richest opportunity may lie in comparing successive investigator decisions: why a protocol changed, why an anomaly triggered further tests, and why a result was not pursued. These are the moments where judgement manifests itself.",
      "A serious effort to use such material should not erase failed attempts or automatically equate the judgement of an expert with ground truth. It should preserve uncertainty and the distinction between technical failures and negative experimental results. Independent adjudication becomes especially important where the source records are incomplete or interpretations conflict.",
      "There are institutional obstacles. Laboratories may regard protocols, negative results and instrument records as commercially sensitive. Research involving humans can entail additional consent and privacy requirements. Data contracts must specify ownership, permitted uses and whether training is authorised. A useful archive is not automatically an ethically or legally available training corpus.",
      "The first valuable service may be mundane. Help one research group retrieve previously attempted experiments, detect missing controls in its own records and identify questions that still require evidence. A successful initial deployment would make investigators' existing work easier rather than promising autonomous discoveries.",
      "Then compare whether an AI assistant trained or evaluated with properly curated histories performs better on new research tasks. Use held-out studies, assess both successful and failed decisions, and avoid rewarding a system simply because its answers resemble the historical scientist's narrative.",
      "The success criterion is not how many papers it generates. It is whether it makes research decisions that withstand further evaluation.",
      "The next great dataset for scientific AI might therefore look less like an archive of Nobel Prize papers and more like the annotated working notebooks of ordinary researchers. Its value would reside in the record of uncertainty, judgement and correction: the reality of science before the prose has been polished."
    ],
    "sources": [
      [
        "Andreessen Horowitz, Big Ideas 2027: Part 1, Lisha Li (16 Dec 2026).",
        "https://www.a16z.news/p/big-ideas-2027-part-1"
      ],
      [
        "Wilkinson et al., The FAIR Guiding Principles for scientific data management and stewardship, Scientific Data 3, 160018 (2016).",
        "https://doi.org/10.1038/sdata.2016.18"
      ],
      [
        "W3C, PROV-O: The PROV Ontology (2013).",
        "https://www.w3.org/TR/prov-o/"
      ]
    ],
    "kind": "Perspective",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 3
  },
  {
    "id": "interview-after-coding",
    "section": "Society",
    "title": "The interview after the coding interview",
    "deck": "When excellent code can be generated in minutes, assessing a person's ability to correct, improve and take responsibility for AI-generated work becomes more interesting.",
    "lead": "A conventional technical interview rewards a candidate who produces an answer under artificial constraints. An AI-enabled workplace, by contrast, increasingly asks people to inspect, improve and verify answers produced quickly by machines.",
    "body": [
      "Andreessen Horowitz's 2027 predictions propose that interviews will become more concerned with how candidates revise AI responses. This is a useful hypothesis, not a verdict that conventional interviews have already become obsolete.",
      "Suppose two candidates are given an automated analysis of four fictional data tables. One candidate accepts it immediately. Another notices that missing entries were counted in the denominator, fixes the error and checks that an ordinary input still produces the expected result. A third recognises that the report is ambiguous about the intended measurement and requests clarification before proceeding.",
      "Traditional interview scoring might reward the second candidate with the right numerical answer. A richer exercise would also ask whether the candidate understood the source of the error, preserved existing valid behaviour, and recognised uncertainty.",
      "Not every task should require an elaborate agent workflow. Most routine tasks benefit from an uncomplicated answer. The most skilled operator may be the one who knows when additional computation is unnecessary, when a direct calculation is sufficient, and when human judgement should override a model suggestion.",
      "In December 2026, a16z announced its investment in Manifest, the company associated with Harbor, describing a shared representation for tasks and infrastructure for evaluating agents. Harbor's public documentation describes configurable task environments. That capability could be used to develop reproducible technical exercises alongside more conventional work samples.",
      "But an agent evaluation is not automatically a valid human assessment. Changing the model, interface, allowed tools or time limit can change what the task measures. Giving candidates undisclosed differences in available assistance could make comparisons misleading. Whether the resulting scores predict job performance is an empirical question.",
      "A good revision exercise should contain at least three types of challenge: a clear defect, an ordinary case where no correction is necessary, and an ambiguous result for which the appropriate response might be to ask a question.",
      "A candidate can then be evaluated on the quality of the correction, the preservation of correct behaviour, the explanation of their decisions, and their ability to communicate limits. An interviewer should distinguish a deterministic test of a particular answer from the more subjective evaluation of an explanation. Human review remains valuable.",
      "This principle matters beyond recruitment. Managers evaluating AI-assisted work should recognise that output quality alone does not establish how a person reached a result, how much effort was involved, or whether the result is safe to use.",
      "A specialised platform might begin as a collection of job-relevant revision tasks for small teams, or as a training tool that helps engineers practise reviewing generated work. It should not present a synthetic benchmark score as a universal measure of intelligence or professional competence.",
      "Before using scores to inform employment decisions, designers need to examine role relevance, repeatability, accessibility and fairness. Candidates should have a transparent process and reasonable opportunities to describe constraints. The problem is to design meaningful work samples, not to invent a new automated filter with impressive-looking numbers.",
      "There is a more humane interpretation of AI's effect on work. If producing a first draft becomes less scarce, the qualities that matter include discernment, patience with ambiguity, the courage to reject plausible nonsense and the ability to improve a system without making it less reliable.",
      "A well-designed interview might finally give those qualities room to be seen."
    ],
    "sources": [
      [
        "Andreessen Horowitz, Big Ideas 2027: Part 2 (16 Dec 2026).",
        "https://www.a16z.news/p/big-ideas-2027-part-2"
      ],
      [
        "Andreessen Horowitz, Investing in Manifest (15 Dec 2026).",
        "https://a16z.com/announcement/investing-in-manifest/"
      ],
      [
        "Harbor, Task Environment documentation.",
        "https://github.com/harbor-framework/harbor/blob/main/docs-mintlify/tasks/environment.mdx"
      ]
    ],
    "kind": "Perspective",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 3
  },
  {
    "id": "agent-economy-institutions",
    "section": "Industry",
    "title": "The agent economy needs an institution, not just an interface",
    "deck": "As AI systems increasingly negotiate and buy on our behalf, the infrastructure that matters may be how commitments are understood, authorised and resolved.",
    "lead": "Imagine asking an assistant to arrange a small business's recurring procurement. The assistant receives three quotations, negotiates a discount and selects a supplier. Its conversation looks sensible. The resulting commitment, however, is quite different from a friendly exchange of messages.",
    "body": [
      "Who is the purchaser? Does the assistant have authority to make a recurring rather than one-time purchase? What happens if delivery dates change, the chosen supplier cannot perform, or circumstances change before the payment is made?",
      "The economics of agent-to-agent commerce will depend on the answers to such questions.",
      "Andreessen Horowitz's 2027 predictions include agents coordinating purchases, negotiating with one another and arranging real-world services through conversational channels. These ideas describe a plausible evolution of digital commerce, but they also expose an old institutional problem.",
      "A marketplace is not only a search interface. It is a collection of rules, identities, relationships, commitments and dispute mechanisms. Humans working inside businesses learn those distinctions over years of practice. An AI system may produce an attractive bargain without understanding which commitments it may make.",
      "The initial commercial opportunity is likely to be narrower than a universal clearinghouse for agentic commerce. Procurement teams have recurring spend categories, existing suppliers, defined approval processes and familiar disputes. A workflow that improves one of these areas under controlled conditions gives a founder a better route to actual customers than a marketplace that immediately needs thousands of buyer and seller agents.",
      "The parties to a transaction need more than a transcript. A quoted price may not include delivery. A favourable discount may require a larger order. A negotiation may be provisional until explicitly accepted. An instruction to research suppliers is different from permission to enter a contract.",
      "Existing identity, commerce and payment infrastructures already offer extensive mechanisms for authorisation, settlement, recordkeeping and disputes. New systems should be built with those existing institutions rather than assume that a new AI interface replaces them.",
      "Start with a purchasing workflow that makes no binding payments. A buyer supplies a requirement, approved vendors and a spending constraint. A supervised AI assistant collects fictional or permitted quotations and returns a comparison for human review. It may propose a next step, but it cannot commit funds.",
      "This narrower product could establish whether the AI saves procurement staff time, makes terms easier to compare and reduces misunderstandings. In a later stage, a business could decide whether to permit execution of a specific class of low-risk transactions through its existing procurement system.",
      "The measures that matter include time to a valid quotation, material omissions of terms, rejected proposals, erroneous commitments and ease of resolving discrepancies. The system would need to handle both normal requests and ambiguous instructions. A prototype that succeeds only in a frictionless demonstration has not yet established commercial value.",
      "The first era of digital commerce connected consumers to product catalogues. A later era made platforms central to discovery, payment and fulfilment. Agent-assisted commerce could reorganise how requirements reach sellers and how offers are compared.",
      "If that happens, the durable participants may be those that solve the unglamorous problems of dependable delegation, transparent commitments and disputes across multiple channels. The interface that negotiates most convincingly is not necessarily the system that businesses can most confidently use.",
      "There is a public interest here, too. Automated negotiations should not silently remove meaningful customer control. A good intermediary should make terms clear and leave a practical route to challenge mistakes.",
      "Intelligence may become an important input into economic coordination. It is not a substitute for the institutions that give that coordination meaning."
    ],
    "sources": [
      [
        "Andreessen Horowitz, Big Ideas 2027: Part 2 (16 Dec 2026).",
        "https://www.a16z.news/p/big-ideas-2027-part-2"
      ]
    ],
    "kind": "Perspective",
    "date": "December 2026",
    "byline": "Frontier Stack Journal",
    "minutes": 3
  },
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
