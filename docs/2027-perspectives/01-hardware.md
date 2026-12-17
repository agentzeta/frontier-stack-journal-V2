# Hardware's next bottleneck is proof, not design
DECK: AI could accelerate physical engineering. The valuable infrastructure may be what turns a promising simulation into a decision an engineer can defend.
DESK: PHYSICAL AI / ENGINEERING
A designer can now ask a model for ten variants of a component before lunch. A factory cannot necessarily manufacture ten variants before dinner. The gap between those two clocks is where the next frontier of AI-assisted engineering becomes interesting.

In its 2027 predictions, Andreessen Horowitz argues that creative physical design may follow code as a major AI use case, while acknowledging that the physical world is less deterministic. This is not simply a prediction that CAD will acquire a chatbot. It implies a changing relationship between search, verification and capital expenditure.

## The price of a second attempt

A software team can compile a candidate, run an automated test and discard the change. A mechanical engineer must contend with material variation, tolerances, meshing assumptions, supplier availability and, ultimately, the behaviour of manufactured parts. Simulation can reduce the number of experiments but cannot make them unnecessary.

Imagine a team optimising a pressure-loaded bracket. An AI suggests a lighter geometry that passes a numerical stress analysis. The result is useful only in relation to the assumed loads, material model, boundary conditions, mesh resolution and intended manufacturing process. Changing the supplier or alloy may change which assumptions are defensible. A physical test might reveal a failure mechanism absent from the simulation. The winning team is the one that learns quickly from such discrepancies, not necessarily the one that generates the most geometry.

This is why the metaphor of continuous integration needs care. Modern software engineering gives us reusable test environments. Hardware needs something additional: an account of the relationship between digital predictions and observations of particular physical specimens.
## A well-established discipline meets a new interface

Verification and validation of models are not new. NASA's standard for models and simulations, NASA-STD-7009B, describes requirements for model development, use and defined acceptance criteria. Engineers have long understood that a computationally sound numerical model and a sufficiently representative model of physical behaviour are different achievements.

What AI changes is the volume and pace of candidate designs. The task is to make established engineering disciplines practical at that new pace.
---PAGE---
## A ledger of decisions, not a leaderboard of designs

An effective engineering workflow would preserve the circumstances of each result: what was being assessed, which assumptions were used, how the measurement was obtained, where uncertainty remains, and which human engineer accepted the conclusion.

Tests would be chosen for their ability to eliminate consequential uncertainty. Repeating a simulation under identical assumptions can establish computational repeatability. Comparing its predictions with held-out physical measurements can test a different proposition. Neither alone proves safe use in all environments.

The commercial opportunity may therefore arrive as an integration with existing CAD, simulation and laboratory systems, rather than a new universal design tool. A small manufacturer facing expensive repeat tests might pay for a review that can identify needless rework and missing validation evidence. A large engineering company might value traceability between design revisions and test results. These are customer hypotheses, not validated savings.

## What would demonstrate value?

A credible experiment would choose a modest, non-safety-critical component, define acceptance criteria in advance, compare operations against a conventional engineer-led workflow, and track test time, material costs, failed assumptions and physical measurement errors. It would report where the accelerated design process performs worse, not simply exhibit successful parts.

There is a wider consequence. The most interesting proprietary assets might be the accumulated relationships between design decisions, simulation assumptions and physical outcomes. Designs alone can be generated cheaply. Carefully documented experience of what does and does not work is harder to obtain.

The companies that learn to capture that experience without pretending simulation is reality may create a durable advantage. The future of physical AI is not a world in which engineers stop testing. It is a world in which the economics of deciding what to test become much more important.

SOURCES
Andreessen Horowitz, Big Ideas 2027: Part 1 (16 Dec 2026). https://a16z.com/newsletter/big-ideas-2027-part-1/
NASA-STD-7009B, Standard for Models and Simulations (2024). https://standards.nasa.gov/standard/nasa/nasa-std-7009
