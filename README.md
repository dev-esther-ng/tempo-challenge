# Sticky Notes

A single-page sticky notes application built with React, TypeScript and Vite.

Instructions: [`take-home-assessment-sticky-notes.md`](take-home-assessment-sticky-notes.md).

## Features

Required features:

-   ❌ Create a new note of the specified size at the specified position.
-   ✅ Change note size by dragging.
-   ✅ Move a note by dragging.
-   ✅ Remove a note by dragging it over a predefined trash zone.

Optional features:

-   ✅ Entering/editing note text.
-   ❌ Moving notes to front in case of overlapping notes.
-   ✅ Saving notes to local storage and restoring them on page load.
-   ✅ Different note colors.
-   ✅ Saving notes to a mocked REST API.

## Running The App

```sh
npm install
npm run dev
```

## Build And Checks

```sh
npm run build
npm run lint
```

## Architecture

The project is organized around a small clean/hexagonal architecture.

-   The sticky notes domain contains the core note model, color definitions and the API/action contracts.
-   The application layer contains use cases such as create, update, delete, read and sync.
-   Infrastructure implements the sticky notes API port with local storage for normal edits and a manual asynchronous mocked sync for REST-style persistence.
-   The feature layer contains the React page, context provider, hooks and components. UI state is exposed through `useStickyNotes`, while drag and resize behavior is isolated in focused hooks so the rendering components stay small.

The API implementation is passed into the feature through React Context instead of being imported directly by the components. This keeps the UI decoupled from the storage/sync implementation and makes the app easier to test: component tests can render the provider with a mocked API and verify behavior without touching local storage or making network requests.

The UI is designed for desktop usage. Notes are positioned absolutely on a board and use standard Pointer Events for moving, resizing and drag-to-trash deletion, which are supported in current Chrome, Firefox and Edge versions.
