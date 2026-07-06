# Tools2Learn agent guide

This repository is a Next.js 16 / React 19 app for a collection of study and writing tools. Most feature work should fit into the existing tool-plugin architecture rather than introducing one-off patterns.

## What matters most

- The main app entry points are [src/app](src/app), [src/components](src/components), [src/tools](src/tools), [src/lib/tool-registry.ts](src/lib/tool-registry.ts), and [src/types/tool.ts](src/types/tool.ts).
- New tools are added through the registry-based plugin system. A tool should usually:
  1. live in its own folder under [src/tools](src/tools)
  2. export a registered tool module from an index file
  3. be imported from [src/tools/index.ts](src/tools/index.ts)
  4. use shared UI primitives from [src/components/ui](src/components/ui) and [src/components/layout](src/components/layout)
- Keep implementations lightweight and TypeScript-first. Follow the conventions in [src/tools/essay-feedback/index.tsx](src/tools/essay-feedback/index.tsx) and the registry types in [src/types/tool.ts](src/types/tool.ts).
- Prefer small, composable changes. Reuse existing layout and component patterns before introducing new styling or state management approaches.

## Commands

- Start the app with `npm run dev`
- Check for issues with `npm run lint`
- Verify the production build with `npm run build`

## Notes for agents

- This project uses a custom tool-registration flow, so do not assume a standard page-component-only architecture.
- If you need framework behavior details, consult the local Next.js docs in [node_modules/next/dist/docs](node_modules/next/dist/docs) rather than relying on memory.
- Keep the existing visual style simple and functional; the app favors a clean, minimal experience over flashy UI.
