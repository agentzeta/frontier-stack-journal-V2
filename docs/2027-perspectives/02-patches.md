# The patch passed. Then the branch moved.

A release manager faces a question that a green test report leaves open.

At 10.03 a maintenance agent finishes a patch. At 10.07 a colleague merges a change to the same service. At 10.10 the release manager opens the first report. Which version did the tests cover?

This fictional handover captures a problem that predates coding agents. A test describes the code that ran, under the conditions in which it ran. The release manager needs to know whether the proposed change still works in the version about to reach users.

GitHub’s protected branches can require status checks and reviews. A team can choose how strictly to require a branch to be current. Build provenance adds a different piece of evidence by recording how a particular artifact came into existence.

Those records help untangle a disagreement. A contractor may be right that its change passed every agreed test. The customer may be equally right to insist on another run after the dependency changed. Neither record alone settles the customer’s release policy.

A useful trial would give reviewers a month of historical changes, with the outcome concealed. Ask them which need a new test and which can proceed. Count unnecessary reruns alongside missed regressions. A system that sends every patch back to the queue may look safe while making an emergency repair slower.

The best question to put to the agent at 10.10 is a small one. Show me what changed after the last successful test.

[GitHub, About protected branches.](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)

[NIST SP 800-218, Secure Software Development Framework v1.1 (2022).](https://csrc.nist.gov/pubs/sp/800/218/final)

[SLSA v1.2, Provenance.](https://slsa.dev/spec/v1.2/provenance)
