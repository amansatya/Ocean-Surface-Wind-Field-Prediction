# Decision 006 — Frontend Tooling and Styling

Date: 2027-01-01
Status: Accepted

## Context

The project requires a maintainable frontend foundation for the dashboard, interactive regional map, forecast controls and scientific visualization.

## Decision

The frontend will use:

- React for the UI.
- TypeScript for application development.
- Vite for development and production builds.
- Tailwind CSS v4 for styling.
- ESLint for linting.
- Vitest and Testing Library for frontend tests.

The npm package-lock.json file will be committed and npm ci will be used for reproducible CI installation.

## Rationale

This setup provides a modern TypeScript-based development environment with integrated styling, testing and build tooling.

## Consequences

- Frontend dependencies are maintained in frontend/package.json.
- The package-lock.json file must be kept synchronized.
- Tailwind CSS v4 configuration must be preserved.
- Frontend changes must pass linting, tests and production builds.
- CI must use the committed npm lockfile.

## Future review

Review the tooling only when a demonstrated project requirement justifies a change.
