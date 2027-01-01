# Decision 007 — Git Branching Strategy

Date: 2027-01-01
Status: Accepted

## Context

The project is primarily being developed through a phase-wise workflow.

Maintaining a separate develop branch introduces additional branch management without providing significant benefits for the current development arrangement.

## Decision

The project will use main and short-lived feature branches.

- main: Stable, integrated project branch.
- feat/*: New phase or feature development.
- fix/*: Bug fixes.
- docs/*: Documentation-only changes.

Completed work will be merged into main through reviewed Pull Requests.

GitHub Actions will run automated quality checks for pushes and pull requests.

## Rationale

This workflow simplifies development and branch management while retaining code review, automated testing and a stable main branch.

## Consequences

- The develop branch is no longer required.
- Phase work will be developed in separate feature branches.
- Pull Requests will target main.
- Main should contain tested and integrated work.
- Completed feature branches can be deleted after merging.

## Future review

Reconsider an integration branch if the project grows to involve multiple developers or concurrent feature development requiring separate integration testing.
