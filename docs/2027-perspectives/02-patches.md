# When the AI writes the patch, who owns the release?
DECK: The rise of autonomous software maintenance puts a familiar problem in unfamiliar hands: deciding which changes may reach production.
DESK: ENTERPRISE AI / SECURITY
It is easy to celebrate an agent that fixes a bug. It is harder to decide whether that agent should be allowed to ship the fix.

The difference is becoming commercially significant. As coding assistants develop into agents that inspect repositories, create branches and propose modifications, enterprises may increasingly receive competent software changes from parties outside their own engineering teams. Andreessen Horowitz's 2027 predictions contemplate precisely this evolution, alongside greater use of evaluation and formal methods.

## A shift in responsibility

The software supply chain already has mechanisms for evaluating changes. Required checks, protected branches, review rules and deployment controls are established tools. GitHub's own documentation explains how required checks can restrict merging and how an organisation can designate a particular integration as the expected source of a check. NIST's Secure Software Development Framework includes provenance and security requirements for software releases. The SLSA framework describes verifiable provenance for software artifacts.

AI does not render these practices obsolete. It increases the frequency and diversity of changes they may need to govern.

Consider a contracted software maintenance provider. Its agent identifies an error, proposes a patch and produces a passing test report. Between the evaluation and the intended merge, another authorised contributor changes the code. The earlier tests may no longer establish what they seemed to establish. Even a technically correct patch might conflict with the purchaser's maintenance window, security policy or approval requirements.

The organisation receiving the proposal needs to answer several materially different questions: did the patch pass meaningful checks; is the tested software the software being released; is the change permitted; and who accepts responsibility for the result?

A single score cannot answer them all.

## Why a good test result is not permission

A test suite describes a set of properties under particular conditions. It does not define who can deploy a change, grant the rights to release it, or ensure that an organisation's operating conditions have remained unchanged. Nor can a formal proof of a particular specification establish that every decision-relevant property was included in the specification.
---PAGE---
## The market is not for another coding agent

A plausible emerging market sits between development tools and the people accountable for production. Its purpose would be to make the existing checks usable when AI-generated changes arrive from many sources, using different tools, under different commercial arrangements.

Such a company should begin by integrating with existing infrastructure rather than replacing Git hosting, CI platforms or identity systems. It could help an enterprise inventory the checks on external contributions, make evaluations easier to inspect, and expose ambiguity about what has been authorised. Low-risk changes with straightforward rollback may be treated differently from modifications with permanent consequences or expansive access.

There is a special danger in designing these products around automatic approval. Every new convenience creates a new dependency. If a test provider is compromised, a check incomplete, or a specification wrong, a reassuring interface may conceal the problem. The product must display unresolved questions and support refusal and escalation. It should be evaluated against intentionally stale, wrong and incomplete evidence, as well as valid changes, preferably with independent oversight.

## A test of the business thesis

An initial pilot need not touch production. A customer could supply anonymised records from historical pull requests and ask whether a new review workflow reliably identifies changes that would have required additional checks. Compare its judgement with the organisation's actual engineering policies and independent reviewers. Measure material omissions, false alarms, time taken and changes in reviewer workload.

Only after a shadow-mode pilot establishes its limitations should the organisation decide whether any part of the process can be automated.

The real advance may not be that machines write perfect code. It may be that organisations learn to absorb far more machine-generated work without losing the ability to determine what they have accepted and why.

SOURCES
Andreessen Horowitz, Big Ideas 2027: Parts 1–2 (16 Dec 2026). https://a16z.com/newsletter/big-ideas-2027-part-2/
GitHub, About protected branches. https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
NIST SP 800-218, Secure Software Development Framework v1.1 (2022). https://csrc.nist.gov/pubs/sp/800/218/final
SLSA v1.2, Provenance. https://slsa.dev/spec/v1.2/provenance
