# Learning to work with AI in ByteQuest

Research notes for the curriculum · 16 December 2026

The design question is what a learner should be able to demonstrate after the assistant is gone. These notes distinguish evidence from design decisions. The exercises proposed here are original teaching examples. No published study evaluates ByteQuest itself.

## Who is this for?

A person who has never programmed should be able to start by deciding whether an AI answer is useful and whether a claim has support. A developer needs practice turning a vague request into a small, testable change. Someone building a model needs to distinguish a learned parameter from an instruction, a retrieved passage or a setting.

The [UNESCO student framework](https://www.unesco.org/en/articles/ai-competency-framework-students) separates human judgment, ethics, technical use and system design. The [OECD and European Commission framework](https://www.oecd.org/en/publications/empowering-learners-for-the-age-of-ai_65cd27d4-en.html) emphasizes critical evaluation alongside creativity. Both are education frameworks. Neither tells us which sequence will work for every adult beginner.

**Course audit.** The current Academy already has Data Analysis, Scientific Python and Machine Learning. Those courses include baselines, validation, error measures and drift. Project Studio covers forecasting, production ML, PyTorch and TensorFlow/Keras. Missing entry points include working with a fallible text assistant, building a small model from first principles, prompt experiments, AI-assisted software delivery, retrieval, tool use and portable skills. Reuse the existing courses for deeper practice.

## What counts as learning?

In [Prather and colleagues’ study of novice programmers](https://arxiv.org/abs/2405.17739), completing a task sometimes concealed misunderstanding. The observations cover 21 sessions, so the results suggest failure modes and do not establish their prevalence. In [Anthropic’s experiment on learning a new Python library](https://www.anthropic.com/research/AI-assistance-coding-skills), the assisted group did worse on a near-term quiz. The participants had prior Python experience. Differences between interaction styles were observational, so we cannot infer that a particular prompt always improves retention.

The [CodeTailor study](https://arxiv.org/abs/2401.12125) explores arranging code as an intermediate form of help. A game can offer clues in stages. Show the requirement, ask for a prediction, expose a counterexample and let the player revise. Later ask for a fresh solution with different data. Keep an assisted pass visible and avoid awarding more points just for asking repeatedly.

A good first assessment might show a confident answer claiming a ferry runs on Sunday. Give the player a timetable that lists weekdays only. The decision is whether to confirm service, deny service or say what the timetable does and does not establish. A later assessment can change the evidence to include an explicit cancellation.


## Prompt design as an experiment

[OpenAI’s prompting guide](https://developers.openai.com/api/docs/guides/prompt-engineering), [Google’s prompting strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies) and [Anthropic’s recommendations](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) converge on a clear task, relevant context and an observable result. They differ on the starting point. Google encourages examples. [OpenAI’s reasoning guidance](https://developers.openai.com/api/docs/guides/reasoning-best-practices) suggests trying a direct instruction first for those models.

[Sclar and colleagues](https://arxiv.org/abs/2310.11324) found large differences across format variants for some tested models. The result depends on the models and tasks used. It does not predict a fixed benefit from any one style today. A useful lab compares multiple representative cases while changing a single prompt feature. Keep the model, inputs, scoring rule and sample count fixed when possible. Record where the revised version performs worse.

**An original exercise.** Ask for a two-line departure board. State the date, supplied source, destination, maximum length and how to handle gaps. Then challenge the prompt with a route that has no recorded departure. Score whether it preserved the time, stayed inside the information supplied and indicated absence. Offer a second case where the correct departure time is midnight. A parser that treats zero as absence will fail here.

**Limit.** A game can check whether a plan includes a source or handles an unknown value. It cannot reliably assess general writing quality by searching for a few magic words. [Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs) help with the shape of an answer. Real applications still need checks on facts, valid ranges and failure cases. A value can have the right type and the wrong meaning.


## Vibe coding and vibe engineering

These are informal terms. [Simon Willison on vibe coding](https://simonwillison.net/2025/Mar/19/vibe-coding/) describes quick experiments where the human judges a result without closely reading the implementation. [His discussion of vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/) puts responsibility for production outcomes on the developer. Teach them as two routes with distinct audiences and end conditions.

**Prototype route.** A harbor dispatcher wants a clearer way to see the next ferry. Start with fake data, ask for one visible change, inspect the preview, compare a failure state and decide whether to discard or revise it. The reward is learning what the user actually needs. Stop before entering personal data or connecting a real service.

**Engineering route.** Reproduce an overbooking report. Write the example where a party exactly fills the remaining seats. Read the proposed change, predict which cases fail and fix the condition. Then try an invalid party of zero. Check unrelated behavior and keep the option to revert. A working screenshot alone cannot demonstrate an accounting rule.

[Codex best practices](https://developers.openai.com/codex/learn/best-practices/) describe recording build commands and completion checks in repository instructions. [Claude Code guidance](https://code.claude.com/docs/en/best-practices) emphasizes verification. [GitHub’s application card](https://docs.github.com/en/copilot/responsible-use/agents) warns that generated reviews may miss issues or flag an imaginary problem. Include one review where the best choice is to keep the existing implementation and explain the evidence.

### How fast is AI-assisted development?

Results depend on the job. [Peng et al.](https://arxiv.org/abs/2302.06590) measured a speedup on a bounded JavaScript task. [METR’s early 2025 trial](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) measured a slowdown for experienced contributors in familiar projects. [METR’s follow-up](https://metr.org/blog/2026-02-24-uplift-update/) discusses changing tools and selection effects. These studies cannot be averaged into an expected speedup for a beginner. In the game, compare total time including review and repair, defects caught and the quality of the explanation. Avoid rewards based on lines generated.


## Making and testing an agent skill

A chat prompt handles a particular request. A repository instruction file can state project-wide expectations such as the test command. A skill packages a repeatable procedure for appropriate requests. A tool is the operation an application exposes. The distinctions matter when choosing what to build. See [Codex project instructions](https://developers.openai.com/codex/guides/agents-md/) and [Codex skills](https://developers.openai.com/codex/skills/).

For portability, use the [Agent Skills specification](https://agentskills.io/specification) as the baseline. The folder and skill name agree. The required SKILL.md contains YAML metadata, including a short name and a description, followed by Markdown instructions. Keep essential steps close to the task. Put longer examples and reference material in files the skill can point to. [Claude Code’s documentation](https://code.claude.com/docs/en/skills) illustrates how host-specific conventions can differ. A game should explain the subset it checks and avoid claiming compatibility with every client.

A realistic submission is a small text-only ferry brief skill. Its job is to turn a supplied sailing record into a notice. Missing fields must stay unknown. It should never book a seat. Give learners two different evaluations.

1. **Selection.** Should an agent reach for the procedure? Test direct requests, paraphrases, unrelated requests and nearby requests such as editing an old notice. [Guidance on descriptions](https://agentskills.io/skill-creation/optimizing-descriptions) explains why close negative cases matter.
2. **Performance.** When invoked, does the procedure preserve the supplied facts and make incomplete evidence visible? Compare against the same requests without the skill or with an earlier version. Hold back some cases. [Guidance on evaluating output](https://agentskills.io/skill-creation/evaluating-skills) describes paired comparisons.

An offline check can validate metadata, paths and expected responses for prepared cases. It cannot predict all future agent choices. Review the package before use and inspect all extra files. [Anthropic’s safety guidance](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) explains why optional scripts deserve the same scrutiny as instructions.


## How learners can build a model locally

A small numerical model makes a better first build than asking a learner to rent compute or meet a framework’s installation requirements. The [linear regression module](https://developers.google.com/machine-learning/crash-course/linear-regression), [loss examples](https://developers.google.com/machine-learning/crash-course/linear-regression/loss) and [gradient descent explanation](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent) provide a path from concrete observations to training. The [interactive neural network exercises](https://developers.google.com/machine-learning/crash-course/neural-networks/interactive-exercises) suggest making one setting adjustable at a time.

Consider a toy crossing time with an observed relationship of two minutes per crate. To isolate the effect of one weight, fix the starting delay at zero. For two crates, the observed time is four minutes. A weight of one predicts two minutes. Squared error is four. For this single observation the slope of squared error with respect to the weight is twice the prediction error times the input, or negative eight. Subtract a tenth of that slope from the old weight to obtain 1.8. The new prediction is 3.6 and the squared error falls to 0.16. A step of one would instead move the weight to nine and worsen the fit. The aim is to watch the model learn from error, then check a separate observation.

The [scikit-learn pitfalls guide](https://scikit-learn.org/stable/common_pitfalls.html) stresses using training data for learned transforms and applying them consistently. Use the [PyTorch quickstart](https://docs.pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html) to bridge hand calculations to an optimizer. Explain when gradients accumulate and where to clear them. Keep the math example distinct from a deep neural network.

[Classification thresholds](https://developers.google.com/machine-learning/crash-course/classification/thresholding) and [metrics](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall) are another useful decision. A model can label every trip on time and still miss every delay. Give players counts, let them move a cutoff and show which mistakes changed. [Nearest neighbors](https://scikit-learn.org/stable/modules/neighbors.html) provides a different model whose predictions can be traced to specific examples.


## From word counts to a language model

[Jurafsky and Martin on n-grams](https://web.stanford.edu/~jurafsky/slp3/3.pdf) and [Karpathy’s character model examples](https://github.com/karpathy/makemore) support a local activity with real training data and observable results. A learner can build a table from three short sample routes. If the token “Bay” precedes “East” twice and “West” once, the unsmoothed estimates after Bay are two thirds and one third. Add a Bay West example and the ranking becomes a tie. Explain how to handle unseen words and which tie rule the game uses.

A bigram model sees one previous token. A transformer uses attention to combine information across positions, as introduced in [Vaswani et al.](https://arxiv.org/abs/1706.03762). A word splitter is only one way to build a vocabulary. Compare [subword tokenization](https://huggingface.co/learn/llm-course/chapter2/4) and [byte-pair encoding](https://huggingface.co/learn/llm-course/chapter6/5) after learners understand tokens. Compare a greedy choice with sampling using the [generation strategies guide](https://huggingface.co/docs/transformers/generation_strategies).

[Training a model from scratch](https://huggingface.co/learn/llm-course/chapter1/4), [adapting one with LoRA](https://huggingface.co/docs/peft/main/en/conceptual_guides/lora) and supplying a source in the request change different parts of a system. A frequently changing timetable is a poor thing to memorize in model parameters.

[Lost in the Middle](https://arxiv.org/abs/2307.03172) found position effects on specific models and tasks. Test whether extra text helps. [OpenAI’s analysis of hallucinations](https://openai.com/index/why-language-models-hallucinate/) discusses how scoring can encourage guesses. A well-designed test includes questions the supplied material cannot answer and rewards saying so.


## Retrieval and grounded answers

The [original RAG paper](https://arxiv.org/abs/2005.11401) describes integrating retrieved knowledge with generation. A first exercise can use a small local index. [Bag-of-words features](https://scikit-learn.org/stable/modules/feature_extraction.html) let learners count matches with a pencil. [Cosine similarity](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html) compares normalized directions. A word count vector can have cosine similarity too. Using cosine alone does not imply a model understood synonyms.

The [Sentence Transformers guide](https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html) explains embedding-based retrieval. The [OpenAI guide](https://developers.openai.com/api/docs/guides/retrieval) contrasts meaning with word overlap. A route code like R17 may favor literal matching, while a question about lateness might need a paragraph about delays. Preserve useful headings when splitting a document and consider a [second ranking pass](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html). [Microsoft’s overview](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview) emphasizes access restrictions at retrieval time.

The [RAGAS paper](https://arxiv.org/abs/2309.15217) separates search quality, use of evidence and answer quality. [ALCE](https://arxiv.org/abs/2305.14627) makes citation quality a distinct evaluation target. For a question on tomorrow’s East ferry, include a past schedule, a current West schedule and a current East schedule. Score three observable actions.

- Filter out private and expired records before ranking.
- Identify the passage that answers this specific question.
- Give only the supported time and source, or explain which fact is unavailable.

For the classroom, a visible local search is useful even without a generator. Be explicit about which parts are computed and which results are prepared examples.


## Tools and agents

The [Anthropic architecture guide](https://www.anthropic.com/engineering/building-effective-agents) distinguishes a predetermined workflow from a system where the model chooses actions dynamically. A fixed calculation is often the best solution to a fixed problem. Use a workflow when the order matters and introduce an agent only where the route is genuinely uncertain.

In the [function calling flow](https://developers.openai.com/api/docs/guides/function-calling), the model proposes a call. Application code must decide whether to perform it and return the result. A function request alone is no evidence a reservation exists. A [runner](https://openai.github.io/openai-agents-python/running_agents/) can take more turns, return a result, delegate work or stop at a boundary. Count actions as well as turns. A single response may request several operations.

[Model Context Protocol server concepts](https://modelcontextprotocol.io/docs/learn/server-concepts) describe tools, resources and prompts. In a ferry analogy, a timetable can be a resource, checking seats a tool and planning a visit a prompt template. A skill could describe the procedure that combines them. An agent is the decision-maker in the loop. It may be useful to show these five roles next to one another in a single story.

**Rehearsal.** The passenger asks for availability. Reading the seat count is in scope. Creating a reservation needs a separate instruction and a valid approval. If a confirmed operation times out, query the recorded status or reuse a supported idempotency key for the same request. Do not create a second reservation to find out what happened. [AWS on retry-safe operations](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) explains why a stable request identity matters. [Workflow safety guidance](https://developers.openai.com/api/docs/guides/agent-builder-safety) supports testing boundaries around untrusted data and sensitive actions.


## Evaluating quality and operating a service

[Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) recommend continuing to gather cases and checking changes repeatedly. [Anthropic’s evaluation guide](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) distinguishes software checks, model grading and human review. Exact checks are useful for a number, a file structure or a required application state. Human review is better suited to nuanced tone. A rubric helps reviewers agree on what matters. If using a model as a judge, [MT-Bench research](https://arxiv.org/abs/2306.05685) describes ordering and verbosity biases.

A tangible scoring exercise uses a fixed record of runs rather than a model’s self-report. Suppose the three outcomes are success, failure, success. The group contains at least one success but lacks consistency. For independent trials with the same success probability of 0.8, the chance of at least one success in three attempts is 0.992. The chance all three succeed is 0.512. The independence assumption can fail in practice, especially if a shared dependency is unavailable. The [τ-bench paper](https://arxiv.org/abs/2406.12045) tests repeated reliability and the final data state.

A small release exercise could compare equal-sized groups. Version A resolves 80 of 100 requests at a cost of 160 credits and B resolves 90 at 270. A costs two credits per success and B costs three. Decide whether the improvement is worth the budget and inspect a high-impact subset before shipping. Use fictional credits so pricing changes never invalidate the exercise. Track typical and slow requests separately. [Latency guidance](https://developers.openai.com/api/docs/guides/latency-optimization), [cost guidance](https://developers.openai.com/api/docs/guides/cost-optimization) and [Google’s production readiness rubric](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/) support considering performance, monitoring and quality together.


## Responsible use and product design

The [NIST generative AI profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence) offers a framework for examining risks. It is voluntary guidance. [UNESCO’s guidance for education](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research) discusses privacy and human agency. Use fictional input. Keep names and addresses out of examples where aggregate counts suffice. Teach one permission decision at a time. A lookup assistant needs much less access than a booking service, consistent with [OWASP’s guidance on limiting agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/).

[Datasheets for Datasets](https://arxiv.org/abs/1803.09010) asks developers to document where data came from and what it represents. [Model Cards](https://arxiv.org/abs/1810.03993) connects model reporting with intended use and measured behavior across conditions. A ferry trained entirely on summer trips should carry a limitation about winter service. Check results by route and season so a high total cannot hide a badly served group.

Use the [human-AI interaction guidelines](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/) as a prompt to design for mistakes. A good review screen lets the learner see the source, find the exact unsupported claim, correct it and try again. Label a scripted response as such. Avoid asking beginners to enter credentials or granting tools real permissions just to explain a concept.


## What makes practice feel like a game?

[Research on gamification](https://link.springer.com/article/10.1007/s10648-019-09498-w) finds variation between settings. A score alone is weak evidence of learning. Let the learner change something tangible. Alter a training example, observe which answer becomes more likely, and prove the change on a second example. A correct guess should lead to an opportunity to apply the idea.

The [What Works Clearinghouse guide](https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published) recommends alternating worked examples and problems, revisiting ideas with quizzes and connecting concrete and abstract representations. [PRIMM](https://static.raspberrypi.org/files/curriculum/quickreads/11-Pedagogy_Summary_PRIMM_V4_2023.pdf) moves from predicting the effect of existing code to changing and creating programs. [EEF guidance](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition) emphasizes planning, checking and evaluating one’s own learning.

For an interactive lesson, ask what should happen before showing the result. Let a learner try one change, show the computed difference and preserve the next step on exit. Pair numerical displays with a sentence explaining what moved. Give controls clear labels and make ordering tasks usable without dragging, following [W3C guidance](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html). No time pressure is needed when a learner is still reading a new term.


## Comparison with public courses

| Curriculum | Useful distinction for ByteQuest |
| --- | --- |
| [Elements of AI](https://www.elementsofai.com/) | Start with tasks people recognize, then offer a separate build route. |
| [CS50 AI](https://cs50.harvard.edu/ai/) | Search and decision-making belong in AI education alongside model training. |
| [Fast.ai](https://course.fast.ai/) | A working example gives learners a reason to study implementation details. Make the coding prerequisites visible. |
| [Hugging Face LLM course](https://huggingface.co/learn/llm-course/chapter1/1) | Separate tokenization, datasets, model use and adaptation. |
| [Microsoft Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) | Give retrieval and agents room as distinct builds. |
| [Hugging Face Agents course](https://huggingface.co/learn/agents-course/unit0/introduction) | Show the tool contract and observed results before asking players to evaluate a workflow. |

A game also offers a natural way to distinguish planning from learning. A ferry can find the shortest route with breadth-first search on equal-cost links. A weighted crossing calls for a cost-aware search. A learner can compare both to an agent that estimates long-term returns by trial. See [CS50 search notes](https://cs50.harvard.edu/ai/notes/0/), [Red Blob Games’ illustrated search guide](https://www.redblobgames.com/pathfinding/a-star/introduction.html) and [Hugging Face on Q-learning](https://huggingface.co/learn/deep-rl-course/unit2/q-learning). These are useful extension topics for players who already know loops and tables.


## Offline feasibility review

The current game already runs Python exercises through [Skulpt](https://skulpt.org/) in a worker. It can run functions on several inputs and compare the returned values, so equivalent implementations can pass. A timeout keeps an accidental infinite loop from taking over the interface. Keep these tasks to supported language constructs. Browser Python differs from a full local CPython installation.

A full local conversational model would need distributed weights and an inference runtime. [WebLLM](https://webllm.mlc.ai/docs/) is designed around WebGPU, which [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API) lists as having limited availability. [Transformers.js](https://huggingface.co/docs/transformers.js/custom_usage) can use local models, but those assets need to be provisioned. Requiring one of these would add a hardware or download dependency to an offline game with an embedded Windows browser and portable Linux and Mac builds.

The most useful intersection across these devices is a mix of real small models, deterministic simulations, runnable code and editable artifacts. Count and normalize real token transitions. Update a real regression parameter. Check code by executing examples. Give learners an editable prompt and an explicit checklist rather than implying a model evaluated the prose. Treat prepared assistant transcripts as fiction. A real host is still needed to evaluate how well a skill activates on novel prompts.


## How to assess a prompt fairly

[Denny et al.](https://arxiv.org/abs/2311.05943) describe problems where a learner writes a prompt and the resulting generated code faces tests. A major complication for a classroom is that the same text can produce different code. [StudentEval](https://aclanthology.org/2024.findings-acl.501/) found that sampling can mislead beginners about the quality of their descriptions. A student deserves to see which checks are deterministic and which evidence would require repeated calls to a model.

[The AI Fluency Framework](https://www-cdn.anthropic.com/b383cf6baddbfc72fdf8b0ed533a518e2872d531.pdf) includes deciding whether to delegate a task and judging the result. [Microsoft’s study of asking questions](https://www.microsoft.com/en-us/research/publication/help-me-think-a-simple-prompting-strategy-for-non-experts-to-create-customized-content-with-models/) suggests that an assistant can help elicit missing context. [OpenAI’s introductory prompting guidance](https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt) supports iteration. An effective revision fixes a specific omission or failure.

A beginner can start by completing a short brief. First specify the intended outcome and the facts the assistant may use. Then name a case where the answer should be withheld. Add an example or output form and ask for one checkable result. Export the prompt so that they can try it in a model of their choice. Keep input fields and format constraints separate from judgments of prose quality. Annotated examples can show why an instruction changed without awarding a pass for a particular writing style.


## Feedback that a learner can use

[Form instructions](https://www.w3.org/WAI/tutorials/forms/instructions/) call for visible labels. A hint that disappears on the first keystroke cannot carry the entire brief. [Error suggestions](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) should help the player correct a specific failure. [Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) can announce progress without taking focus. [Color guidance](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) favors words or shapes alongside visual state.

| Situation | Weak feedback | More useful feedback |
| --- | --- | --- |
| A prediction missed by two crates | Incorrect | You predicted eight. The report shows ten. Identify the missing pair before changing the model. |
| A prompt leaves the format unclear | Prompt failed | A dispatcher needs one row per trip. Say which fields should appear in each row. |
| A generated patch mishandles equality | Tests failed | Two places remain and two passengers arrive. Your function rejects them. Trace the comparison at equality. |
| A skill is used for an unrelated request | Bad description | Name the task that should activate the skill and give one similar request that belongs elsewhere. |
| An investigation has no evidence | Try again | The only document covers weekdays. Sunday service is still unknown. |

These are illustrative coaching responses. A factual explanation should stay distinct from the state of a particular exercise. A player needs to know why a result was wrong, what can be changed and whether the next attempt receives guidance.


## Suggested learning sequence after the catalog audit

The numbering below describes recommended routes. Learners should be free to open a later course when they already have its prerequisites.

| Area | First useful experience | Evidence of learning |
| --- | --- | --- |
| 1 · Working with AI | No prior coding | Decide when to delegate, verify claims and prepare an evidence-based brief. |
| 2 · Prompt engineering | Start with a task the learner understands | Write a reusable request and judge two responses against the same criteria. |
| 3 · Vibe coding | Familiarity with prompts | Explore a disposable prototype, inspect a preview and expose a missing state. |
| 4 · Vibe engineering | Functions and boundary tests | Review an implementation, correct its behavior and verify a regression. |
| 5 · Building AI models | Basic Python and arithmetic | Train a small numerical predictor and report behavior on new examples. |
| 6 · Language models | Lists, counts and probabilities | Train a small text model and explain what happens on unfamiliar input. |
| 7 · Retrieval and RAG | Know how a model can make an unsupported claim | Find current evidence and reject an unsupported answer. |
| 8 · Agents and tools | Understand simple data records | Inspect a proposed operation, validate its inputs and confirm the final state. |
| 9 · Agent skills | Know when a task should be delegated | Author a portable skill and define positive, negative and output checks. |
| 10 · Evaluation and operations | Fractions, tests and failure cases | Compare candidates and justify a release decision with measurable evidence. |

### Bridges to existing lessons

Python introduces comparisons at 21, lists at 23, iteration at 32, dictionaries at 43 and returning a value at 45. A practical model course can point to these steps rather than presuming that a complete novice can implement a function. JavaScript introduces functions at 33 and JSON at 43. Software Testing starts with meaningful tests, catching a constant answer and testing a boundary. Use Git and CI/CD for deeper release automation. The existing Machine Learning course covers data splits, fitted transforms, threshold choice and evaluation plans.

A nonprogrammer’s route can start with the first three areas and then visit skill writing. The coding route branches into engineering or model building. Bring the routes together with a problem that combines a source, a proposed action, an expected result and a measurable failure condition.


## How to test this curriculum

The recommendations above are hypotheses to verify with learners. [The Education Endowment Foundation](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/feedback) cautions that feedback can miss its purpose. [Google’s engineering guidance](https://developers.google.com/machine-learning/guides/rules-of-ml) encourages defining metrics early and considering a simpler baseline.

A small supervised playtest can distinguish functionality, usability and learning.

1. Invite a first-time player to locate the course, identify the goal and predict an outcome without coaching. Record the point at which the instructions become unclear.
2. Observe one wrong answer. Ask what the feedback suggests changing. Does it help the player take a different action?
3. Have the player return to the outline, then resume the work. Verify that a saved draft and the next task are where the player expects them.
4. Give a new problem with the same underlying concept and a different surface story. Track independent success separately from guided completion.
5. Ask which results came from running code, which were generated by a small model and which were prepared demonstrations. Confusion here indicates that the product needs clearer labels.
6. Revisit the skill after a delay. A correct immediate retry can reflect short-term recall.

Software tests can verify routes, sample arithmetic, correct and incorrect submissions, export contents and save restoration. They cannot establish that a real student learned the concept. That conclusion needs learner evidence.


An accessibility playtest should include a keyboard-only pass. [W3C keyboard guidance](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) stresses that a playable alternative should avoid timing-dependent keystrokes. Check focus movement after a choice, changing a numeric control, editing text and exporting the result.

### Evidence boundaries

The vendor guides describe their own products. Research studies use different populations and tools. Course comparisons identify design patterns rather than ranking providers. The scenarios, sample data and suggestions for ByteQuest are teaching proposals and should be evaluated on their own merits.

