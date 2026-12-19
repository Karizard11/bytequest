# ByteQuest 10.0 · AI workshop

Open **Courses → AI & agents**. Choose **Start with AI** for a first course or **Try a model lab** for a live numerical experiment. Each of the ten courses has ten modules of ten activities. All content runs on this device. No account, paid service or API key is required.

## Choose a route

- **New to AI** · Working with AI → Prompt engineering → Vibe coding. Practice choosing a suitable task, checking evidence, drafting instructions and testing a screen with fictional data.
- **Software delivery** · Learn Python through lesson 45 and try the first Software Testing module. Then choose Vibe engineering and AI evaluation and operations.
- **Model building** · Build AI with Python → Language models from scratch → Retrieval and RAG. The existing Machine Learning, PyTorch and TensorFlow tracks provide further practice.
- **Automation** · AI agents and tools → Create AI agent skills. The skill course can also be taken straight after prompting. You can write a skill without programming a script.

## Try these experiments

1. **Model fitting** · In Build AI with Python, open lesson 5. Raise Weight twice. The prediction bars should reach their targets. Change Bias by one and watch all predictions move. Return it to zero. Check the result and answer the follow-up. In lesson 100 you implement parameter updates in Python.
2. **Tiny language model** · In Language models from scratch, open lesson 5. Each line is a short trip. Add another line containing harbor east and watch the word counts change. The model estimates which word follows harbor. It cannot look up actual sailings.
3. **Evidence search** · Retrieval and RAG lesson 5 counts distinct literal matches. Compare a query with only the terminal name against one including the route code. Later modules explain learned embeddings. This local word matcher does not run an embedding model.
4. **Skill writing** · Create AI agent skills lesson 9 accepts a restricted text-only skill with a lowercase name, a description and numbered instructions. Check the sample if the YAML markers are unfamiliar. Lesson 100 exports the folder with an example evaluation file and selection tests. Read and test it in the intended client before relying on it.

## Reading your results

**Module notes** explains the three main ideas. **Show a worked solution** reveals an example. The game remembers your draft and progress between checks. Replaying a lesson lets you practice without earning duplicate XP. In coding tasks, Run code executes your Python against multiple inputs. A different correct solution can pass.

Assistant replies and operational scenarios are prepared simulations. Writing checks inspect specific fields and structure. A prompt can pass those checks and still need better wording. Skill validation covers only the classroom format. It cannot predict activation in every agent. Kiosk exports are prototypes built from sample data. No live tickets are issued.

**Export work** saves a ZIP containing the lesson review and applicable files. The browser downloads the archive. In the Unreal edition, use the folder shown after export. Check the source and compare real model outputs separately if you use these files outside the game.

## Module directory

### Working with AI

No coding experience needed. Use an assistant for everyday work, check claims and protect private information.

- **1–10** Choosing a helper · Automation, Drafting, Human judgment
- **11–20** Understanding a reply · Prompt, Context, Generation
- **21–30** Delegating a task · Goal, Scope, Approval
- **31–40** Checking facts · Claim, Evidence, Uncertainty
- **41–50** Protecting a passenger · Minimization, Redaction, Aggregation
- **51–60** Summarizing a record · Extraction, Summary, Caveat
- **61–70** Making comparisons · Criterion, Common unit, Trade-off
- **71–80** Learning with a tutor · Prediction, Hint, Transfer
- **81–90** Reviewing fairness · Coverage, Subgroup result, Escalation
- **91–100** Public communication · Attribution, Disclosure, Correction

**Final project** · Verified passenger bulletin

### Prompt engineering

Start with Working with AI or a task you know. Write useful requests, compare candidate answers and test revisions.

- **1–10** The first request · Action, Audience, Result
- **11–20** Supplying context · Source, Boundary, Unknowns
- **21–30** Constraints that agree · Requirement, Preference, Conflict
- **31–40** Learning from examples · Zero-shot, Few-shot, Counterexample
- **41–50** Shaping the output · Fields, Type, Missing value
- **51–60** Breaking down work · Decomposition, Intermediate check, Dependency
- **61–70** Asking questions · Ambiguity, Clarification, Assumption
- **71–80** Comparing revisions · Baseline, Controlled change, Fixed cases
- **81–90** Measuring prompt quality · Rubric, Repeat trials, Reserved set
- **91–100** Reusable prompts · Template, Placeholder, Version record

**Final project** · Reusable support prompt

### Vibe coding

Basic prompting. No programming needed to start. Prototype a small interface with AI, inspect the result and iterate with fictional data.

- **1–10** A disposable prototype · Question, Mock data, Stop rule
- **11–20** A visible slice · Screen, Interaction, Visible response
- **21–30** Directing layout · Hierarchy, Grouping, Contrast
- **31–40** Changing state · Initial state, Transition, Reset
- **41–50** Handling absent data · Loading, Empty result, Failure
- **51–60** Useful iteration · Reproduction, Expected behavior, Observed behavior
- **61–70** Trying alternatives · Variant, Constant, Measure
- **71–80** Accessible interaction · Keyboard path, Text cue, Narrow layout
- **81–90** Recovering a draft · Checkpoint, Difference, Revert
- **91–100** Prototype handoff · Walkthrough, Known gap, Handoff

**Final project** · Ferry kiosk prototype

### Vibe engineering

Python through lesson 45 and basic Software Testing. Review AI-generated changes, write real Python, catch regressions and prepare a release.

- **1–10** Reading a codebase · Entry point, Contract, Project guidance
- **11–20** Defining done · Acceptance example, Boundary, Invariant
- **21–30** Writing tests first · Failing test, Minimal fix, Regression test
- **31–40** Reviewing a patch · Diff, Scope creep, Review comment
- **41–50** Verifying generated code · Return value, Input variation, Independent check
- **51–60** Refactoring responsibly · Pure function, Naming, Equivalence
- **61–70** Failure handling · Validation, Atomic change, Retry safety
- **71–80** Checking the integration · Unit test, Integration test, End-to-end test
- **81–90** Controlled delivery · Release gate, Canary, Rollback
- **91–100** Ownership after launch · Traceability, Monitoring, Accountability

**Final project** · Reviewed reservation rule

### Build AI with Python

Python through lesson 45. Basic arithmetic is enough. Fit a predictor, calculate loss and train a model locally without external packages.

- **1–10** Choosing the prediction · Feature, Target, Observation
- **11–20** Building a baseline · Baseline, Mean, Absolute error
- **21–30** A first model · Weight, Bias, Prediction
- **31–40** Measuring mistakes · Residual, Squared error, Mean squared error
- **41–50** Learning a weight · Gradient, Learning rate, Update
- **51–60** Training repeatedly · Epoch, Batch, Overshoot
- **61–70** From scores to classes · Score, Threshold, False alarm
- **71–80** A tiny neural network · Neuron, ReLU, Hidden layer
- **81–90** Testing generalization · Validation set, Test set, Overfitting
- **91–100** Handing over a model · Inference, Distribution shift, Model card

**Final project** · Trained crossing-time predictor

### Language models from scratch

Python lists, loops and dictionaries. Train a tiny text generator, inspect probabilities and explore transformer concepts.

- **1–10** Starting with text · Corpus, Token, Vocabulary
- **11–20** Tokenization choices · Character unit, Subword, Pair merge
- **21–30** Counting neighbors · Bigram, Transition count, Boundary marker
- **31–40** Turning counts into chances · Condition, Normalization, Smoothing
- **41–50** Generating a sequence · Greedy choice, Sampling, Stop condition
- **51–60** Remembering context · History, Trigram, Sparsity
- **61–70** Vectors and similarity · Embedding, Dot product, Similarity
- **71–80** Inside attention · Query, Key, Value
- **81–90** Adapting a model · Pretraining, Fine-tuning, Retrieval
- **91–100** Responsible generation · Held-out sequence, Hallucination, Abstention

**Final project** · Local route language model

### Retrieval and RAG

Start with Working with AI. Python for the coding labs. Build document search, rank evidence and check citations for a grounded assistant.

- **1–10** Choosing a source · Knowledge base, Retrieval, Grounding
- **11–20** Organizing documents · Document ID, Metadata, Version
- **21–30** Splitting passages · Chunk, Overlap, Heading
- **31–40** Searching by keyword · Token set, Intersection, Exact identifier
- **41–50** Searching by meaning · Vector, Semantic search, Hybrid search
- **51–60** Ranking results · Top k, Reranking, Cutoff
- **61–70** Access and freshness · Access filter, Expiry, Provenance
- **71–80** Supporting claims · Citation, Entailment, Completeness
- **81–90** Testing retrieval · Relevant set, Precision, Recall
- **91–100** Diagnosing a pipeline · Retrieval failure, Generation failure, Regression set

**Final project** · Evidence-based timetable search

### AI agents and tools

Familiarity with prompts and simple records. Design a bounded agent, inspect tool requests and recover from failures.

- **1–10** Choosing an architecture · Rule, Workflow, Agent
- **11–20** Describing a tool · Tool name, Parameter, Result contract
- **21–30** Following a tool call · Proposal, Execution, Observation
- **31–40** Structured arguments · Schema, Range check, Business rule
- **41–50** MCP concepts · Resource, MCP tool, Prompt template
- **51–60** Least privilege · Read access, Write access, Confirmation
- **61–70** Managing context · Working state, Handoff, Untrusted content
- **71–80** Limiting loops · Turn budget, Call budget, Exit condition
- **81–90** Recovering safely · Timeout, Request identity, Reconciliation
- **91–100** Verifying the outcome · Trace, State check, Escalation

**Final project** · Reservation assistant rehearsal

### Create AI agent skills

Understand a repeated task. No scripting required. Write portable SKILL.md files, check activation cases and export a reusable skill.

- **1–10** Recognizing a skill · One-off prompt, Reusable skill, Repository guidance
- **11–20** Organizing a package · Skill directory, Entry file, Relative path
- **21–30** Writing metadata · Frontmatter, Name, Description
- **31–40** Defining activation · Positive request, Near miss, Scope boundary
- **41–50** Writing instructions · Input contract, Procedure, Output contract
- **51–60** Managing references · Progressive disclosure, Reference document, Asset
- **61–70** Optional automation · Script, Dependency, Inspection
- **71–80** Testing selection · Trigger test, False positive, False negative
- **81–90** Judging the result · Paired comparison, Assertion, Holdout
- **91–100** Publishing a skill · Version note, Package review, Host rehearsal

**Final project** · Portable ferry notice skill

### AI evaluation and operations

Fractions and basic testing. Python for the coding labs. Design fair experiments, score repeated trials and decide when to ship.

- **1–10** Defining success · Outcome, Metric, Guardrail
- **11–20** Choosing evaluation data · Representative case, Edge case, Untouched test set
- **21–30** Designing a grader · Exact check, Rubric, Human review
- **31–40** Reading error counts · True positive, False positive, False negative
- **41–50** Comparing candidates · Paired input, Order bias, Blind review
- **51–60** Repeated reliability · First attempt, Any success, All successful
- **61–70** Managing latency · First response, Completion time, Tail latency
- **71–80** Budgeting requests · Input cost, Output cost, Cost per success
- **81–90** Monitoring change · Drift, Segment, Alert threshold
- **91–100** Making a release decision · Baseline comparison, Stop condition, Recovery check

**Final project** · AI release decision
