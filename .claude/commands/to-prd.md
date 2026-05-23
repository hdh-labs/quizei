---
description: Mevcut konuşma bağlamından PRD üret ve issue tracker'a yayınla.
---

This skill takes the current conversation context and codebase understanding and produces a PRD. Do NOT interview the user — just synthesize what you already know.

## Process

1. Explore the repo to understand the current state of the codebase, if you haven't already. Use the project's domain glossary vocabulary throughout the PRD, and respect any ADRs in the area you're touching.

2. Sketch out the major modules you will need to build or modify to complete the implementation. Actively look for opportunities to extract deep modules that can be tested in isolation.

A deep module is one which encapsulates a lot of functionality in a simple, testable interface which rarely changes.

Check with the user that these modules match their expectations. Check with the user which modules they want tests written for.

3. Write the PRD using the template below, then publish it to the project issue tracker. Apply the `ready-for-agent` triage label.

<prd-template>

## Problem Statement

The problem that the user is facing, from the user's perspective.

## Solution

The solution to the problem, from the user's perspective.

## User Stories

A LONG, numbered list of user stories in the format:
1. As an <actor>, I want a <feature>, so that <benefit>

## Implementation Decisions

- The modules that will be built/modified
- The interfaces of those modules
- Technical clarifications, architectural decisions, schema changes, API contracts
- Do NOT include specific file paths or code snippets (they go stale)
- Exception: prototype snippets that encode a decision more precisely than prose (trim to decision-rich parts only)

## Testing Decisions

- What makes a good test (only test external behavior, not implementation details)
- Which modules will be tested
- Prior art for the tests

## Out of Scope

Things explicitly not covered by this PRD.

## Further Notes

Any further notes.

</prd-template>
