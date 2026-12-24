'use client'

import 'maplibre-gl/dist/maplibre-gl.css'

import type {Map} from 'maplibre-gl'
import {useEffect, useEffectEvent, useRef, useState} from 'react'

import {addTrailNames, addTrails, boundsOf, highlightTrail, loadMapLibre, mapDefaults, type MapTrail} from '@/lib/map'

export interface MapView {
  latitude: number
  longitude: number
  zoom: number
}

interface ParkMapProps {
  trails: MapTrail[]
  view: MapView
  selected: string | null
  onSelect: (slug: string | null) => void
}

/* the editors' zoom level is set for a map this size, and smaller screens zoom out to match */
const VIEW_SIZE = {width: 900, height: 600}

/* the whole park, with every trail on one map */
export function ParkMap({trails, view, selected, onSelect}: ParkMapProps) {
  const container = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<Map | null>(null)
  const [failed, setFailed] = useState(false)

  const onTrailClick = useEffectEvent(onSelect)

  const createMap = useEffectEvent(async (isCurrent: () => boolean) => {
    const {AttributionControl, FullscreenControl, GeolocateControl, Map, NavigationControl, ScaleControl} =
      await loadMapLibre()
    if (!isCurrent() || !container.current) {
      return
    }

    const created = new Map({
      ...mapDefaults,
      container: container.current,
      center: [view.longitude, view.latitude],
      zoom: overviewZoom(container.current, view.zoom),
      minZoom: 11,
      /* leaves scrolling to the page: zooming takes Ctrl and the wheel, and panning takes two fingers */
      cooperativeGestures: true
    })
    created.touchZoomRotate.disableRotation()
    created.addControl(new NavigationControl({showCompass: false}), 'top-right')
    created.addControl(new FullscreenControl(), 'top-right')
    created.addControl(
      new GeolocateControl({positionOptions: {enableHighAccuracy: true}, trackUserLocation: true}),
      'top-right'
    )
    created.addControl(new ScaleControl(), 'top-left')
    created.addControl(new AttributionControl({compact: false}), 'bottom-right')

    created.once('load', () => {
      addTrails(created, trails)
      addTrailNames(created, trails)
      setMap(created)
    })
    created.on('click', event => {
      /* a finger is less precise than the line is wide, so look a little way around it */
      const {x, y} = event.point
      const [hit] = created.queryRenderedFeatures(
        [
          [x - 12, y - 12],
          [x + 12, y + 12]
        ],
        {layers: created.getLayer('trail-lines') ? ['trail-lines'] : []}
      )
      onTrailClick(hit ? String(hit.properties.slug) : null)
    })
    created.on('mouseenter', 'trail-lines', () => (created.getCanvas().style.cursor = 'pointer'))
    created.on('mouseleave', 'trail-lines', () => (created.getCanvas().style.cursor = ''))

    return created
  })

  useEffect(() => {
    let isCurrent = true
    const creating = createMap(() => isCurrent)
    creating.catch(error => {
      console.error(error)
      setFailed(true)
    })
    return () => {
      isCurrent = false
      creating.then(
        created => created?.remove(),
        () => undefined
      )
    }
  }, [])

  useEffect(() => {
    if (!map) {
      return
    }
    highlightTrail(map, selected)
    const trail = trails.find(({slug}) => slug === selected)
    if (trail) {
      map.fitBounds(boundsOf([trail]), {padding: 70, maxZoom: 16.5})
    } else {
      map.easeTo({center: [view.longitude, view.latitude], zoom: overviewZoom(map.getContainer(), view.zoom)})
    }
  }, [map, selected, trails, view])

  if (failed) {
    return (
      <p className="flex h-full items-center justify-center bg-paper-deep p-gutter text-center">
        The map could not load on this device. Every trail is described below.
      </p>
    )
  }
  return <div ref={container} role="region" aria-label="Map of the park's trails" className="h-full bg-paper-deep" />
}

const overviewZoom = ({clientWidth, clientHeight}: HTMLElement, zoom: number) =>
  zoom + Math.min(0.5, Math.log2(clientWidth / VIEW_SIZE.width), Math.log2(clientHeight / VIEW_SIZE.height))
