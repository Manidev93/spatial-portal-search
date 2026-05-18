# Spatial Collaboration Portal Item Search

A React application for searching items (e.g maps, water, road, lot, etc) from the NSW Spatial Collaboration Portal.

## Requirements

- Node.js 20.19+
- npm 10.x

## Getting started

Install dependencies:

```
npm install
```

Start the development server:

```
npm run dev
```

The app will be available at http://localhost:5173.


## How it works

The app communicates with the NSW Spatial Collaboration Portal REST API using fetch.

Results are paginated at 10 per page using the portal API's native `start` and `num` parameters.

## Project structure

```
index.html            - Entry HTML
src/
  main.tsx            - React entry point, mounts App into the DOM
  App.tsx             - Root component
  App.css             - App-level styles
  components/
    SearchBar.tsx     - Search input and submit button
    ResultList.tsx    - Results summary bar and list of items
    ResultItem.tsx    - Single result item with thumbnail and metadata
    Pagination.tsx    - Page navigation with ellipsis logic
  services/
    portalApi.ts      - Fetch wrapper for the portal REST API
  types/
    portal.ts         - TypeScript interfaces for the API response
```

## Design

UI components use the NSW Design System loaded via CDN. All styling uses the design system's CSS custom properties and utility classes.

## Features

- The application loads with all the publicly available items from the REST API on the initial page load.
- Entering text in search bar and clicking search button displays matching results from the portal.
- Results bar shows current range per page and the total (e.g 'Showing 11-20 of 423 results') and updates as the user paginates.
- Successful search shows list items with Thumbnail on the left and item metadata such as title with item URL, owner, type and snippet on the right.
- An info. message is displayed when a search returns no results.
- An error message is displayed when the API request fails, for example due to a network issue or an unexpected response from the server.
- The app uses NSW Design System classes and styles throughout for consistent government branding.
- Clicking an item title opens the corresponding item page on the NSW Spatial Collaboration ESRI Portal in a new tab.

## Assumptions

- React with TypeScript was used instead of plain JavaScript. Since the requirements did not specify a language, TypeScript was chosen for the following reasons:
  - Catches type mismatches between the API response and the UI at compile time rather than at runtime
  - Makes the shape of the API data explicit through interfaces
  - Improves code readability and maintainability as the codebase grows
  - Reduces the risk of bugs from unexpected null or undefined values, which is relevant here since API fields like `thumbnail` and `url` can be null
- The search API request uses the following parameters: `q`, `start`, `num`, `sortField`, and `sortOrder`.
- The portal API does not support a simple wildcard (`*`) to return all public items. To display the full listing on initial load and when the search is cleared, the following query is used instead:

  ```
  orgid:0123456789ABCDEF -type:"Code Attachment" -type:"Featured Items" -type:"Symbol Set" -type:"Color Set" -type:"Windows Viewer Add In" -type:"Windows Viewer Configuration" -type:"Map Area" -typekeywords:"MapAreaPackage"
  ```


