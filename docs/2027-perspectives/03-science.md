# Science's overlooked dataset: the road not taken
DECK: Training AI to perform research may require learning from the experiments researchers abandoned, corrected and could not explain.
DESK: SCIENCE & DISCOVERY
A scientific paper is a polished account of a result. A research laboratory is a less orderly place. Instruments fail, sample preparations drift, measurements conflict with expectations and promising ideas turn out not to work.

These episodes are rarely the centrepiece of a publication. Yet they may contain valuable information for an AI system trying to learn how science is actually performed.

In the first part of its 2027 predictions, Andreessen Horowitz explores the possibility of training models on the activities of scientists, drawing attention to experimental notebooks, instrument records and simulations. The argument is compelling, but it also raises a question: which of those records can support reliable learning?

## Knowing what was attempted

An experiment that produces an unanticipated outcome can be informative. It can also be uninformative because the protocol failed. These cases should not be conflated.

Imagine a laboratory testing an intervention against a control. An apparently negative result might reflect insufficient statistical power, errors in sample preparation, a defective instrument or a genuinely absent effect under the tested conditions. A notebook entry saying "didn't work" cannot distinguish those explanations. Conversely, a positive-looking signal need not establish the intended causal result if selection and measurement decisions confound it.

Building a scientific AI from records of outcomes therefore requires more than transcribing notebooks. The data must preserve the question, relevant methods, attempted procedures, controls and limitations. It must distinguish the scientist's provisional interpretation from an independently supported conclusion.

This distinction matters because an AI model can learn a laboratory's habits as readily as it can learn a laboratory's expertise. A distinctive workflow may reflect genuine tacit knowledge, but it may also reproduce its blind spots.
## An old ambition, a new scale

The FAIR principles for scientific data stewardship, published in 2016, already emphasised making data findable, accessible, interoperable and reusable, including to machines. The W3C PROV ontology provides vocabulary for expressing the origin, derivation and responsible actors of records. These provide useful foundations; neither automatically establishes the validity of an experimental conclusion.
---PAGE---
## The value of the unfinished record

The richest opportunity may lie in comparing successive investigator decisions: why a protocol changed, why an anomaly triggered further tests, and why a result was not pursued. These are the moments where judgement manifests itself.

A serious effort to use such material should not erase failed attempts or automatically equate the judgement of an expert with ground truth. It should preserve uncertainty and the distinction between technical failures and negative experimental results. Independent adjudication becomes especially important where the source records are incomplete or interpretations conflict.

There are institutional obstacles. Laboratories may regard protocols, negative results and instrument records as commercially sensitive. Research involving humans can entail additional consent and privacy requirements. Data contracts must specify ownership, permitted uses and whether training is authorised. A useful archive is not automatically an ethically or legally available training corpus.

## How an emerging scientific intelligence market might develop

The first valuable service may be mundane. Help one research group retrieve previously attempted experiments, detect missing controls in its own records and identify questions that still require evidence. A successful initial deployment would make investigators' existing work easier rather than promising autonomous discoveries.

Then compare whether an AI assistant trained or evaluated with properly curated histories performs better on new research tasks. Use held-out studies, assess both successful and failed decisions, and avoid rewarding a system simply because its answers resemble the historical scientist's narrative.

The success criterion is not how many papers it generates. It is whether it makes research decisions that withstand further evaluation.

The next great dataset for scientific AI might therefore look less like an archive of Nobel Prize papers and more like the annotated working notebooks of ordinary researchers. Its value would reside in the record of uncertainty, judgement and correction: the reality of science before the prose has been polished.

SOURCES
Andreessen Horowitz, Big Ideas 2027: Part 1, Lisha Li (16 Dec 2026). https://www.a16z.news/p/big-ideas-2027-part-1
Wilkinson et al., The FAIR Guiding Principles for scientific data management and stewardship, Scientific Data 3, 160018 (2016). https://doi.org/10.1038/sdata.2016.18
W3C, PROV-O: The PROV Ontology (2013). https://www.w3.org/TR/prov-o/
