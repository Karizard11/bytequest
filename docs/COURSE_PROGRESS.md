# Course quality tracker

**117 of 117 paths meet all 12 automated targets.**

A phase groups related engineering work. Each course keeps its own audit result across phases. The groups below are proposed batches for sharing teaching tools and tests. A group can take multiple deliveries.

A pass covers the audit’s structural measures. It does not certify every lesson, native build or learning outcome. The audit counts a path with no code exercises as 0% blank starts. Creative subjects also need appropriate artifact checks and learner observation.

Regenerate with `npm run progress:courses`. See [the roadmap](COURSE_ROADMAP.md) and [the original targets](COURSE_REVIEW.md#8-quality-gates).

The relay and prediction review below covers the original long-form courses. The new visual courses use interactive experiments and separate program checks.

## Mixed practice

Lesson seven brings back previous chapters in 110 paths. Across 50 paths, 442 exercises ask learners to write code using an earlier skill. Another 540 exercises in 60 paths ask learners to predict a result. These are steps inside existing lessons. The count excludes other review activities.

## Project Relay

**1,100 of 1,100 practice projects have a new brief.** Every chapter has a changed requirement in 110 of 110 paths. These optional rounds do not affect the course audit or lesson credit.

**1,100 of 1,100 closing questions differ from the original chapter question.** All closing prompts within a course are distinct in 110 of 110 paths. This comparison checks the prompt text only. It does not measure difficulty or confirm that a learner can solve the exercise independently.

## Prediction variety

The 7,452 typed predictions include 540 explicit recalls from earlier chapters. This diagnostic looks for a learner shortcut. Can one repeated answer pass most of a chapter?

**No chapter reached the repetition threshold out of 750 eligible chapters.** This is separate from the eight targets. A repeated answer can be useful when a rule stays true despite changing inputs.

For each of the first ten chapters, count main-path Prediction.txt tasks excluding explicit recalls. Include chapters with at least six such tasks. Flag a chapter when one exact answer, after trimming, occurs at least two thirds of the time. Each flagged entry gives the chapter number and the most frequent answer’s count over the chapter total.

Inspect the source and reasoning before editing. Try a boundary input that changes the result or ask for a different observation from the same run. Keep the examples executable and verify the wrong answer fails.


## Work groups

| Group | Paths | Passing | Need work |
| --- | ---: | ---: | ---: |
| Computing foundations | 7 | 7 | 0 |
| Core route | 5 | 5 | 0 |
| Operations | 6 | 6 | 0 |
| Boards and embedded systems | 3 | 3 | 0 |
| Buses and networking | 4 | 4 | 0 |
| Data and science | 4 | 4 | 0 |
| Web interfaces and libraries | 4 | 4 | 0 |
| Server development and testing | 4 | 4 | 0 |
| Compiled languages | 5 | 5 | 0 |
| Scripting languages | 3 | 3 | 0 |
| Algorithms and programming techniques | 4 | 4 | 0 |
| Design and architecture | 5 | 5 | 0 |
| Object design practice | 5 | 5 | 0 |
| Graphics and games | 3 | 3 | 0 |
| AI workflows | 5 | 5 | 0 |
| AI systems | 5 | 5 | 0 |
| Studio · Developer tools and full stack | 5 | 5 | 0 |
| Studio · Data and accessibility | 5 | 5 | 0 |
| Studio · Production and frameworks | 5 | 5 | 0 |
| Studio · Python frameworks and plotting | 5 | 5 | 0 |
| Studio · Testing and web frameworks | 5 | 5 | 0 |
| Studio · Browser and .NET | 5 | 5 | 0 |
| Studio · Persistence and JVM | 5 | 5 | 0 |
| Studio · C++ and Go | 5 | 5 | 0 |
| Studio · Systems and mobile | 5 | 5 | 0 |

## Remaining gaps

A path may miss more than one target. Percentages use the same denominators and rounding as the audit.

| Target | Rule | Paths missing it |
| --- | --- | ---: |
| `choiceOnly` | At most 10% choice-only generated lessons | 0 |
| `matching` | At most 20% term-matching questions | 0 |
| `reveals` | At most 5% answer-revealing feedback | 0 |
| `twoOption` | At most 10% two-option questions | 0 |
| `maxRepeat` | The same question appears in at most three lessons | 0 |
| `goalIsTitle` | No objectives identical to the title | 0 |
| `blankStart` | At least 10% of code tasks start empty | 0 |
| `textDefects` | No flagged text defects | 0 |
| `labelGoal` | Objectives are sentences, not “Stage · focus” labels | 0 |
| `goalRepeat` | No objective is shared by more than three lessons | 0 |
| `leadLabel` | Lesson text does not open with a label | 0 |
| `genericText` | No generic “Apply the worked example” filler | 0 |

## Computing foundations

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| How Computers Work | `cs0` | 80 | **Pass** |
| Logic & Math for Programmers | `discrete` | 60 | **Pass** |
| How the Internet & Web Work | `webnet` | 80 | **Pass** |
| Secure Coding Basics | `security` | 60 | **Pass** |
| From Browser to Local Projects | `localdev` | 50 | **Pass** |
| Operating Systems & Concurrency | `os` | 40 | **Pass** |
| How Programming Languages Work | `langbuild` | 40 | **Pass** |

## Core route

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Python | `py` | 201 | **Pass** |
| JavaScript | `js` | 200 | **Pass** |
| HTML | `html` | 113 | **Pass** |
| CSS | `css` | 113 | **Pass** |
| SQL | `sql` | 117 | **Pass** |

## Operations

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Linux & shell scripting | `linux` | 104 | **Pass** |
| Git & team workflows | `gitops101` | 104 | **Pass** |
| DevOps & CI/CD | `devops` | 104 | **Pass** |
| Docker & Kubernetes | `containers` | 104 | **Pass** |
| Infrastructure as code | `iac` | 104 | **Pass** |
| Observability & site reliability | `sre` | 104 | **Pass** |

## Boards and embedded systems

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Raspberry Pi | `pi` | 123 | **Pass** |
| Arduino | `arduino` | 121 | **Pass** |
| STM32 | `stm32` | 119 | **Pass** |

## Buses and networking

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| I²C | `i2c` | 121 | **Pass** |
| RS-485 | `rs485` | 124 | **Pass** |
| Modbus | `modbus` | 136 | **Pass** |
| Networking · Network+ | `netplus` | 121 | **Pass** |

## Data and science

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Data Analysis | `data` | 114 | **Pass** |
| Scientific Python | `science` | 106 | **Pass** |
| Machine Learning | `ml` | 110 | **Pass** |
| Solar Energy · pvlib | `solar` | 106 | **Pass** |

## Web interfaces and libraries

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Frontend | `front` | 104 | **Pass** |
| React | `react` | 111 | **Pass** |
| TypeScript | `ts` | 122 | **Pass** |
| JavaScript Libraries | `jslibs` | 109 | **Pass** |

## Server development and testing

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Node.js | `node` | 116 | **Pass** |
| Backend | `back` | 127 | **Pass** |
| Database Design | `db` | 104 | **Pass** |
| Software Testing | `qa` | 132 | **Pass** |

## Compiled languages

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| C# | `cs` | 200 | **Pass** |
| C++ | `cpp` | 200 | **Pass** |
| Java | `java` | 200 | **Pass** |
| Rust | `rust` | 119 | **Pass** |
| Go | `go` | 118 | **Pass** |

## Scripting languages

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Lua | `lua` | 115 | **Pass** |
| Ruby | `ruby` | 117 | **Pass** |
| PHP | `php` | 119 | **Pass** |

## Algorithms and programming techniques

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Data Structures | `ds` | 110 | **Pass** |
| Algorithms | `algo` | 120 | **Pass** |
| Regular Expressions | `regex` | 126 | **Pass** |
| Functional Programming | `fp` | 116 | **Pass** |

## Design and architecture

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Object-Oriented Programming | `oop` | 116 | **Pass** |
| SOLID Principles | `solid` | 113 | **Pass** |
| Design Patterns | `patterns` | 116 | **Pass** |
| System Design | `systems` | 127 | **Pass** |
| Architecture | `arch` | 112 | **Pass** |

## Object design practice

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Python · Object design | `objpy` | 124 | **Pass** |
| Java · Object design | `objjava` | 136 | **Pass** |
| JavaScript · Object design | `objjs` | 124 | **Pass** |
| C# · Object design | `objcs` | 139 | **Pass** |
| C++ · Object design | `objcpp` | 136 | **Pass** |

## Graphics and games

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Three.js | `three` | 104 | **Pass** |
| Blender Python | `blender` | 104 | **Pass** |
| Game Design | `game` | 124 | **Pass** |

## AI workflows

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Working with AI | `workai` | 104 | **Pass** |
| Prompt engineering | `promptai` | 104 | **Pass** |
| Vibe coding | `vibeai` | 104 | **Pass** |
| Vibe engineering | `engai` | 104 | **Pass** |
| Create AI agent skills | `skillai` | 104 | **Pass** |

## AI systems

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Build AI with Python | `trainai` | 104 | **Pass** |
| Language models from scratch | `llmai` | 104 | **Pass** |
| Retrieval and RAG | `ragai` | 104 | **Pass** |
| AI agents and tools | `agentai` | 104 | **Pass** |
| AI evaluation and operations | `evalai` | 104 | **Pass** |

## Studio · Developer tools and full stack

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Debugging for beginners | `studio1` | 100 | **Pass** |
| Terminal and developer tools | `studio2` | 100 | **Pass** |
| Git and collaboration | `studio3` | 100 | **Pass** |
| Python automation | `studio4` | 100 | **Pass** |
| Full-stack applications | `studio5` | 100 | **Pass** |

## Studio · Data and accessibility

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| PostgreSQL and production data | `studio6` | 100 | **Pass** |
| Accessible interface design | `studio7` | 100 | **Pass** |
| Data visualization and statistics | `studio8` | 100 | **Pass** |
| Time-series forecasting | `studio9` | 100 | **Pass** |
| Solar systems engineering | `studio10` | 100 | **Pass** |

## Studio · Production and frameworks

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Machine learning in production | `studio11` | 100 | **Pass** |
| Real-time 3D and game design | `studio12` | 100 | **Pass** |
| Testing and delivery | `studio13` | 100 | **Pass** |
| Concurrent programming | `studio14` | 100 | **Pass** |
| Django | `studio15` | 100 | **Pass** |

## Studio · Python frameworks and plotting

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Flask | `studio16` | 100 | **Pass** |
| FastAPI | `studio17` | 100 | **Pass** |
| PyTorch | `studio18` | 100 | **Pass** |
| TensorFlow and Keras | `studio19` | 100 | **Pass** |
| Matplotlib | `studio20` | 100 | **Pass** |

## Studio · Testing and web frameworks

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Plotly | `studio21` | 100 | **Pass** |
| pytest | `studio22` | 100 | **Pass** |
| Next.js | `studio23` | 100 | **Pass** |
| Express | `studio24` | 100 | **Pass** |
| Vue | `studio25` | 100 | **Pass** |

## Studio · Browser and .NET

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| D3.js | `studio26` | 100 | **Pass** |
| Browser APIs | `studio27` | 100 | **Pass** |
| .NET | `studio28` | 100 | **Pass** |
| ASP.NET Core | `studio29` | 100 | **Pass** |
| LINQ | `studio30` | 100 | **Pass** |

## Studio · Persistence and JVM

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Entity Framework Core | `studio31` | 100 | **Pass** |
| Spring Boot | `studio32` | 100 | **Pass** |
| Maven | `studio33` | 100 | **Pass** |
| JUnit | `studio34` | 100 | **Pass** |
| Hibernate | `studio35` | 100 | **Pass** |

## Studio · C++ and Go

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| C++ memory management | `studio36` | 100 | **Pass** |
| Modern C++ | `studio37` | 100 | **Pass** |
| Unreal Engine C++ | `studio38` | 100 | **Pass** |
| C++ performance | `studio39` | 100 | **Pass** |
| Go | `studio40` | 100 | **Pass** |

## Studio · Systems and mobile

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Rust | `studio41` | 100 | **Pass** |
| Kotlin | `studio42` | 100 | **Pass** |
| Swift | `studio43` | 100 | **Pass** |
| Dart | `studio44` | 100 | **Pass** |
| PHP | `studio45` | 100 | **Pass** |
