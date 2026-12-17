# ArcGIS Agent Demos

Overview page for ArcGIS Maps SDK for JavaScript demos, built with [Calcite Design System](https://developers.arcgis.com/calcite-design-system/).

## Adding a demo

Add an entry to the `demos` array in [`demos.js`](./demos.js):

```js
{
  title: "My demo",
  description: "What it shows.",
  url: "https://example.com/my-demo",
  tags: ["3D", "Layers"],
  image: "images/my-demo.png",     // optional, 16:9 recommended
  icon: "map",                     // optional, used when no image
}
```

Thumbnails go in the [`images/`](./images) folder and are deployed together with the page.

## Deployment

Pushes to `main` are deployed to GitHub Pages by [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml).
The workflow replaces the `__BUILD__` placeholder in `index.html` with the commit SHA so browsers always fetch the latest `demos.js`.
In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** once.
