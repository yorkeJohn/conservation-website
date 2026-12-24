import type {LineString} from 'geojson'
import type {JSONField} from 'payload'

export const lineStringSchema: NonNullable<JSONField['jsonSchema']>['schema'] = {
  type: 'object',
  required: ['type', 'coordinates'],
  properties: {
    type: {type: 'string', enum: ['LineString']},
    coordinates: {type: 'array', items: {type: 'array', items: {type: 'number'}}}
  }
}

const isPosition = (value: unknown): value is [number, number] => {
  if (!Array.isArray(value) || value.length < 2) {
    return false
  }
  const [lng, lat] = value
  return Number.isFinite(lng) && Number.isFinite(lat) && Math.abs(lng) <= 180 && Math.abs(lat) <= 90
}

export const isLineString = (value: unknown): value is LineString => {
  const line = value as Partial<LineString> | null | undefined
  return (
    line?.type === 'LineString' &&
    Array.isArray(line.coordinates) &&
    line.coordinates.length >= 2 &&
    line.coordinates.every(isPosition)
  )
}

const EARTH_RADIUS_KM = 6371
const radians = (degrees: number) => (degrees * Math.PI) / 180

const distanceKm = ([lngA, latA]: number[], [lngB, latB]: number[]) => {
  const a =
    Math.sin(radians(latB - latA) / 2) ** 2 +
    Math.cos(radians(latA)) * Math.cos(radians(latB)) * Math.sin(radians(lngB - lngA) / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a))
}

/* measured in straight lines between points, so it reads slightly short on a winding trail */
export const lengthKm = (coordinates: number[][]) =>
  coordinates.slice(1).reduce((total, point, i) => total + distanceKm(coordinates[i], point), 0)

/* where to put a path's name: halfway along it, or in the middle if it is a loop */
export const labelPoint = (coordinates: number[][]) => {
  const isLoop = distanceKm(coordinates[0], coordinates[coordinates.length - 1]) < 0.01
  if (isLoop) {
    return [0, 1].map(axis => coordinates.reduce((sum, point) => sum + point[axis], 0) / coordinates.length)
  }
  let remaining = lengthKm(coordinates) / 2
  for (const [i, end] of coordinates.slice(1).entries()) {
    const start = coordinates[i]
    const step = distanceKm(start, end)
    if (step >= remaining && step > 0) {
      return start.map((value, axis) => value + (end[axis] - value) * (remaining / step))
    }
    remaining -= step
  }
  return coordinates[0]
}

/* draws several paths to one shared scale, as SVG path data inside a box of the given width */
export const toSvgPaths = (lines: number[][][], width: number, padding: number) => {
  const points = lines.flat()
  const latitude = points.reduce((sum, [, lat]) => sum + lat, 0) / points.length
  const project = ([lng, lat]: number[]) => [lng * Math.cos(radians(latitude)), -lat]
  const xs = points.map(point => project(point)[0])
  const ys = points.map(point => project(point)[1])
  const [left, top] = [Math.min(...xs), Math.min(...ys)]
  const scale = (width - padding * 2) / (Math.max(...xs) - left)
  const place = (point: number[]) => {
    const [x, y] = project(point)
    return [padding + (x - left) * scale, padding + (y - top) * scale].map(n => n.toFixed(1)).join(' ')
  }
  return {
    height: Math.ceil((Math.max(...ys) - top) * scale + padding * 2),
    paths: lines.map(line => `M${line.map(place).join('L')}`),
    starts: lines.map(line => place(line[0]).split(' ').map(Number))
  }
}
