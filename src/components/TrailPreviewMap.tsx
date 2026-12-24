'use client'

import 'maplibre-gl/dist/maplibre-gl.css'

import type {Map} from 'maplibre-gl'
import {useEffect, useRef} from 'react'

import {addTrails, boundsOf, loadMapLibre, mapDefaults, type MapTrail} from '@/lib/map'

/* a still picture of one trail, drawn only once it is about to scroll into view */
export function TrailPreviewMap({trail}: {trail: MapTrail}) {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = container.current!
    let map: Map | undefined
    let isGone = false

    const draw = async () => {
      const {Map} = await loadMapLibre()
      if (isGone) {
        return
      }
      map = new Map({
        ...mapDefaults,
        container: element,
        bounds: boundsOf([trail]),
        fitBoundsOptions: {padding: 40, maxZoom: 16},
        interactive: false
      })
      map.once('load', () => map && !isGone && addTrails(map, [trail]))
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          /* the preview is a bonus: if it can't be drawn, its link to the main map still works */
          draw().catch(console.error)
        }
      },
      {rootMargin: '300px'}
    )
    observer.observe(element)

    return () => {
      isGone = true
      observer.disconnect()
      map?.remove()
    }
  }, [trail])

  return <div ref={container} aria-hidden inert className="size-full" />
}
