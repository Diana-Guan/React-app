# React Arrow Demo

This is a small React project for testing arrows on rendered LaTeX math.

It uses:

- React for the webpage
- Vite for local development and building
- MathJax for rendering LaTeX
- SVG for drawing arrows

## What The Demo Does

The main demo renders a LaTeX equation and draws a curved arrow between two marked parts of the equation.

The LaTeX uses `\cssId` to mark arrow targets:

```latex
\cssId{arrow-from}{x}
\cssId{arrow-to}{a\sin\theta}
```

React finds those two rendered math pieces, measures where they are on the page, and draws an SVG arrow between them.

## Files To Look At

```text
src/CurvedArrowDemo.jsx  main arrow demo
src/ArrowExample.jsx     original prototype
src/App.jsx              shows both demos
src/App.css              styling for the demos
```

## Build

Create a production build:

```bash
npm run build
```

The built site is created in:

```text
dist/
```
## Run Locally

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Then open the local URL printed in Terminal, usually:

```text
http://localhost:5173/
```
