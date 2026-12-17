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
  image: "thumbnails/my-demo.png", // optional
  icon: "map",                     // optional, used when no image
}
```

## Deployment

Pushes to `main` are deployed to GitHub Pages by [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml).
In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** once.
