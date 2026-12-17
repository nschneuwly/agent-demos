// Add your demos here. Each entry renders as a card on the overview page.
//
//   title        – card heading (required)
//   description  – short summary shown under the heading
//   url          – link opened by the "Open demo" button (required)
//   tags         – topics used for the chip filter, e.g. ["3D", "Layers"]
//   image        – optional thumbnail; put files in /images and reference them
//                  as "images/my-demo.png" (16:9 recommended, e.g. 640×360).
//                  Omit to show an icon placeholder.
//   icon         – Calcite icon name for the placeholder (default: "map")
//                  https://developers.arcgis.com/calcite-design-system/icons/

const demos = [
  {
    title: "Zonenplan KI",
    description: "KI-gestützte Abfrage und Visualisierung von Zonenplan-Daten in einer ArcGIS-Webanwendung.",
    url: "https://lively-plant-0557a6703.7.azurestaticapps.net/",
    tags: ["AI", "Zonenplan", "SDK"],
    image: "images/ZonenplanKI.png",
  },
  {
    title: "ArcGIS Knowledge Agent",
    description: "KI-Assistent für Fragen an einen ArcGIS Knowledge Graph, am Beispiel der VBZ-Tramlinien in Zürich.",
    url: "https://nschneuwly.github.io/knowledge-agent/",
    tags: ["AI", "Knowledge Graph", "SDK"],
    image: "images/KnowledgeAgent.png",
  },
  {
    title: "Landwerte Kanton Luzern",
    description: "KI-Assistent zur interaktiven Erkundung der Landwerte im Kanton Luzern.",
    url: "https://esrich.maps.arcgis.com/apps/instant/dataexplorer/index.html?appid=e27f071db754482aa2e9d6b58fb61d13",
    tags: ["AI", "Instant App"],
    image: "images/LandwerteKantonLuzern.png",
  },
];
