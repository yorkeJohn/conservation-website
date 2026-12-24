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

/* straight-line distance along the path, so it reads slightly short on a winding trail */
export const lengthKm = (coordinates: number[][]) =>
  coordinates.slice(1).reduce((total, [lng, lat], i) => {
    const [prevLng, prevLat] = coordinates[i]
    const a =
      Math.sin(radians(lat - prevLat) / 2) ** 2 +
      Math.cos(radians(prevLat)) * Math.cos(radians(lat)) * Math.sin(radians(lng - prevLng) / 2) ** 2
    return total + 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a))
  }, 0)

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
