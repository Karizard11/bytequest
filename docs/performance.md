# Offline performance

The first interaction is now a small playable sign at the pier. Course planning, CodeMirror and the full game wait until the player leaves the pier. An existing profile goes directly to the requested activity. The entire file still has to be read locally.

## Method

Measurements were taken on the same Mac with Node 26.15.1 and Chrome 159.0.8154.108. Run the builds separately, then pass their paths to the same script from the repository root.

```sh
.venv/bin/python checks/boot-profile.py /path/to/baseline/ByteQuest.html ../outputs/ByteQuest.html
.venv/bin/python checks/performance-test.py
```

The benchmark alternates builds and reports the median of five isolated offline contexts per build at 1366 × 768. First interaction waits for a visible Run or prediction control. Heap is Chrome's precise used JS heap in decimal MB. It excludes native browser, GPU and file storage. DOM counts include text nodes. The idle sample starts after a 400 ms settling period and covers one second. Task duration is a Chrome DevTools main-thread measurement, not system CPU utilization.

| Measurement | Rebuilt ac49b30 | Adventure |
|---|---:|---:|
| Standalone bytes | 126,643,773 | 122,517,885 |
| Fresh first interaction | 634.8 ms | 244.7 ms |
| Initial JS heap | 114.34 MB | 6.31 MB |
| Initial DOM nodes (elements) | 796 (383) | 555 (247) |
| Initial idle animation callbacks per second | 61 | 0 |
| Initial idle task time per second | 37.12 ms | 0.88 ms |
| JS heap on Python lesson 1 | 116.33 MB | 95.07 MB |
| Python lesson DOM nodes (elements) | 796 (383) | 854 (416) |
| Visible idle lesson animation callbacks per second | 61 | 0 |
| Visible idle lesson task time per second | 42.37 ms | 1.39 ms |
| Saved lesson reload to visible controls | 446.1 ms | 576.7 ms |
| Next lesson click handler | 3.2 ms | 4.7 ms |
| Next lesson through two animation frames | 11.9 ms | 18.1 ms |

## Tradeoffs

The starting screen changed. In the old build Python was already open. Reaching the first lesson from the new pier took another 530.7 ms including three automated clicks. Saved reloads took 130.6 ms longer in this sample. The larger lesson DOM includes the new stage and learning tools. Frame timing also varies with refresh alignment. A separate initial reference file measured 126,986,989 bytes. The comparison above uses a fresh source build of the baseline revision.

The visible stage wakes on movement and particles. Hidden or covered scenes pause and reduced motion skips decorative effects. The dedicated island check also measures image buffer allocation, canvas work behind Settings and save writes during typing. Worker source and the large lab packs stay compressed or inert until requested. The full editor still initializes the shared course catalogue together. Future profiling should focus on saved-session startup and the separation of course metadata from exercise construction.

## Curriculum and save refactor

This comparison uses the same script with the Adventure build from `5b27ae8` and the refactored build. Measurements alternate across five offline Chrome contexts per build. Use this pair for comparison because timing varies between runs.

| Median | Adventure | Refactored |
|---|---:|---:|
| First interaction | 250.7 ms | 249.3 ms |
| Initial JS heap | 6.31 MB | 6.31 MB |
| Pier to first lesson, including three clicks | 539.7 ms | 518.6 ms |
| First lesson JS heap | 95.10 MB | 90.26 MB |
| Saved lesson reload | 581.2 ms | 564.6 ms |
| JS heap sampled immediately after reload | 184.66 MB | 173.35 MB |
| Lesson switch handler | 4.5 ms | 4.4 ms |
| Lesson switch through two frames | 18.9 ms | 22.0 ms |
| Idle animation callbacks per second, pier and lesson | 0 | 0 |
| Standalone bytes | 122,517,885 | 122,518,493 |

The first screen still has 555 DOM nodes and the lesson has 854. The lesson now builds prerequisite references and teaching text on demand. Earlier route tables are gone. Current workshop drafts reuse the task IDs used by review. The immediate reload heap sample includes allocations that the browser may later reclaim. The switch handler stayed similar while the two-frame measurement rose by 3.1 ms. Frame alignment varies between runs.

The conversion check compared 19,465 previous course positions and 42,596 generated workshop draft slots with the previous build. All mapped to the expected destinations. Goals, teaching points, prerequisite references and requirement labels matched across 24,412 course rows. Visual lessons have separate models and remain covered by their own tests.
