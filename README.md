# Countries Almanac

A responsive country information explorer built with React, Redux, React Router,
styled-components, and Sass. It displays countries from the REST Countries API
and lets users search, filter by region, switch themes, and open country details.

## Run locally

```sh
npm install
npm start
```

The development server is available at `http://localhost:3000`.

## Available npm commands

```sh
npm start       # Start the development server
npm run build   # Create a production build in build/
npm run lint    # Lint JavaScript and JSX in src/
npm test        # Run tests
```

## Styling

Application-wide styles are written in indented Sass syntax in `src/index.sass`. The existing
component-specific styling remains in styled-components.

## GitHub Pages

The deployed site is available at:
https://pafuluofu-dev.github.io/countries-almanac/

Deployment is automated with GitHub Actions on pushes to `main`.
