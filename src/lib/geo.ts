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
