import type {ExpressionSpecification, StyleSpecification} from 'maplibre-gl'

const paper = '#f6f1e6'
const ink = '#3b2a1e'
const bark = '#7a5638'
const lake = '#2f6f8f'

const byZoom = (...stops: number[]): ExpressionSpecification =>
  ['interpolate', ['exponential', 1.5], ['zoom'], ...stops] as ExpressionSpecification

/* OpenStreetMap data has each name in many languages; prefer English, then whatever is there */
const name: ExpressionSpecification = ['coalesce', ['get', 'name_en'], ['get', 'name']]

/*
 * A small basemap in the site's own colours, using OpenFreeMap's tiles, which need no API key.
 * To host the tiles elsewhere, change the source url and glyphs. The layer names come from OpenMapTiles.
 */
export const mapStyle: StyleSpecification = {
  version: 8,
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: {
    base: {type: 'vector', url: 'https://tiles.openfreemap.org/planet'}
  },
  layers: [
    {id: 'land', type: 'background', paint: {'background-color': '#efe8d8'}},
    {
      id: 'wood',
      type: 'fill',
      source: 'base',
      'source-layer': 'landcover',
      filter: ['==', ['get', 'class'], 'wood'],
      paint: {'fill-color': '#d3dabd'}
    },
    {
      id: 'grass',
      type: 'fill',
      source: 'base',
      'source-layer': 'landcover',
      filter: ['==', ['get', 'class'], 'grass'],
      paint: {'fill-color': '#e2e4c8'}
    },
    {
      id: 'wetland',
      type: 'fill',
      source: 'base',
      'source-layer': 'landcover',
      filter: ['==', ['get', 'class'], 'wetland'],
      paint: {'fill-color': '#cddbcd'}
    },
    {
      id: 'park',
      type: 'fill',
      source: 'base',
      'source-layer': 'park',
      paint: {'fill-color': '#c4d0a9', 'fill-opacity': 0.6}
    },
    {id: 'water', type: 'fill', source: 'base', 'source-layer': 'water', paint: {'fill-color': '#b5cfd6'}},
    {
      id: 'streams',
      type: 'line',
      source: 'base',
      'source-layer': 'waterway',
      paint: {'line-color': '#9dbfc9', 'line-width': byZoom(10, 0.5, 16, 3)}
    },
    {
      id: 'buildings',
      type: 'fill',
      source: 'base',
      'source-layer': 'building',
      minzoom: 14,
      paint: {'fill-color': '#ddd0b8'}
    },
    {
      id: 'paths',
      type: 'line',
      source: 'base',
      'source-layer': 'transportation',
      minzoom: 13,
      filter: ['in', ['get', 'class'], ['literal', ['path', 'track']]],
      paint: {'line-color': '#b59b7c', 'line-width': 1.5, 'line-dasharray': [3, 2]}
    },
    {
      id: 'road-edges',
      type: 'line',
      source: 'base',
      'source-layer': 'transportation',
      filter: ['!', ['in', ['get', 'class'], ['literal', ['path', 'track', 'rail', 'ferry']]]],
      layout: {'line-cap': 'round', 'line-join': 'round'},
      paint: {'line-color': '#c9b797', 'line-width': byZoom(8, 1, 14, 5, 18, 22)}
    },
    {
      id: 'roads',
      type: 'line',
      source: 'base',
      'source-layer': 'transportation',
      filter: ['!', ['in', ['get', 'class'], ['literal', ['path', 'track', 'rail', 'ferry']]]],
      layout: {'line-cap': 'round', 'line-join': 'round'},
      paint: {'line-color': paper, 'line-width': byZoom(8, 0.5, 14, 3, 18, 18)}
    },
    {
      id: 'road-names',
      type: 'symbol',
      source: 'base',
      'source-layer': 'transportation_name',
      minzoom: 13,
      layout: {
        'symbol-placement': 'line',
        'text-field': name,
        'text-font': ['Noto Sans Regular'],
        'text-size': 12
      },
      paint: {'text-color': bark, 'text-halo-color': paper, 'text-halo-width': 1.5}
    },
    {
      id: 'water-names',
      type: 'symbol',
      source: 'base',
      'source-layer': 'water_name',
      layout: {'text-field': name, 'text-font': ['Noto Sans Italic'], 'text-size': 13, 'text-max-width': 6},
      paint: {'text-color': lake, 'text-halo-color': '#d9e6e8', 'text-halo-width': 1}
    },
    {
      id: 'place-names',
      type: 'symbol',
      source: 'base',
      'source-layer': 'place',
      layout: {'text-field': name, 'text-font': ['Noto Sans Bold'], 'text-size': 14, 'text-max-width': 8},
      paint: {'text-color': ink, 'text-halo-color': paper, 'text-halo-width': 1.5}
    }
  ]
}

/* the same values as the --color-trail-* theme tokens, because the map is drawn outside CSS */
export const trailColors = {
  pine: '#2f5d3a',
  rust: '#b5472b',
  ochre: '#b87503',
  lake: '#2f6f8f',
  plum: '#7b3f61'
}
