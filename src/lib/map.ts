import type {FeatureCollection, LineString, Point} from 'geojson'
import type {LngLatBoundsLike, Map, MapOptions} from 'maplibre-gl'

import type {Trail} from '@/payload-types'

import {labelPoint} from './geo'
import {mapStyle, trailColors} from './map-style'

export type MapTrail = Pick<Trail, 'slug' | 'name' | 'color' | 'path'>

/* MapLibre is large, so it is only downloaded once a map is about to be shown */
export const loadMapLibre = async () => {
  const maplibre = await import('maplibre-gl')
  maplibre.setWorkerUrl(new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).href)
  return maplibre
}

export const boundsOf = (trails: MapTrail[]): LngLatBoundsLike => {
  const points = trails.flatMap(trail => trail.path.coordinates)
  const [lngs, lats] = [points.map(([lng]) => lng), points.map(([, lat]) => lat)]
  return [Math.min(...lngs), Math.min(...lats), Math.max(...lngs), Math.max(...lats)]
}

export const mapDefaults = {
  style: mapStyle,
  dragRotate: false,
  pitchWithRotate: false,
  touchPitch: false,
  attributionControl: false
} satisfies Partial<MapOptions>

export function addTrails(map: Map, trails: MapTrail[]) {
  const lines: FeatureCollection<LineString> = {
    type: 'FeatureCollection',
    features: trails.map(({slug, name, color, path}) => ({
      type: 'Feature',
      properties: {slug, name, color: trailColors[color]},
      geometry: path as LineString
    }))
  }
  const trailheads: FeatureCollection<Point> = {
    type: 'FeatureCollection',
    features: trails.map(({slug, path}) => ({
      type: 'Feature',
      properties: {slug},
      geometry: {type: 'Point', coordinates: path.coordinates[0]}
    }))
  }
  const round = {'line-join': 'round', 'line-cap': 'round'} as const

  map.addSource('trails', {type: 'geojson', data: lines})
  map.addSource('trailheads', {type: 'geojson', data: trailheads})
  map.addLayer({
    id: 'trail-edges',
    type: 'line',
    source: 'trails',
    layout: round,
    paint: {'line-color': '#f6f1e6', 'line-width': 9}
  })
  map.addLayer({
    id: 'trail-lines',
    type: 'line',
    source: 'trails',
    layout: round,
    paint: {'line-color': ['get', 'color'], 'line-width': 5}
  })
  map.addLayer({
    id: 'trailheads',
    type: 'circle',
    source: 'trailheads',
    paint: {
      'circle-radius': 6,
      'circle-color': '#f6f1e6',
      'circle-stroke-color': '#3b2a1e',
      'circle-stroke-width': 3
    }
  })
}

export function addTrailNames(map: Map, trails: MapTrail[]) {
  /* names sit on a single point, because a name placed along a line repeats in every map tile it crosses */
  const middles: FeatureCollection<Point> = {
    type: 'FeatureCollection',
    features: trails.map(({slug, name, color, path}) => ({
      type: 'Feature',
      properties: {slug, name, color: trailColors[color]},
      geometry: {type: 'Point', coordinates: labelPoint(path.coordinates)}
    }))
  }

  map.addSource('trail-middles', {type: 'geojson', data: middles})
  map.addLayer({
    id: 'trail-names',
    type: 'symbol',
    source: 'trail-middles',
    layout: {
      'text-field': ['get', 'name'],
      'text-font': ['Noto Sans Bold'],
      'text-size': 14,
      'text-variable-anchor': ['bottom', 'left', 'right', 'top'],
      'text-radial-offset': 0.8,
      'text-max-width': 12
    },
    paint: {'text-color': ['get', 'color'], 'text-halo-color': '#f6f1e6', 'text-halo-width': 2.5}
  })
  map.addLayer({
    id: 'trailhead-names',
    type: 'symbol',
    source: 'trailheads',
    filter: ['==', ['get', 'slug'], ''],
    layout: {
      'text-field': 'Start',
      'text-font': ['Noto Sans Bold'],
      'text-size': 13,
      'text-anchor': 'top',
      'text-offset': [0, 0.8],
      'text-allow-overlap': true
    },
    paint: {'text-color': '#3b2a1e', 'text-halo-color': '#f6f1e6', 'text-halo-width': 2.5}
  })
}

/* fades every trail except the selected one, or shows them all equally when nothing is selected */
export function highlightTrail(map: Map, slug: string | null) {
  const isSelected = ['==', ['get', 'slug'], slug ?? '']
  const fade = (faded: number) => (slug ? (['case', isSelected, 1, faded] as never) : 1)

  map.setPaintProperty('trail-edges', 'line-opacity', fade(0.4))
  map.setPaintProperty('trail-lines', 'line-opacity', fade(0.35))
  map.setPaintProperty('trail-lines', 'line-width', slug ? (['case', isSelected, 7, 4] as never) : 5)
  map.setPaintProperty('trail-names', 'text-opacity', fade(0.55))
  map.setPaintProperty('trailheads', 'circle-opacity', fade(0))
  map.setPaintProperty('trailheads', 'circle-stroke-opacity', fade(0))
  map.setFilter('trailhead-names', isSelected as never)
}
