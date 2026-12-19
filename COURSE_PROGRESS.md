# Course quality tracker

**10 of 110 paths meet all eight automated targets. 100 need work.**

A phase groups related engineering work. Each course keeps its own audit result across phases. The groups below are proposed batches for sharing teaching tools and tests. A group can take multiple deliveries.

A pass covers the audit’s structural measures. It does not certify every lesson, native build or learning outcome. The audit counts a path with no code exercises as 0% blank starts. Creative subjects also need appropriate artifact checks and learner observation.

Regenerate with `npm run progress:courses`. See [the roadmap](COURSE_ROADMAP.md) and [the original targets](COURSE_REVIEW.md#8-quality-gates).

## Work groups

| Group | Paths | Passing | Need work |
| --- | ---: | ---: | ---: |
| Core route | 5 | 4 | 1 |
| Operations | 6 | 6 | 0 |
| Boards and embedded systems | 3 | 0 | 3 |
| Buses and networking | 4 | 0 | 4 |
| Data and science | 4 | 0 | 4 |
| Web interfaces and libraries | 4 | 0 | 4 |
| Server development and testing | 4 | 0 | 4 |
| Compiled languages | 5 | 0 | 5 |
| Scripting languages | 3 | 0 | 3 |
| Algorithms and programming techniques | 4 | 0 | 4 |
| Design and architecture | 5 | 0 | 5 |
| Object design practice | 5 | 0 | 5 |
| Graphics and games | 3 | 0 | 3 |
| AI workflows | 5 | 0 | 5 |
| AI systems | 5 | 0 | 5 |
| Studio · Developer tools and full stack | 5 | 0 | 5 |
| Studio · Data and accessibility | 5 | 0 | 5 |
| Studio · Production and frameworks | 5 | 0 | 5 |
| Studio · Python frameworks and plotting | 5 | 0 | 5 |
| Studio · Testing and web frameworks | 5 | 0 | 5 |
| Studio · Browser and .NET | 5 | 0 | 5 |
| Studio · Persistence and JVM | 5 | 0 | 5 |
| Studio · C++ and Go | 5 | 0 | 5 |
| Studio · Systems and mobile | 5 | 0 | 5 |

## Remaining gaps

A path may miss more than one target. Percentages use the same denominators and rounding as the audit.

| Target | Rule | Paths missing it |
| --- | --- | ---: |
| `choiceOnly` | At most 10% choice-only generated lessons | 99 |
| `matching` | At most 20% term-matching questions | 99 |
| `reveals` | At most 5% answer-revealing feedback | 0 |
| `twoOption` | At most 10% two-option questions | 38 |
| `maxRepeat` | The same question appears in at most three lessons | 56 |
| `goalIsTitle` | No objectives identical to the title | 0 |
| `blankStart` | At least 10% of code tasks start empty | 96 |
| `textDefects` | No flagged text defects | 0 |

## Core route

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Python | `py` | 201 | **Pass** |
| JavaScript | `js` | 200 | matching 40% |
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
| Raspberry Pi | `pi` | 123 | choiceOnly 51%, matching 46%, twoOption 13%, blankStart 0% |
| Arduino | `arduino` | 121 | choiceOnly 51%, matching 48%, twoOption 12%, blankStart 0% |
| STM32 | `stm32` | 119 | choiceOnly 51%, matching 49%, blankStart 0% |

## Buses and networking

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| I²C | `i2c` | 121 | choiceOnly 48%, matching 48%, twoOption 14%, blankStart 0% |
| RS-485 | `rs485` | 124 | choiceOnly 50%, matching 45%, twoOption 12%, blankStart 0% |
| Modbus | `modbus` | 136 | choiceOnly 66%, matching 33%, twoOption 16%, blankStart 0% |
| Networking · Network+ | `netplus` | 121 | choiceOnly 44%, matching 48%, twoOption 13%, blankStart 0% |

## Data and science

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Data Analysis | `data` | 114 | choiceOnly 48%, matching 54%, blankStart 0% |
| Scientific Python | `science` | 106 | choiceOnly 28%, matching 63%, blankStart 0% |
| Machine Learning | `ml` | 110 | choiceOnly 31%, matching 58%, blankStart 0% |
| Solar Energy · pvlib | `solar` | 106 | choiceOnly 33%, matching 63%, blankStart 0% |

## Web interfaces and libraries

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Frontend | `front` | 104 | choiceOnly 32%, matching 78% |
| React | `react` | 111 | choiceOnly 46%, matching 72%, twoOption 13%, blankStart 0% |
| TypeScript | `ts` | 122 | choiceOnly 40%, matching 50%, twoOption 14%, blankStart 0% |
| JavaScript Libraries | `jslibs` | 109 | choiceOnly 47%, matching 59%, blankStart 0% |

## Server development and testing

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Node.js | `node` | 116 | choiceOnly 36%, matching 55%, twoOption 15%, blankStart 9% |
| Backend | `back` | 127 | choiceOnly 51%, matching 46%, twoOption 16%, blankStart 0% |
| Database Design | `db` | 104 | choiceOnly 11%, matching 78% |
| Software Testing | `qa` | 132 | choiceOnly 52%, matching 40%, twoOption 23%, blankStart 0% |

## Compiled languages

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| C# | `cs` | 200 | choiceOnly 38%, twoOption 47% |
| C++ | `cpp` | 200 | choiceOnly 39%, matching 38%, twoOption 14%, blankStart 6% |
| Java | `java` | 200 | choiceOnly 38%, matching 39%, twoOption 14%, blankStart 5% |
| Rust | `rust` | 119 | choiceOnly 52%, matching 54%, twoOption 14%, blankStart 0% |
| Go | `go` | 118 | choiceOnly 55%, matching 54%, twoOption 16%, blankStart 0% |

## Scripting languages

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Lua | `lua` | 115 | choiceOnly 45%, matching 57%, twoOption 15%, blankStart 0% |
| Ruby | `ruby` | 117 | choiceOnly 47%, matching 55%, twoOption 16%, blankStart 2% |
| PHP | `php` | 119 | choiceOnly 52%, matching 53%, twoOption 15%, blankStart 3% |

## Algorithms and programming techniques

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Data Structures | `ds` | 110 | choiceOnly 45%, matching 58%, blankStart 0% |
| Algorithms | `algo` | 120 | choiceOnly 50%, matching 48%, blankStart 0% |
| Regular Expressions | `regex` | 126 | choiceOnly 47%, matching 44%, twoOption 17%, maxRepeat 5, blankStart 0% |
| Functional Programming | `fp` | 116 | choiceOnly 47%, matching 52%, blankStart 0% |

## Design and architecture

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Object-Oriented Programming | `oop` | 116 | choiceOnly 37%, matching 52%, blankStart 0% |
| SOLID Principles | `solid` | 113 | choiceOnly 40%, matching 55%, blankStart 0% |
| Design Patterns | `patterns` | 116 | choiceOnly 37%, matching 52%, blankStart 0% |
| System Design | `systems` | 127 | choiceOnly 48%, matching 43%, blankStart 0% |
| Architecture | `arch` | 112 | choiceOnly 35%, matching 56%, blankStart 0% |

## Object design practice

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Python · Object design | `objpy` | 124 | choiceOnly 47%, matching 45%, blankStart 0% |
| Java · Object design | `objjava` | 136 | choiceOnly 59%, matching 41%, twoOption 11%, blankStart 0% |
| JavaScript · Object design | `objjs` | 124 | choiceOnly 59%, matching 45%, blankStart 0% |
| C# · Object design | `objcs` | 139 | choiceOnly 51%, matching 41%, twoOption 13%, blankStart 0% |
| C++ · Object design | `objcpp` | 136 | choiceOnly 63%, matching 41%, twoOption 11%, blankStart 0% |

## Graphics and games

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Three.js | `three` | 104 | choiceOnly 32%, matching 78%, blankStart 0% |
| Blender Python | `blender` | 104 | choiceOnly 31%, matching 78%, blankStart 0% |
| Game Design | `game` | 124 | choiceOnly 55%, matching 45%, twoOption 13%, blankStart 0% |

## AI workflows

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Working with AI | `workai` | 104 | choiceOnly 59%, matching 65%, twoOption 28%, maxRepeat 4, blankStart 0% |
| Prompt engineering | `promptai` | 104 | choiceOnly 59%, matching 65%, twoOption 28%, maxRepeat 4, blankStart 0% |
| Vibe coding | `vibeai` | 104 | choiceOnly 59%, matching 65%, twoOption 28%, maxRepeat 4, blankStart 0% |
| Vibe engineering | `engai` | 104 | choiceOnly 59%, matching 70%, twoOption 23%, maxRepeat 4, blankStart 0% |
| Create AI agent skills | `skillai` | 104 | choiceOnly 59%, matching 65%, twoOption 28%, maxRepeat 4, blankStart 0% |

## AI systems

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Build AI with Python | `trainai` | 104 | choiceOnly 59%, matching 70%, twoOption 23%, maxRepeat 4, blankStart 0% |
| Language models from scratch | `llmai` | 104 | choiceOnly 59%, matching 70%, twoOption 23%, maxRepeat 4, blankStart 0% |
| Retrieval and RAG | `ragai` | 104 | choiceOnly 59%, matching 70%, twoOption 23%, maxRepeat 4, blankStart 0% |
| AI agents and tools | `agentai` | 104 | choiceOnly 59%, matching 70%, twoOption 23%, maxRepeat 4, blankStart 0% |
| AI evaluation and operations | `evalai` | 104 | choiceOnly 59%, matching 70%, twoOption 23%, maxRepeat 4, blankStart 0% |

## Studio · Developer tools and full stack

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Debugging for beginners | `studio1` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |
| Terminal and developer tools | `studio2` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |
| Git and collaboration | `studio3` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |
| Python automation | `studio4` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |
| Full-stack applications | `studio5` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |

## Studio · Data and accessibility

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| PostgreSQL and production data | `studio6` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |
| Accessible interface design | `studio7` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |
| Data visualization and statistics | `studio8` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |
| Time-series forecasting | `studio9` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |
| Solar systems engineering | `studio10` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |

## Studio · Production and frameworks

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Machine learning in production | `studio11` | 100 | choiceOnly 63%, matching 64%, twoOption 11%, maxRepeat 9, blankStart 0% |
| Real-time 3D and game design | `studio12` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |
| Testing and delivery | `studio13` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |
| Concurrent programming | `studio14` | 100 | choiceOnly 63%, matching 64%, maxRepeat 9, blankStart 0% |
| Django | `studio15` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |

## Studio · Python frameworks and plotting

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Flask | `studio16` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| FastAPI | `studio17` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| PyTorch | `studio18` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| TensorFlow and Keras | `studio19` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| Matplotlib | `studio20` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |

## Studio · Testing and web frameworks

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Plotly | `studio21` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| pytest | `studio22` | 100 | choiceOnly 69%, matching 69%, maxRepeat 8, blankStart 0% |
| Next.js | `studio23` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| Express | `studio24` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| Vue | `studio25` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |

## Studio · Browser and .NET

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| D3.js | `studio26` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| Browser APIs | `studio27` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| .NET | `studio28` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| ASP.NET Core | `studio29` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| LINQ | `studio30` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |

## Studio · Persistence and JVM

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Entity Framework Core | `studio31` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| Spring Boot | `studio32` | 100 | choiceOnly 69%, matching 69%, twoOption 14%, maxRepeat 9, blankStart 0% |
| Maven | `studio33` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| JUnit | `studio34` | 100 | choiceOnly 69%, matching 69%, twoOption 11%, maxRepeat 9, blankStart 0% |
| Hibernate | `studio35` | 100 | choiceOnly 69%, matching 69%, twoOption 14%, maxRepeat 9, blankStart 0% |

## Studio · C++ and Go

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| C++ memory management | `studio36` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| Modern C++ | `studio37` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| Unreal Engine C++ | `studio38` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| C++ performance | `studio39` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| Go | `studio40` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |

## Studio · Systems and mobile

| Path | ID | Lessons | Targets still missed |
| --- | --- | ---: | --- |
| Rust | `studio41` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| Kotlin | `studio42` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| Swift | `studio43` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| Dart | `studio44` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
| PHP | `studio45` | 100 | choiceOnly 69%, matching 69%, maxRepeat 9, blankStart 0% |
