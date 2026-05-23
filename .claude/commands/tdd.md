---
description: Red-green-refactor döngüsüyle TDD. Tek test → minimal impl → tekrar.
---

# Test-Driven Development

## Philosophy

Tests verify behavior through public interfaces, not implementation details. Good tests are integration-style — they exercise real code paths through public APIs and describe *what* the system does, not *how*.

**Anti-pattern**: Do NOT write all tests first then all implementation (horizontal slicing). This produces tests coupled to imagined behavior.

**Correct**: Vertical slices. One test → one implementation → repeat. Each test responds to what you learned from the previous cycle.

```
WRONG: RED: test1,test2,test3 → GREEN: impl1,impl2,impl3
RIGHT: RED→GREEN: test1→impl1 | RED→GREEN: test2→impl2 | ...
```

## Workflow

### 1. Planning (before any code)

- [ ] Confirm what interface changes are needed
- [ ] Confirm which behaviors to test (prioritize)
- [ ] Identify opportunities for deep modules (small interface, deep implementation)
- [ ] Design interfaces for testability
- [ ] List the behaviors to test (not implementation steps)
- [ ] Get user approval

Ask: "What should the public interface look like? Which behaviors are most important to test?"

### 2. Tracer Bullet

Write ONE test that confirms ONE thing:
```
RED:   Write test for first behavior → fails
GREEN: Write minimal code to pass → passes
```

### 3. Incremental Loop

For each remaining behavior:
```
RED:   Write next test → fails
GREEN: Minimal code to pass → passes
```

Rules: one test at a time, only enough code to pass current test, don't anticipate future tests.

### 4. Refactor

After all tests pass:
- [ ] Extract duplication
- [ ] Deepen modules
- [ ] Apply SOLID where natural
- [ ] Run tests after each refactor step

**Never refactor while RED.**

## Checklist Per Cycle

```
[ ] Test describes behavior, not implementation
[ ] Test uses public interface only
[ ] Test would survive internal refactor
[ ] Code is minimal for this test
[ ] No speculative features added
```
